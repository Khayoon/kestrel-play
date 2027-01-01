var Yu=0,ch=1,Ju=2;var lh=1,Zu=2,ni=3,Si=0,Jt=1,gt=2,Ti=0,ys=1,Ps=2,hh=3,uh=4,ju=5,Ji=100,Ku=101,Qu=102,$u=103,ef=104,tf=200,nf=201,sf=202,rf=203,Fa=204,Oa=205,of=206,af=207,cf=208,lf=209,hf=210,uf=211,ff=212,df=213,pf=214,ac=0,cc=1,lc=2,bs=3,hc=4,uc=5,fc=6,dc=7,pc=0,mf=1,gf=2,Ai=0,vf=1,xf=2,yf=3,bf=4,Mf=5,Sf=6,wf=7;var fh=300,Cs=301,Is=302,mc=303,gc=304,Fo=306,pr=1e3,Yi=1001,za=1002,hn=1003,_f=1004;var Oo=1005;var on=1006,vc=1007;var $i=1008,dh=1008,wn=1009,ph=1010,mh=1011,Rr=1012,xc=1013,es=1014,_n=1015,ts=1016,yc=1017,bc=1018,Pr=1020,gh=35902,vh=35899,xh=1021,yh=1022,pn=1023,mr=1026,Cr=1027,Ir=1028,Mc=1029,bh=1030,Sc=1031;var wc=1033,zo=33776,Bo=33777,ko=33778,Vo=33779,_c=35840,Tc=35841,Ac=35842,Ec=35843,Rc=36196,Pc=37492,Cc=37496,Ic=37808,Lc=37809,Dc=37810,Uc=37811,Nc=37812,Fc=37813,Oc=37814,zc=37815,Bc=37816,kc=37817,Vc=37818,Hc=37819,Gc=37820,Wc=37821,Xc=36492,qc=36494,Yc=36495,Jc=36283,Zc=36284,jc=36285,Kc=36286;var fo=2300,Ba=2301,Ua=2302,eh=2400,th=2401,nh=2402;var Tf=3200,Af=3201;var Qc=0,Ef=1,Ei="",rn="srgb",Ms="srgb-linear",po="linear",mt="srgb";var xs=7680;var ih=519,Rf=512,Pf=513,Cf=514,Mh=515,If=516,Lf=517,Df=518,Uf=519,ka=35044,Tn=35048;var Sh="300 es",Hn=2e3,mo=2001;var wi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Su=1234567,ho=Math.PI/180,gr=180/Math.PI;function bi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Qt[i&255]+Qt[i>>8&255]+Qt[i>>16&255]+Qt[i>>24&255]+"-"+Qt[e&255]+Qt[e>>8&255]+"-"+Qt[e>>16&15|64]+Qt[e>>24&255]+"-"+Qt[t&63|128]+Qt[t>>8&255]+"-"+Qt[t>>16&255]+Qt[t>>24&255]+Qt[n&255]+Qt[n>>8&255]+Qt[n>>16&255]+Qt[n>>24&255]).toLowerCase()}function nt(i,e,t){return Math.max(e,Math.min(t,i))}function wh(i,e){return(i%e+e)%e}function Xp(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function qp(i,e,t){return i!==e?(t-i)/(e-i):0}function uo(i,e,t){return(1-t)*i+t*e}function Yp(i,e,t,n){return uo(i,e,1-Math.exp(-t*n))}function Jp(i,e=1){return e-Math.abs(wh(i,e*2)-e)}function Zp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function jp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Kp(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Qp(i,e){return i+Math.random()*(e-i)}function $p(i){return i*(.5-Math.random())}function em(i){i!==void 0&&(Su=i);let e=Su+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function tm(i){return i*ho}function nm(i){return i*gr}function im(i){return(i&i-1)===0&&i!==0}function sm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function rm(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function om(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),d=a((e+n)/2),h=r((e-n)/2),u=a((e-n)/2),f=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*d,l*h,l*u,o*c);break;case"YZY":i.set(l*u,o*d,l*h,o*c);break;case"ZXZ":i.set(l*h,l*u,o*d,o*c);break;case"XZX":i.set(o*d,l*g,l*f,o*c);break;case"YXY":i.set(l*f,o*d,l*g,o*c);break;case"ZYZ":i.set(l*g,l*f,o*d,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Vn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function pt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var _t={DEG2RAD:ho,RAD2DEG:gr,generateUUID:bi,clamp:nt,euclideanModulo:wh,mapLinear:Xp,inverseLerp:qp,lerp:uo,damp:Yp,pingpong:Jp,smoothstep:Zp,smootherstep:jp,randInt:Kp,randFloat:Qp,randFloatSpread:$p,seededRandom:em,degToRad:tm,radToDeg:nm,isPowerOfTwo:im,ceilPowerOfTwo:sm,floorPowerOfTwo:rm,setQuaternionFromProperEuler:om,normalize:pt,denormalize:Vn},je=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ut=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],d=n[s+2],h=n[s+3],u=r[a+0],f=r[a+1],g=r[a+2],v=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=d,e[t+3]=h;return}if(o===1){e[t+0]=u,e[t+1]=f,e[t+2]=g,e[t+3]=v;return}if(h!==v||l!==u||c!==f||d!==g){let p=1-o,m=l*u+c*f+d*g+h*v,b=m>=0?1:-1,M=1-m*m;if(M>Number.EPSILON){let A=Math.sqrt(M),w=Math.atan2(A,m*b);p=Math.sin(p*w)/A,o=Math.sin(o*w)/A}let x=o*b;if(l=l*p+u*x,c=c*p+f*x,d=d*p+g*x,h=h*p+v*x,p===1-o){let A=1/Math.sqrt(l*l+c*c+d*d+h*h);l*=A,c*=A,d*=A,h*=A}}e[t]=l,e[t+1]=c,e[t+2]=d,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],d=n[s+3],h=r[a],u=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+d*h+l*f-c*u,e[t+1]=l*g+d*u+c*h-o*f,e[t+2]=c*g+d*f+o*u-l*h,e[t+3]=d*g-o*h-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),d=o(s/2),h=o(r/2),u=l(n/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=u*d*h+c*f*g,this._y=c*f*h-u*d*g,this._z=c*d*g+u*f*h,this._w=c*d*h-u*f*g;break;case"YXZ":this._x=u*d*h+c*f*g,this._y=c*f*h-u*d*g,this._z=c*d*g-u*f*h,this._w=c*d*h+u*f*g;break;case"ZXY":this._x=u*d*h-c*f*g,this._y=c*f*h+u*d*g,this._z=c*d*g+u*f*h,this._w=c*d*h-u*f*g;break;case"ZYX":this._x=u*d*h-c*f*g,this._y=c*f*h+u*d*g,this._z=c*d*g-u*f*h,this._w=c*d*h+u*f*g;break;case"YZX":this._x=u*d*h+c*f*g,this._y=c*f*h+u*d*g,this._z=c*d*g-u*f*h,this._w=c*d*h-u*f*g;break;case"XZY":this._x=u*d*h-c*f*g,this._y=c*f*h-u*d*g,this._z=c*d*g+u*f*h,this._w=c*d*h+u*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],d=t[6],h=t[10],u=n+o+h;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(d-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>h){let f=2*Math.sqrt(1+n-o-h);this._w=(d-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>h){let f=2*Math.sqrt(1+o-n-h);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+d)/f}else{let f=2*Math.sqrt(1+h-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(nt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,d=t._w;return this._x=n*d+a*o+s*c-r*l,this._y=s*d+a*l+r*o-n*c,this._z=r*d+a*c+n*l-s*o,this._w=a*d-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-t;return this._w=f*a+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),d=Math.atan2(c,o),h=Math.sin((1-t)*d)/c,u=Math.sin(t*d)/c;return this._w=a*h+this._w*u,this._x=n*h+this._x*u,this._y=s*h+this._y*u,this._z=r*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(wu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(wu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),d=2*(o*t-r*s),h=2*(r*n-a*t);return this.x=t+l*c+a*h-o*d,this.y=n+l*d+o*c-r*h,this.z=s+l*h+r*d-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Cl.copy(this).projectOnVector(e),this.sub(Cl)}reflect(e){return this.sub(Cl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Cl=new O,wu=new Ut,Ze=class i{constructor(e,t,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let d=this.elements;return d[0]=e,d[1]=s,d[2]=o,d[3]=t,d[4]=r,d[5]=l,d[6]=n,d[7]=a,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],d=n[4],h=n[7],u=n[2],f=n[5],g=n[8],v=s[0],p=s[3],m=s[6],b=s[1],M=s[4],x=s[7],A=s[2],w=s[5],T=s[8];return r[0]=a*v+o*b+l*A,r[3]=a*p+o*M+l*w,r[6]=a*m+o*x+l*T,r[1]=c*v+d*b+h*A,r[4]=c*p+d*M+h*w,r[7]=c*m+d*x+h*T,r[2]=u*v+f*b+g*A,r[5]=u*p+f*M+g*w,r[8]=u*m+f*x+g*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8];return t*a*d-t*o*c-n*r*d+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],h=d*a-o*c,u=o*l-d*r,f=c*r-a*l,g=t*h+n*u+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=h*v,e[1]=(s*c-d*n)*v,e[2]=(o*n-s*a)*v,e[3]=u*v,e[4]=(d*t-s*l)*v,e[5]=(s*r-o*t)*v,e[6]=f*v,e[7]=(n*l-c*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Il.makeScale(e,t)),this}rotate(e){return this.premultiply(Il.makeRotation(-e)),this}translate(e,t){return this.premultiply(Il.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Il=new Ze;function _h(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function vr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Nf(){let i=vr("canvas");return i.style.display="block",i}var _u={};function xr(i){i in _u||(_u[i]=!0,console.warn(i))}function Ff(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Tu=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Au=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function am(){let i={enabled:!0,workingColorSpace:Ms,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===mt&&(s.r=Mi(s.r),s.g=Mi(s.g),s.b=Mi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===mt&&(s.r=dr(s.r),s.g=dr(s.g),s.b=dr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ei?po:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return xr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return xr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ms]:{primaries:e,whitePoint:n,transfer:po,toXYZ:Tu,fromXYZ:Au,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:e,whitePoint:n,transfer:mt,toXYZ:Tu,fromXYZ:Au,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}}),i}var lt=am();function Mi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function dr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var $s,Va=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{$s===void 0&&($s=vr("canvas")),$s.width=e.width,$s.height=e.height;let s=$s.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=$s}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=vr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Mi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Mi(t[n]/255)*255):t[n]=Mi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},cm=0,yr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:cm++}),this.uuid=bi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ll(s[a].image)):r.push(Ll(s[a]))}else r=Ll(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ll(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Va.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var lm=0,Dl=new O,en=class i extends wi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Yi,s=Yi,r=on,a=$i,o=pn,l=wn,c=i.DEFAULT_ANISOTROPY,d=Ei){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lm++}),this.uuid=bi(),this.name="",this.source=new yr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new je(0,0),this.repeat=new je(1,1),this.center=new je(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Dl).x}get height(){return this.source.getSize(Dl).y}get depth(){return this.source.getSize(Dl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==fh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case pr:e.x=e.x-Math.floor(e.x);break;case Yi:e.x=e.x<0?0:1;break;case za:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case pr:e.y=e.y-Math.floor(e.y);break;case Yi:e.y=e.y<0?0:1;break;case za:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};en.DEFAULT_IMAGE=null;en.DEFAULT_MAPPING=fh;en.DEFAULT_ANISOTROPY=1;var tt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],d=l[4],h=l[8],u=l[1],f=l[5],g=l[9],v=l[2],p=l[6],m=l[10];if(Math.abs(d-u)<.01&&Math.abs(h-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(d+u)<.1&&Math.abs(h+v)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,x=(f+1)/2,A=(m+1)/2,w=(d+u)/4,T=(h+v)/4,E=(g+p)/4;return M>x&&M>A?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=w/n,r=T/n):x>A?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=w/s,r=E/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=T/r,s=E/r),this.set(n,s,r,t),this}let b=Math.sqrt((p-g)*(p-g)+(h-v)*(h-v)+(u-d)*(u-d));return Math.abs(b)<.001&&(b=1),this.x=(p-g)/b,this.y=(h-v)/b,this.z=(u-d)/b,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this.w=nt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this.w=nt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ha=class extends wi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:on,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new tt(0,0,e,t),this.scissorTest=!1,this.viewport=new tt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new en(s);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:on,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new yr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},un=class extends Ha{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},go=class extends en{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=Yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ga=class extends en{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=Yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Kn=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(zn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(zn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=zn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,zn):zn.fromBufferAttribute(r,a),zn.applyMatrix4(e.matrixWorld),this.expandByPoint(zn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),da.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),da.copy(n.boundingBox)),da.applyMatrix4(e.matrixWorld),this.union(da)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,zn),zn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(io),pa.subVectors(this.max,io),er.subVectors(e.a,io),tr.subVectors(e.b,io),nr.subVectors(e.c,io),ki.subVectors(tr,er),Vi.subVectors(nr,tr),ps.subVectors(er,nr);let t=[0,-ki.z,ki.y,0,-Vi.z,Vi.y,0,-ps.z,ps.y,ki.z,0,-ki.x,Vi.z,0,-Vi.x,ps.z,0,-ps.x,-ki.y,ki.x,0,-Vi.y,Vi.x,0,-ps.y,ps.x,0];return!Ul(t,er,tr,nr,pa)||(t=[1,0,0,0,1,0,0,0,1],!Ul(t,er,tr,nr,pa))?!1:(ma.crossVectors(ki,Vi),t=[ma.x,ma.y,ma.z],Ul(t,er,tr,nr,pa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,zn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(zn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(mi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},mi=[new O,new O,new O,new O,new O,new O,new O,new O],zn=new O,da=new Kn,er=new O,tr=new O,nr=new O,ki=new O,Vi=new O,ps=new O,io=new O,pa=new O,ma=new O,ms=new O;function Ul(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ms.fromArray(i,r);let o=s.x*Math.abs(ms.x)+s.y*Math.abs(ms.y)+s.z*Math.abs(ms.z),l=e.dot(ms),c=t.dot(ms),d=n.dot(ms);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}var hm=new Kn,so=new O,Nl=new O,Gn=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):hm.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;so.subVectors(e,this.center);let t=so.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(so,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Nl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(so.copy(e.center).add(Nl)),this.expandByPoint(so.copy(e.center).sub(Nl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},gi=new O,Fl=new O,ga=new O,Hi=new O,Ol=new O,va=new O,zl=new O,vo=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,gi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=gi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(gi.copy(this.origin).addScaledVector(this.direction,t),gi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Fl.copy(e).add(t).multiplyScalar(.5),ga.copy(t).sub(e).normalize(),Hi.copy(this.origin).sub(Fl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ga),o=Hi.dot(this.direction),l=-Hi.dot(ga),c=Hi.lengthSq(),d=Math.abs(1-a*a),h,u,f,g;if(d>0)if(h=a*l-o,u=a*o-l,g=r*d,h>=0)if(u>=-g)if(u<=g){let v=1/d;h*=v,u*=v,f=h*(h+a*u+2*o)+u*(a*h+u+2*l)+c}else u=r,h=Math.max(0,-(a*u+o)),f=-h*h+u*(u+2*l)+c;else u=-r,h=Math.max(0,-(a*u+o)),f=-h*h+u*(u+2*l)+c;else u<=-g?(h=Math.max(0,-(-a*r+o)),u=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+u*(u+2*l)+c):u<=g?(h=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(h=Math.max(0,-(a*r+o)),u=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+u*(u+2*l)+c);else u=a>0?-r:r,h=Math.max(0,-(a*u+o)),f=-h*h+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Fl).addScaledVector(ga,u),f}intersectSphere(e,t){gi.subVectors(e.center,this.origin);let n=gi.dot(this.direction),s=gi.dot(gi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),d>=0?(r=(e.min.y-u.y)*d,a=(e.max.y-u.y)*d):(r=(e.max.y-u.y)*d,a=(e.min.y-u.y)*d),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-u.z)*h,l=(e.max.z-u.z)*h):(o=(e.max.z-u.z)*h,l=(e.min.z-u.z)*h),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,gi)!==null}intersectTriangle(e,t,n,s,r){Ol.subVectors(t,e),va.subVectors(n,e),zl.crossVectors(Ol,va);let a=this.direction.dot(zl),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Hi.subVectors(this.origin,e);let l=o*this.direction.dot(va.crossVectors(Hi,va));if(l<0)return null;let c=o*this.direction.dot(Ol.cross(Hi));if(c<0||l+c>a)return null;let d=-o*Hi.dot(zl);return d<0?null:this.at(d/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},at=class i{constructor(e,t,n,s,r,a,o,l,c,d,h,u,f,g,v,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,d,h,u,f,g,v,p)}set(e,t,n,s,r,a,o,l,c,d,h,u,f,g,v,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=d,m[10]=h,m[14]=u,m[3]=f,m[7]=g,m[11]=v,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/ir.setFromMatrixColumn(e,0).length(),r=1/ir.setFromMatrixColumn(e,1).length(),a=1/ir.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),d=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let u=a*d,f=a*h,g=o*d,v=o*h;t[0]=l*d,t[4]=-l*h,t[8]=c,t[1]=f+g*c,t[5]=u-v*c,t[9]=-o*l,t[2]=v-u*c,t[6]=g+f*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*d,f=l*h,g=c*d,v=c*h;t[0]=u+v*o,t[4]=g*o-f,t[8]=a*c,t[1]=a*h,t[5]=a*d,t[9]=-o,t[2]=f*o-g,t[6]=v+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*d,f=l*h,g=c*d,v=c*h;t[0]=u-v*o,t[4]=-a*h,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*d,t[9]=v-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*d,f=a*h,g=o*d,v=o*h;t[0]=l*d,t[4]=g*c-f,t[8]=u*c+v,t[1]=l*h,t[5]=v*c+u,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,f=a*c,g=o*l,v=o*c;t[0]=l*d,t[4]=v-u*h,t[8]=g*h+f,t[1]=h,t[5]=a*d,t[9]=-o*d,t[2]=-c*d,t[6]=f*h+g,t[10]=u-v*h}else if(e.order==="XZY"){let u=a*l,f=a*c,g=o*l,v=o*c;t[0]=l*d,t[4]=-h,t[8]=c*d,t[1]=u*h+v,t[5]=a*d,t[9]=f*h-g,t[2]=g*h-f,t[6]=o*d,t[10]=v*h+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(um,e,fm)}lookAt(e,t,n){let s=this.elements;return bn.subVectors(e,t),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),Gi.crossVectors(n,bn),Gi.lengthSq()===0&&(Math.abs(n.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),Gi.crossVectors(n,bn)),Gi.normalize(),xa.crossVectors(bn,Gi),s[0]=Gi.x,s[4]=xa.x,s[8]=bn.x,s[1]=Gi.y,s[5]=xa.y,s[9]=bn.y,s[2]=Gi.z,s[6]=xa.z,s[10]=bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],d=n[1],h=n[5],u=n[9],f=n[13],g=n[2],v=n[6],p=n[10],m=n[14],b=n[3],M=n[7],x=n[11],A=n[15],w=s[0],T=s[4],E=s[8],y=s[12],S=s[1],R=s[5],C=s[9],D=s[13],N=s[2],V=s[6],F=s[10],H=s[14],U=s[3],$=s[7],Z=s[11],Y=s[15];return r[0]=a*w+o*S+l*N+c*U,r[4]=a*T+o*R+l*V+c*$,r[8]=a*E+o*C+l*F+c*Z,r[12]=a*y+o*D+l*H+c*Y,r[1]=d*w+h*S+u*N+f*U,r[5]=d*T+h*R+u*V+f*$,r[9]=d*E+h*C+u*F+f*Z,r[13]=d*y+h*D+u*H+f*Y,r[2]=g*w+v*S+p*N+m*U,r[6]=g*T+v*R+p*V+m*$,r[10]=g*E+v*C+p*F+m*Z,r[14]=g*y+v*D+p*H+m*Y,r[3]=b*w+M*S+x*N+A*U,r[7]=b*T+M*R+x*V+A*$,r[11]=b*E+M*C+x*F+A*Z,r[15]=b*y+M*D+x*H+A*Y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],d=e[2],h=e[6],u=e[10],f=e[14],g=e[3],v=e[7],p=e[11],m=e[15];return g*(+r*l*h-s*c*h-r*o*u+n*c*u+s*o*f-n*l*f)+v*(+t*l*f-t*c*u+r*a*u-s*a*f+s*c*d-r*l*d)+p*(+t*c*h-t*o*f-r*a*h+n*a*f+r*o*d-n*c*d)+m*(-s*o*d-t*l*h+t*o*u+s*a*h-n*a*u+n*l*d)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],h=e[9],u=e[10],f=e[11],g=e[12],v=e[13],p=e[14],m=e[15],b=h*p*c-v*u*c+v*l*f-o*p*f-h*l*m+o*u*m,M=g*u*c-d*p*c-g*l*f+a*p*f+d*l*m-a*u*m,x=d*v*c-g*h*c+g*o*f-a*v*f-d*o*m+a*h*m,A=g*h*l-d*v*l-g*o*u+a*v*u+d*o*p-a*h*p,w=t*b+n*M+s*x+r*A;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/w;return e[0]=b*T,e[1]=(v*u*r-h*p*r-v*s*f+n*p*f+h*s*m-n*u*m)*T,e[2]=(o*p*r-v*l*r+v*s*c-n*p*c-o*s*m+n*l*m)*T,e[3]=(h*l*r-o*u*r-h*s*c+n*u*c+o*s*f-n*l*f)*T,e[4]=M*T,e[5]=(d*p*r-g*u*r+g*s*f-t*p*f-d*s*m+t*u*m)*T,e[6]=(g*l*r-a*p*r-g*s*c+t*p*c+a*s*m-t*l*m)*T,e[7]=(a*u*r-d*l*r+d*s*c-t*u*c-a*s*f+t*l*f)*T,e[8]=x*T,e[9]=(g*h*r-d*v*r-g*n*f+t*v*f+d*n*m-t*h*m)*T,e[10]=(a*v*r-g*o*r+g*n*c-t*v*c-a*n*m+t*o*m)*T,e[11]=(d*o*r-a*h*r-d*n*c+t*h*c+a*n*f-t*o*f)*T,e[12]=A*T,e[13]=(d*v*s-g*h*s+g*n*u-t*v*u-d*n*p+t*h*p)*T,e[14]=(g*o*s-a*v*s-g*n*l+t*v*l+a*n*p-t*o*p)*T,e[15]=(a*h*s-d*o*s+d*n*l-t*h*l-a*n*u+t*o*u)*T,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,d=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,d*o+n,d*l-s*a,0,c*l-s*o,d*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,d=a+a,h=o+o,u=r*c,f=r*d,g=r*h,v=a*d,p=a*h,m=o*h,b=l*c,M=l*d,x=l*h,A=n.x,w=n.y,T=n.z;return s[0]=(1-(v+m))*A,s[1]=(f+x)*A,s[2]=(g-M)*A,s[3]=0,s[4]=(f-x)*w,s[5]=(1-(u+m))*w,s[6]=(p+b)*w,s[7]=0,s[8]=(g+M)*T,s[9]=(p-b)*T,s[10]=(1-(u+v))*T,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=ir.set(s[0],s[1],s[2]).length(),a=ir.set(s[4],s[5],s[6]).length(),o=ir.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Bn.copy(this);let c=1/r,d=1/a,h=1/o;return Bn.elements[0]*=c,Bn.elements[1]*=c,Bn.elements[2]*=c,Bn.elements[4]*=d,Bn.elements[5]*=d,Bn.elements[6]*=d,Bn.elements[8]*=h,Bn.elements[9]*=h,Bn.elements[10]*=h,t.setFromRotationMatrix(Bn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=Hn,l=!1){let c=this.elements,d=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s),g,v;if(l)g=r/(a-r),v=a*r/(a-r);else if(o===Hn)g=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===mo)g=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Hn,l=!1){let c=this.elements,d=2/(t-e),h=2/(n-s),u=-(t+e)/(t-e),f=-(n+s)/(n-s),g,v;if(l)g=1/(a-r),v=a/(a-r);else if(o===Hn)g=-2/(a-r),v=-(a+r)/(a-r);else if(o===mo)g=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ir=new O,Bn=new at,um=new O(0,0,0),fm=new O(1,1,1),Gi=new O,xa=new O,bn=new O,Eu=new at,Ru=new Ut,fn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],d=s[9],h=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-nt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(nt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-nt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(nt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-nt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Eu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Eu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ru.setFromEuler(this),this.setFromQuaternion(Ru,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fn.DEFAULT_ORDER="XYZ";var xo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},dm=0,Pu=new O,sr=new Ut,vi=new at,ya=new O,ro=new O,pm=new O,mm=new Ut,Cu=new O(1,0,0),Iu=new O(0,1,0),Lu=new O(0,0,1),Du={type:"added"},gm={type:"removed"},rr={type:"childadded",child:null},Bl={type:"childremoved",child:null},Bt=class i extends wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dm++}),this.uuid=bi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new O,t=new fn,n=new Ut,s=new O(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new at},normalMatrix:{value:new Ze}}),this.matrix=new at,this.matrixWorld=new at,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return sr.setFromAxisAngle(e,t),this.quaternion.multiply(sr),this}rotateOnWorldAxis(e,t){return sr.setFromAxisAngle(e,t),this.quaternion.premultiply(sr),this}rotateX(e){return this.rotateOnAxis(Cu,e)}rotateY(e){return this.rotateOnAxis(Iu,e)}rotateZ(e){return this.rotateOnAxis(Lu,e)}translateOnAxis(e,t){return Pu.copy(e).applyQuaternion(this.quaternion),this.position.add(Pu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Cu,e)}translateY(e){return this.translateOnAxis(Iu,e)}translateZ(e){return this.translateOnAxis(Lu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(vi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ya.copy(e):ya.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ro.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vi.lookAt(ro,ya,this.up):vi.lookAt(ya,ro,this.up),this.quaternion.setFromRotationMatrix(vi),s&&(vi.extractRotation(s.matrixWorld),sr.setFromRotationMatrix(vi),this.quaternion.premultiply(sr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Du),rr.child=e,this.dispatchEvent(rr),rr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(gm),Bl.child=e,this.dispatchEvent(Bl),Bl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),vi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),vi.multiply(e.parent.matrixWorld)),e.applyMatrix4(vi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Du),rr.child=e,this.dispatchEvent(rr),rr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ro,e,pm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ro,mm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),d=a(e.images),h=a(e.shapes),u=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),h.length>0&&(n.shapes=h),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let d=o[c];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Bt.DEFAULT_UP=new O(0,1,0);Bt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var kn=new O,xi=new O,kl=new O,yi=new O,or=new O,ar=new O,Uu=new O,Vl=new O,Hl=new O,Gl=new O,Wl=new tt,Xl=new tt,ql=new tt,qi=class i{constructor(e=new O,t=new O,n=new O){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),kn.subVectors(e,t),s.cross(kn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){kn.subVectors(s,t),xi.subVectors(n,t),kl.subVectors(e,t);let a=kn.dot(kn),o=kn.dot(xi),l=kn.dot(kl),c=xi.dot(xi),d=xi.dot(kl),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let u=1/h,f=(c*l-o*d)*u,g=(a*d-o*l)*u;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,yi)===null?!1:yi.x>=0&&yi.y>=0&&yi.x+yi.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,yi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,yi.x),l.addScaledVector(a,yi.y),l.addScaledVector(o,yi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Wl.setScalar(0),Xl.setScalar(0),ql.setScalar(0),Wl.fromBufferAttribute(e,t),Xl.fromBufferAttribute(e,n),ql.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Wl,r.x),a.addScaledVector(Xl,r.y),a.addScaledVector(ql,r.z),a}static isFrontFacing(e,t,n,s){return kn.subVectors(n,t),xi.subVectors(e,t),kn.cross(xi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return kn.subVectors(this.c,this.b),xi.subVectors(this.a,this.b),kn.cross(xi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;or.subVectors(s,n),ar.subVectors(r,n),Vl.subVectors(e,n);let l=or.dot(Vl),c=ar.dot(Vl);if(l<=0&&c<=0)return t.copy(n);Hl.subVectors(e,s);let d=or.dot(Hl),h=ar.dot(Hl);if(d>=0&&h<=d)return t.copy(s);let u=l*h-d*c;if(u<=0&&l>=0&&d<=0)return a=l/(l-d),t.copy(n).addScaledVector(or,a);Gl.subVectors(e,r);let f=or.dot(Gl),g=ar.dot(Gl);if(g>=0&&f<=g)return t.copy(r);let v=f*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(ar,o);let p=d*g-f*h;if(p<=0&&h-d>=0&&f-g>=0)return Uu.subVectors(r,s),o=(h-d)/(h-d+(f-g)),t.copy(s).addScaledVector(Uu,o);let m=1/(p+v+u);return a=v*m,o=u*m,t.copy(n).addScaledVector(or,a).addScaledVector(ar,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Of={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wi={h:0,s:0,l:0},ba={h:0,s:0,l:0};function Yl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ze=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=rn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=lt.workingColorSpace){return this.r=e,this.g=t,this.b=n,lt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=lt.workingColorSpace){if(e=wh(e,1),t=nt(t,0,1),n=nt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Yl(a,r,e+1/3),this.g=Yl(a,r,e),this.b=Yl(a,r,e-1/3)}return lt.colorSpaceToWorking(this,s),this}setStyle(e,t=rn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=rn){let n=Of[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Mi(e.r),this.g=Mi(e.g),this.b=Mi(e.b),this}copyLinearToSRGB(e){return this.r=dr(e.r),this.g=dr(e.g),this.b=dr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=rn){return lt.workingToColorSpace($t.copy(this),e),Math.round(nt($t.r*255,0,255))*65536+Math.round(nt($t.g*255,0,255))*256+Math.round(nt($t.b*255,0,255))}getHexString(e=rn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lt.workingColorSpace){lt.workingToColorSpace($t.copy(this),t);let n=$t.r,s=$t.g,r=$t.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,d=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=d<=.5?h/(a+o):h/(2-a-o),a){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=d,e}getRGB(e,t=lt.workingColorSpace){return lt.workingToColorSpace($t.copy(this),t),e.r=$t.r,e.g=$t.g,e.b=$t.b,e}getStyle(e=rn){lt.workingToColorSpace($t.copy(this),e);let t=$t.r,n=$t.g,s=$t.b;return e!==rn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Wi),this.setHSL(Wi.h+e,Wi.s+t,Wi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Wi),e.getHSL(ba);let n=uo(Wi.h,ba.h,t),s=uo(Wi.s,ba.s,t),r=uo(Wi.l,ba.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$t=new ze;ze.NAMES=Of;var vm=0,Qn=class extends wi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vm++}),this.uuid=bi(),this.name="",this.type="Material",this.blending=ys,this.side=Si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fa,this.blendDst=Oa,this.blendEquation=Ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ze(0,0,0),this.blendAlpha=0,this.depthFunc=bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ih,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xs,this.stencilZFail=xs,this.stencilZPass=xs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ys&&(n.blending=this.blending),this.side!==Si&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Fa&&(n.blendSrc=this.blendSrc),this.blendDst!==Oa&&(n.blendDst=this.blendDst),this.blendEquation!==Ji&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==bs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ih&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==xs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==xs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==xs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Xt=class extends Qn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=pc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Nt=new O,Ma=new je,xm=0,ht=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:xm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ka,this.updateRanges=[],this.gpuType=_n,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ma.fromBufferAttribute(this,t),Ma.applyMatrix3(e),this.setXY(t,Ma.x,Ma.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix3(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix4(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyNormalMatrix(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.transformDirection(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Vn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=pt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Vn(t,this.array)),t}setX(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Vn(t,this.array)),t}setY(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Vn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Vn(t,this.array)),t}setW(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array),s=pt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array),s=pt(s,this.array),r=pt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ka&&(e.usage=this.usage),e}};var yo=class extends ht{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var bo=class extends ht{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Qe=class extends ht{constructor(e,t,n){super(new Float32Array(e),t,n)}},ym=0,Ln=new at,Jl=new Bt,cr=new O,Mn=new Kn,oo=new Kn,Wt=new O,ot=class i extends wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ym++}),this.uuid=bi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(_h(e)?bo:yo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ze().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ln.makeRotationFromQuaternion(e),this.applyMatrix4(Ln),this}rotateX(e){return Ln.makeRotationX(e),this.applyMatrix4(Ln),this}rotateY(e){return Ln.makeRotationY(e),this.applyMatrix4(Ln),this}rotateZ(e){return Ln.makeRotationZ(e),this.applyMatrix4(Ln),this}translate(e,t,n){return Ln.makeTranslation(e,t,n),this.applyMatrix4(Ln),this}scale(e,t,n){return Ln.makeScale(e,t,n),this.applyMatrix4(Ln),this}lookAt(e){return Jl.lookAt(e),Jl.updateMatrix(),this.applyMatrix4(Jl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(cr).negate(),this.translate(cr.x,cr.y,cr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Qe(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Kn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Mn.setFromBufferAttribute(r),this.morphTargetsRelative?(Wt.addVectors(this.boundingBox.min,Mn.min),this.boundingBox.expandByPoint(Wt),Wt.addVectors(this.boundingBox.max,Mn.max),this.boundingBox.expandByPoint(Wt)):(this.boundingBox.expandByPoint(Mn.min),this.boundingBox.expandByPoint(Mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Gn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let n=this.boundingSphere.center;if(Mn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];oo.setFromBufferAttribute(o),this.morphTargetsRelative?(Wt.addVectors(Mn.min,oo.min),Mn.expandByPoint(Wt),Wt.addVectors(Mn.max,oo.max),Mn.expandByPoint(Wt)):(Mn.expandByPoint(oo.min),Mn.expandByPoint(oo.max))}Mn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Wt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Wt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)Wt.fromBufferAttribute(o,c),l&&(cr.fromBufferAttribute(e,c),Wt.add(cr)),s=Math.max(s,n.distanceToSquared(Wt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ht(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let E=0;E<n.count;E++)o[E]=new O,l[E]=new O;let c=new O,d=new O,h=new O,u=new je,f=new je,g=new je,v=new O,p=new O;function m(E,y,S){c.fromBufferAttribute(n,E),d.fromBufferAttribute(n,y),h.fromBufferAttribute(n,S),u.fromBufferAttribute(r,E),f.fromBufferAttribute(r,y),g.fromBufferAttribute(r,S),d.sub(c),h.sub(c),f.sub(u),g.sub(u);let R=1/(f.x*g.y-g.x*f.y);isFinite(R)&&(v.copy(d).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(R),p.copy(h).multiplyScalar(f.x).addScaledVector(d,-g.x).multiplyScalar(R),o[E].add(v),o[y].add(v),o[S].add(v),l[E].add(p),l[y].add(p),l[S].add(p))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let E=0,y=b.length;E<y;++E){let S=b[E],R=S.start,C=S.count;for(let D=R,N=R+C;D<N;D+=3)m(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let M=new O,x=new O,A=new O,w=new O;function T(E){A.fromBufferAttribute(s,E),w.copy(A);let y=o[E];M.copy(y),M.sub(A.multiplyScalar(A.dot(y))).normalize(),x.crossVectors(w,y);let R=x.dot(l[E])<0?-1:1;a.setXYZW(E,M.x,M.y,M.z,R)}for(let E=0,y=b.length;E<y;++E){let S=b[E],R=S.start,C=S.count;for(let D=R,N=R+C;D<N;D+=3)T(e.getX(D+0)),T(e.getX(D+1)),T(e.getX(D+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ht(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new O,r=new O,a=new O,o=new O,l=new O,c=new O,d=new O,h=new O;if(e)for(let u=0,f=e.count;u<f;u+=3){let g=e.getX(u+0),v=e.getX(u+1),p=e.getX(u+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,p),d.subVectors(a,r),h.subVectors(s,r),d.cross(h),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,p),o.add(d),l.add(d),c.add(d),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),d.subVectors(a,r),h.subVectors(s,r),d.cross(h),n.setXYZ(u+0,d.x,d.y,d.z),n.setXYZ(u+1,d.x,d.y,d.z),n.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Wt.fromBufferAttribute(e,t),Wt.normalize(),e.setXYZ(t,Wt.x,Wt.y,Wt.z)}toNonIndexed(){function e(o,l){let c=o.array,d=o.itemSize,h=o.normalized,u=new c.constructor(l.length*d),f=0,g=0;for(let v=0,p=l.length;v<p;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*d;for(let m=0;m<d;m++)u[g++]=c[f++]}return new ht(u,d,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let d=0,h=c.length;d<h;d++){let u=c[d],f=e(u,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],d=[];for(let h=0,u=c.length;h<u;h++){let f=c[h];d.push(f.toJSON(e.data))}d.length>0&&(s[l]=d,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let d=s[c];this.setAttribute(c,d.clone(t))}let r=e.morphAttributes;for(let c in r){let d=[],h=r[c];for(let u=0,f=h.length;u<f;u++)d.push(h[u].clone(t));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,d=a.length;c<d;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nu=new at,gs=new vo,Sa=new Gn,Fu=new O,wa=new O,_a=new O,Ta=new O,Zl=new O,Aa=new O,Ou=new O,Ea=new O,$e=class extends Bt{constructor(e=new ot,t=new Xt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Aa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let d=o[l],h=r[l];d!==0&&(Zl.fromBufferAttribute(h,e),a?Aa.addScaledVector(Zl,d):Aa.addScaledVector(Zl.sub(t),d))}t.add(Aa)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Sa.copy(n.boundingSphere),Sa.applyMatrix4(r),gs.copy(e.ray).recast(e.near),!(Sa.containsPoint(gs.origin)===!1&&(gs.intersectSphere(Sa,Fu)===null||gs.origin.distanceToSquared(Fu)>(e.far-e.near)**2))&&(Nu.copy(r).invert(),gs.copy(e.ray).applyMatrix4(Nu),!(n.boundingBox!==null&&gs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,gs)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,d=r.attributes.uv1,h=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=u.length;g<v;g++){let p=u[g],m=a[p.materialIndex],b=Math.max(p.start,f.start),M=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let x=b,A=M;x<A;x+=3){let w=o.getX(x),T=o.getX(x+1),E=o.getX(x+2);s=Ra(this,m,e,n,c,d,h,w,T,E),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let p=g,m=v;p<m;p+=3){let b=o.getX(p),M=o.getX(p+1),x=o.getX(p+2);s=Ra(this,a,e,n,c,d,h,b,M,x),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=u.length;g<v;g++){let p=u[g],m=a[p.materialIndex],b=Math.max(p.start,f.start),M=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let x=b,A=M;x<A;x+=3){let w=x,T=x+1,E=x+2;s=Ra(this,m,e,n,c,d,h,w,T,E),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let p=g,m=v;p<m;p+=3){let b=p,M=p+1,x=p+2;s=Ra(this,a,e,n,c,d,h,b,M,x),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function bm(i,e,t,n,s,r,a,o){let l;if(e.side===Jt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Si,o),l===null)return null;Ea.copy(o),Ea.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ea);return c<t.near||c>t.far?null:{distance:c,point:Ea.clone(),object:i}}function Ra(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,wa),i.getVertexPosition(l,_a),i.getVertexPosition(c,Ta);let d=bm(i,e,t,n,wa,_a,Ta,Ou);if(d){let h=new O;qi.getBarycoord(Ou,wa,_a,Ta,h),s&&(d.uv=qi.getInterpolatedAttribute(s,o,l,c,h,new je)),r&&(d.uv1=qi.getInterpolatedAttribute(r,o,l,c,h,new je)),a&&(d.normal=qi.getInterpolatedAttribute(a,o,l,c,h,new O),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new O,materialIndex:0};qi.getNormal(wa,_a,Ta,u.normal),d.face=u,d.barycoord=h}return d}var Zi=class i extends ot{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],d=[],h=[],u=0,f=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Qe(c,3)),this.setAttribute("normal",new Qe(d,3)),this.setAttribute("uv",new Qe(h,2));function g(v,p,m,b,M,x,A,w,T,E,y){let S=x/T,R=A/E,C=x/2,D=A/2,N=w/2,V=T+1,F=E+1,H=0,U=0,$=new O;for(let Z=0;Z<F;Z++){let Y=Z*R-D;for(let ne=0;ne<V;ne++){let ie=ne*S-C;$[v]=ie*b,$[p]=Y*M,$[m]=N,c.push($.x,$.y,$.z),$[v]=0,$[p]=0,$[m]=w>0?1:-1,d.push($.x,$.y,$.z),h.push(ne/T),h.push(1-Z/E),H+=1}}for(let Z=0;Z<E;Z++)for(let Y=0;Y<T;Y++){let ne=u+Y+V*Z,ie=u+Y+V*(Z+1),ee=u+(Y+1)+V*(Z+1),de=u+(Y+1)+V*Z;l.push(ne,ie,de),l.push(ie,ee,de),U+=6}o.addGroup(f,U,y),f+=U,u+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ls(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function tn(i){let e={};for(let t=0;t<i.length;t++){let n=Ls(i[t]);for(let s in n)e[s]=n[s]}return e}function Mm(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Th(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:lt.workingColorSpace}var zf={clone:Ls,merge:tn},Sm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Mt=class extends Qn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Sm,this.fragmentShader=wm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ls(e.uniforms),this.uniformsGroups=Mm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Mo=class extends Bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new at,this.projectionMatrix=new at,this.projectionMatrixInverse=new at,this.coordinateSystem=Hn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Xi=new O,zu=new je,Bu=new je,zt=class extends Mo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=gr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ho*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return gr*2*Math.atan(Math.tan(ho*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Xi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Xi.x,Xi.y).multiplyScalar(-e/Xi.z),Xi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Xi.x,Xi.y).multiplyScalar(-e/Xi.z)}getViewSize(e,t){return this.getViewBounds(e,zu,Bu),t.subVectors(Bu,zu)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ho*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},lr=-90,hr=1,Wa=class extends Bt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new zt(lr,hr,e,t);s.layers=this.layers,this.add(s);let r=new zt(lr,hr,e,t);r.layers=this.layers,this.add(r);let a=new zt(lr,hr,e,t);a.layers=this.layers,this.add(a);let o=new zt(lr,hr,e,t);o.layers=this.layers,this.add(o);let l=new zt(lr,hr,e,t);l.layers=this.layers,this.add(l);let c=new zt(lr,hr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Hn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===mo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,d]=this.children,h=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),e.render(t,d),e.setRenderTarget(h,u,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},So=class extends en{constructor(e=[],t=Cs,n,s,r,a,o,l,c,d){super(e,t,n,s,r,a,o,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Xa=class extends un{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new So(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Zi(5,5,5),r=new Mt({name:"CubemapFromEquirect",uniforms:Ls(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Jt,blending:Ti});r.uniforms.tEquirect.value=t;let a=new $e(s,r),o=t.minFilter;return t.minFilter===$i&&(t.minFilter=on),new Wa(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Dt=class extends Bt{constructor(){super(),this.isGroup=!0,this.type="Group"}},_m={type:"move"},br=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Dt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Dt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Dt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let p=t.getJointPose(v,n),m=this._getHandJoint(c,v);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let d=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],u=d.position.distanceTo(h.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(_m)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Dt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},wo=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ze(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ss=class extends Bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fn,this.environmentIntensity=1,this.environmentRotation=new fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Mr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ka,this.updateRanges=[],this.version=0,this.uuid=bi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=bi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=bi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},sn=new O,ji=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix4(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyNormalMatrix(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.transformDirection(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Vn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=pt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Vn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Vn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Vn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Vn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array),s=pt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array),s=pt(s,this.array),r=pt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new ht(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var $n=class extends en{constructor(e=null,t=1,n=1,s,r,a,o,l,c=hn,d=hn,h,u){super(null,a,o,l,c,d,s,r,h,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ei=class extends ht{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ur=new at,ku=new at,Pa=[],Vu=new Kn,Tm=new at,ao=new $e,co=new Gn,_o=class extends $e{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ei(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Tm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Kn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ur),Vu.copy(e.boundingBox).applyMatrix4(ur),this.boundingBox.union(Vu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Gn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ur),co.copy(e.boundingSphere).applyMatrix4(ur),this.boundingSphere.union(co)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(ao.geometry=this.geometry,ao.material=this.material,ao.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),co.copy(this.boundingSphere),co.applyMatrix4(n),e.ray.intersectsSphere(co)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ur),ku.multiplyMatrices(n,ur),ao.matrixWorld=ku,ao.raycast(e,Pa);for(let a=0,o=Pa.length;a<o;a++){let l=Pa[a];l.instanceId=r,l.object=this,t.push(l)}Pa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ei(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new $n(new Float32Array(s*this.count),s,this.count,Ir,_n));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},jl=new O,Am=new O,Em=new Ze,jn=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=jl.subVectors(n,t).cross(Am.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(jl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Em.getNormalMatrix(e),s=this.coplanarPoint(jl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},vs=new Gn,Rm=new je(.5,.5),Ca=new O,Sr=class{constructor(e=new jn,t=new jn,n=new jn,s=new jn,r=new jn,a=new jn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Hn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],d=r[4],h=r[5],u=r[6],f=r[7],g=r[8],v=r[9],p=r[10],m=r[11],b=r[12],M=r[13],x=r[14],A=r[15];if(s[0].setComponents(c-a,f-d,m-g,A-b).normalize(),s[1].setComponents(c+a,f+d,m+g,A+b).normalize(),s[2].setComponents(c+o,f+h,m+v,A+M).normalize(),s[3].setComponents(c-o,f-h,m-v,A-M).normalize(),n)s[4].setComponents(l,u,p,x).normalize(),s[5].setComponents(c-l,f-u,m-p,A-x).normalize();else if(s[4].setComponents(c-l,f-u,m-p,A-x).normalize(),t===Hn)s[5].setComponents(c+l,f+u,m+p,A+x).normalize();else if(t===mo)s[5].setComponents(l,u,p,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),vs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),vs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(vs)}intersectsSprite(e){vs.center.set(0,0,0);let t=Rm.distanceTo(e.center);return vs.radius=.7071067811865476+t,vs.applyMatrix4(e.matrixWorld),this.intersectsSphere(vs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ca.x=s.normal.x>0?e.max.x:e.min.x,Ca.y=s.normal.y>0?e.max.y:e.min.y,Ca.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ca)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var wr=class extends Qn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ze(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Hu=new at,sh=new vo,Ia=new Gn,La=new O,_i=class extends Bt{constructor(e=new ot,t=new wr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ia.copy(n.boundingSphere),Ia.applyMatrix4(s),Ia.radius+=r,e.ray.intersectsSphere(Ia)===!1)return;Hu.copy(s).invert(),sh.copy(e.ray).applyMatrix4(Hu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,h=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=u,v=f;g<v;g++){let p=c.getX(g);La.fromBufferAttribute(h,p),Gu(La,p,l,s,e,t,this)}}else{let u=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let g=u,v=f;g<v;g++)La.fromBufferAttribute(h,g),Gu(La,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Gu(i,e,t,n,s,r,a){let o=sh.distanceSqToPoint(i);if(o<t){let l=new O;sh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var To=class extends en{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ao=class extends en{constructor(e,t,n=es,s,r,a,o=hn,l=hn,c,d=mr,h=1){if(d!==mr&&d!==Cr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:h};super(u,s,r,a,o,l,d,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new yr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Eo=class extends en{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var ti=class i extends ot{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let d=[],h=[],u=[],f=[],g=0,v=[],p=n/2,m=0;b(),a===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(d),this.setAttribute("position",new Qe(h,3)),this.setAttribute("normal",new Qe(u,3)),this.setAttribute("uv",new Qe(f,2));function b(){let x=new O,A=new O,w=0,T=(t-e)/n;for(let E=0;E<=r;E++){let y=[],S=E/r,R=S*(t-e)+e;for(let C=0;C<=s;C++){let D=C/s,N=D*l+o,V=Math.sin(N),F=Math.cos(N);A.x=R*V,A.y=-S*n+p,A.z=R*F,h.push(A.x,A.y,A.z),x.set(V,T,F).normalize(),u.push(x.x,x.y,x.z),f.push(D,1-S),y.push(g++)}v.push(y)}for(let E=0;E<s;E++)for(let y=0;y<r;y++){let S=v[y][E],R=v[y+1][E],C=v[y+1][E+1],D=v[y][E+1];(e>0||y!==0)&&(d.push(S,R,D),w+=3),(t>0||y!==r-1)&&(d.push(R,C,D),w+=3)}c.addGroup(m,w,0),m+=w}function M(x){let A=g,w=new je,T=new O,E=0,y=x===!0?e:t,S=x===!0?1:-1;for(let C=1;C<=s;C++)h.push(0,p*S,0),u.push(0,S,0),f.push(.5,.5),g++;let R=g;for(let C=0;C<=s;C++){let N=C/s*l+o,V=Math.cos(N),F=Math.sin(N);T.x=y*F,T.y=p*S,T.z=y*V,h.push(T.x,T.y,T.z),u.push(0,S,0),w.x=V*.5+.5,w.y=F*.5*S+.5,f.push(w.x,w.y),g++}for(let C=0;C<s;C++){let D=A+C,N=R+C;x===!0?d.push(N,N+1,D):d.push(N+1,N,D),E+=3}c.addGroup(m,E,x===!0?1:2),m+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ro=class i extends ti{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},qa=class i extends ot{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),d(),this.setAttribute("position",new Qe(r,3)),this.setAttribute("normal",new Qe(r.slice(),3)),this.setAttribute("uv",new Qe(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(b){let M=new O,x=new O,A=new O;for(let w=0;w<t.length;w+=3)f(t[w+0],M),f(t[w+1],x),f(t[w+2],A),l(M,x,A,b)}function l(b,M,x,A){let w=A+1,T=[];for(let E=0;E<=w;E++){T[E]=[];let y=b.clone().lerp(x,E/w),S=M.clone().lerp(x,E/w),R=w-E;for(let C=0;C<=R;C++)C===0&&E===w?T[E][C]=y:T[E][C]=y.clone().lerp(S,C/R)}for(let E=0;E<w;E++)for(let y=0;y<2*(w-E)-1;y++){let S=Math.floor(y/2);y%2===0?(u(T[E][S+1]),u(T[E+1][S]),u(T[E][S])):(u(T[E][S+1]),u(T[E+1][S+1]),u(T[E+1][S]))}}function c(b){let M=new O;for(let x=0;x<r.length;x+=3)M.x=r[x+0],M.y=r[x+1],M.z=r[x+2],M.normalize().multiplyScalar(b),r[x+0]=M.x,r[x+1]=M.y,r[x+2]=M.z}function d(){let b=new O;for(let M=0;M<r.length;M+=3){b.x=r[M+0],b.y=r[M+1],b.z=r[M+2];let x=p(b)/2/Math.PI+.5,A=m(b)/Math.PI+.5;a.push(x,1-A)}g(),h()}function h(){for(let b=0;b<a.length;b+=6){let M=a[b+0],x=a[b+2],A=a[b+4],w=Math.max(M,x,A),T=Math.min(M,x,A);w>.9&&T<.1&&(M<.2&&(a[b+0]+=1),x<.2&&(a[b+2]+=1),A<.2&&(a[b+4]+=1))}}function u(b){r.push(b.x,b.y,b.z)}function f(b,M){let x=b*3;M.x=e[x+0],M.y=e[x+1],M.z=e[x+2]}function g(){let b=new O,M=new O,x=new O,A=new O,w=new je,T=new je,E=new je;for(let y=0,S=0;y<r.length;y+=9,S+=6){b.set(r[y+0],r[y+1],r[y+2]),M.set(r[y+3],r[y+4],r[y+5]),x.set(r[y+6],r[y+7],r[y+8]),w.set(a[S+0],a[S+1]),T.set(a[S+2],a[S+3]),E.set(a[S+4],a[S+5]),A.copy(b).add(M).add(x).divideScalar(3);let R=p(A);v(w,S+0,b,R),v(T,S+2,M,R),v(E,S+4,x,R)}}function v(b,M,x,A){A<0&&b.x===1&&(a[M]=b.x-1),x.x===0&&x.z===0&&(a[M]=A/2/Math.PI+.5)}function p(b){return Math.atan2(b.z,-b.x)}function m(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var Ya=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let d=n[s],u=n[s+1]-d,f=(a-d)/u;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new je:new O);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new O,s=[],r=[],a=[],o=new O,l=new at;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new O)}r[0]=new O,a[0]=new O;let c=Number.MAX_VALUE,d=Math.abs(s[0].x),h=Math.abs(s[0].y),u=Math.abs(s[0].z);d<=c&&(c=d,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(nt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(nt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}};function Pm(i,e){let t=1-i;return t*t*t*e}function Cm(i,e){let t=1-i;return 3*t*t*i*e}function Im(i,e){return 3*(1-i)*i*i*e}function Lm(i,e){return i*i*i*e}function Kl(i,e,t,n,s){return Pm(i,e)+Cm(i,t)+Im(i,n)+Lm(i,s)}var Po=class extends Ya{constructor(e=new O,t=new O,n=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new O){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Kl(e,s.x,r.x,a.x,o.x),Kl(e,s.y,r.y,a.y,o.y),Kl(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}};var _r=class i extends qa{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var dn=class i extends ot{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,d=l+1,h=e/o,u=t/l,f=[],g=[],v=[],p=[];for(let m=0;m<d;m++){let b=m*u-a;for(let M=0;M<c;M++){let x=M*h-r;g.push(x,-b,0),v.push(0,0,1),p.push(M/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let b=0;b<o;b++){let M=b+c*m,x=b+c*(m+1),A=b+1+c*(m+1),w=b+1+c*m;f.push(M,x,w),f.push(x,A,w)}this.setIndex(f),this.setAttribute("position",new Qe(g,3)),this.setAttribute("normal",new Qe(v,3)),this.setAttribute("uv",new Qe(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Co=class i extends ot{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],d=[],h=e,u=(t-e)/s,f=new O,g=new je;for(let v=0;v<=s;v++){for(let p=0;p<=n;p++){let m=r+p/n*a;f.x=h*Math.cos(m),f.y=h*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,d.push(g.x,g.y)}h+=u}for(let v=0;v<s;v++){let p=v*(n+1);for(let m=0;m<n;m++){let b=m+p,M=b,x=b+n+1,A=b+n+2,w=b+1;o.push(M,x,w),o.push(x,A,w)}}this.setIndex(o),this.setAttribute("position",new Qe(l,3)),this.setAttribute("normal",new Qe(c,3)),this.setAttribute("uv",new Qe(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var ws=class i extends ot{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,d=[],h=new O,u=new O,f=[],g=[],v=[],p=[];for(let m=0;m<=n;m++){let b=[],M=m/n,x=0;m===0&&a===0?x=.5/t:m===n&&l===Math.PI&&(x=-.5/t);for(let A=0;A<=t;A++){let w=A/t;h.x=-e*Math.cos(s+w*r)*Math.sin(a+M*o),h.y=e*Math.cos(a+M*o),h.z=e*Math.sin(s+w*r)*Math.sin(a+M*o),g.push(h.x,h.y,h.z),u.copy(h).normalize(),v.push(u.x,u.y,u.z),p.push(w+x,1-M),b.push(c++)}d.push(b)}for(let m=0;m<n;m++)for(let b=0;b<t;b++){let M=d[m][b+1],x=d[m][b],A=d[m+1][b],w=d[m+1][b+1];(m!==0||a>0)&&f.push(M,x,w),(m!==n-1||l<Math.PI)&&f.push(x,A,w)}this.setIndex(f),this.setAttribute("position",new Qe(g,3)),this.setAttribute("normal",new Qe(v,3)),this.setAttribute("uv",new Qe(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Io=class extends Qn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qc,this.normalScale=new je(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var _s=class extends Qn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qc,this.normalScale=new je(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=pc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ja=class extends Qn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Tf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Za=class extends Qn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Da(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Dm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ts=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ja=class extends Ts{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:eh,endingEnd:eh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case th:r=e,o=2*t-n;break;case nh:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case th:a=e,l=2*n-t;break;case nh:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,d=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*d,this._offsetNext=a*d}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,d=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),v=g*g,p=v*g,m=-u*p+2*u*v-u*g,b=(1+u)*p+(-1.5-2*u)*v+(-.5+u)*g+1,M=(-1-f)*p+(1.5+f)*v+.5*g,x=f*p-f*v;for(let A=0;A!==o;++A)r[A]=m*a[d+A]+b*a[c+A]+M*a[l+A]+x*a[h+A];return r}},Ka=class extends Ts{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,d=(n-t)/(s-t),h=1-d;for(let u=0;u!==o;++u)r[u]=a[c+u]*h+a[l+u]*d;return r}},Qa=class extends Ts{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Sn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Da(t,this.TimeBufferType),this.values=Da(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Da(e.times,Array),values:Da(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Qa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ka(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ja(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case fo:t=this.InterpolantFactoryMethodDiscrete;break;case Ba:t=this.InterpolantFactoryMethodLinear;break;case Ua:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fo;case this.InterpolantFactoryMethodLinear:return Ba;case this.InterpolantFactoryMethodSmooth:return Ua}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Dm(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ua,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],d=e[o+1];if(c!==d&&(o!==1||c!==e[0]))if(s)l=!0;else{let h=o*n,u=h-n,f=h+n;for(let g=0;g!==n;++g){let v=t[h+g];if(v!==t[u+g]||v!==t[f+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*n,u=a*n;for(let f=0;f!==n;++f)t[u+f]=t[h+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Sn.prototype.ValueTypeName="";Sn.prototype.TimeBufferType=Float32Array;Sn.prototype.ValueBufferType=Float32Array;Sn.prototype.DefaultInterpolation=Ba;var Ki=class extends Sn{constructor(e,t,n){super(e,t,n)}};Ki.prototype.ValueTypeName="bool";Ki.prototype.ValueBufferType=Array;Ki.prototype.DefaultInterpolation=fo;Ki.prototype.InterpolantFactoryMethodLinear=void 0;Ki.prototype.InterpolantFactoryMethodSmooth=void 0;var $a=class extends Sn{constructor(e,t,n,s){super(e,t,n,s)}};$a.prototype.ValueTypeName="color";var ec=class extends Sn{constructor(e,t,n,s){super(e,t,n,s)}};ec.prototype.ValueTypeName="number";var tc=class extends Ts{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let d=c+o;c!==d;c+=4)Ut.slerpFlat(r,0,a,c-o,a,c,l);return r}},Lo=class extends Sn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new tc(this.times,this.values,this.getValueSize(),e)}};Lo.prototype.ValueTypeName="quaternion";Lo.prototype.InterpolantFactoryMethodSmooth=void 0;var Qi=class extends Sn{constructor(e,t,n){super(e,t,n)}};Qi.prototype.ValueTypeName="string";Qi.prototype.ValueBufferType=Array;Qi.prototype.DefaultInterpolation=fo;Qi.prototype.InterpolantFactoryMethodLinear=void 0;Qi.prototype.InterpolantFactoryMethodSmooth=void 0;var nc=class extends Sn{constructor(e,t,n,s){super(e,t,n,s)}};nc.prototype.ValueTypeName="vector";var Na={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},ic=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(d){o++,r===!1&&s.onStart!==void 0&&s.onStart(d,a,o),r=!0},this.itemEnd=function(d){a++,s.onProgress!==void 0&&s.onProgress(d,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,h){return c.push(d,h),this},this.removeHandler=function(d){let h=c.indexOf(d);return h!==-1&&c.splice(h,2),this},this.getHandler=function(d){for(let h=0,u=c.length;h<u;h+=2){let f=c[h],g=c[h+1];if(f.global&&(f.lastIndex=0),f.test(d))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Bf=new ic,Tr=class{constructor(e){this.manager=e!==void 0?e:Bf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Tr.DEFAULT_MATERIAL_NAME="__DEFAULT";var fr=new WeakMap,sc=class extends Tr{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Na.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let h=fr.get(a);h===void 0&&(h=[],fr.set(a,h)),h.push({onLoad:t,onError:s})}return a}let o=vr("img");function l(){d(),t&&t(this);let h=fr.get(this)||[];for(let u=0;u<h.length;u++){let f=h[u];f.onLoad&&f.onLoad(this)}fr.delete(this),r.manager.itemEnd(e)}function c(h){d(),s&&s(h),Na.remove(`image:${e}`);let u=fr.get(this)||[];for(let f=0;f<u.length;f++){let g=u[f];g.onError&&g.onError(h)}fr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function d(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Na.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}};var Do=class extends Tr{constructor(e){super(e)}load(e,t,n,s){let r=new en,a=new sc(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Ar=class extends Bt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ze(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Uo=class extends Ar{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ze(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Ql=new at,Wu=new O,Xu=new O,rc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new je(512,512),this.mapType=wn,this.map=null,this.mapPass=null,this.matrix=new at,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Sr,this._frameExtents=new je(1,1),this._viewportCount=1,this._viewports=[new tt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Wu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Wu),Xu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Xu),t.updateMatrixWorld(),Ql.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ql,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ql)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var qu=new at,lo=new O,$l=new O,rh=class extends rc{constructor(){super(new zt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new je(4,2),this._viewportCount=6,this._viewports=[new tt(2,1,1,1),new tt(0,1,1,1),new tt(3,1,1,1),new tt(1,1,1,1),new tt(3,0,1,1),new tt(1,0,1,1)],this._cubeDirections=[new O(1,0,0),new O(-1,0,0),new O(0,0,1),new O(0,0,-1),new O(0,1,0),new O(0,-1,0)],this._cubeUps=[new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,0,1),new O(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),lo.setFromMatrixPosition(e.matrixWorld),n.position.copy(lo),$l.copy(n.position),$l.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt($l),n.updateMatrixWorld(),s.makeTranslation(-lo.x,-lo.y,-lo.z),qu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(qu,n.coordinateSystem,n.reversedDepth)}},As=class extends Ar{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new rh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Es=class extends Mo{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},oh=class extends rc{constructor(){super(new Es(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Er=class extends Ar{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.target=new Bt,this.shadow=new oh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Rs=class extends ot{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var oc=class extends zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Ah="\\[\\]\\.:\\/",Um=new RegExp("["+Ah+"]","g"),Eh="[^"+Ah+"]",Nm="[^"+Ah.replace("\\.","")+"]",Fm=/((?:WC+[\/:])*)/.source.replace("WC",Eh),Om=/(WCOD+)?/.source.replace("WCOD",Nm),zm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Eh),Bm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Eh),km=new RegExp("^"+Fm+Om+zm+Bm+"$"),Vm=["material","materials","bones","map"],ah=class{constructor(e,t,n){let s=n||wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},wt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Um,"")}static parseTrackName(e){let t=km.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Vm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===c){c=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};wt.Composite=ah;wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};wt.prototype.GetterByBindingType=[wt.prototype._getValue_direct,wt.prototype._getValue_array,wt.prototype._getValue_arrayElement,wt.prototype._getValue_toArray];wt.prototype.SetterByBindingTypeAndVersioning=[[wt.prototype._setValue_direct,wt.prototype._setValue_direct_setNeedsUpdate,wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_array,wt.prototype._setValue_array_setNeedsUpdate,wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_arrayElement,wt.prototype._setValue_arrayElement_setNeedsUpdate,wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_fromArray,wt.prototype._setValue_fromArray_setNeedsUpdate,wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ly=new Float32Array(1);var No=class extends Mr{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}};function Rh(i,e,t,n){let s=Hm(n);switch(t){case xh:return i*e;case Ir:return i*e/s.components*s.byteLength;case Mc:return i*e/s.components*s.byteLength;case bh:return i*e*2/s.components*s.byteLength;case Sc:return i*e*2/s.components*s.byteLength;case yh:return i*e*3/s.components*s.byteLength;case pn:return i*e*4/s.components*s.byteLength;case wc:return i*e*4/s.components*s.byteLength;case zo:case Bo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ko:case Vo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Tc:case Ec:return Math.max(i,16)*Math.max(e,8)/4;case _c:case Ac:return Math.max(i,8)*Math.max(e,8)/2;case Rc:case Pc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Cc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ic:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Lc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Dc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Uc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Nc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Fc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Oc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case zc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Bc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case kc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Vc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Hc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Gc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Wc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Xc:case qc:case Yc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Jc:case Zc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case jc:case Kc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Hm(i){switch(i){case wn:case ph:return{byteLength:1,components:1};case Rr:case mh:case ts:return{byteLength:2,components:1};case yc:case bc:return{byteLength:2,components:4};case es:case xc:case _n:return{byteLength:4,components:1};case gh:case vh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function ld(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Wm(i){let e=new WeakMap;function t(o,l){let c=o.array,d=o.usage,h=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,d),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,c){let d=l.array,h=l.updateRanges;if(i.bindBuffer(c,o),h.length===0)i.bufferSubData(c,0,d);else{h.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<h.length;f++){let g=h[u],v=h[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++u,h[u]=v)}h.length=u+1;for(let f=0,g=h.length;f<g;f++){let v=h[f];i.bufferSubData(c,v.start*d.BYTES_PER_ELEMENT,d,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Xm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qm=`#ifdef USE_ALPHAHASH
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
#endif`,Ym=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Jm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,jm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Km=`#ifdef USE_AOMAP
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
#endif`,Qm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$m=`#ifdef USE_BATCHING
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
#endif`,eg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,tg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ng=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ig=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,sg=`#ifdef USE_IRIDESCENCE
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
#endif`,rg=`#ifdef USE_BUMPMAP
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
#endif`,og=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ag=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,cg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,lg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,hg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ug=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,fg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,dg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,pg=`#define PI 3.141592653589793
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
} // validated`,mg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,gg=`vec3 transformedNormal = objectNormal;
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
#endif`,vg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,xg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,yg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,bg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Mg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Sg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,wg=`#ifdef USE_ENVMAP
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
#endif`,_g=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Tg=`#ifdef USE_ENVMAP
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
#endif`,Ag=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Eg=`#ifdef USE_ENVMAP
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
#endif`,Rg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Pg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Cg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ig=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Lg=`#ifdef USE_GRADIENTMAP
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
}`,Dg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ug=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ng=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Fg=`uniform bool receiveShadow;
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
#endif`,Og=`#ifdef USE_ENVMAP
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
#endif`,zg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Bg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,kg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Vg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Hg=`PhysicalMaterial material;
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
#endif`,Gg=`struct PhysicalMaterial {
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
}`,Wg=`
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
#endif`,Xg=`#if defined( RE_IndirectDiffuse )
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
#endif`,qg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Yg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Jg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Kg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Qg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$g=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,e0=`#if defined( USE_POINTS_UV )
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
#endif`,t0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,n0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,i0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,s0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,r0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,o0=`#ifdef USE_MORPHTARGETS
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
#endif`,a0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,c0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,l0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,h0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,u0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,f0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,d0=`#ifdef USE_NORMALMAP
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
#endif`,p0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,m0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,g0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,v0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,x0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,y0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,b0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,M0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,S0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,w0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,T0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,A0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,E0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,R0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,P0=`float getShadowMask() {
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
}`,C0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,I0=`#ifdef USE_SKINNING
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
#endif`,L0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,D0=`#ifdef USE_SKINNING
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
#endif`,U0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,N0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,F0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,O0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,z0=`#ifdef USE_TRANSMISSION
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
#endif`,B0=`#ifdef USE_TRANSMISSION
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
#endif`,k0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,V0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,H0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,G0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,W0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,X0=`uniform sampler2D t2D;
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
}`,q0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Y0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,J0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Z0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,j0=`#include <common>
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
}`,K0=`#if DEPTH_PACKING == 3200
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
}`,Q0=`#define DISTANCE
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
}`,$0=`#define DISTANCE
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
}`,ev=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,tv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nv=`uniform float scale;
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
}`,iv=`uniform vec3 diffuse;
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
}`,sv=`#include <common>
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
}`,rv=`uniform vec3 diffuse;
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
}`,ov=`#define LAMBERT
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
}`,av=`#define LAMBERT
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
}`,cv=`#define MATCAP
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
}`,lv=`#define MATCAP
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
}`,hv=`#define NORMAL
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
}`,uv=`#define NORMAL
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
}`,fv=`#define PHONG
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
}`,dv=`#define PHONG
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
}`,pv=`#define STANDARD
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
}`,mv=`#define STANDARD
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
}`,gv=`#define TOON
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
}`,vv=`#define TOON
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
}`,xv=`uniform float size;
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
}`,yv=`uniform vec3 diffuse;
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
}`,bv=`#include <common>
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
}`,Mv=`uniform vec3 color;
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
}`,Sv=`uniform float rotation;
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
}`,wv=`uniform vec3 diffuse;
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
}`,et={alphahash_fragment:Xm,alphahash_pars_fragment:qm,alphamap_fragment:Ym,alphamap_pars_fragment:Jm,alphatest_fragment:Zm,alphatest_pars_fragment:jm,aomap_fragment:Km,aomap_pars_fragment:Qm,batching_pars_vertex:$m,batching_vertex:eg,begin_vertex:tg,beginnormal_vertex:ng,bsdfs:ig,iridescence_fragment:sg,bumpmap_pars_fragment:rg,clipping_planes_fragment:og,clipping_planes_pars_fragment:ag,clipping_planes_pars_vertex:cg,clipping_planes_vertex:lg,color_fragment:hg,color_pars_fragment:ug,color_pars_vertex:fg,color_vertex:dg,common:pg,cube_uv_reflection_fragment:mg,defaultnormal_vertex:gg,displacementmap_pars_vertex:vg,displacementmap_vertex:xg,emissivemap_fragment:yg,emissivemap_pars_fragment:bg,colorspace_fragment:Mg,colorspace_pars_fragment:Sg,envmap_fragment:wg,envmap_common_pars_fragment:_g,envmap_pars_fragment:Tg,envmap_pars_vertex:Ag,envmap_physical_pars_fragment:Og,envmap_vertex:Eg,fog_vertex:Rg,fog_pars_vertex:Pg,fog_fragment:Cg,fog_pars_fragment:Ig,gradientmap_pars_fragment:Lg,lightmap_pars_fragment:Dg,lights_lambert_fragment:Ug,lights_lambert_pars_fragment:Ng,lights_pars_begin:Fg,lights_toon_fragment:zg,lights_toon_pars_fragment:Bg,lights_phong_fragment:kg,lights_phong_pars_fragment:Vg,lights_physical_fragment:Hg,lights_physical_pars_fragment:Gg,lights_fragment_begin:Wg,lights_fragment_maps:Xg,lights_fragment_end:qg,logdepthbuf_fragment:Yg,logdepthbuf_pars_fragment:Jg,logdepthbuf_pars_vertex:Zg,logdepthbuf_vertex:jg,map_fragment:Kg,map_pars_fragment:Qg,map_particle_fragment:$g,map_particle_pars_fragment:e0,metalnessmap_fragment:t0,metalnessmap_pars_fragment:n0,morphinstance_vertex:i0,morphcolor_vertex:s0,morphnormal_vertex:r0,morphtarget_pars_vertex:o0,morphtarget_vertex:a0,normal_fragment_begin:c0,normal_fragment_maps:l0,normal_pars_fragment:h0,normal_pars_vertex:u0,normal_vertex:f0,normalmap_pars_fragment:d0,clearcoat_normal_fragment_begin:p0,clearcoat_normal_fragment_maps:m0,clearcoat_pars_fragment:g0,iridescence_pars_fragment:v0,opaque_fragment:x0,packing:y0,premultiplied_alpha_fragment:b0,project_vertex:M0,dithering_fragment:S0,dithering_pars_fragment:w0,roughnessmap_fragment:_0,roughnessmap_pars_fragment:T0,shadowmap_pars_fragment:A0,shadowmap_pars_vertex:E0,shadowmap_vertex:R0,shadowmask_pars_fragment:P0,skinbase_vertex:C0,skinning_pars_vertex:I0,skinning_vertex:L0,skinnormal_vertex:D0,specularmap_fragment:U0,specularmap_pars_fragment:N0,tonemapping_fragment:F0,tonemapping_pars_fragment:O0,transmission_fragment:z0,transmission_pars_fragment:B0,uv_pars_fragment:k0,uv_pars_vertex:V0,uv_vertex:H0,worldpos_vertex:G0,background_vert:W0,background_frag:X0,backgroundCube_vert:q0,backgroundCube_frag:Y0,cube_vert:J0,cube_frag:Z0,depth_vert:j0,depth_frag:K0,distanceRGBA_vert:Q0,distanceRGBA_frag:$0,equirect_vert:ev,equirect_frag:tv,linedashed_vert:nv,linedashed_frag:iv,meshbasic_vert:sv,meshbasic_frag:rv,meshlambert_vert:ov,meshlambert_frag:av,meshmatcap_vert:cv,meshmatcap_frag:lv,meshnormal_vert:hv,meshnormal_frag:uv,meshphong_vert:fv,meshphong_frag:dv,meshphysical_vert:pv,meshphysical_frag:mv,meshtoon_vert:gv,meshtoon_frag:vv,points_vert:xv,points_frag:yv,shadow_vert:bv,shadow_frag:Mv,sprite_vert:Sv,sprite_frag:wv},Se={common:{diffuse:{value:new ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new je(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new ze(16777215)},opacity:{value:1},center:{value:new je(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},ii={basic:{uniforms:tn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:tn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new ze(0)}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:tn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new ze(0)},specular:{value:new ze(1118481)},shininess:{value:30}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:tn([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:tn([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new ze(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:tn([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:tn([Se.points,Se.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:tn([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:tn([Se.common,Se.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:tn([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:tn([Se.sprite,Se.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distanceRGBA:{uniforms:tn([Se.common,Se.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distanceRGBA_vert,fragmentShader:et.distanceRGBA_frag},shadow:{uniforms:tn([Se.lights,Se.fog,{color:{value:new ze(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};ii.physical={uniforms:tn([ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new je(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new je},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new ze(0)},specularColor:{value:new ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new je},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};var $c={r:0,b:0,g:0},Ds=new fn,_v=new at;function Tv(i,e,t,n,s,r,a){let o=new ze(0),l=r===!0?0:1,c,d,h=null,u=0,f=null;function g(M){let x=M.isScene===!0?M.background:null;return x&&x.isTexture&&(x=(M.backgroundBlurriness>0?t:e).get(x)),x}function v(M){let x=!1,A=g(M);A===null?m(o,l):A&&A.isColor&&(m(A,1),x=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(M,x){let A=g(x);A&&(A.isCubeTexture||A.mapping===Fo)?(d===void 0&&(d=new $e(new Zi(1,1,1),new Mt({name:"BackgroundCubeMaterial",uniforms:Ls(ii.backgroundCube.uniforms),vertexShader:ii.backgroundCube.vertexShader,fragmentShader:ii.backgroundCube.fragmentShader,side:Jt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(w,T,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(d)),Ds.copy(x.backgroundRotation),Ds.x*=-1,Ds.y*=-1,Ds.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(Ds.y*=-1,Ds.z*=-1),d.material.uniforms.envMap.value=A,d.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(_v.makeRotationFromEuler(Ds)),d.material.toneMapped=lt.getTransfer(A.colorSpace)!==mt,(h!==A||u!==A.version||f!==i.toneMapping)&&(d.material.needsUpdate=!0,h=A,u=A.version,f=i.toneMapping),d.layers.enableAll(),M.unshift(d,d.geometry,d.material,0,0,null)):A&&A.isTexture&&(c===void 0&&(c=new $e(new dn(2,2),new Mt({name:"BackgroundMaterial",uniforms:Ls(ii.background.uniforms),vertexShader:ii.background.vertexShader,fragmentShader:ii.background.fragmentShader,side:Si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=A,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=lt.getTransfer(A.colorSpace)!==mt,A.matrixAutoUpdate===!0&&A.updateMatrix(),c.material.uniforms.uvTransform.value.copy(A.matrix),(h!==A||u!==A.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=A,u=A.version,f=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function m(M,x){M.getRGB($c,Th(i)),n.buffers.color.setClear($c.r,$c.g,$c.b,x,a)}function b(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,x=1){o.set(M),l=x,m(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,m(o,l)},render:v,addToRenderList:p,dispose:b}}function Av(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(S,R,C,D,N){let V=!1,F=h(D,C,R);r!==F&&(r=F,c(r.object)),V=f(S,D,C,N),V&&g(S,D,C,N),N!==null&&e.update(N,i.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,x(S,R,C,D),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function l(){return i.createVertexArray()}function c(S){return i.bindVertexArray(S)}function d(S){return i.deleteVertexArray(S)}function h(S,R,C){let D=C.wireframe===!0,N=n[S.id];N===void 0&&(N={},n[S.id]=N);let V=N[R.id];V===void 0&&(V={},N[R.id]=V);let F=V[D];return F===void 0&&(F=u(l()),V[D]=F),F}function u(S){let R=[],C=[],D=[];for(let N=0;N<t;N++)R[N]=0,C[N]=0,D[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:C,attributeDivisors:D,object:S,attributes:{},index:null}}function f(S,R,C,D){let N=r.attributes,V=R.attributes,F=0,H=C.getAttributes();for(let U in H)if(H[U].location>=0){let Z=N[U],Y=V[U];if(Y===void 0&&(U==="instanceMatrix"&&S.instanceMatrix&&(Y=S.instanceMatrix),U==="instanceColor"&&S.instanceColor&&(Y=S.instanceColor)),Z===void 0||Z.attribute!==Y||Y&&Z.data!==Y.data)return!0;F++}return r.attributesNum!==F||r.index!==D}function g(S,R,C,D){let N={},V=R.attributes,F=0,H=C.getAttributes();for(let U in H)if(H[U].location>=0){let Z=V[U];Z===void 0&&(U==="instanceMatrix"&&S.instanceMatrix&&(Z=S.instanceMatrix),U==="instanceColor"&&S.instanceColor&&(Z=S.instanceColor));let Y={};Y.attribute=Z,Z&&Z.data&&(Y.data=Z.data),N[U]=Y,F++}r.attributes=N,r.attributesNum=F,r.index=D}function v(){let S=r.newAttributes;for(let R=0,C=S.length;R<C;R++)S[R]=0}function p(S){m(S,0)}function m(S,R){let C=r.newAttributes,D=r.enabledAttributes,N=r.attributeDivisors;C[S]=1,D[S]===0&&(i.enableVertexAttribArray(S),D[S]=1),N[S]!==R&&(i.vertexAttribDivisor(S,R),N[S]=R)}function b(){let S=r.newAttributes,R=r.enabledAttributes;for(let C=0,D=R.length;C<D;C++)R[C]!==S[C]&&(i.disableVertexAttribArray(C),R[C]=0)}function M(S,R,C,D,N,V,F){F===!0?i.vertexAttribIPointer(S,R,C,N,V):i.vertexAttribPointer(S,R,C,D,N,V)}function x(S,R,C,D){v();let N=D.attributes,V=C.getAttributes(),F=R.defaultAttributeValues;for(let H in V){let U=V[H];if(U.location>=0){let $=N[H];if($===void 0&&(H==="instanceMatrix"&&S.instanceMatrix&&($=S.instanceMatrix),H==="instanceColor"&&S.instanceColor&&($=S.instanceColor)),$!==void 0){let Z=$.normalized,Y=$.itemSize,ne=e.get($);if(ne===void 0)continue;let ie=ne.buffer,ee=ne.type,de=ne.bytesPerElement,z=ee===i.INT||ee===i.UNSIGNED_INT||$.gpuType===xc;if($.isInterleavedBufferAttribute){let G=$.data,se=G.stride,ae=$.offset;if(G.isInstancedInterleavedBuffer){for(let re=0;re<U.locationSize;re++)m(U.location+re,G.meshPerAttribute);S.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let re=0;re<U.locationSize;re++)p(U.location+re);i.bindBuffer(i.ARRAY_BUFFER,ie);for(let re=0;re<U.locationSize;re++)M(U.location+re,Y/U.locationSize,ee,Z,se*de,(ae+Y/U.locationSize*re)*de,z)}else{if($.isInstancedBufferAttribute){for(let G=0;G<U.locationSize;G++)m(U.location+G,$.meshPerAttribute);S.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let G=0;G<U.locationSize;G++)p(U.location+G);i.bindBuffer(i.ARRAY_BUFFER,ie);for(let G=0;G<U.locationSize;G++)M(U.location+G,Y/U.locationSize,ee,Z,Y*de,Y/U.locationSize*G*de,z)}}else if(F!==void 0){let Z=F[H];if(Z!==void 0)switch(Z.length){case 2:i.vertexAttrib2fv(U.location,Z);break;case 3:i.vertexAttrib3fv(U.location,Z);break;case 4:i.vertexAttrib4fv(U.location,Z);break;default:i.vertexAttrib1fv(U.location,Z)}}}}b()}function A(){E();for(let S in n){let R=n[S];for(let C in R){let D=R[C];for(let N in D)d(D[N].object),delete D[N];delete R[C]}delete n[S]}}function w(S){if(n[S.id]===void 0)return;let R=n[S.id];for(let C in R){let D=R[C];for(let N in D)d(D[N].object),delete D[N];delete R[C]}delete n[S.id]}function T(S){for(let R in n){let C=n[R];if(C[S.id]===void 0)continue;let D=C[S.id];for(let N in D)d(D[N].object),delete D[N];delete C[S.id]}}function E(){y(),a=!0,r!==s&&(r=s,c(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:E,resetDefaultState:y,dispose:A,releaseStatesOfGeometry:w,releaseStatesOfProgram:T,initAttributes:v,enableAttribute:p,disableUnusedAttributes:b}}function Ev(i,e,t){let n;function s(c){n=c}function r(c,d){i.drawArrays(n,c,d),t.update(d,n,1)}function a(c,d,h){h!==0&&(i.drawArraysInstanced(n,c,d,h),t.update(d,n,h))}function o(c,d,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,d,0,h);let f=0;for(let g=0;g<h;g++)f+=d[g];t.update(f,n,1)}function l(c,d,h,u){if(h===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)a(c[g],d[g],u[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,d,0,u,0,h);let g=0;for(let v=0;v<h;v++)g+=d[v]*u[v];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Rv(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(T){return!(T!==pn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){let E=T===ts&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==wn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==_n&&!E)}function l(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",d=l(c);d!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);let h=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:b,maxVaryings:M,maxFragmentUniforms:x,vertexTextures:A,maxSamples:w}}function Pv(i){let e=this,t=null,n=0,s=!1,r=!1,a=new jn,o=new Ze,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let f=h.length!==0||u||n!==0||s;return s=u,n=h.length,f},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){t=d(h,u,0)},this.setState=function(h,u,f){let g=h.clippingPlanes,v=h.clipIntersection,p=h.clipShadows,m=i.get(h);if(!s||g===null||g.length===0||r&&!p)r?d(null):c();else{let b=r?0:n,M=b*4,x=m.clippingState||null;l.value=x,x=d(g,u,M,f);for(let A=0;A!==M;++A)x[A]=t[A];m.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(h,u,f,g){let v=h!==null?h.length:0,p=null;if(v!==0){if(p=l.value,g!==!0||p===null){let m=f+v*4,b=u.matrixWorldInverse;o.getNormalMatrix(b),(p===null||p.length<m)&&(p=new Float32Array(m));for(let M=0,x=f;M!==v;++M,x+=4)a.copy(h[M]).applyMatrix4(b,o),a.normal.toArray(p,x),p[x+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}function Cv(i){let e=new WeakMap;function t(a,o){return o===mc?a.mapping=Cs:o===gc&&(a.mapping=Is),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===mc||o===gc)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Xa(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Dr=4,kf=[.125,.215,.35,.446,.526,.582],Fs=20,Ph=new Es,Vf=new ze,Ch=null,Ih=0,Lh=0,Dh=!1,Ns=(1+Math.sqrt(5))/2,Lr=1/Ns,Hf=[new O(-Ns,Lr,0),new O(Ns,Lr,0),new O(-Lr,0,Ns),new O(Lr,0,Ns),new O(0,Ns,-Lr),new O(0,Ns,Lr),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],Iv=new O,nl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Iv}=r;Ch=this._renderer.getRenderTarget(),Ih=this._renderer.getActiveCubeFace(),Lh=this._renderer.getActiveMipmapLevel(),Dh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ch,Ih,Lh),this._renderer.xr.enabled=Dh,e.scissorTest=!1,el(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Cs||e.mapping===Is?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ch=this._renderer.getRenderTarget(),Ih=this._renderer.getActiveCubeFace(),Lh=this._renderer.getActiveMipmapLevel(),Dh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:on,minFilter:on,generateMipmaps:!1,type:ts,format:pn,colorSpace:Ms,depthBuffer:!1},s=Gf(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Gf(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Lv(r)),this._blurMaterial=Dv(r,e,t)}return s}_compileMaterial(e){let t=new $e(this._lodPlanes[0],e);this._renderer.compile(t,Ph)}_sceneToCubeUV(e,t,n,s,r){let l=new zt(90,1,t,n),c=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Vf),h.toneMapping=Ai,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let v=new Xt({name:"PMREM.Background",side:Jt,depthWrite:!1,depthTest:!1}),p=new $e(new Zi,v),m=!1,b=e.background;b?b.isColor&&(v.color.copy(b),e.background=null,m=!0):(v.color.copy(Vf),m=!0);for(let M=0;M<6;M++){let x=M%3;x===0?(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+d[M],r.y,r.z)):x===1?(l.up.set(0,0,c[M]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+d[M],r.z)):(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+d[M]));let A=this._cubeSize;el(s,x*A,M>2?A:0,A,A),h.setRenderTarget(s),m&&h.render(p,l),h.render(e,l)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=f,h.autoClear=u,e.background=b}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Cs||e.mapping===Is;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Wf());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new $e(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;el(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Ph)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Hf[(s-r-1)%Hf.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let d=3,h=new $e(this._lodPlanes[s],c),u=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Fs-1),v=r/g,p=isFinite(r)?1+Math.floor(d*v):Fs;p>Fs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Fs}`);let m=[],b=0;for(let T=0;T<Fs;++T){let E=T/v,y=Math.exp(-E*E/2);m.push(y),T===0?b+=y:T<p&&(b+=2*y)}for(let T=0;T<m.length;T++)m[T]=m[T]/b;u.envMap.value=e.texture,u.samples.value=p,u.weights.value=m,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:M}=this;u.dTheta.value=g,u.mipInt.value=M-n;let x=this._sizeLods[s],A=3*x*(s>M-Dr?s-M+Dr:0),w=4*(this._cubeSize-x);el(t,A,w,3*x,2*x),l.setRenderTarget(t),l.render(h,Ph)}};function Lv(i){let e=[],t=[],n=[],s=i,r=i-Dr+1+kf.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>i-Dr?l=kf[a-i+Dr-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),d=-c,h=1+c,u=[d,d,h,d,h,h,d,d,h,h,d,h],f=6,g=6,v=3,p=2,m=1,b=new Float32Array(v*g*f),M=new Float32Array(p*g*f),x=new Float32Array(m*g*f);for(let w=0;w<f;w++){let T=w%3*2/3-1,E=w>2?0:-1,y=[T,E,0,T+2/3,E,0,T+2/3,E+1,0,T,E,0,T+2/3,E+1,0,T,E+1,0];b.set(y,v*g*w),M.set(u,p*g*w);let S=[w,w,w,w,w,w];x.set(S,m*g*w)}let A=new ot;A.setAttribute("position",new ht(b,v)),A.setAttribute("uv",new ht(M,p)),A.setAttribute("faceIndex",new ht(x,m)),e.push(A),s>Dr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Gf(i,e,t){let n=new un(i,e,t);return n.texture.mapping=Fo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function el(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Dv(i,e,t){let n=new Float32Array(Fs),s=new O(0,1,0);return new Mt({name:"SphericalGaussianBlur",defines:{n:Fs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Gh(),fragmentShader:`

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
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function Wf(){return new Mt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Gh(),fragmentShader:`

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
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function Xf(){return new Mt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Gh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function Gh(){return`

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
	`}function Uv(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===mc||l===gc,d=l===Cs||l===Is;if(c||d){let h=e.get(o),u=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return t===null&&(t=new nl(i)),h=c?t.fromEquirectangular(o,h):t.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{let f=o.image;return c&&f&&f.height>0||d&&f&&s(f)?(t===null&&(t=new nl(i)),h=c?t.fromEquirectangular(o):t.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",r),h.texture):null}}}return o}function s(o){let l=0,c=6;for(let d=0;d<c;d++)o[d]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Nv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&xr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Fv(i,e,t,n){let s={},r=new WeakMap;function a(h){let u=h.target;u.index!==null&&e.remove(u.index);for(let g in u.attributes)e.remove(u.attributes[g]);u.removeEventListener("dispose",a),delete s[u.id];let f=r.get(u);f&&(e.remove(f),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(h,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,t.memory.geometries++),u}function l(h){let u=h.attributes;for(let f in u)e.update(u[f],i.ARRAY_BUFFER)}function c(h){let u=[],f=h.index,g=h.attributes.position,v=0;if(f!==null){let b=f.array;v=f.version;for(let M=0,x=b.length;M<x;M+=3){let A=b[M+0],w=b[M+1],T=b[M+2];u.push(A,w,w,T,T,A)}}else if(g!==void 0){let b=g.array;v=g.version;for(let M=0,x=b.length/3-1;M<x;M+=3){let A=M+0,w=M+1,T=M+2;u.push(A,w,w,T,T,A)}}else return;let p=new(_h(u)?bo:yo)(u,1);p.version=v;let m=r.get(h);m&&e.remove(m),r.set(h,p)}function d(h){let u=r.get(h);if(u){let f=h.index;f!==null&&u.version<f.version&&c(h)}else c(h);return r.get(h)}return{get:o,update:l,getWireframeAttribute:d}}function Ov(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*a),t.update(f,n,1)}function c(u,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,u*a,g),t.update(f,n,g))}function d(u,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,g);let p=0;for(let m=0;m<g;m++)p+=f[m];t.update(p,n,1)}function h(u,f,g,v){if(g===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<u.length;m++)c(u[m]/a,f[m],v[m]);else{p.multiDrawElementsInstancedWEBGL(n,f,0,r,u,0,v,0,g);let m=0;for(let b=0;b<g;b++)m+=f[b]*v[b];t.update(m,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d,this.renderMultiDrawInstances=h}function zv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Bv(i,e,t){let n=new WeakMap,s=new tt;function r(a,o,l){let c=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=d!==void 0?d.length:0,u=n.get(o);if(u===void 0||u.count!==h){let y=function(){T.dispose(),n.delete(o),o.removeEventListener("dispose",y)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],M=0;f===!0&&(M=1),g===!0&&(M=2),v===!0&&(M=3);let x=o.attributes.position.count*M,A=1;x>e.maxTextureSize&&(A=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let w=new Float32Array(x*A*4*h),T=new go(w,x,A,h);T.type=_n,T.needsUpdate=!0;let E=M*4;for(let S=0;S<h;S++){let R=p[S],C=m[S],D=b[S],N=x*A*4*S;for(let V=0;V<R.count;V++){let F=V*E;f===!0&&(s.fromBufferAttribute(R,V),w[N+F+0]=s.x,w[N+F+1]=s.y,w[N+F+2]=s.z,w[N+F+3]=0),g===!0&&(s.fromBufferAttribute(C,V),w[N+F+4]=s.x,w[N+F+5]=s.y,w[N+F+6]=s.z,w[N+F+7]=0),v===!0&&(s.fromBufferAttribute(D,V),w[N+F+8]=s.x,w[N+F+9]=s.y,w[N+F+10]=s.z,w[N+F+11]=D.itemSize===4?s.w:1)}}u={count:h,texture:T,size:new je(x,A)},n.set(o,u),o.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function kv(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,d=l.geometry,h=e.get(l,d);if(s.get(h)!==c&&(e.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return h}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var hd=new en,qf=new Ao(1,1),ud=new go,fd=new Ga,dd=new So,Yf=[],Jf=[],Zf=new Float32Array(16),jf=new Float32Array(9),Kf=new Float32Array(4);function Nr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Yf[s];if(r===void 0&&(r=new Float32Array(s),Yf[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function kt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Vt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function sl(i,e){let t=Jf[e];t===void 0&&(t=new Int32Array(e),Jf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Vv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Hv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;i.uniform2fv(this.addr,e),Vt(t,e)}}function Gv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(kt(t,e))return;i.uniform3fv(this.addr,e),Vt(t,e)}}function Wv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;i.uniform4fv(this.addr,e),Vt(t,e)}}function Xv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Vt(t,e)}else{if(kt(t,n))return;Kf.set(n),i.uniformMatrix2fv(this.addr,!1,Kf),Vt(t,n)}}function qv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Vt(t,e)}else{if(kt(t,n))return;jf.set(n),i.uniformMatrix3fv(this.addr,!1,jf),Vt(t,n)}}function Yv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Vt(t,e)}else{if(kt(t,n))return;Zf.set(n),i.uniformMatrix4fv(this.addr,!1,Zf),Vt(t,n)}}function Jv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Zv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;i.uniform2iv(this.addr,e),Vt(t,e)}}function jv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;i.uniform3iv(this.addr,e),Vt(t,e)}}function Kv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;i.uniform4iv(this.addr,e),Vt(t,e)}}function Qv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function $v(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;i.uniform2uiv(this.addr,e),Vt(t,e)}}function ex(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;i.uniform3uiv(this.addr,e),Vt(t,e)}}function tx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;i.uniform4uiv(this.addr,e),Vt(t,e)}}function nx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(qf.compareFunction=Mh,r=qf):r=hd,t.setTexture2D(e||r,s)}function ix(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||fd,s)}function sx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||dd,s)}function rx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||ud,s)}function ox(i){switch(i){case 5126:return Vv;case 35664:return Hv;case 35665:return Gv;case 35666:return Wv;case 35674:return Xv;case 35675:return qv;case 35676:return Yv;case 5124:case 35670:return Jv;case 35667:case 35671:return Zv;case 35668:case 35672:return jv;case 35669:case 35673:return Kv;case 5125:return Qv;case 36294:return $v;case 36295:return ex;case 36296:return tx;case 35678:case 36198:case 36298:case 36306:case 35682:return nx;case 35679:case 36299:case 36307:return ix;case 35680:case 36300:case 36308:case 36293:return sx;case 36289:case 36303:case 36311:case 36292:return rx}}function ax(i,e){i.uniform1fv(this.addr,e)}function cx(i,e){let t=Nr(e,this.size,2);i.uniform2fv(this.addr,t)}function lx(i,e){let t=Nr(e,this.size,3);i.uniform3fv(this.addr,t)}function hx(i,e){let t=Nr(e,this.size,4);i.uniform4fv(this.addr,t)}function ux(i,e){let t=Nr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function fx(i,e){let t=Nr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function dx(i,e){let t=Nr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function px(i,e){i.uniform1iv(this.addr,e)}function mx(i,e){i.uniform2iv(this.addr,e)}function gx(i,e){i.uniform3iv(this.addr,e)}function vx(i,e){i.uniform4iv(this.addr,e)}function xx(i,e){i.uniform1uiv(this.addr,e)}function yx(i,e){i.uniform2uiv(this.addr,e)}function bx(i,e){i.uniform3uiv(this.addr,e)}function Mx(i,e){i.uniform4uiv(this.addr,e)}function Sx(i,e,t){let n=this.cache,s=e.length,r=sl(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),Vt(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||hd,r[a])}function wx(i,e,t){let n=this.cache,s=e.length,r=sl(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),Vt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||fd,r[a])}function _x(i,e,t){let n=this.cache,s=e.length,r=sl(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),Vt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||dd,r[a])}function Tx(i,e,t){let n=this.cache,s=e.length,r=sl(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),Vt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||ud,r[a])}function Ax(i){switch(i){case 5126:return ax;case 35664:return cx;case 35665:return lx;case 35666:return hx;case 35674:return ux;case 35675:return fx;case 35676:return dx;case 5124:case 35670:return px;case 35667:case 35671:return mx;case 35668:case 35672:return gx;case 35669:case 35673:return vx;case 5125:return xx;case 36294:return yx;case 36295:return bx;case 36296:return Mx;case 35678:case 36198:case 36298:case 36306:case 35682:return Sx;case 35679:case 36299:case 36307:return wx;case 35680:case 36300:case 36308:case 36293:return _x;case 36289:case 36303:case 36311:case 36292:return Tx}}var Nh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ox(t.type)}},Fh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ax(t.type)}},Oh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Uh=/(\w+)(\])?(\[|\.)?/g;function Qf(i,e){i.seq.push(e),i.map[e.id]=e}function Ex(i,e,t){let n=i.name,s=n.length;for(Uh.lastIndex=0;;){let r=Uh.exec(n),a=Uh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Qf(t,c===void 0?new Nh(o,i,e):new Fh(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new Oh(o),Qf(t,h)),t=h}}}var Ur=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);Ex(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function $f(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Rx=37297,Px=0;function Cx(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var ed=new Ze;function Ix(i){lt._getMatrix(ed,lt.workingColorSpace,i);let e=`mat3( ${ed.elements.map(t=>t.toFixed(4))} )`;switch(lt.getTransfer(i)){case po:return[e,"LinearTransferOETF"];case mt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function td(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Cx(i.getShaderSource(e),o)}else return r}function Lx(i,e){let t=Ix(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Dx(i,e){let t;switch(e){case vf:t="Linear";break;case xf:t="Reinhard";break;case yf:t="Cineon";break;case bf:t="ACESFilmic";break;case Sf:t="AgX";break;case wf:t="Neutral";break;case Mf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var tl=new O;function Ux(){lt.getLuminanceCoefficients(tl);let i=tl.x.toFixed(4),e=tl.y.toFixed(4),t=tl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Nx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ho).join(`
`)}function Fx(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Ox(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Ho(i){return i!==""}function nd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function id(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var zx=/^[ \t]*#include +<([\w\d./]+)>/gm;function zh(i){return i.replace(zx,kx)}var Bx=new Map;function kx(i,e){let t=et[e];if(t===void 0){let n=Bx.get(e);if(n!==void 0)t=et[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return zh(t)}var Vx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sd(i){return i.replace(Vx,Hx)}function Hx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function rd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Gx(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===lh?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Zu?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ni&&(e="SHADOWMAP_TYPE_VSM"),e}function Wx(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Cs:case Is:e="ENVMAP_TYPE_CUBE";break;case Fo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Xx(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Is:e="ENVMAP_MODE_REFRACTION";break}return e}function qx(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case pc:e="ENVMAP_BLENDING_MULTIPLY";break;case mf:e="ENVMAP_BLENDING_MIX";break;case gf:e="ENVMAP_BLENDING_ADD";break}return e}function Yx(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Jx(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Gx(t),c=Wx(t),d=Xx(t),h=qx(t),u=Yx(t),f=Nx(t),g=Fx(r),v=s.createProgram(),p,m,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ho).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ho).join(`
`),m.length>0&&(m+=`
`)):(p=[rd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ho).join(`
`),m=[rd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ai?"#define TONE_MAPPING":"",t.toneMapping!==Ai?et.tonemapping_pars_fragment:"",t.toneMapping!==Ai?Dx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,Lx("linearToOutputTexel",t.outputColorSpace),Ux(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ho).join(`
`)),a=zh(a),a=nd(a,t),a=id(a,t),o=zh(o),o=nd(o,t),o=id(o,t),a=sd(a),o=sd(o),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",t.glslVersion===Sh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Sh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=b+p+a,x=b+m+o,A=$f(s,s.VERTEX_SHADER,M),w=$f(s,s.FRAGMENT_SHADER,x);s.attachShader(v,A),s.attachShader(v,w),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function T(R){if(i.debug.checkShaderErrors){let C=s.getProgramInfoLog(v)||"",D=s.getShaderInfoLog(A)||"",N=s.getShaderInfoLog(w)||"",V=C.trim(),F=D.trim(),H=N.trim(),U=!0,$=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,A,w);else{let Z=td(s,A,"vertex"),Y=td(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+V+`
`+Z+`
`+Y)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(F===""||H==="")&&($=!1);$&&(R.diagnostics={runnable:U,programLog:V,vertexShader:{log:F,prefix:p},fragmentShader:{log:H,prefix:m}})}s.deleteShader(A),s.deleteShader(w),E=new Ur(s,v),y=Ox(s,v)}let E;this.getUniforms=function(){return E===void 0&&T(this),E};let y;this.getAttributes=function(){return y===void 0&&T(this),y};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(v,Rx)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Px++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=A,this.fragmentShader=w,this}var Zx=0,Bh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new kh(e),t.set(e,n)),n}},kh=class{constructor(e){this.id=Zx++,this.code=e,this.usedTimes=0}};function jx(i,e,t,n,s,r,a){let o=new xo,l=new Bh,c=new Set,d=[],h=s.logarithmicDepthBuffer,u=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(y){return c.add(y),y===0?"uv":`uv${y}`}function p(y,S,R,C,D){let N=C.fog,V=D.geometry,F=y.isMeshStandardMaterial?C.environment:null,H=(y.isMeshStandardMaterial?t:e).get(y.envMap||F),U=H&&H.mapping===Fo?H.image.height:null,$=g[y.type];y.precision!==null&&(f=s.getMaxPrecision(y.precision),f!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",f,"instead."));let Z=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Y=Z!==void 0?Z.length:0,ne=0;V.morphAttributes.position!==void 0&&(ne=1),V.morphAttributes.normal!==void 0&&(ne=2),V.morphAttributes.color!==void 0&&(ne=3);let ie,ee,de,z;if($){let st=ii[$];ie=st.vertexShader,ee=st.fragmentShader}else ie=y.vertexShader,ee=y.fragmentShader,l.update(y),de=l.getVertexShaderID(y),z=l.getFragmentShaderID(y);let G=i.getRenderTarget(),se=i.state.buffers.depth.getReversed(),ae=D.isInstancedMesh===!0,re=D.isBatchedMesh===!0,q=!!y.map,Ee=!!y.matcap,L=!!H,De=!!y.aoMap,ge=!!y.lightMap,ve=!!y.bumpMap,he=!!y.normalMap,Fe=!!y.displacementMap,xe=!!y.emissiveMap,Le=!!y.metalnessMap,Ke=!!y.roughnessMap,Oe=y.anisotropy>0,I=y.clearcoat>0,_=y.dispersion>0,k=y.iridescence>0,J=y.sheen>0,te=y.transmission>0,j=Oe&&!!y.anisotropyMap,Te=I&&!!y.clearcoatMap,pe=I&&!!y.clearcoatNormalMap,Ae=I&&!!y.clearcoatRoughnessMap,Re=k&&!!y.iridescenceMap,le=k&&!!y.iridescenceThicknessMap,Me=J&&!!y.sheenColorMap,Ne=J&&!!y.sheenRoughnessMap,we=!!y.specularMap,be=!!y.specularColorMap,We=!!y.specularIntensityMap,B=te&&!!y.transmissionMap,fe=te&&!!y.thicknessMap,ye=!!y.gradientMap,Pe=!!y.alphaMap,ue=y.alphaTest>0,oe=!!y.alphaHash,Ce=!!y.extensions,He=Ai;y.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(He=i.toneMapping);let ct={shaderID:$,shaderType:y.type,shaderName:y.name,vertexShader:ie,fragmentShader:ee,defines:y.defines,customVertexShaderID:de,customFragmentShaderID:z,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:f,batching:re,batchingColor:re&&D._colorsTexture!==null,instancing:ae,instancingColor:ae&&D.instanceColor!==null,instancingMorph:ae&&D.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:G===null?i.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:Ms,alphaToCoverage:!!y.alphaToCoverage,map:q,matcap:Ee,envMap:L,envMapMode:L&&H.mapping,envMapCubeUVHeight:U,aoMap:De,lightMap:ge,bumpMap:ve,normalMap:he,displacementMap:u&&Fe,emissiveMap:xe,normalMapObjectSpace:he&&y.normalMapType===Ef,normalMapTangentSpace:he&&y.normalMapType===Qc,metalnessMap:Le,roughnessMap:Ke,anisotropy:Oe,anisotropyMap:j,clearcoat:I,clearcoatMap:Te,clearcoatNormalMap:pe,clearcoatRoughnessMap:Ae,dispersion:_,iridescence:k,iridescenceMap:Re,iridescenceThicknessMap:le,sheen:J,sheenColorMap:Me,sheenRoughnessMap:Ne,specularMap:we,specularColorMap:be,specularIntensityMap:We,transmission:te,transmissionMap:B,thicknessMap:fe,gradientMap:ye,opaque:y.transparent===!1&&y.blending===ys&&y.alphaToCoverage===!1,alphaMap:Pe,alphaTest:ue,alphaHash:oe,combine:y.combine,mapUv:q&&v(y.map.channel),aoMapUv:De&&v(y.aoMap.channel),lightMapUv:ge&&v(y.lightMap.channel),bumpMapUv:ve&&v(y.bumpMap.channel),normalMapUv:he&&v(y.normalMap.channel),displacementMapUv:Fe&&v(y.displacementMap.channel),emissiveMapUv:xe&&v(y.emissiveMap.channel),metalnessMapUv:Le&&v(y.metalnessMap.channel),roughnessMapUv:Ke&&v(y.roughnessMap.channel),anisotropyMapUv:j&&v(y.anisotropyMap.channel),clearcoatMapUv:Te&&v(y.clearcoatMap.channel),clearcoatNormalMapUv:pe&&v(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ae&&v(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Re&&v(y.iridescenceMap.channel),iridescenceThicknessMapUv:le&&v(y.iridescenceThicknessMap.channel),sheenColorMapUv:Me&&v(y.sheenColorMap.channel),sheenRoughnessMapUv:Ne&&v(y.sheenRoughnessMap.channel),specularMapUv:we&&v(y.specularMap.channel),specularColorMapUv:be&&v(y.specularColorMap.channel),specularIntensityMapUv:We&&v(y.specularIntensityMap.channel),transmissionMapUv:B&&v(y.transmissionMap.channel),thicknessMapUv:fe&&v(y.thicknessMap.channel),alphaMapUv:Pe&&v(y.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(he||Oe),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!V.attributes.uv&&(q||Pe),fog:!!N,useFog:y.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:se,skinning:D.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:Y,morphTextureStride:ne,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:He,decodeVideoTexture:q&&y.map.isVideoTexture===!0&&lt.getTransfer(y.map.colorSpace)===mt,decodeVideoTextureEmissive:xe&&y.emissiveMap.isVideoTexture===!0&&lt.getTransfer(y.emissiveMap.colorSpace)===mt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===gt,flipSided:y.side===Jt,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Ce&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ce&&y.extensions.multiDraw===!0||re)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return ct.vertexUv1s=c.has(1),ct.vertexUv2s=c.has(2),ct.vertexUv3s=c.has(3),c.clear(),ct}function m(y){let S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(let R in y.defines)S.push(R),S.push(y.defines[R]);return y.isRawShaderMaterial===!1&&(b(S,y),M(S,y),S.push(i.outputColorSpace)),S.push(y.customProgramCacheKey),S.join()}function b(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapCubeUVHeight),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.morphAttributeCount),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbes),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function M(y,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),S.gradientMap&&o.enable(22),y.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),y.push(o.mask)}function x(y){let S=g[y.type],R;if(S){let C=ii[S];R=zf.clone(C.uniforms)}else R=y.uniforms;return R}function A(y,S){let R;for(let C=0,D=d.length;C<D;C++){let N=d[C];if(N.cacheKey===S){R=N,++R.usedTimes;break}}return R===void 0&&(R=new Jx(i,S,y,r),d.push(R)),R}function w(y){if(--y.usedTimes===0){let S=d.indexOf(y);d[S]=d[d.length-1],d.pop(),y.destroy()}}function T(y){l.remove(y)}function E(){l.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:x,acquireProgram:A,releaseProgram:w,releaseShaderCache:T,programs:d,dispose:E}}function Kx(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Qx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function od(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function ad(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(h,u,f,g,v,p){let m=i[e];return m===void 0?(m={id:h.id,object:h,geometry:u,material:f,groupOrder:g,renderOrder:h.renderOrder,z:v,group:p},i[e]=m):(m.id=h.id,m.object=h,m.geometry=u,m.material=f,m.groupOrder=g,m.renderOrder=h.renderOrder,m.z=v,m.group=p),e++,m}function o(h,u,f,g,v,p){let m=a(h,u,f,g,v,p);f.transmission>0?n.push(m):f.transparent===!0?s.push(m):t.push(m)}function l(h,u,f,g,v,p){let m=a(h,u,f,g,v,p);f.transmission>0?n.unshift(m):f.transparent===!0?s.unshift(m):t.unshift(m)}function c(h,u){t.length>1&&t.sort(h||Qx),n.length>1&&n.sort(u||od),s.length>1&&s.sort(u||od)}function d(){for(let h=e,u=i.length;h<u;h++){let f=i[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:d,sort:c}}function $x(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new ad,i.set(n,[a])):s>=r.length?(a=new ad,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function e1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new O,color:new ze};break;case"SpotLight":t={position:new O,direction:new O,color:new ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new ze,groundColor:new ze};break;case"RectAreaLight":t={color:new ze,position:new O,halfWidth:new O,halfHeight:new O};break}return i[e.id]=t,t}}}function t1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var n1=0;function i1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function s1(i){let e=new e1,t=t1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new O);let s=new O,r=new at,a=new at;function o(c){let d=0,h=0,u=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let f=0,g=0,v=0,p=0,m=0,b=0,M=0,x=0,A=0,w=0,T=0;c.sort(i1);for(let y=0,S=c.length;y<S;y++){let R=c[y],C=R.color,D=R.intensity,N=R.distance,V=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)d+=C.r*D,h+=C.g*D,u+=C.b*D;else if(R.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(R.sh.coefficients[F],D);T++}else if(R.isDirectionalLight){let F=e.get(R);if(F.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let H=R.shadow,U=t.get(R);U.shadowIntensity=H.intensity,U.shadowBias=H.bias,U.shadowNormalBias=H.normalBias,U.shadowRadius=H.radius,U.shadowMapSize=H.mapSize,n.directionalShadow[f]=U,n.directionalShadowMap[f]=V,n.directionalShadowMatrix[f]=R.shadow.matrix,b++}n.directional[f]=F,f++}else if(R.isSpotLight){let F=e.get(R);F.position.setFromMatrixPosition(R.matrixWorld),F.color.copy(C).multiplyScalar(D),F.distance=N,F.coneCos=Math.cos(R.angle),F.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),F.decay=R.decay,n.spot[v]=F;let H=R.shadow;if(R.map&&(n.spotLightMap[A]=R.map,A++,H.updateMatrices(R),R.castShadow&&w++),n.spotLightMatrix[v]=H.matrix,R.castShadow){let U=t.get(R);U.shadowIntensity=H.intensity,U.shadowBias=H.bias,U.shadowNormalBias=H.normalBias,U.shadowRadius=H.radius,U.shadowMapSize=H.mapSize,n.spotShadow[v]=U,n.spotShadowMap[v]=V,x++}v++}else if(R.isRectAreaLight){let F=e.get(R);F.color.copy(C).multiplyScalar(D),F.halfWidth.set(R.width*.5,0,0),F.halfHeight.set(0,R.height*.5,0),n.rectArea[p]=F,p++}else if(R.isPointLight){let F=e.get(R);if(F.color.copy(R.color).multiplyScalar(R.intensity),F.distance=R.distance,F.decay=R.decay,R.castShadow){let H=R.shadow,U=t.get(R);U.shadowIntensity=H.intensity,U.shadowBias=H.bias,U.shadowNormalBias=H.normalBias,U.shadowRadius=H.radius,U.shadowMapSize=H.mapSize,U.shadowCameraNear=H.camera.near,U.shadowCameraFar=H.camera.far,n.pointShadow[g]=U,n.pointShadowMap[g]=V,n.pointShadowMatrix[g]=R.shadow.matrix,M++}n.point[g]=F,g++}else if(R.isHemisphereLight){let F=e.get(R);F.skyColor.copy(R.color).multiplyScalar(D),F.groundColor.copy(R.groundColor).multiplyScalar(D),n.hemi[m]=F,m++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Se.LTC_FLOAT_1,n.rectAreaLTC2=Se.LTC_FLOAT_2):(n.rectAreaLTC1=Se.LTC_HALF_1,n.rectAreaLTC2=Se.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=h,n.ambient[2]=u;let E=n.hash;(E.directionalLength!==f||E.pointLength!==g||E.spotLength!==v||E.rectAreaLength!==p||E.hemiLength!==m||E.numDirectionalShadows!==b||E.numPointShadows!==M||E.numSpotShadows!==x||E.numSpotMaps!==A||E.numLightProbes!==T)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=x+A-w,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=T,E.directionalLength=f,E.pointLength=g,E.spotLength=v,E.rectAreaLength=p,E.hemiLength=m,E.numDirectionalShadows=b,E.numPointShadows=M,E.numSpotShadows=x,E.numSpotMaps=A,E.numLightProbes=T,n.version=n1++)}function l(c,d){let h=0,u=0,f=0,g=0,v=0,p=d.matrixWorldInverse;for(let m=0,b=c.length;m<b;m++){let M=c[m];if(M.isDirectionalLight){let x=n.directional[h];x.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(p),h++}else if(M.isSpotLight){let x=n.spot[f];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(p),x.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(p),f++}else if(M.isRectAreaLight){let x=n.rectArea[g];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(p),a.identity(),r.copy(M.matrixWorld),r.premultiply(p),a.extractRotation(r),x.halfWidth.set(M.width*.5,0,0),x.halfHeight.set(0,M.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),g++}else if(M.isPointLight){let x=n.point[u];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(p),u++}else if(M.isHemisphereLight){let x=n.hemi[v];x.direction.setFromMatrixPosition(M.matrixWorld),x.direction.transformDirection(p),v++}}}return{setup:o,setupView:l,state:n}}function cd(i){let e=new s1(i),t=[],n=[];function s(d){c.camera=d,t.length=0,n.length=0}function r(d){t.push(d)}function a(d){n.push(d)}function o(){e.setup(t)}function l(d){e.setupView(t,d)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function r1(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new cd(i),e.set(s,[o])):r>=a.length?(o=new cd(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var o1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,a1=`uniform sampler2D shadow_pass;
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
}`;function c1(i,e,t){let n=new Sr,s=new je,r=new je,a=new tt,o=new Ja({depthPacking:Af}),l=new Za,c={},d=t.maxTextureSize,h={[Si]:Jt,[Jt]:Si,[gt]:gt},u=new Mt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new je},radius:{value:4}},vertexShader:o1,fragmentShader:a1}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let g=new ot;g.setAttribute("position",new ht(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new $e(g,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=lh;let m=this.type;this.render=function(w,T,E){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;let y=i.getRenderTarget(),S=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),C=i.state;C.setBlending(Ti),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let D=m!==ni&&this.type===ni,N=m===ni&&this.type!==ni;for(let V=0,F=w.length;V<F;V++){let H=w[V],U=H.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",H,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let $=U.getFrameExtents();if(s.multiply($),r.copy(U.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/$.x),s.x=r.x*$.x,U.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/$.y),s.y=r.y*$.y,U.mapSize.y=r.y)),U.map===null||D===!0||N===!0){let Y=this.type!==ni?{minFilter:hn,magFilter:hn}:{};U.map!==null&&U.map.dispose(),U.map=new un(s.x,s.y,Y),U.map.texture.name=H.name+".shadowMap",U.camera.updateProjectionMatrix()}i.setRenderTarget(U.map),i.clear();let Z=U.getViewportCount();for(let Y=0;Y<Z;Y++){let ne=U.getViewport(Y);a.set(r.x*ne.x,r.y*ne.y,r.x*ne.z,r.y*ne.w),C.viewport(a),U.updateMatrices(H,Y),n=U.getFrustum(),x(T,E,U.camera,H,this.type)}U.isPointLightShadow!==!0&&this.type===ni&&b(U,E),U.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(y,S,R)};function b(w,T){let E=e.update(v);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new un(s.x,s.y)),u.uniforms.shadow_pass.value=w.map.texture,u.uniforms.resolution.value=w.mapSize,u.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(T,null,E,u,v,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(T,null,E,f,v,null)}function M(w,T,E,y){let S=null,R=E.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(R!==void 0)S=R;else if(S=E.isPointLight===!0?l:o,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let C=S.uuid,D=T.uuid,N=c[C];N===void 0&&(N={},c[C]=N);let V=N[D];V===void 0&&(V=S.clone(),N[D]=V,T.addEventListener("dispose",A)),S=V}if(S.visible=T.visible,S.wireframe=T.wireframe,y===ni?S.side=T.shadowSide!==null?T.shadowSide:T.side:S.side=T.shadowSide!==null?T.shadowSide:h[T.side],S.alphaMap=T.alphaMap,S.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,S.map=T.map,S.clipShadows=T.clipShadows,S.clippingPlanes=T.clippingPlanes,S.clipIntersection=T.clipIntersection,S.displacementMap=T.displacementMap,S.displacementScale=T.displacementScale,S.displacementBias=T.displacementBias,S.wireframeLinewidth=T.wireframeLinewidth,S.linewidth=T.linewidth,E.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let C=i.properties.get(S);C.light=E}return S}function x(w,T,E,y,S){if(w.visible===!1)return;if(w.layers.test(T.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&S===ni)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,w.matrixWorld);let D=e.update(w),N=w.material;if(Array.isArray(N)){let V=D.groups;for(let F=0,H=V.length;F<H;F++){let U=V[F],$=N[U.materialIndex];if($&&$.visible){let Z=M(w,$,y,S);w.onBeforeShadow(i,w,T,E,D,Z,U),i.renderBufferDirect(E,null,D,Z,w,U),w.onAfterShadow(i,w,T,E,D,Z,U)}}}else if(N.visible){let V=M(w,N,y,S);w.onBeforeShadow(i,w,T,E,D,V,null),i.renderBufferDirect(E,null,D,V,w,null),w.onAfterShadow(i,w,T,E,D,V,null)}}let C=w.children;for(let D=0,N=C.length;D<N;D++)x(C[D],T,E,y,S)}function A(w){w.target.removeEventListener("dispose",A);for(let E in c){let y=c[E],S=w.target.uuid;S in y&&(y[S].dispose(),delete y[S])}}}var l1={[ac]:cc,[lc]:fc,[hc]:dc,[bs]:uc,[cc]:ac,[fc]:lc,[dc]:hc,[uc]:bs};function h1(i,e){function t(){let B=!1,fe=new tt,ye=null,Pe=new tt(0,0,0,0);return{setMask:function(ue){ye!==ue&&!B&&(i.colorMask(ue,ue,ue,ue),ye=ue)},setLocked:function(ue){B=ue},setClear:function(ue,oe,Ce,He,ct){ct===!0&&(ue*=He,oe*=He,Ce*=He),fe.set(ue,oe,Ce,He),Pe.equals(fe)===!1&&(i.clearColor(ue,oe,Ce,He),Pe.copy(fe))},reset:function(){B=!1,ye=null,Pe.set(-1,0,0,0)}}}function n(){let B=!1,fe=!1,ye=null,Pe=null,ue=null;return{setReversed:function(oe){if(fe!==oe){let Ce=e.get("EXT_clip_control");oe?Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.ZERO_TO_ONE_EXT):Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.NEGATIVE_ONE_TO_ONE_EXT),fe=oe;let He=ue;ue=null,this.setClear(He)}},getReversed:function(){return fe},setTest:function(oe){oe?G(i.DEPTH_TEST):se(i.DEPTH_TEST)},setMask:function(oe){ye!==oe&&!B&&(i.depthMask(oe),ye=oe)},setFunc:function(oe){if(fe&&(oe=l1[oe]),Pe!==oe){switch(oe){case ac:i.depthFunc(i.NEVER);break;case cc:i.depthFunc(i.ALWAYS);break;case lc:i.depthFunc(i.LESS);break;case bs:i.depthFunc(i.LEQUAL);break;case hc:i.depthFunc(i.EQUAL);break;case uc:i.depthFunc(i.GEQUAL);break;case fc:i.depthFunc(i.GREATER);break;case dc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Pe=oe}},setLocked:function(oe){B=oe},setClear:function(oe){ue!==oe&&(fe&&(oe=1-oe),i.clearDepth(oe),ue=oe)},reset:function(){B=!1,ye=null,Pe=null,ue=null,fe=!1}}}function s(){let B=!1,fe=null,ye=null,Pe=null,ue=null,oe=null,Ce=null,He=null,ct=null;return{setTest:function(st){B||(st?G(i.STENCIL_TEST):se(i.STENCIL_TEST))},setMask:function(st){fe!==st&&!B&&(i.stencilMask(st),fe=st)},setFunc:function(st,Ot,Yt){(ye!==st||Pe!==Ot||ue!==Yt)&&(i.stencilFunc(st,Ot,Yt),ye=st,Pe=Ot,ue=Yt)},setOp:function(st,Ot,Yt){(oe!==st||Ce!==Ot||He!==Yt)&&(i.stencilOp(st,Ot,Yt),oe=st,Ce=Ot,He=Yt)},setLocked:function(st){B=st},setClear:function(st){ct!==st&&(i.clearStencil(st),ct=st)},reset:function(){B=!1,fe=null,ye=null,Pe=null,ue=null,oe=null,Ce=null,He=null,ct=null}}}let r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap,d={},h={},u=new WeakMap,f=[],g=null,v=!1,p=null,m=null,b=null,M=null,x=null,A=null,w=null,T=new ze(0,0,0),E=0,y=!1,S=null,R=null,C=null,D=null,N=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,H=0,U=i.getParameter(i.VERSION);U.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(U)[1]),F=H>=1):U.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),F=H>=2);let $=null,Z={},Y=i.getParameter(i.SCISSOR_BOX),ne=i.getParameter(i.VIEWPORT),ie=new tt().fromArray(Y),ee=new tt().fromArray(ne);function de(B,fe,ye,Pe){let ue=new Uint8Array(4),oe=i.createTexture();i.bindTexture(B,oe),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ce=0;Ce<ye;Ce++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(fe,0,i.RGBA,1,1,Pe,0,i.RGBA,i.UNSIGNED_BYTE,ue):i.texImage2D(fe+Ce,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ue);return oe}let z={};z[i.TEXTURE_2D]=de(i.TEXTURE_2D,i.TEXTURE_2D,1),z[i.TEXTURE_CUBE_MAP]=de(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),z[i.TEXTURE_2D_ARRAY]=de(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),z[i.TEXTURE_3D]=de(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),G(i.DEPTH_TEST),a.setFunc(bs),ve(!1),he(ch),G(i.CULL_FACE),De(Ti);function G(B){d[B]!==!0&&(i.enable(B),d[B]=!0)}function se(B){d[B]!==!1&&(i.disable(B),d[B]=!1)}function ae(B,fe){return h[B]!==fe?(i.bindFramebuffer(B,fe),h[B]=fe,B===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=fe),B===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=fe),!0):!1}function re(B,fe){let ye=f,Pe=!1;if(B){ye=u.get(fe),ye===void 0&&(ye=[],u.set(fe,ye));let ue=B.textures;if(ye.length!==ue.length||ye[0]!==i.COLOR_ATTACHMENT0){for(let oe=0,Ce=ue.length;oe<Ce;oe++)ye[oe]=i.COLOR_ATTACHMENT0+oe;ye.length=ue.length,Pe=!0}}else ye[0]!==i.BACK&&(ye[0]=i.BACK,Pe=!0);Pe&&i.drawBuffers(ye)}function q(B){return g!==B?(i.useProgram(B),g=B,!0):!1}let Ee={[Ji]:i.FUNC_ADD,[Ku]:i.FUNC_SUBTRACT,[Qu]:i.FUNC_REVERSE_SUBTRACT};Ee[$u]=i.MIN,Ee[ef]=i.MAX;let L={[tf]:i.ZERO,[nf]:i.ONE,[sf]:i.SRC_COLOR,[Fa]:i.SRC_ALPHA,[hf]:i.SRC_ALPHA_SATURATE,[cf]:i.DST_COLOR,[of]:i.DST_ALPHA,[rf]:i.ONE_MINUS_SRC_COLOR,[Oa]:i.ONE_MINUS_SRC_ALPHA,[lf]:i.ONE_MINUS_DST_COLOR,[af]:i.ONE_MINUS_DST_ALPHA,[uf]:i.CONSTANT_COLOR,[ff]:i.ONE_MINUS_CONSTANT_COLOR,[df]:i.CONSTANT_ALPHA,[pf]:i.ONE_MINUS_CONSTANT_ALPHA};function De(B,fe,ye,Pe,ue,oe,Ce,He,ct,st){if(B===Ti){v===!0&&(se(i.BLEND),v=!1);return}if(v===!1&&(G(i.BLEND),v=!0),B!==ju){if(B!==p||st!==y){if((m!==Ji||x!==Ji)&&(i.blendEquation(i.FUNC_ADD),m=Ji,x=Ji),st)switch(B){case ys:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ps:i.blendFunc(i.ONE,i.ONE);break;case hh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case uh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case ys:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ps:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case hh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case uh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}b=null,M=null,A=null,w=null,T.set(0,0,0),E=0,p=B,y=st}return}ue=ue||fe,oe=oe||ye,Ce=Ce||Pe,(fe!==m||ue!==x)&&(i.blendEquationSeparate(Ee[fe],Ee[ue]),m=fe,x=ue),(ye!==b||Pe!==M||oe!==A||Ce!==w)&&(i.blendFuncSeparate(L[ye],L[Pe],L[oe],L[Ce]),b=ye,M=Pe,A=oe,w=Ce),(He.equals(T)===!1||ct!==E)&&(i.blendColor(He.r,He.g,He.b,ct),T.copy(He),E=ct),p=B,y=!1}function ge(B,fe){B.side===gt?se(i.CULL_FACE):G(i.CULL_FACE);let ye=B.side===Jt;fe&&(ye=!ye),ve(ye),B.blending===ys&&B.transparent===!1?De(Ti):De(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),a.setFunc(B.depthFunc),a.setTest(B.depthTest),a.setMask(B.depthWrite),r.setMask(B.colorWrite);let Pe=B.stencilWrite;o.setTest(Pe),Pe&&(o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),xe(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?G(i.SAMPLE_ALPHA_TO_COVERAGE):se(i.SAMPLE_ALPHA_TO_COVERAGE)}function ve(B){S!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),S=B)}function he(B){B!==Yu?(G(i.CULL_FACE),B!==R&&(B===ch?i.cullFace(i.BACK):B===Ju?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):se(i.CULL_FACE),R=B}function Fe(B){B!==C&&(F&&i.lineWidth(B),C=B)}function xe(B,fe,ye){B?(G(i.POLYGON_OFFSET_FILL),(D!==fe||N!==ye)&&(i.polygonOffset(fe,ye),D=fe,N=ye)):se(i.POLYGON_OFFSET_FILL)}function Le(B){B?G(i.SCISSOR_TEST):se(i.SCISSOR_TEST)}function Ke(B){B===void 0&&(B=i.TEXTURE0+V-1),$!==B&&(i.activeTexture(B),$=B)}function Oe(B,fe,ye){ye===void 0&&($===null?ye=i.TEXTURE0+V-1:ye=$);let Pe=Z[ye];Pe===void 0&&(Pe={type:void 0,texture:void 0},Z[ye]=Pe),(Pe.type!==B||Pe.texture!==fe)&&($!==ye&&(i.activeTexture(ye),$=ye),i.bindTexture(B,fe||z[B]),Pe.type=B,Pe.texture=fe)}function I(){let B=Z[$];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function _(){try{i.compressedTexImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function k(){try{i.compressedTexImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function J(){try{i.texSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function te(){try{i.texSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function j(){try{i.compressedTexSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Te(){try{i.compressedTexSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function pe(){try{i.texStorage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ae(){try{i.texStorage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Re(){try{i.texImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function le(){try{i.texImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Me(B){ie.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),ie.copy(B))}function Ne(B){ee.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),ee.copy(B))}function we(B,fe){let ye=c.get(fe);ye===void 0&&(ye=new WeakMap,c.set(fe,ye));let Pe=ye.get(B);Pe===void 0&&(Pe=i.getUniformBlockIndex(fe,B.name),ye.set(B,Pe))}function be(B,fe){let Pe=c.get(fe).get(B);l.get(fe)!==Pe&&(i.uniformBlockBinding(fe,Pe,B.__bindingPointIndex),l.set(fe,Pe))}function We(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},$=null,Z={},h={},u=new WeakMap,f=[],g=null,v=!1,p=null,m=null,b=null,M=null,x=null,A=null,w=null,T=new ze(0,0,0),E=0,y=!1,S=null,R=null,C=null,D=null,N=null,ie.set(0,0,i.canvas.width,i.canvas.height),ee.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:G,disable:se,bindFramebuffer:ae,drawBuffers:re,useProgram:q,setBlending:De,setMaterial:ge,setFlipSided:ve,setCullFace:he,setLineWidth:Fe,setPolygonOffset:xe,setScissorTest:Le,activeTexture:Ke,bindTexture:Oe,unbindTexture:I,compressedTexImage2D:_,compressedTexImage3D:k,texImage2D:Re,texImage3D:le,updateUBOMapping:we,uniformBlockBinding:be,texStorage2D:pe,texStorage3D:Ae,texSubImage2D:J,texSubImage3D:te,compressedTexSubImage2D:j,compressedTexSubImage3D:Te,scissor:Me,viewport:Ne,reset:We}}function u1(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new je,d=new WeakMap,h,u=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,_){return f?new OffscreenCanvas(I,_):vr("canvas")}function v(I,_,k){let J=1,te=Oe(I);if((te.width>k||te.height>k)&&(J=k/Math.max(te.width,te.height)),J<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let j=Math.floor(J*te.width),Te=Math.floor(J*te.height);h===void 0&&(h=g(j,Te));let pe=_?g(j,Te):h;return pe.width=j,pe.height=Te,pe.getContext("2d").drawImage(I,0,0,j,Te),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+j+"x"+Te+")."),pe}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),I;return I}function p(I){return I.generateMipmaps}function m(I){i.generateMipmap(I)}function b(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(I,_,k,J,te=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let j=_;if(_===i.RED&&(k===i.FLOAT&&(j=i.R32F),k===i.HALF_FLOAT&&(j=i.R16F),k===i.UNSIGNED_BYTE&&(j=i.R8)),_===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(j=i.R8UI),k===i.UNSIGNED_SHORT&&(j=i.R16UI),k===i.UNSIGNED_INT&&(j=i.R32UI),k===i.BYTE&&(j=i.R8I),k===i.SHORT&&(j=i.R16I),k===i.INT&&(j=i.R32I)),_===i.RG&&(k===i.FLOAT&&(j=i.RG32F),k===i.HALF_FLOAT&&(j=i.RG16F),k===i.UNSIGNED_BYTE&&(j=i.RG8)),_===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(j=i.RG8UI),k===i.UNSIGNED_SHORT&&(j=i.RG16UI),k===i.UNSIGNED_INT&&(j=i.RG32UI),k===i.BYTE&&(j=i.RG8I),k===i.SHORT&&(j=i.RG16I),k===i.INT&&(j=i.RG32I)),_===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(j=i.RGB8UI),k===i.UNSIGNED_SHORT&&(j=i.RGB16UI),k===i.UNSIGNED_INT&&(j=i.RGB32UI),k===i.BYTE&&(j=i.RGB8I),k===i.SHORT&&(j=i.RGB16I),k===i.INT&&(j=i.RGB32I)),_===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),k===i.UNSIGNED_INT&&(j=i.RGBA32UI),k===i.BYTE&&(j=i.RGBA8I),k===i.SHORT&&(j=i.RGBA16I),k===i.INT&&(j=i.RGBA32I)),_===i.RGB&&(k===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),_===i.RGBA){let Te=te?po:lt.getTransfer(J);k===i.FLOAT&&(j=i.RGBA32F),k===i.HALF_FLOAT&&(j=i.RGBA16F),k===i.UNSIGNED_BYTE&&(j=Te===mt?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function x(I,_){let k;return I?_===null||_===es||_===Pr?k=i.DEPTH24_STENCIL8:_===_n?k=i.DEPTH32F_STENCIL8:_===Rr&&(k=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===es||_===Pr?k=i.DEPTH_COMPONENT24:_===_n?k=i.DEPTH_COMPONENT32F:_===Rr&&(k=i.DEPTH_COMPONENT16),k}function A(I,_){return p(I)===!0||I.isFramebufferTexture&&I.minFilter!==hn&&I.minFilter!==on?Math.log2(Math.max(_.width,_.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?_.mipmaps.length:1}function w(I){let _=I.target;_.removeEventListener("dispose",w),E(_),_.isVideoTexture&&d.delete(_)}function T(I){let _=I.target;_.removeEventListener("dispose",T),S(_)}function E(I){let _=n.get(I);if(_.__webglInit===void 0)return;let k=I.source,J=u.get(k);if(J){let te=J[_.__cacheKey];te.usedTimes--,te.usedTimes===0&&y(I),Object.keys(J).length===0&&u.delete(k)}n.remove(I)}function y(I){let _=n.get(I);i.deleteTexture(_.__webglTexture);let k=I.source,J=u.get(k);delete J[_.__cacheKey],a.memory.textures--}function S(I){let _=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(_.__webglFramebuffer[J]))for(let te=0;te<_.__webglFramebuffer[J].length;te++)i.deleteFramebuffer(_.__webglFramebuffer[J][te]);else i.deleteFramebuffer(_.__webglFramebuffer[J]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[J])}else{if(Array.isArray(_.__webglFramebuffer))for(let J=0;J<_.__webglFramebuffer.length;J++)i.deleteFramebuffer(_.__webglFramebuffer[J]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let J=0;J<_.__webglColorRenderbuffer.length;J++)_.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[J]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let k=I.textures;for(let J=0,te=k.length;J<te;J++){let j=n.get(k[J]);j.__webglTexture&&(i.deleteTexture(j.__webglTexture),a.memory.textures--),n.remove(k[J])}n.remove(I)}let R=0;function C(){R=0}function D(){let I=R;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),R+=1,I}function N(I){let _=[];return _.push(I.wrapS),_.push(I.wrapT),_.push(I.wrapR||0),_.push(I.magFilter),_.push(I.minFilter),_.push(I.anisotropy),_.push(I.internalFormat),_.push(I.format),_.push(I.type),_.push(I.generateMipmaps),_.push(I.premultiplyAlpha),_.push(I.flipY),_.push(I.unpackAlignment),_.push(I.colorSpace),_.join()}function V(I,_){let k=n.get(I);if(I.isVideoTexture&&Le(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&k.__version!==I.version){let J=I.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{z(k,I,_);return}}else I.isExternalTexture&&(k.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+_)}function F(I,_){let k=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&k.__version!==I.version){z(k,I,_);return}t.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+_)}function H(I,_){let k=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&k.__version!==I.version){z(k,I,_);return}t.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+_)}function U(I,_){let k=n.get(I);if(I.version>0&&k.__version!==I.version){G(k,I,_);return}t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+_)}let $={[pr]:i.REPEAT,[Yi]:i.CLAMP_TO_EDGE,[za]:i.MIRRORED_REPEAT},Z={[hn]:i.NEAREST,[_f]:i.NEAREST_MIPMAP_NEAREST,[Oo]:i.NEAREST_MIPMAP_LINEAR,[on]:i.LINEAR,[vc]:i.LINEAR_MIPMAP_NEAREST,[$i]:i.LINEAR_MIPMAP_LINEAR},Y={[Rf]:i.NEVER,[Uf]:i.ALWAYS,[Pf]:i.LESS,[Mh]:i.LEQUAL,[Cf]:i.EQUAL,[Df]:i.GEQUAL,[If]:i.GREATER,[Lf]:i.NOTEQUAL};function ne(I,_){if(_.type===_n&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===on||_.magFilter===vc||_.magFilter===Oo||_.magFilter===$i||_.minFilter===on||_.minFilter===vc||_.minFilter===Oo||_.minFilter===$i)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,$[_.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,$[_.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,$[_.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,Z[_.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,Z[_.minFilter]),_.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,Y[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===hn||_.minFilter!==Oo&&_.minFilter!==$i||_.type===_n&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let k=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function ie(I,_){let k=!1;I.__webglInit===void 0&&(I.__webglInit=!0,_.addEventListener("dispose",w));let J=_.source,te=u.get(J);te===void 0&&(te={},u.set(J,te));let j=N(_);if(j!==I.__cacheKey){te[j]===void 0&&(te[j]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,k=!0),te[j].usedTimes++;let Te=te[I.__cacheKey];Te!==void 0&&(te[I.__cacheKey].usedTimes--,Te.usedTimes===0&&y(_)),I.__cacheKey=j,I.__webglTexture=te[j].texture}return k}function ee(I,_,k){return Math.floor(Math.floor(I/k)/_)}function de(I,_,k,J){let j=I.updateRanges;if(j.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,k,J,_.data);else{j.sort((le,Me)=>le.start-Me.start);let Te=0;for(let le=1;le<j.length;le++){let Me=j[Te],Ne=j[le],we=Me.start+Me.count,be=ee(Ne.start,_.width,4),We=ee(Me.start,_.width,4);Ne.start<=we+1&&be===We&&ee(Ne.start+Ne.count-1,_.width,4)===be?Me.count=Math.max(Me.count,Ne.start+Ne.count-Me.start):(++Te,j[Te]=Ne)}j.length=Te+1;let pe=i.getParameter(i.UNPACK_ROW_LENGTH),Ae=i.getParameter(i.UNPACK_SKIP_PIXELS),Re=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let le=0,Me=j.length;le<Me;le++){let Ne=j[le],we=Math.floor(Ne.start/4),be=Math.ceil(Ne.count/4),We=we%_.width,B=Math.floor(we/_.width),fe=be,ye=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,We),i.pixelStorei(i.UNPACK_SKIP_ROWS,B),t.texSubImage2D(i.TEXTURE_2D,0,We,B,fe,ye,k,J,_.data)}I.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,pe),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ae),i.pixelStorei(i.UNPACK_SKIP_ROWS,Re)}}function z(I,_,k){let J=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(J=i.TEXTURE_3D);let te=ie(I,_),j=_.source;t.bindTexture(J,I.__webglTexture,i.TEXTURE0+k);let Te=n.get(j);if(j.version!==Te.__version||te===!0){t.activeTexture(i.TEXTURE0+k);let pe=lt.getPrimaries(lt.workingColorSpace),Ae=_.colorSpace===Ei?null:lt.getPrimaries(_.colorSpace),Re=_.colorSpace===Ei||pe===Ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);let le=v(_.image,!1,s.maxTextureSize);le=Ke(_,le);let Me=r.convert(_.format,_.colorSpace),Ne=r.convert(_.type),we=M(_.internalFormat,Me,Ne,_.colorSpace,_.isVideoTexture);ne(J,_);let be,We=_.mipmaps,B=_.isVideoTexture!==!0,fe=Te.__version===void 0||te===!0,ye=j.dataReady,Pe=A(_,le);if(_.isDepthTexture)we=x(_.format===Cr,_.type),fe&&(B?t.texStorage2D(i.TEXTURE_2D,1,we,le.width,le.height):t.texImage2D(i.TEXTURE_2D,0,we,le.width,le.height,0,Me,Ne,null));else if(_.isDataTexture)if(We.length>0){B&&fe&&t.texStorage2D(i.TEXTURE_2D,Pe,we,We[0].width,We[0].height);for(let ue=0,oe=We.length;ue<oe;ue++)be=We[ue],B?ye&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,be.width,be.height,Me,Ne,be.data):t.texImage2D(i.TEXTURE_2D,ue,we,be.width,be.height,0,Me,Ne,be.data);_.generateMipmaps=!1}else B?(fe&&t.texStorage2D(i.TEXTURE_2D,Pe,we,le.width,le.height),ye&&de(_,le,Me,Ne)):t.texImage2D(i.TEXTURE_2D,0,we,le.width,le.height,0,Me,Ne,le.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){B&&fe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Pe,we,We[0].width,We[0].height,le.depth);for(let ue=0,oe=We.length;ue<oe;ue++)if(be=We[ue],_.format!==pn)if(Me!==null)if(B){if(ye)if(_.layerUpdates.size>0){let Ce=Rh(be.width,be.height,_.format,_.type);for(let He of _.layerUpdates){let ct=be.data.subarray(He*Ce/be.data.BYTES_PER_ELEMENT,(He+1)*Ce/be.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,He,be.width,be.height,1,Me,ct)}_.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,be.width,be.height,le.depth,Me,be.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ue,we,be.width,be.height,le.depth,0,be.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else B?ye&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,be.width,be.height,le.depth,Me,Ne,be.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ue,we,be.width,be.height,le.depth,0,Me,Ne,be.data)}else{B&&fe&&t.texStorage2D(i.TEXTURE_2D,Pe,we,We[0].width,We[0].height);for(let ue=0,oe=We.length;ue<oe;ue++)be=We[ue],_.format!==pn?Me!==null?B?ye&&t.compressedTexSubImage2D(i.TEXTURE_2D,ue,0,0,be.width,be.height,Me,be.data):t.compressedTexImage2D(i.TEXTURE_2D,ue,we,be.width,be.height,0,be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):B?ye&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,be.width,be.height,Me,Ne,be.data):t.texImage2D(i.TEXTURE_2D,ue,we,be.width,be.height,0,Me,Ne,be.data)}else if(_.isDataArrayTexture)if(B){if(fe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Pe,we,le.width,le.height,le.depth),ye)if(_.layerUpdates.size>0){let ue=Rh(le.width,le.height,_.format,_.type);for(let oe of _.layerUpdates){let Ce=le.data.subarray(oe*ue/le.data.BYTES_PER_ELEMENT,(oe+1)*ue/le.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,oe,le.width,le.height,1,Me,Ne,Ce)}_.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,le.width,le.height,le.depth,Me,Ne,le.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,we,le.width,le.height,le.depth,0,Me,Ne,le.data);else if(_.isData3DTexture)B?(fe&&t.texStorage3D(i.TEXTURE_3D,Pe,we,le.width,le.height,le.depth),ye&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,le.width,le.height,le.depth,Me,Ne,le.data)):t.texImage3D(i.TEXTURE_3D,0,we,le.width,le.height,le.depth,0,Me,Ne,le.data);else if(_.isFramebufferTexture){if(fe)if(B)t.texStorage2D(i.TEXTURE_2D,Pe,we,le.width,le.height);else{let ue=le.width,oe=le.height;for(let Ce=0;Ce<Pe;Ce++)t.texImage2D(i.TEXTURE_2D,Ce,we,ue,oe,0,Me,Ne,null),ue>>=1,oe>>=1}}else if(We.length>0){if(B&&fe){let ue=Oe(We[0]);t.texStorage2D(i.TEXTURE_2D,Pe,we,ue.width,ue.height)}for(let ue=0,oe=We.length;ue<oe;ue++)be=We[ue],B?ye&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,Me,Ne,be):t.texImage2D(i.TEXTURE_2D,ue,we,Me,Ne,be);_.generateMipmaps=!1}else if(B){if(fe){let ue=Oe(le);t.texStorage2D(i.TEXTURE_2D,Pe,we,ue.width,ue.height)}ye&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Me,Ne,le)}else t.texImage2D(i.TEXTURE_2D,0,we,Me,Ne,le);p(_)&&m(J),Te.__version=j.version,_.onUpdate&&_.onUpdate(_)}I.__version=_.version}function G(I,_,k){if(_.image.length!==6)return;let J=ie(I,_),te=_.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+k);let j=n.get(te);if(te.version!==j.__version||J===!0){t.activeTexture(i.TEXTURE0+k);let Te=lt.getPrimaries(lt.workingColorSpace),pe=_.colorSpace===Ei?null:lt.getPrimaries(_.colorSpace),Ae=_.colorSpace===Ei||Te===pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);let Re=_.isCompressedTexture||_.image[0].isCompressedTexture,le=_.image[0]&&_.image[0].isDataTexture,Me=[];for(let oe=0;oe<6;oe++)!Re&&!le?Me[oe]=v(_.image[oe],!0,s.maxCubemapSize):Me[oe]=le?_.image[oe].image:_.image[oe],Me[oe]=Ke(_,Me[oe]);let Ne=Me[0],we=r.convert(_.format,_.colorSpace),be=r.convert(_.type),We=M(_.internalFormat,we,be,_.colorSpace),B=_.isVideoTexture!==!0,fe=j.__version===void 0||J===!0,ye=te.dataReady,Pe=A(_,Ne);ne(i.TEXTURE_CUBE_MAP,_);let ue;if(Re){B&&fe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Pe,We,Ne.width,Ne.height);for(let oe=0;oe<6;oe++){ue=Me[oe].mipmaps;for(let Ce=0;Ce<ue.length;Ce++){let He=ue[Ce];_.format!==pn?we!==null?B?ye&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ce,0,0,He.width,He.height,we,He.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ce,We,He.width,He.height,0,He.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ce,0,0,He.width,He.height,we,be,He.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ce,We,He.width,He.height,0,we,be,He.data)}}}else{if(ue=_.mipmaps,B&&fe){ue.length>0&&Pe++;let oe=Oe(Me[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Pe,We,oe.width,oe.height)}for(let oe=0;oe<6;oe++)if(le){B?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,Me[oe].width,Me[oe].height,we,be,Me[oe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,We,Me[oe].width,Me[oe].height,0,we,be,Me[oe].data);for(let Ce=0;Ce<ue.length;Ce++){let ct=ue[Ce].image[oe].image;B?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ce+1,0,0,ct.width,ct.height,we,be,ct.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ce+1,We,ct.width,ct.height,0,we,be,ct.data)}}else{B?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,we,be,Me[oe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,We,we,be,Me[oe]);for(let Ce=0;Ce<ue.length;Ce++){let He=ue[Ce];B?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ce+1,0,0,we,be,He.image[oe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ce+1,We,we,be,He.image[oe])}}}p(_)&&m(i.TEXTURE_CUBE_MAP),j.__version=te.version,_.onUpdate&&_.onUpdate(_)}I.__version=_.version}function se(I,_,k,J,te,j){let Te=r.convert(k.format,k.colorSpace),pe=r.convert(k.type),Ae=M(k.internalFormat,Te,pe,k.colorSpace),Re=n.get(_),le=n.get(k);if(le.__renderTarget=_,!Re.__hasExternalTextures){let Me=Math.max(1,_.width>>j),Ne=Math.max(1,_.height>>j);te===i.TEXTURE_3D||te===i.TEXTURE_2D_ARRAY?t.texImage3D(te,j,Ae,Me,Ne,_.depth,0,Te,pe,null):t.texImage2D(te,j,Ae,Me,Ne,0,Te,pe,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),xe(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,te,le.__webglTexture,0,Fe(_)):(te===i.TEXTURE_2D||te>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,te,le.__webglTexture,j),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ae(I,_,k){if(i.bindRenderbuffer(i.RENDERBUFFER,I),_.depthBuffer){let J=_.depthTexture,te=J&&J.isDepthTexture?J.type:null,j=x(_.stencilBuffer,te),Te=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=Fe(_);xe(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pe,j,_.width,_.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,pe,j,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,j,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Te,i.RENDERBUFFER,I)}else{let J=_.textures;for(let te=0;te<J.length;te++){let j=J[te],Te=r.convert(j.format,j.colorSpace),pe=r.convert(j.type),Ae=M(j.internalFormat,Te,pe,j.colorSpace),Re=Fe(_);k&&xe(_)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Re,Ae,_.width,_.height):xe(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Re,Ae,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,Ae,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function re(I,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=n.get(_.depthTexture);J.__renderTarget=_,(!J.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),V(_.depthTexture,0);let te=J.__webglTexture,j=Fe(_);if(_.depthTexture.format===mr)xe(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,te,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,te,0);else if(_.depthTexture.format===Cr)xe(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,te,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,te,0);else throw new Error("Unknown depthTexture format")}function q(I){let _=n.get(I),k=I.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==I.depthTexture){let J=I.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),J){let te=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,J.removeEventListener("dispose",te)};J.addEventListener("dispose",te),_.__depthDisposeCallback=te}_.__boundDepthTexture=J}if(I.depthTexture&&!_.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");let J=I.texture.mipmaps;J&&J.length>0?re(_.__webglFramebuffer[0],I):re(_.__webglFramebuffer,I)}else if(k){_.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[J]),_.__webglDepthbuffer[J]===void 0)_.__webglDepthbuffer[J]=i.createRenderbuffer(),ae(_.__webglDepthbuffer[J],I,!1);else{let te=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=_.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,j)}}else{let J=I.texture.mipmaps;if(J&&J.length>0?t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),ae(_.__webglDepthbuffer,I,!1);else{let te=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,j)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ee(I,_,k){let J=n.get(I);_!==void 0&&se(J.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&q(I)}function L(I){let _=I.texture,k=n.get(I),J=n.get(_);I.addEventListener("dispose",T);let te=I.textures,j=I.isWebGLCubeRenderTarget===!0,Te=te.length>1;if(Te||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=_.version,a.memory.textures++),j){k.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(_.mipmaps&&_.mipmaps.length>0){k.__webglFramebuffer[pe]=[];for(let Ae=0;Ae<_.mipmaps.length;Ae++)k.__webglFramebuffer[pe][Ae]=i.createFramebuffer()}else k.__webglFramebuffer[pe]=i.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){k.__webglFramebuffer=[];for(let pe=0;pe<_.mipmaps.length;pe++)k.__webglFramebuffer[pe]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(Te)for(let pe=0,Ae=te.length;pe<Ae;pe++){let Re=n.get(te[pe]);Re.__webglTexture===void 0&&(Re.__webglTexture=i.createTexture(),a.memory.textures++)}if(I.samples>0&&xe(I)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let pe=0;pe<te.length;pe++){let Ae=te[pe];k.__webglColorRenderbuffer[pe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[pe]);let Re=r.convert(Ae.format,Ae.colorSpace),le=r.convert(Ae.type),Me=M(Ae.internalFormat,Re,le,Ae.colorSpace,I.isXRRenderTarget===!0),Ne=Fe(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ne,Me,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,k.__webglColorRenderbuffer[pe])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),ae(k.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(j){t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),ne(i.TEXTURE_CUBE_MAP,_);for(let pe=0;pe<6;pe++)if(_.mipmaps&&_.mipmaps.length>0)for(let Ae=0;Ae<_.mipmaps.length;Ae++)se(k.__webglFramebuffer[pe][Ae],I,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ae);else se(k.__webglFramebuffer[pe],I,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);p(_)&&m(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Te){for(let pe=0,Ae=te.length;pe<Ae;pe++){let Re=te[pe],le=n.get(Re),Me=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Me=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Me,le.__webglTexture),ne(Me,Re),se(k.__webglFramebuffer,I,Re,i.COLOR_ATTACHMENT0+pe,Me,0),p(Re)&&m(Me)}t.unbindTexture()}else{let pe=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(pe=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(pe,J.__webglTexture),ne(pe,_),_.mipmaps&&_.mipmaps.length>0)for(let Ae=0;Ae<_.mipmaps.length;Ae++)se(k.__webglFramebuffer[Ae],I,_,i.COLOR_ATTACHMENT0,pe,Ae);else se(k.__webglFramebuffer,I,_,i.COLOR_ATTACHMENT0,pe,0);p(_)&&m(pe),t.unbindTexture()}I.depthBuffer&&q(I)}function De(I){let _=I.textures;for(let k=0,J=_.length;k<J;k++){let te=_[k];if(p(te)){let j=b(I),Te=n.get(te).__webglTexture;t.bindTexture(j,Te),m(j),t.unbindTexture()}}}let ge=[],ve=[];function he(I){if(I.samples>0){if(xe(I)===!1){let _=I.textures,k=I.width,J=I.height,te=i.COLOR_BUFFER_BIT,j=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Te=n.get(I),pe=_.length>1;if(pe)for(let Re=0;Re<_.length;Re++)t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer);let Ae=I.texture.mipmaps;Ae&&Ae.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let Re=0;Re<_.length;Re++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(te|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(te|=i.STENCIL_BUFFER_BIT)),pe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Te.__webglColorRenderbuffer[Re]);let le=n.get(_[Re]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,le,0)}i.blitFramebuffer(0,0,k,J,0,0,k,J,te,i.NEAREST),l===!0&&(ge.length=0,ve.length=0,ge.push(i.COLOR_ATTACHMENT0+Re),I.depthBuffer&&I.resolveDepthBuffer===!1&&(ge.push(j),ve.push(j),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ve)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ge))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),pe)for(let Re=0;Re<_.length;Re++){t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,Te.__webglColorRenderbuffer[Re]);let le=n.get(_[Re]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.TEXTURE_2D,le,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let _=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function Fe(I){return Math.min(s.maxSamples,I.samples)}function xe(I){let _=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Le(I){let _=a.render.frame;d.get(I)!==_&&(d.set(I,_),I.update())}function Ke(I,_){let k=I.colorSpace,J=I.format,te=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||k!==Ms&&k!==Ei&&(lt.getTransfer(k)===mt?(J!==pn||te!==wn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),_}function Oe(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=D,this.resetTextureUnits=C,this.setTexture2D=V,this.setTexture2DArray=F,this.setTexture3D=H,this.setTextureCube=U,this.rebindTextures=Ee,this.setupRenderTarget=L,this.updateRenderTargetMipmap=De,this.updateMultisampleRenderTarget=he,this.setupDepthRenderbuffer=q,this.setupFrameBufferTexture=se,this.useMultisampledRTT=xe}function f1(i,e){function t(n,s=Ei){let r,a=lt.getTransfer(s);if(n===wn)return i.UNSIGNED_BYTE;if(n===yc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===bc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===gh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===vh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ph)return i.BYTE;if(n===mh)return i.SHORT;if(n===Rr)return i.UNSIGNED_SHORT;if(n===xc)return i.INT;if(n===es)return i.UNSIGNED_INT;if(n===_n)return i.FLOAT;if(n===ts)return i.HALF_FLOAT;if(n===xh)return i.ALPHA;if(n===yh)return i.RGB;if(n===pn)return i.RGBA;if(n===mr)return i.DEPTH_COMPONENT;if(n===Cr)return i.DEPTH_STENCIL;if(n===Ir)return i.RED;if(n===Mc)return i.RED_INTEGER;if(n===bh)return i.RG;if(n===Sc)return i.RG_INTEGER;if(n===wc)return i.RGBA_INTEGER;if(n===zo||n===Bo||n===ko||n===Vo)if(a===mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===zo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===zo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Bo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ko)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Vo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===_c||n===Tc||n===Ac||n===Ec)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===_c)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Tc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ac)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ec)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Rc||n===Pc||n===Cc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Rc||n===Pc)return a===mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Cc)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ic||n===Lc||n===Dc||n===Uc||n===Nc||n===Fc||n===Oc||n===zc||n===Bc||n===kc||n===Vc||n===Hc||n===Gc||n===Wc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ic)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Lc)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Dc)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Uc)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Nc)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Fc)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Oc)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===zc)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Bc)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===kc)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Vc)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Hc)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Gc)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Wc)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Xc||n===qc||n===Yc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Xc)return a===mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===qc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Yc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Jc||n===Zc||n===jc||n===Kc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Jc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Zc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===jc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Kc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Pr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var d1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,p1=`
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

}`,Vh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Eo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Mt({vertexShader:d1,fragmentShader:p1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new $e(new dn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Hh=class extends wi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,d=null,h=null,u=null,f=null,g=null,v=typeof XRWebGLBinding<"u",p=new Vh,m={},b=t.getContextAttributes(),M=null,x=null,A=[],w=[],T=new je,E=null,y=new zt;y.viewport=new tt;let S=new zt;S.viewport=new tt;let R=[y,S],C=new oc,D=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let G=A[z];return G===void 0&&(G=new br,A[z]=G),G.getTargetRaySpace()},this.getControllerGrip=function(z){let G=A[z];return G===void 0&&(G=new br,A[z]=G),G.getGripSpace()},this.getHand=function(z){let G=A[z];return G===void 0&&(G=new br,A[z]=G),G.getHandSpace()};function V(z){let G=w.indexOf(z.inputSource);if(G===-1)return;let se=A[G];se!==void 0&&(se.update(z.inputSource,z.frame,c||a),se.dispatchEvent({type:z.type,data:z.inputSource}))}function F(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",H);for(let z=0;z<A.length;z++){let G=w[z];G!==null&&(w[z]=null,A[z].disconnect(G))}D=null,N=null,p.reset();for(let z in m)delete m[z];e.setRenderTarget(M),f=null,u=null,h=null,s=null,x=null,de.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){o=z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(z){c=z},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",F),s.addEventListener("inputsourceschange",H),b.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(T),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let se=null,ae=null,re=null;b.depth&&(re=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,se=b.stencil?Cr:mr,ae=b.stencil?Pr:es);let q={colorFormat:t.RGBA8,depthFormat:re,scaleFactor:r};h=this.getBinding(),u=h.createProjectionLayer(q),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),x=new un(u.textureWidth,u.textureHeight,{format:pn,type:wn,depthTexture:new Ao(u.textureWidth,u.textureHeight,ae,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let se={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,se),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new un(f.framebufferWidth,f.framebufferHeight,{format:pn,type:wn,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),de.setContext(s),de.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function H(z){for(let G=0;G<z.removed.length;G++){let se=z.removed[G],ae=w.indexOf(se);ae>=0&&(w[ae]=null,A[ae].disconnect(se))}for(let G=0;G<z.added.length;G++){let se=z.added[G],ae=w.indexOf(se);if(ae===-1){for(let q=0;q<A.length;q++)if(q>=w.length){w.push(se),ae=q;break}else if(w[q]===null){w[q]=se,ae=q;break}if(ae===-1)break}let re=A[ae];re&&re.connect(se)}}let U=new O,$=new O;function Z(z,G,se){U.setFromMatrixPosition(G.matrixWorld),$.setFromMatrixPosition(se.matrixWorld);let ae=U.distanceTo($),re=G.projectionMatrix.elements,q=se.projectionMatrix.elements,Ee=re[14]/(re[10]-1),L=re[14]/(re[10]+1),De=(re[9]+1)/re[5],ge=(re[9]-1)/re[5],ve=(re[8]-1)/re[0],he=(q[8]+1)/q[0],Fe=Ee*ve,xe=Ee*he,Le=ae/(-ve+he),Ke=Le*-ve;if(G.matrixWorld.decompose(z.position,z.quaternion,z.scale),z.translateX(Ke),z.translateZ(Le),z.matrixWorld.compose(z.position,z.quaternion,z.scale),z.matrixWorldInverse.copy(z.matrixWorld).invert(),re[10]===-1)z.projectionMatrix.copy(G.projectionMatrix),z.projectionMatrixInverse.copy(G.projectionMatrixInverse);else{let Oe=Ee+Le,I=L+Le,_=Fe-Ke,k=xe+(ae-Ke),J=De*L/I*Oe,te=ge*L/I*Oe;z.projectionMatrix.makePerspective(_,k,J,te,Oe,I),z.projectionMatrixInverse.copy(z.projectionMatrix).invert()}}function Y(z,G){G===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(G.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;let G=z.near,se=z.far;p.texture!==null&&(p.depthNear>0&&(G=p.depthNear),p.depthFar>0&&(se=p.depthFar)),C.near=S.near=y.near=G,C.far=S.far=y.far=se,(D!==C.near||N!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),D=C.near,N=C.far),C.layers.mask=z.layers.mask|6,y.layers.mask=C.layers.mask&3,S.layers.mask=C.layers.mask&5;let ae=z.parent,re=C.cameras;Y(C,ae);for(let q=0;q<re.length;q++)Y(re[q],ae);re.length===2?Z(C,y,S):C.projectionMatrix.copy(y.projectionMatrix),ne(z,C,ae)};function ne(z,G,se){se===null?z.matrix.copy(G.matrixWorld):(z.matrix.copy(se.matrixWorld),z.matrix.invert(),z.matrix.multiply(G.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(G.projectionMatrix),z.projectionMatrixInverse.copy(G.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=gr*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(z){l=z,u!==null&&(u.fixedFoveation=z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=z)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(C)},this.getCameraTexture=function(z){return m[z]};let ie=null;function ee(z,G){if(d=G.getViewerPose(c||a),g=G,d!==null){let se=d.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let ae=!1;se.length!==C.cameras.length&&(C.cameras.length=0,ae=!0);for(let L=0;L<se.length;L++){let De=se[L],ge=null;if(f!==null)ge=f.getViewport(De);else{let he=h.getViewSubImage(u,De);ge=he.viewport,L===0&&(e.setRenderTargetTextures(x,he.colorTexture,he.depthStencilTexture),e.setRenderTarget(x))}let ve=R[L];ve===void 0&&(ve=new zt,ve.layers.enable(L),ve.viewport=new tt,R[L]=ve),ve.matrix.fromArray(De.transform.matrix),ve.matrix.decompose(ve.position,ve.quaternion,ve.scale),ve.projectionMatrix.fromArray(De.projectionMatrix),ve.projectionMatrixInverse.copy(ve.projectionMatrix).invert(),ve.viewport.set(ge.x,ge.y,ge.width,ge.height),L===0&&(C.matrix.copy(ve.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),ae===!0&&C.cameras.push(ve)}let re=s.enabledFeatures;if(re&&re.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){h=n.getBinding();let L=h.getDepthInformation(se[0]);L&&L.isValid&&L.texture&&p.init(L,s.renderState)}if(re&&re.includes("camera-access")&&v){e.state.unbindTexture(),h=n.getBinding();for(let L=0;L<se.length;L++){let De=se[L].camera;if(De){let ge=m[De];ge||(ge=new Eo,m[De]=ge);let ve=h.getCameraImage(De);ge.sourceTexture=ve}}}}for(let se=0;se<A.length;se++){let ae=w[se],re=A[se];ae!==null&&re!==void 0&&re.update(ae,G,c||a)}ie&&ie(z,G),G.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:G}),g=null}let de=new ld;de.setAnimationLoop(ee),this.setAnimationLoop=function(z){ie=z},this.dispose=function(){}}},Us=new fn,m1=new at;function g1(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Th(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,b,M,x){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),h(p,m)):m.isMeshPhongMaterial?(r(p,m),d(p,m)):m.isMeshStandardMaterial?(r(p,m),u(p,m),m.isMeshPhysicalMaterial&&f(p,m,x)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),v(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,b,M):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Jt&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Jt&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let b=e.get(m),M=b.envMap,x=b.envMapRotation;M&&(p.envMap.value=M,Us.copy(x),Us.x*=-1,Us.y*=-1,Us.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Us.y*=-1,Us.z*=-1),p.envMapRotation.value.setFromMatrix4(m1.makeRotationFromEuler(Us)),p.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,b,M){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*b,p.scale.value=M*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function d(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function h(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,b){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Jt&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=b.texture,p.transmissionSamplerSize.value.set(b.width,b.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function v(p,m){let b=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(b.matrixWorld),p.nearDistance.value=b.shadow.camera.near,p.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function v1(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,M){let x=M.program;n.uniformBlockBinding(b,x)}function c(b,M){let x=s[b.id];x===void 0&&(g(b),x=d(b),s[b.id]=x,b.addEventListener("dispose",p));let A=M.program;n.updateUBOMapping(b,A);let w=e.render.frame;r[b.id]!==w&&(u(b),r[b.id]=w)}function d(b){let M=h();b.__bindingPointIndex=M;let x=i.createBuffer(),A=b.__size,w=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,A,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,x),x}function h(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(b){let M=s[b.id],x=b.uniforms,A=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let w=0,T=x.length;w<T;w++){let E=Array.isArray(x[w])?x[w]:[x[w]];for(let y=0,S=E.length;y<S;y++){let R=E[y];if(f(R,w,y,A)===!0){let C=R.__offset,D=Array.isArray(R.value)?R.value:[R.value],N=0;for(let V=0;V<D.length;V++){let F=D[V],H=v(F);typeof F=="number"||typeof F=="boolean"?(R.__data[0]=F,i.bufferSubData(i.UNIFORM_BUFFER,C+N,R.__data)):F.isMatrix3?(R.__data[0]=F.elements[0],R.__data[1]=F.elements[1],R.__data[2]=F.elements[2],R.__data[3]=0,R.__data[4]=F.elements[3],R.__data[5]=F.elements[4],R.__data[6]=F.elements[5],R.__data[7]=0,R.__data[8]=F.elements[6],R.__data[9]=F.elements[7],R.__data[10]=F.elements[8],R.__data[11]=0):(F.toArray(R.__data,N),N+=H.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,C,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(b,M,x,A){let w=b.value,T=M+"_"+x;if(A[T]===void 0)return typeof w=="number"||typeof w=="boolean"?A[T]=w:A[T]=w.clone(),!0;{let E=A[T];if(typeof w=="number"||typeof w=="boolean"){if(E!==w)return A[T]=w,!0}else if(E.equals(w)===!1)return E.copy(w),!0}return!1}function g(b){let M=b.uniforms,x=0,A=16;for(let T=0,E=M.length;T<E;T++){let y=Array.isArray(M[T])?M[T]:[M[T]];for(let S=0,R=y.length;S<R;S++){let C=y[S],D=Array.isArray(C.value)?C.value:[C.value];for(let N=0,V=D.length;N<V;N++){let F=D[N],H=v(F),U=x%A,$=U%H.boundary,Z=U+$;x+=$,Z!==0&&A-Z<H.storage&&(x+=A-Z),C.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=x,x+=H.storage}}}let w=x%A;return w>0&&(x+=A-w),b.__size=x,b.__cache={},this}function v(b){let M={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(M.boundary=4,M.storage=4):b.isVector2?(M.boundary=8,M.storage=8):b.isVector3||b.isColor?(M.boundary=16,M.storage=12):b.isVector4?(M.boundary=16,M.storage=16):b.isMatrix3?(M.boundary=48,M.storage=48):b.isMatrix4?(M.boundary=64,M.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),M}function p(b){let M=b.target;M.removeEventListener("dispose",p);let x=a.indexOf(M.__bindingPointIndex);a.splice(x,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function m(){for(let b in s)i.deleteBuffer(s[b]);a=[],s={},r={}}return{bind:l,update:c,dispose:m}}var il=class{constructor(e={}){let{canvas:t=Nf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let g=new Uint32Array(4),v=new Int32Array(4),p=null,m=null,b=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ai,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,A=!1;this._outputColorSpace=rn;let w=0,T=0,E=null,y=-1,S=null,R=new tt,C=new tt,D=null,N=new ze(0),V=0,F=t.width,H=t.height,U=1,$=null,Z=null,Y=new tt(0,0,F,H),ne=new tt(0,0,F,H),ie=!1,ee=new Sr,de=!1,z=!1,G=new at,se=new O,ae=new tt,re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},q=!1;function Ee(){return E===null?U:1}let L=n;function De(P,W){return t.getContext(P,W)}try{let P={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ye,!1),t.addEventListener("webglcontextrestored",Pe,!1),t.addEventListener("webglcontextcreationerror",ue,!1),L===null){let W="webgl2";if(L=De(W,P),L===null)throw De(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let ge,ve,he,Fe,xe,Le,Ke,Oe,I,_,k,J,te,j,Te,pe,Ae,Re,le,Me,Ne,we,be,We;function B(){ge=new Nv(L),ge.init(),we=new f1(L,ge),ve=new Rv(L,ge,e,we),he=new h1(L,ge),ve.reversedDepthBuffer&&u&&he.buffers.depth.setReversed(!0),Fe=new zv(L),xe=new Kx,Le=new u1(L,ge,he,xe,ve,we,Fe),Ke=new Cv(x),Oe=new Uv(x),I=new Wm(L),be=new Av(L,I),_=new Fv(L,I,Fe,be),k=new kv(L,_,I,Fe),le=new Bv(L,ve,Le),pe=new Pv(xe),J=new jx(x,Ke,Oe,ge,ve,be,pe),te=new g1(x,xe),j=new $x,Te=new r1(ge),Re=new Tv(x,Ke,Oe,he,k,f,l),Ae=new c1(x,k,ve),We=new v1(L,Fe,ve,he),Me=new Ev(L,ge,Fe),Ne=new Ov(L,ge,Fe),Fe.programs=J.programs,x.capabilities=ve,x.extensions=ge,x.properties=xe,x.renderLists=j,x.shadowMap=Ae,x.state=he,x.info=Fe}B();let fe=new Hh(x,L);this.xr=fe,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let P=ge.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=ge.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(P){P!==void 0&&(U=P,this.setSize(F,H,!1))},this.getSize=function(P){return P.set(F,H)},this.setSize=function(P,W,K=!0){if(fe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=P,H=W,t.width=Math.floor(P*U),t.height=Math.floor(W*U),K===!0&&(t.style.width=P+"px",t.style.height=W+"px"),this.setViewport(0,0,P,W)},this.getDrawingBufferSize=function(P){return P.set(F*U,H*U).floor()},this.setDrawingBufferSize=function(P,W,K){F=P,H=W,U=K,t.width=Math.floor(P*K),t.height=Math.floor(W*K),this.setViewport(0,0,P,W)},this.getCurrentViewport=function(P){return P.copy(R)},this.getViewport=function(P){return P.copy(Y)},this.setViewport=function(P,W,K,Q){P.isVector4?Y.set(P.x,P.y,P.z,P.w):Y.set(P,W,K,Q),he.viewport(R.copy(Y).multiplyScalar(U).round())},this.getScissor=function(P){return P.copy(ne)},this.setScissor=function(P,W,K,Q){P.isVector4?ne.set(P.x,P.y,P.z,P.w):ne.set(P,W,K,Q),he.scissor(C.copy(ne).multiplyScalar(U).round())},this.getScissorTest=function(){return ie},this.setScissorTest=function(P){he.setScissorTest(ie=P)},this.setOpaqueSort=function(P){$=P},this.setTransparentSort=function(P){Z=P},this.getClearColor=function(P){return P.copy(Re.getClearColor())},this.setClearColor=function(){Re.setClearColor(...arguments)},this.getClearAlpha=function(){return Re.getClearAlpha()},this.setClearAlpha=function(){Re.setClearAlpha(...arguments)},this.clear=function(P=!0,W=!0,K=!0){let Q=0;if(P){let X=!1;if(E!==null){let me=E.texture.format;X=me===wc||me===Sc||me===Mc}if(X){let me=E.texture.type,_e=me===wn||me===es||me===Rr||me===Pr||me===yc||me===bc,Ue=Re.getClearColor(),Ie=Re.getClearAlpha(),Xe=Ue.r,Ye=Ue.g,ke=Ue.b;_e?(g[0]=Xe,g[1]=Ye,g[2]=ke,g[3]=Ie,L.clearBufferuiv(L.COLOR,0,g)):(v[0]=Xe,v[1]=Ye,v[2]=ke,v[3]=Ie,L.clearBufferiv(L.COLOR,0,v))}else Q|=L.COLOR_BUFFER_BIT}W&&(Q|=L.DEPTH_BUFFER_BIT),K&&(Q|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ye,!1),t.removeEventListener("webglcontextrestored",Pe,!1),t.removeEventListener("webglcontextcreationerror",ue,!1),Re.dispose(),j.dispose(),Te.dispose(),xe.dispose(),Ke.dispose(),Oe.dispose(),k.dispose(),be.dispose(),We.dispose(),J.dispose(),fe.dispose(),fe.removeEventListener("sessionstart",Yt),fe.removeEventListener("sessionend",pi),Kt.stop()};function ye(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function Pe(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let P=Fe.autoReset,W=Ae.enabled,K=Ae.autoUpdate,Q=Ae.needsUpdate,X=Ae.type;B(),Fe.autoReset=P,Ae.enabled=W,Ae.autoUpdate=K,Ae.needsUpdate=Q,Ae.type=X}function ue(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function oe(P){let W=P.target;W.removeEventListener("dispose",oe),Ce(W)}function Ce(P){He(P),xe.remove(P)}function He(P){let W=xe.get(P).programs;W!==void 0&&(W.forEach(function(K){J.releaseProgram(K)}),P.isShaderMaterial&&J.releaseShaderCache(P))}this.renderBufferDirect=function(P,W,K,Q,X,me){W===null&&(W=re);let _e=X.isMesh&&X.matrixWorld.determinant()<0,Ue=Bp(P,W,K,Q,X);he.setMaterial(Q,_e);let Ie=K.index,Xe=1;if(Q.wireframe===!0){if(Ie=_.getWireframeAttribute(K),Ie===void 0)return;Xe=2}let Ye=K.drawRange,ke=K.attributes.position,rt=Ye.start*Xe,vt=(Ye.start+Ye.count)*Xe;me!==null&&(rt=Math.max(rt,me.start*Xe),vt=Math.min(vt,(me.start+me.count)*Xe)),Ie!==null?(rt=Math.max(rt,0),vt=Math.min(vt,Ie.count)):ke!=null&&(rt=Math.max(rt,0),vt=Math.min(vt,ke.count));let Pt=vt-rt;if(Pt<0||Pt===1/0)return;be.setup(X,Q,Ue,K,Ie);let St,bt=Me;if(Ie!==null&&(St=I.get(Ie),bt=Ne,bt.setIndex(St)),X.isMesh)Q.wireframe===!0?(he.setLineWidth(Q.wireframeLinewidth*Ee()),bt.setMode(L.LINES)):bt.setMode(L.TRIANGLES);else if(X.isLine){let Ge=Q.linewidth;Ge===void 0&&(Ge=1),he.setLineWidth(Ge*Ee()),X.isLineSegments?bt.setMode(L.LINES):X.isLineLoop?bt.setMode(L.LINE_LOOP):bt.setMode(L.LINE_STRIP)}else X.isPoints?bt.setMode(L.POINTS):X.isSprite&&bt.setMode(L.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)xr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),bt.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(ge.get("WEBGL_multi_draw"))bt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Ge=X._multiDrawStarts,Tt=X._multiDrawCounts,ft=X._multiDrawCount,xn=Ie?I.get(Ie).bytesPerElement:1,Qs=xe.get(Q).currentProgram.getUniforms();for(let yn=0;yn<ft;yn++)Qs.setValue(L,"_gl_DrawID",yn),bt.render(Ge[yn]/xn,Tt[yn])}else if(X.isInstancedMesh)bt.renderInstances(rt,Pt,X.count);else if(K.isInstancedBufferGeometry){let Ge=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Tt=Math.min(K.instanceCount,Ge);bt.renderInstances(rt,Pt,Tt)}else bt.render(rt,Pt)};function ct(P,W,K){P.transparent===!0&&P.side===gt&&P.forceSinglePass===!1?(P.side=Jt,P.needsUpdate=!0,fa(P,W,K),P.side=Si,P.needsUpdate=!0,fa(P,W,K),P.side=gt):fa(P,W,K)}this.compile=function(P,W,K=null){K===null&&(K=P),m=Te.get(K),m.init(W),M.push(m),K.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(m.pushLight(X),X.castShadow&&m.pushShadow(X))}),P!==K&&P.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(m.pushLight(X),X.castShadow&&m.pushShadow(X))}),m.setupLights();let Q=new Set;return P.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let me=X.material;if(me)if(Array.isArray(me))for(let _e=0;_e<me.length;_e++){let Ue=me[_e];ct(Ue,K,X),Q.add(Ue)}else ct(me,K,X),Q.add(me)}),m=M.pop(),Q},this.compileAsync=function(P,W,K=null){let Q=this.compile(P,W,K);return new Promise(X=>{function me(){if(Q.forEach(function(_e){xe.get(_e).currentProgram.isReady()&&Q.delete(_e)}),Q.size===0){X(P);return}setTimeout(me,10)}ge.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let st=null;function Ot(P){st&&st(P)}function Yt(){Kt.stop()}function pi(){Kt.start()}let Kt=new ld;Kt.setAnimationLoop(Ot),typeof self<"u"&&Kt.setContext(self),this.setAnimationLoop=function(P){st=P,fe.setAnimationLoop(P),P===null?Kt.stop():Kt.start()},fe.addEventListener("sessionstart",Yt),fe.addEventListener("sessionend",pi),this.render=function(P,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),fe.enabled===!0&&fe.isPresenting===!0&&(fe.cameraAutoUpdate===!0&&fe.updateCamera(W),W=fe.getCamera()),P.isScene===!0&&P.onBeforeRender(x,P,W,E),m=Te.get(P,M.length),m.init(W),M.push(m),G.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),ee.setFromProjectionMatrix(G,Hn,W.reversedDepth),z=this.localClippingEnabled,de=pe.init(this.clippingPlanes,z),p=j.get(P,b.length),p.init(),b.push(p),fe.enabled===!0&&fe.isPresenting===!0){let me=x.xr.getDepthSensingMesh();me!==null&&Bi(me,W,-1/0,x.sortObjects)}Bi(P,W,0,x.sortObjects),p.finish(),x.sortObjects===!0&&p.sort($,Z),q=fe.enabled===!1||fe.isPresenting===!1||fe.hasDepthSensing()===!1,q&&Re.addToRenderList(p,P),this.info.render.frame++,de===!0&&pe.beginShadows();let K=m.state.shadowsArray;Ae.render(K,P,W),de===!0&&pe.endShadows(),this.info.autoReset===!0&&this.info.reset();let Q=p.opaque,X=p.transmissive;if(m.setupLights(),W.isArrayCamera){let me=W.cameras;if(X.length>0)for(let _e=0,Ue=me.length;_e<Ue;_e++){let Ie=me[_e];to(Q,X,P,Ie)}q&&Re.render(P);for(let _e=0,Ue=me.length;_e<Ue;_e++){let Ie=me[_e];eo(p,P,Ie,Ie.viewport)}}else X.length>0&&to(Q,X,P,W),q&&Re.render(P),eo(p,P,W);E!==null&&T===0&&(Le.updateMultisampleRenderTarget(E),Le.updateRenderTargetMipmap(E)),P.isScene===!0&&P.onAfterRender(x,P,W),be.resetDefaultState(),y=-1,S=null,M.pop(),M.length>0?(m=M[M.length-1],de===!0&&pe.setGlobalState(x.clippingPlanes,m.state.camera)):m=null,b.pop(),b.length>0?p=b[b.length-1]:p=null};function Bi(P,W,K,Q){if(P.visible===!1)return;if(P.layers.test(W.layers)){if(P.isGroup)K=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(W);else if(P.isLight)m.pushLight(P),P.castShadow&&m.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||ee.intersectsSprite(P)){Q&&ae.setFromMatrixPosition(P.matrixWorld).applyMatrix4(G);let _e=k.update(P),Ue=P.material;Ue.visible&&p.push(P,_e,Ue,K,ae.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||ee.intersectsObject(P))){let _e=k.update(P),Ue=P.material;if(Q&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),ae.copy(P.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),ae.copy(_e.boundingSphere.center)),ae.applyMatrix4(P.matrixWorld).applyMatrix4(G)),Array.isArray(Ue)){let Ie=_e.groups;for(let Xe=0,Ye=Ie.length;Xe<Ye;Xe++){let ke=Ie[Xe],rt=Ue[ke.materialIndex];rt&&rt.visible&&p.push(P,_e,rt,K,ae.z,ke)}}else Ue.visible&&p.push(P,_e,Ue,K,ae.z,null)}}let me=P.children;for(let _e=0,Ue=me.length;_e<Ue;_e++)Bi(me[_e],W,K,Q)}function eo(P,W,K,Q){let X=P.opaque,me=P.transmissive,_e=P.transparent;m.setupLightsView(K),de===!0&&pe.setGlobalState(x.clippingPlanes,K),Q&&he.viewport(R.copy(Q)),X.length>0&&Pn(X,W,K),me.length>0&&Pn(me,W,K),_e.length>0&&Pn(_e,W,K),he.buffers.depth.setTest(!0),he.buffers.depth.setMask(!0),he.buffers.color.setMask(!0),he.setPolygonOffset(!1)}function to(P,W,K,Q){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[Q.id]===void 0&&(m.state.transmissionRenderTarget[Q.id]=new un(1,1,{generateMipmaps:!0,type:ge.has("EXT_color_buffer_half_float")||ge.has("EXT_color_buffer_float")?ts:wn,minFilter:$i,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:lt.workingColorSpace}));let me=m.state.transmissionRenderTarget[Q.id],_e=Q.viewport||R;me.setSize(_e.z*x.transmissionResolutionScale,_e.w*x.transmissionResolutionScale);let Ue=x.getRenderTarget(),Ie=x.getActiveCubeFace(),Xe=x.getActiveMipmapLevel();x.setRenderTarget(me),x.getClearColor(N),V=x.getClearAlpha(),V<1&&x.setClearColor(16777215,.5),x.clear(),q&&Re.render(K);let Ye=x.toneMapping;x.toneMapping=Ai;let ke=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),m.setupLightsView(Q),de===!0&&pe.setGlobalState(x.clippingPlanes,Q),Pn(P,K,Q),Le.updateMultisampleRenderTarget(me),Le.updateRenderTargetMipmap(me),ge.has("WEBGL_multisampled_render_to_texture")===!1){let rt=!1;for(let vt=0,Pt=W.length;vt<Pt;vt++){let St=W[vt],bt=St.object,Ge=St.geometry,Tt=St.material,ft=St.group;if(Tt.side===gt&&bt.layers.test(Q.layers)){let xn=Tt.side;Tt.side=Jt,Tt.needsUpdate=!0,fs(bt,K,Q,Ge,Tt,ft),Tt.side=xn,Tt.needsUpdate=!0,rt=!0}}rt===!0&&(Le.updateMultisampleRenderTarget(me),Le.updateRenderTargetMipmap(me))}x.setRenderTarget(Ue,Ie,Xe),x.setClearColor(N,V),ke!==void 0&&(Q.viewport=ke),x.toneMapping=Ye}function Pn(P,W,K){let Q=W.isScene===!0?W.overrideMaterial:null;for(let X=0,me=P.length;X<me;X++){let _e=P[X],Ue=_e.object,Ie=_e.geometry,Xe=_e.group,Ye=_e.material;Ye.allowOverride===!0&&Q!==null&&(Ye=Q),Ue.layers.test(K.layers)&&fs(Ue,W,K,Ie,Ye,Xe)}}function fs(P,W,K,Q,X,me){P.onBeforeRender(x,W,K,Q,X,me),P.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),X.onBeforeRender(x,W,K,Q,P,me),X.transparent===!0&&X.side===gt&&X.forceSinglePass===!1?(X.side=Jt,X.needsUpdate=!0,x.renderBufferDirect(K,W,Q,X,P,me),X.side=Si,X.needsUpdate=!0,x.renderBufferDirect(K,W,Q,X,P,me),X.side=gt):x.renderBufferDirect(K,W,Q,X,P,me),P.onAfterRender(x,W,K,Q,X,me)}function fa(P,W,K){W.isScene!==!0&&(W=re);let Q=xe.get(P),X=m.state.lights,me=m.state.shadowsArray,_e=X.state.version,Ue=J.getParameters(P,X.state,me,W,K),Ie=J.getProgramCacheKey(Ue),Xe=Q.programs;Q.environment=P.isMeshStandardMaterial?W.environment:null,Q.fog=W.fog,Q.envMap=(P.isMeshStandardMaterial?Oe:Ke).get(P.envMap||Q.environment),Q.envMapRotation=Q.environment!==null&&P.envMap===null?W.environmentRotation:P.envMapRotation,Xe===void 0&&(P.addEventListener("dispose",oe),Xe=new Map,Q.programs=Xe);let Ye=Xe.get(Ie);if(Ye!==void 0){if(Q.currentProgram===Ye&&Q.lightsStateVersion===_e)return Mu(P,Ue),Ye}else Ue.uniforms=J.getUniforms(P),P.onBeforeCompile(Ue,x),Ye=J.acquireProgram(Ue,Ie),Xe.set(Ie,Ye),Q.uniforms=Ue.uniforms;let ke=Q.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(ke.clippingPlanes=pe.uniform),Mu(P,Ue),Q.needsLights=Vp(P),Q.lightsStateVersion=_e,Q.needsLights&&(ke.ambientLightColor.value=X.state.ambient,ke.lightProbe.value=X.state.probe,ke.directionalLights.value=X.state.directional,ke.directionalLightShadows.value=X.state.directionalShadow,ke.spotLights.value=X.state.spot,ke.spotLightShadows.value=X.state.spotShadow,ke.rectAreaLights.value=X.state.rectArea,ke.ltc_1.value=X.state.rectAreaLTC1,ke.ltc_2.value=X.state.rectAreaLTC2,ke.pointLights.value=X.state.point,ke.pointLightShadows.value=X.state.pointShadow,ke.hemisphereLights.value=X.state.hemi,ke.directionalShadowMap.value=X.state.directionalShadowMap,ke.directionalShadowMatrix.value=X.state.directionalShadowMatrix,ke.spotShadowMap.value=X.state.spotShadowMap,ke.spotLightMatrix.value=X.state.spotLightMatrix,ke.spotLightMap.value=X.state.spotLightMap,ke.pointShadowMap.value=X.state.pointShadowMap,ke.pointShadowMatrix.value=X.state.pointShadowMatrix),Q.currentProgram=Ye,Q.uniformsList=null,Ye}function bu(P){if(P.uniformsList===null){let W=P.currentProgram.getUniforms();P.uniformsList=Ur.seqWithValue(W.seq,P.uniforms)}return P.uniformsList}function Mu(P,W){let K=xe.get(P);K.outputColorSpace=W.outputColorSpace,K.batching=W.batching,K.batchingColor=W.batchingColor,K.instancing=W.instancing,K.instancingColor=W.instancingColor,K.instancingMorph=W.instancingMorph,K.skinning=W.skinning,K.morphTargets=W.morphTargets,K.morphNormals=W.morphNormals,K.morphColors=W.morphColors,K.morphTargetsCount=W.morphTargetsCount,K.numClippingPlanes=W.numClippingPlanes,K.numIntersection=W.numClipIntersection,K.vertexAlphas=W.vertexAlphas,K.vertexTangents=W.vertexTangents,K.toneMapping=W.toneMapping}function Bp(P,W,K,Q,X){W.isScene!==!0&&(W=re),Le.resetTextureUnits();let me=W.fog,_e=Q.isMeshStandardMaterial?W.environment:null,Ue=E===null?x.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:Ms,Ie=(Q.isMeshStandardMaterial?Oe:Ke).get(Q.envMap||_e),Xe=Q.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,Ye=!!K.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),ke=!!K.morphAttributes.position,rt=!!K.morphAttributes.normal,vt=!!K.morphAttributes.color,Pt=Ai;Q.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(Pt=x.toneMapping);let St=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,bt=St!==void 0?St.length:0,Ge=xe.get(Q),Tt=m.state.lights;if(de===!0&&(z===!0||P!==S)){let nn=P===S&&Q.id===y;pe.setState(Q,P,nn)}let ft=!1;Q.version===Ge.__version?(Ge.needsLights&&Ge.lightsStateVersion!==Tt.state.version||Ge.outputColorSpace!==Ue||X.isBatchedMesh&&Ge.batching===!1||!X.isBatchedMesh&&Ge.batching===!0||X.isBatchedMesh&&Ge.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&Ge.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&Ge.instancing===!1||!X.isInstancedMesh&&Ge.instancing===!0||X.isSkinnedMesh&&Ge.skinning===!1||!X.isSkinnedMesh&&Ge.skinning===!0||X.isInstancedMesh&&Ge.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Ge.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Ge.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Ge.instancingMorph===!1&&X.morphTexture!==null||Ge.envMap!==Ie||Q.fog===!0&&Ge.fog!==me||Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==pe.numPlanes||Ge.numIntersection!==pe.numIntersection)||Ge.vertexAlphas!==Xe||Ge.vertexTangents!==Ye||Ge.morphTargets!==ke||Ge.morphNormals!==rt||Ge.morphColors!==vt||Ge.toneMapping!==Pt||Ge.morphTargetsCount!==bt)&&(ft=!0):(ft=!0,Ge.__version=Q.version);let xn=Ge.currentProgram;ft===!0&&(xn=fa(Q,W,X));let Qs=!1,yn=!1,no=!1,At=xn.getUniforms(),Cn=Ge.uniforms;if(he.useProgram(xn.program)&&(Qs=!0,yn=!0,no=!0),Q.id!==y&&(y=Q.id,yn=!0),Qs||S!==P){he.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),At.setValue(L,"projectionMatrix",P.projectionMatrix),At.setValue(L,"viewMatrix",P.matrixWorldInverse);let ln=At.map.cameraPosition;ln!==void 0&&ln.setValue(L,se.setFromMatrixPosition(P.matrixWorld)),ve.logarithmicDepthBuffer&&At.setValue(L,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&At.setValue(L,"isOrthographic",P.isOrthographicCamera===!0),S!==P&&(S=P,yn=!0,no=!0)}if(X.isSkinnedMesh){At.setOptional(L,X,"bindMatrix"),At.setOptional(L,X,"bindMatrixInverse");let nn=X.skeleton;nn&&(nn.boneTexture===null&&nn.computeBoneTexture(),At.setValue(L,"boneTexture",nn.boneTexture,Le))}X.isBatchedMesh&&(At.setOptional(L,X,"batchingTexture"),At.setValue(L,"batchingTexture",X._matricesTexture,Le),At.setOptional(L,X,"batchingIdTexture"),At.setValue(L,"batchingIdTexture",X._indirectTexture,Le),At.setOptional(L,X,"batchingColorTexture"),X._colorsTexture!==null&&At.setValue(L,"batchingColorTexture",X._colorsTexture,Le));let In=K.morphAttributes;if((In.position!==void 0||In.normal!==void 0||In.color!==void 0)&&le.update(X,K,xn),(yn||Ge.receiveShadow!==X.receiveShadow)&&(Ge.receiveShadow=X.receiveShadow,At.setValue(L,"receiveShadow",X.receiveShadow)),Q.isMeshGouraudMaterial&&Q.envMap!==null&&(Cn.envMap.value=Ie,Cn.flipEnvMap.value=Ie.isCubeTexture&&Ie.isRenderTargetTexture===!1?-1:1),Q.isMeshStandardMaterial&&Q.envMap===null&&W.environment!==null&&(Cn.envMapIntensity.value=W.environmentIntensity),yn&&(At.setValue(L,"toneMappingExposure",x.toneMappingExposure),Ge.needsLights&&kp(Cn,no),me&&Q.fog===!0&&te.refreshFogUniforms(Cn,me),te.refreshMaterialUniforms(Cn,Q,U,H,m.state.transmissionRenderTarget[P.id]),Ur.upload(L,bu(Ge),Cn,Le)),Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(Ur.upload(L,bu(Ge),Cn,Le),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&At.setValue(L,"center",X.center),At.setValue(L,"modelViewMatrix",X.modelViewMatrix),At.setValue(L,"normalMatrix",X.normalMatrix),At.setValue(L,"modelMatrix",X.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){let nn=Q.uniformsGroups;for(let ln=0,Pl=nn.length;ln<Pl;ln++){let ds=nn[ln];We.update(ds,xn),We.bind(ds,xn)}}return xn}function kp(P,W){P.ambientLightColor.needsUpdate=W,P.lightProbe.needsUpdate=W,P.directionalLights.needsUpdate=W,P.directionalLightShadows.needsUpdate=W,P.pointLights.needsUpdate=W,P.pointLightShadows.needsUpdate=W,P.spotLights.needsUpdate=W,P.spotLightShadows.needsUpdate=W,P.rectAreaLights.needsUpdate=W,P.hemisphereLights.needsUpdate=W}function Vp(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(P,W,K){let Q=xe.get(P);Q.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),xe.get(P.texture).__webglTexture=W,xe.get(P.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:K,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,W){let K=xe.get(P);K.__webglFramebuffer=W,K.__useDefaultFramebuffer=W===void 0};let Hp=L.createFramebuffer();this.setRenderTarget=function(P,W=0,K=0){E=P,w=W,T=K;let Q=!0,X=null,me=!1,_e=!1;if(P){let Ie=xe.get(P);if(Ie.__useDefaultFramebuffer!==void 0)he.bindFramebuffer(L.FRAMEBUFFER,null),Q=!1;else if(Ie.__webglFramebuffer===void 0)Le.setupRenderTarget(P);else if(Ie.__hasExternalTextures)Le.rebindTextures(P,xe.get(P.texture).__webglTexture,xe.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let ke=P.depthTexture;if(Ie.__boundDepthTexture!==ke){if(ke!==null&&xe.has(ke)&&(P.width!==ke.image.width||P.height!==ke.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Le.setupDepthRenderbuffer(P)}}let Xe=P.texture;(Xe.isData3DTexture||Xe.isDataArrayTexture||Xe.isCompressedArrayTexture)&&(_e=!0);let Ye=xe.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Ye[W])?X=Ye[W][K]:X=Ye[W],me=!0):P.samples>0&&Le.useMultisampledRTT(P)===!1?X=xe.get(P).__webglMultisampledFramebuffer:Array.isArray(Ye)?X=Ye[K]:X=Ye,R.copy(P.viewport),C.copy(P.scissor),D=P.scissorTest}else R.copy(Y).multiplyScalar(U).floor(),C.copy(ne).multiplyScalar(U).floor(),D=ie;if(K!==0&&(X=Hp),he.bindFramebuffer(L.FRAMEBUFFER,X)&&Q&&he.drawBuffers(P,X),he.viewport(R),he.scissor(C),he.setScissorTest(D),me){let Ie=xe.get(P.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+W,Ie.__webglTexture,K)}else if(_e){let Ie=W;for(let Xe=0;Xe<P.textures.length;Xe++){let Ye=xe.get(P.textures[Xe]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Xe,Ye.__webglTexture,K,Ie)}}else if(P!==null&&K!==0){let Ie=xe.get(P.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ie.__webglTexture,K)}y=-1},this.readRenderTargetPixels=function(P,W,K,Q,X,me,_e,Ue=0){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ie=xe.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&_e!==void 0&&(Ie=Ie[_e]),Ie){he.bindFramebuffer(L.FRAMEBUFFER,Ie);try{let Xe=P.textures[Ue],Ye=Xe.format,ke=Xe.type;if(!ve.textureFormatReadable(Ye)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ve.textureTypeReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=P.width-Q&&K>=0&&K<=P.height-X&&(P.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Ue),L.readPixels(W,K,Q,X,we.convert(Ye),we.convert(ke),me))}finally{let Xe=E!==null?xe.get(E).__webglFramebuffer:null;he.bindFramebuffer(L.FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(P,W,K,Q,X,me,_e,Ue=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ie=xe.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&_e!==void 0&&(Ie=Ie[_e]),Ie)if(W>=0&&W<=P.width-Q&&K>=0&&K<=P.height-X){he.bindFramebuffer(L.FRAMEBUFFER,Ie);let Xe=P.textures[Ue],Ye=Xe.format,ke=Xe.type;if(!ve.textureFormatReadable(Ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ve.textureTypeReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let rt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,rt),L.bufferData(L.PIXEL_PACK_BUFFER,me.byteLength,L.STREAM_READ),P.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Ue),L.readPixels(W,K,Q,X,we.convert(Ye),we.convert(ke),0);let vt=E!==null?xe.get(E).__webglFramebuffer:null;he.bindFramebuffer(L.FRAMEBUFFER,vt);let Pt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Ff(L,Pt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,rt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,me),L.deleteBuffer(rt),L.deleteSync(Pt),me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,W=null,K=0){let Q=Math.pow(2,-K),X=Math.floor(P.image.width*Q),me=Math.floor(P.image.height*Q),_e=W!==null?W.x:0,Ue=W!==null?W.y:0;Le.setTexture2D(P,0),L.copyTexSubImage2D(L.TEXTURE_2D,K,0,0,_e,Ue,X,me),he.unbindTexture()};let Gp=L.createFramebuffer(),Wp=L.createFramebuffer();this.copyTextureToTexture=function(P,W,K=null,Q=null,X=0,me=null){me===null&&(X!==0?(xr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),me=X,X=0):me=0);let _e,Ue,Ie,Xe,Ye,ke,rt,vt,Pt,St=P.isCompressedTexture?P.mipmaps[me]:P.image;if(K!==null)_e=K.max.x-K.min.x,Ue=K.max.y-K.min.y,Ie=K.isBox3?K.max.z-K.min.z:1,Xe=K.min.x,Ye=K.min.y,ke=K.isBox3?K.min.z:0;else{let In=Math.pow(2,-X);_e=Math.floor(St.width*In),Ue=Math.floor(St.height*In),P.isDataArrayTexture?Ie=St.depth:P.isData3DTexture?Ie=Math.floor(St.depth*In):Ie=1,Xe=0,Ye=0,ke=0}Q!==null?(rt=Q.x,vt=Q.y,Pt=Q.z):(rt=0,vt=0,Pt=0);let bt=we.convert(W.format),Ge=we.convert(W.type),Tt;W.isData3DTexture?(Le.setTexture3D(W,0),Tt=L.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(Le.setTexture2DArray(W,0),Tt=L.TEXTURE_2D_ARRAY):(Le.setTexture2D(W,0),Tt=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,W.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,W.unpackAlignment);let ft=L.getParameter(L.UNPACK_ROW_LENGTH),xn=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Qs=L.getParameter(L.UNPACK_SKIP_PIXELS),yn=L.getParameter(L.UNPACK_SKIP_ROWS),no=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,St.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,St.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Xe),L.pixelStorei(L.UNPACK_SKIP_ROWS,Ye),L.pixelStorei(L.UNPACK_SKIP_IMAGES,ke);let At=P.isDataArrayTexture||P.isData3DTexture,Cn=W.isDataArrayTexture||W.isData3DTexture;if(P.isDepthTexture){let In=xe.get(P),nn=xe.get(W),ln=xe.get(In.__renderTarget),Pl=xe.get(nn.__renderTarget);he.bindFramebuffer(L.READ_FRAMEBUFFER,ln.__webglFramebuffer),he.bindFramebuffer(L.DRAW_FRAMEBUFFER,Pl.__webglFramebuffer);for(let ds=0;ds<Ie;ds++)At&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,xe.get(P).__webglTexture,X,ke+ds),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,xe.get(W).__webglTexture,me,Pt+ds)),L.blitFramebuffer(Xe,Ye,_e,Ue,rt,vt,_e,Ue,L.DEPTH_BUFFER_BIT,L.NEAREST);he.bindFramebuffer(L.READ_FRAMEBUFFER,null),he.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(X!==0||P.isRenderTargetTexture||xe.has(P)){let In=xe.get(P),nn=xe.get(W);he.bindFramebuffer(L.READ_FRAMEBUFFER,Gp),he.bindFramebuffer(L.DRAW_FRAMEBUFFER,Wp);for(let ln=0;ln<Ie;ln++)At?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,In.__webglTexture,X,ke+ln):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,In.__webglTexture,X),Cn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,nn.__webglTexture,me,Pt+ln):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,nn.__webglTexture,me),X!==0?L.blitFramebuffer(Xe,Ye,_e,Ue,rt,vt,_e,Ue,L.COLOR_BUFFER_BIT,L.NEAREST):Cn?L.copyTexSubImage3D(Tt,me,rt,vt,Pt+ln,Xe,Ye,_e,Ue):L.copyTexSubImage2D(Tt,me,rt,vt,Xe,Ye,_e,Ue);he.bindFramebuffer(L.READ_FRAMEBUFFER,null),he.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Cn?P.isDataTexture||P.isData3DTexture?L.texSubImage3D(Tt,me,rt,vt,Pt,_e,Ue,Ie,bt,Ge,St.data):W.isCompressedArrayTexture?L.compressedTexSubImage3D(Tt,me,rt,vt,Pt,_e,Ue,Ie,bt,St.data):L.texSubImage3D(Tt,me,rt,vt,Pt,_e,Ue,Ie,bt,Ge,St):P.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,me,rt,vt,_e,Ue,bt,Ge,St.data):P.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,me,rt,vt,St.width,St.height,bt,St.data):L.texSubImage2D(L.TEXTURE_2D,me,rt,vt,_e,Ue,bt,Ge,St);L.pixelStorei(L.UNPACK_ROW_LENGTH,ft),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,xn),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Qs),L.pixelStorei(L.UNPACK_SKIP_ROWS,yn),L.pixelStorei(L.UNPACK_SKIP_IMAGES,no),me===0&&W.generateMipmaps&&L.generateMipmap(Tt),he.unbindTexture()},this.initRenderTarget=function(P){xe.get(P).__webglFramebuffer===void 0&&Le.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?Le.setTextureCube(P,0):P.isData3DTexture?Le.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?Le.setTexture2DArray(P,0):Le.setTexture2D(P,0),he.unbindTexture()},this.resetState=function(){w=0,T=0,E=null,he.reset(),be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=lt._getUnpackColorSpace()}};var x1=`
attribute vec4 riderBind;
uniform mat4 riderJoint[14];
uniform vec4 riderRot[14], riderRace;
uniform highp sampler2D riderGuide;
uniform vec4 riderForces, riderBroom;
varying float strandHighlight; varying vec2 strawDensity;
#ifdef KESTREL_RIDER_DETAIL
varying vec4 vFinish;
varying vec2 vBundle;
void finishRider(vec3 p,vec3 n) {
  int kind=int(riderBind.x), lane=int(riderBind.y);
  float u=riderBind.z/32767., a=riderBind.w/4096.;
  // Fibre coordinates live on the rest mesh, so the lines stay on the
  // same locks and reeds even when their guides are in motion.
  float seed=fract((riderBind.y+1.)*.618034);
  vFinish=vec4(0.,0.,u,1.);
  vBundle=vec2(0.);
  if(kind==4) {
    vec2 offset=vec2(p.y,p.z+6.7*u);
    vec3 radial=vec3(offset,0.)/max(.01,length(offset));
    vBundle=(normalMatrix*radial).xy;
    float across=dot(n.yz,vec2(-sin(a),cos(a)));
    vFinish=vec4(4.,seed,u,across);
  } else if(kind==2) {
    vFinish=vec4(2.,seed,u,dot(n.xy,vec2(.83,-.56)));
  } else if(kind==3 || kind==1 || kind==7) {
    // Both sides of the joined sleeve and forearm carry one finish
    // index. Resolve the exposed skin from its paint in the fragment.
    float ao=kind==1?mix(.57,1.,smoothstep(.05,.55,u)):1.;
    if(kind==3)ao=.66+.34*smoothstep(0.,.35,u);
    vFinish=vec4(kind==3?3.:1.,p.y+.46*p.x,p.z-.56*p.x,ao);
  } else if(kind==8 || (kind==0 && lane>=8)) {
    float ao=kind==0 && lane<10?1.-.38*smoothstep(-13.,-1.,p.z):1.;
    vFinish=vec4(5.,0.,0.,ao);
  }
}
#endif
const int fromBone[8]=int[8](1,1,1,1,4,5,6,7);
const int toBone[8]=int[8](3,2,4,5,6,7,12,13);
vec2 rotor(vec2 xy,float radiansIn) {
  float c=cos(radiansIn),s=sin(radiansIn);
  return mat2(c,s,-s,c)*xy;
}
vec3 turnRig(vec4 q,vec3 v) {
  return v+2.*cross(q.xyz,cross(q.xyz,v)+q.w*v);
}
vec4 mixRig(vec4 a,vec4 b,float t) {
  float d=dot(a,b);
  if(d<0.) { d=-d; b=-b; }
  if(d>.9995) return normalize(mix(a,b,t));
  float theta=acos(d);
  return (sin((1.-t)*theta)*a+sin(t*theta)*b)/sin(theta);
}
void moveRider(inout vec3 p,inout vec3 n) {
  int kind=int(riderBind.x), lane=int(riderBind.y);
  float u=riderBind.z/32767., a=riderBind.w/4096.;
  float t=riderForces.x, draft=riderForces.y, drift=riderForces.z, gust=riderForces.w;
  float eddy=riderBroom.x, cane=riderBroom.y, surge=riderBroom.z, load=riderBroom.w;
  int joint=0,other=0;
  float blend=0.;
  strandHighlight=0.; strawDensity=vec2(0.);
  if(kind==0) {
    joint=lane;
  } else if(kind==7) {
    joint=fromBone[lane]; other=toBone[lane]; blend=u;
    if(lane==0 && u>0.) {
      vec4 hinge=vec4(34.56,0.,53.99,1.);
      vec4 rot=mixRig(riderRot[joint],riderRot[other],u);
      p=mix(riderJoint[joint]*hinge,riderJoint[other]*hinge,u).xyz+turnRig(rot,p-hinge.xyz);
      n=turnRig(rot,n);
      return;
    }
    if(lane>=2) {
      float side=lane%2==0?-1.:1.;
      vec3 elbow=vec3(35.,22.*side,17.);
      if(lane>=6 || (lane>=4 && a<0.)) {
        vec3 rest=side>0.?vec3(61.7,6.15,10.4):vec3(48.6,-6.2,9.35);
        vec3 along=normalize(rest-elbow);
        if(lane>=6 && u>=1.) {
          p=(riderJoint[other]*vec4(p,1.)).xyz;
          n=mat3(riderJoint[other])*n;
        } else {
          vec3 shaft=normalize(vec3(1.,0.,.066));
          vec3 plane=(side<0.?riderRace.w>1.5:riderRace.w<-.5)?normalize(cross(shaft,along)):normalize(cross(along,vec3(0.,0.,side)));
          p=rest+reflect(p-rest,plane);
          n=reflect(n,plane);
          if(lane<6) {
            vec3 hinge=mix(rest,elbow,.967);
            float span=dot(p-hinge,along);
            p=hinge+along*max(.35,span)+(p-hinge-along*span)*smoothstep(-.75,3.25,span);
            p=(riderJoint[other]*vec4(p,1.)).xyz;
            n=mat3(riderJoint[other])*n;
            return;
          }
          // Rotate each cross section around the straight forearm, so there
          // is no pinch or broken seam during a side-to-side handoff.
          vec3 centre=rest+along*dot(along,p-rest);
          vec4 section=mixRig(riderRot[joint],riderRot[other],smoothstep(0.,1.,u));
          p=(riderJoint[joint]*vec4(centre,1.)).xyz+turnRig(section,p-centre);
          n=turnRig(section,n);
        }
        return;
      }
      if(lane>=4) {
        vec4 rot=mixRig(riderRot[joint],riderRot[other],u);
        p=(riderJoint[joint]*vec4(elbow,1.)).xyz+turnRig(rot,p-elbow);
        n=turnRig(rot,n);
        return;
      }
      if(u>0. && u<1.) {
        vec4 pivot=vec4(lane<4?vec3(25.,side*15.,41.):elbow,1.);
        vec4 rot=mixRig(riderRot[joint],riderRot[other],u);
        p=mix(riderJoint[joint]*pivot,riderJoint[other]*pivot,u).xyz+turnRig(rot,p-pivot.xyz);
        n=turnRig(rot,n);
        return;
      }
    }
  } else if(kind==8) {
    joint=3;
  } else if(kind==1) {
    joint=2; other=1; blend=smoothstep(10.,25.,p.z)*(1.-u);
    float ca=cos(a),sa=sin(a), rear=1.-smoothstep(-.42,.85,ca);
    // Recut both layers on the same material coordinates. Leave the
    // waist seam in place and taper the back clear of the saddle.
    // Gather only the lining's inner seam into a small ring at the
    // waist. The open torso would show through the dress in deep banks.
    if(u==0. && p.z<25.9) {
      p=vec3(8.+.6*ca,.6*sa,25.76);
      n=vec3(0.,0.,-1.);
    }
    float tail=u*rear;
    p.x+=11.*tail*u;
    p.z+=u*(10.+2.6*rear);
    float sweep=clamp(draft+.14*surge,0.,1.);
    float flow=riderRace.z;
    float side=.72*drift+.15*eddy;
    float panel=u*(1.-.80*smoothstep(.06,.94,ca));
    p+=panel*vec3(-(4.5+3.*ca)*sweep-1.5*surge-2.*flow,
      sa*(-3.2*sweep+2.3*flow)+4.6*side,1.8*sweep+3.1*flow+2.2*sa*side);
    // Broad camber changes slowly. Faster ripples run down the loose
    // edge only, with bounded displacement through the whole bank.
    float pulse=sin(2.*a-1.1*t+2.2*u+.18*eddy);
    float tip=smoothstep(.34,1.,u);
    float wave=sin(3.*a+6.6*u-2.36*t+.24*pulse);
    float ripple=sin(9.*a+10.*u-2.67*t+.09*wave);
    float air=clamp(.43*gust+.57*flow,0.,1.);
    p+=air*panel*vec3(.84*pulse,1.8*sa*pulse,1.75*pulse);
    p+=tip*air*(.23+.77*rear)*vec3(1.2*wave,1.1*ripple*sa,2.1*wave+1.02*ripple);
    n.xz=rotor(n.xz,-.18*tail*sweep+.09*tip*wave*air);
  } else if(kind==2) {
    joint=3;
    strandHighlight=lane<48?1.:2.;
    vec4 mid=texelFetch(riderGuide,ivec2(0,lane),0);
    vec3 tip=texelFetch(riderGuide,ivec2(1,lane),0).xyz;
    // The fine hairs extend beyond the sculpted bob in bind pose.
    // Ease them back into its silhouette before moving the locks.
    float rear=1.-smoothstep(11.,34.,p.x);
    float reach=smoothstep(.1,1.,u)*(1.-.94*smoothstep(33.,46.,p.x));
    float layer=a>.5?.24:(lane<48?.94:.82);
    float sway=.56*sin(.73*t+u*4.+p.y*.08);
    vec3 offset=mix(mid.xyz,tip,u)+gust*vec3(0.,sway,.52*sin(5.*u-t+.2*p.y));
    offset*=reach*layer;
    p+=offset;
    vec3 shell=vec3(26.5,.62,72.5);
    vec3 lock=p-shell;
    float radius=length(lock/vec3(19.7,18.6,17.));
    float extra=max(0.,radius-.92);
    float limit=.92+.11*extra/(.11+extra);
    p-=lock*(1.-min(1.,limit/max(radius,.001)))*smoothstep(.12,.69,u)*(1.-smoothstep(30.,40.,p.x));
    p.z-=rear*reach*max(0.,p.z-73.)*.68;
    vec3 centre=vec3(29.182,.62,73.528), radii=vec3(13.516,13.552,13.908);
    vec3 rel=(p-centre)/radii;
    if(u>.23 && dot(rel,rel)<1.) p=centre+normalize(rel)*radii;
    // Blend very fine filaments toward the lock normal so they do not
    // catch the sun as single bright pixels as the rider banks.
    n=normalize(mix(n,normalize(p-centre),lane<48?.14:.68));
    n.xz=rotor(n.xz,.022*offset.x);
  } else if(kind==3) {
    joint=3;
    float side=lane==0?-1.:1.;
    // Only the outer loops flex. The knot and sewn edges stay fixed.
    float hinge=smoothstep(.18,.70,u);
    float flap=sin(2.37*t+1.7*side+.15*eddy-2.2*u);
    float ripple=sin(5.6*u-2.68*t+side*1.8);
    float flow=clamp(.77*draft+.22*surge+.14*gust*flap,0.,1.);
    float roll=-radians(hinge*(side*gust*(9.*flap+2.*eddy)+5.*drift));
    float tilt=radians(hinge*(14.*flow+5.*flap*gust));
    float yaw=radians(side*hinge*(12.*flow+5.*gust*flap));
    vec3 knot=vec3(24.5,-1.6,88.1);
    p-=knot;
    p.z-=sin(a)*1.85*flow*hinge;
    p.y*=1.-.13*flow*hinge;
    p.yz=rotor(p.yz,roll); n.yz=rotor(n.yz,roll);
    p.xz=rotor(p.xz,tilt); n.xz=rotor(n.xz,tilt);
    p.xy=rotor(p.xy,yaw); n.xy=rotor(n.xy,yaw);
    p+=knot+hinge*vec3(-1.7*load-.75*surge,1.9*drift,1.45*gust*flap+1.32*gust*sin(a)*ripple);
  } else if(kind==4) {
    vec4 mid=texelFetch(riderGuide,ivec2(0,288+lane),0);
    vec4 tip=texelFetch(riderGuide,ivec2(1,288+lane),0);
    float b=max(0.,(u-.19)/.81), flex=b*b*(2.-b);
    vec3 d=mix(mid.xyz,tip.xyz,b)*b*b;
    // Stay close to the authored spread. The rigid shaft and binding
    // keep their own colour, with occlusion rising across the loose end.
    d.yz-=vec2(p.y,p.z+6.7*u)*(.015*flex*cane*draft);
    p+=d;
    float radius=length(vec2(p.y,p.z+6.7*u));
    float core=1.-smoothstep(9.+5.*u,14.+10.*u,radius);
    // Look down the bound bundle into the darker gaps at its cut end.
    vec3 shaft=normalize(modelViewMatrix[2].xyz);
    vec3 eye=normalize(-modelViewMatrix[3].xyz);
    float endView=smoothstep(.46,.98,dot(shaft,eye));
    float shade=smoothstep(.4,.93,u)*(.75+2.9*core)*mix(.23,1.,endView);
    strawDensity=vec2(shade,1.);
    // Bend beyond the binding. Apply this after sampling bundle density
    // so the dark centre and lit rim travel with the reeds.
    vec2 swing=flex*vec2(mid.w,tip.w);
    p.yz+=swing;
    n.x+=dot(n.yz,d.yz+swing)*.012;
  }
  mat4 bone=riderJoint[joint];
  if(blend>0.) bone=bone*(1.-blend)+riderJoint[other]*blend;
  p=(bone*vec4(p,1.)).xyz;
  if(kind==1) {
    // Keep the front seam over the shaft and the back clear of the seat.
    float seat=16.15*smoothstep(0.,13.,-p.x)*(1.-smoothstep(3.,15.,abs(p.y)));
    float shaft=20.*smoothstep(4.,16.,p.x)*(1.-smoothstep(5.,17.,abs(p.y)));
    p.z=max(p.z,max(seat,shaft)-12.);
  }
  n=normalize(mat3(bone)*n);
}
`,y1=`
varying float strandHighlight; varying vec2 strawDensity;
#ifdef KESTREL_RIDER_DETAIL
varying vec4 vFinish;
varying vec2 vBundle;
// Fade the grooves to their average before they become subpixel.
float fibreLine(float phase,float footprint) {
  return sin(phase)*(1.-smoothstep(1.,3.1,footprint));
}
#endif
`,b1=`
  vec3 key=vec3(.55), sun=vec3(0.,1.,0.);
  #if NUM_DIR_LIGHTS > 0
    key=directionalLights[0].color*.37;
    sun=directionalLights[0].direction;
  #endif
  float grazing=1.-abs(dot(normal,geometryViewDir));
  float rim=grazing*grazing;
  float back=smoothstep(-.3,.92,-dot(geometryViewDir,sun));
  float wrap=smoothstep(-.5,.7,dot(normal,sun)+.45*back);
  vec3 tint=key*(.32+.68*wrap);
  vec3 paint=diffuseColor.rgb;
  vec3 width=fwidth(vFinish.yzw);
  int finishId=int(vFinish.x+.5);
  if(finishId==1 || finishId==5) {
    if(paint.r>.40 && paint.g>.18)finishId=5;
    else if(finishId==5)finishId=0;
  }
  if(finishId==4) {
    float seed=vFinish.y,u=vFinish.z;
    float facing=smoothstep(-.55,.58,dot(vBundle,sun.xy));
    float ribs=fibreLine(7.5*vFinish.w+seed*18.+3.*u,7.5*width.z);
    float glint=smoothstep(.68,.98,seed)*(.24+.76*facing);
    // The outer crown takes a diffuse, warm wash of transmitted light.
    // The densely overlapped centre still falls away to dark chestnut.
    float depth=strawDensity.x;
    float exposed=smoothstep(.4,2.7,depth);
    vec3 straw=mix(outgoingLight,paint*(.62+.56*facing),.60);
    straw*=vec3(1.04,.85,.86)*(.63+.46*seed+.24*ribs);
    straw+=key*vec3(.48,.31,.23)*(.04+glint)*(.76+.24*ribs);
    straw*=exp(-vec3(.90,1.09,1.08)*depth);
    // Grazing light can catch the exposed fibres even when looking
    // down the bundle. Keep that scattering shallow at the cut end.
    float scatter=smoothstep(.17,.48,u)*exp(-.66*depth);
    straw+=key*vec3(.24,.115,.09)*scatter*(.24+.76*glint)*(.77+.23*ribs);
    straw+=vec3(.003,.001,.003)*exposed;
    outgoingLight=straw;
  } else if(finishId==2) {
    float fibres=fibreLine(vFinish.w*8.+vFinish.y*24.,8.*width.z);
    float crown=1.-smoothstep(.09,.34,abs(vFinish.z-.42+.095*vFinish.w));
    vec3 silk=key*vec3(.185,.113,.108)*(.32+.78*vFinish.y);
    outgoingLight=mix(outgoingLight,paint*.88,.25)*(.92+.18*fibres);
    outgoingLight+=silk*(.10+.94*crown*(.34+.66*wrap)+.54*rim);
  } else if(finishId==1 || finishId==3) {
    float weave=fibreLine(vFinish.y*6.,width.x*6.)*fibreLine(vFinish.z*5.,width.y*5.);
    // Broad fabric sheen with a soft rolloff on the shoulders and bow.
    vec3 softSpec=totalSpecular/(1.+16.*totalSpecular);
    vec3 nap=finishId==3?vec3(.29,.066,.077):vec3(.099,.065,.174);
    outgoingLight=(totalDiffuse+softSpec)*(.97+.07*weave);
    outgoingLight+=nap*tint*(.12+.85*rim+.22*back);
    outgoingLight*=vFinish.w;
  } else if(finishId==5) {
    outgoingLight=mix(outgoingLight,paint*vec3(.80,.74,.89),.23);
    outgoingLight=(outgoingLight+tint*vec3(.16,.06,.042)*grazing)*vFinish.w;
  } else {
    outgoingLight+=tint*(.036+.14*min(paint,vec3(.3)))*rim;
  }
`;function pd(i,e,t,n,s,r,a){i.onBeforeCompile=o=>{Object.assign(o.uniforms,{riderJoint:{value:e},riderGuide:{value:t},riderForces:{value:n},riderBroom:{value:s},riderRot:{value:r},riderRace:{value:a}}),o.vertexShader=x1+o.vertexShader.replace("#include <beginnormal_vertex>",`
        vec3 pRig=100.*vec3(-position.z,position.x,position.y);
        vec3 nRig=vec3(-normal.z,normal.x,normal.y);
        #ifdef KESTREL_RIDER_DETAIL
          finishRider(pRig,nRig);
        #endif
        moveRider(pRig,nRig);
        vec3 objectNormal=vec3(nRig.y,nRig.z,-nRig.x);
      `).replace("#include <begin_vertex>","vec3 transformed=.01*vec3(pRig.y,pRig.z,-pRig.x);"),o.fragmentShader=y1+o.fragmentShader.replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        roughnessFactor=mix(roughnessFactor,strandHighlight>1.5?.79:.54,min(1.,strandHighlight));
        roughnessFactor=mix(roughnessFactor,.93,strawDensity.y);
      `).replace("#include <opaque_fragment>",`
        #ifdef KESTREL_RIDER_DETAIL
          ${b1}
        #else
        // Smooth sub-pixel facets in the dense centre. The rim and bound
        // ends still pick up direct light and retain their gold colour.
        if(strawDensity.y>.5){
          float shade=strawDensity.x;
          outgoingLight=mix(outgoingLight,1.12*diffuseColor.rgb+.004,.32+.138*shade);
          outgoingLight*=exp(-vec3(1.,1.15,1.11)*shade);
          outgoingLight+=vec3(.0018,.0008,.0008)*shade;
        }
        #endif
        #include <opaque_fragment>
      `)}}var an=(...i)=>new O(...i),Je=(i,e,t)=>{let n=Math.max(0,Math.min(1,(t-i)/(e-i)));return n*n*(3-2*n)},Go=(i,e,t)=>i+(e-i)*t,{abs:vd,max:Wo,hypot:xd}=Math,rl=.967,Ri=an(1,0,.066).normalize(),Fr=[-1,1].map(i=>{let e=i<0?an(48.6,-6.2,9.35):an(61.7,6.15,10.4),t=an(35,22*i,17),n=e.clone().sub(t),s=n.length();n.normalize();let r=n.clone().cross(an(0,0,i)).normalize(),a=Ri.clone().cross(n).normalize(),o=i>0?65.9:52.2,l=an(o,0,5+.066*(o-57));return{side:i,rest:e,elbow:t,along:n,length:s,wide:r,plane:a,grip:l}});function M1(i,e,t){let{x:n,y:s,z:r}=i,a=n-34.56-.23*(r-54),o=t?(1-Je(55.1,59.4,r))*(1-Je(39.6,42.6,n))*(1-Je(5.3,7.4,vd(s-.26))):e*(2-e),l=Je(47.1,50.1,r)*(1-Je(50.1,54.35,r))*Je(-1.5,3.5,a);t||(i.z+=.8*Je(23.9,26.5,n)*(1-Je(26.5,30,n))*Je(49.5,53,r));let c=(1-Je(53.6,55.75,r))*(1-Je(-4,-.35,a));return i.x+=o*(.215*a-1.18*l-.17*c),i.y+=o*(.19*(s-.26)-.26),i}function S1(i,{elbow:e,along:t,length:n}){let s=i.clone().sub(e),r=s.dot(t),a=r/n;s.addScaledVector(t,-r);let o=Je(-2,4.6,r)*(.335-.265*Je(.19,.98,a))*(1-Je(.9,1,a));return i.addScaledVector(s,o).addScaledVector(t,(n-r)*(1-rl))}function Wh(i,e,t){let n=o=>t(i.clone().addScaledVector(o,.01)).sub(t(i.clone().addScaledVector(o,-.01))),s=n(an(1,0,0)),r=n(an(0,1,0)),a=n(an(0,0,1));e.copy(r.clone().cross(a).multiplyScalar(e.x).addScaledVector(a.clone().cross(s),e.y).addScaledVector(s.cross(r),e.z)).normalize(),t(i)}function w1(i,e,t){let{rest:n,side:s,along:r,wide:a,grip:o,plane:l}=t,c=i.clone().sub(n),d=c.clone().reflect(a),h=c.dot(r),u=i.x-o.x,f=i.z-5-.066*(i.x-57),g=xd(f,i.y),v=Math.atan2(-s*i.y,f),p=.7*Je(.45,3.8,h)*Je(-1.3,-.45,v)*(1-Je(-.32,1.05,v)),m=c.clone().addScaledVector(an(1,0,.066),-2*u-p),b=d.clone().lerp(m,Je(.38,5.3,h)),M=Je(.4,3,h)*(1-Je(4,7,h));b.z+=.66*M*Je(3,5,i.z-5),b.y+=s*1.05*M*Je(2,4.6,i.z-5)*Je(-2,1,u);let x=Je(.42,1.35,-v)*Je(.2,2.4,u),A=Go(6.65+3.42*v,3.6+3.1*(-v-.8),x),w=1-Je(4,8,A),T=A+.85*w*Je(.2,1.8,u),E=u*(1+.34*Je(.35,2.7,v))+w*(2.12-1.62*Je(-.25,2.35,u))+x*(1.18+.53*Je(.7,1.75,-v)),y=Go(g-(s>0?3.77:3.48)-1.35*w,2.83-g-.47*w,x),S=a.clone().cross(r).multiplyScalar(s),R=r.clone().multiplyScalar(T).addScaledVector(a,E).addScaledVector(S,Go(c.dot(S),y,Je(.35,5.8,h))),C=d.clone().lerp(R,Je(.5,4.4,h)),D=Je(.4,2,h),N=i.clone().sub(o),V=N.dot(Ri),F=N.addScaledVector(Ri,-V),H=Wo(.01,F.length());F.multiplyScalar(1/H);let U=Je(.45,3.8,h),$=U*((s<0?1.78:1.945)+.25*(H-2.69)+.75*Wo(0,H-2.97)-H),Z=c.addScaledVector(F,$).addScaledVector(Ri,-.09*U*Je(1,4,-s*i.y)*V).reflect(l);return{closed:b,open:C,fitted:Z,normal:e.clone().reflect(a),fittedN:e.clone().reflect(l),soften:[.5*D*(1-Je(3.5,6.6,h)),.68*D*(1-Je(3.5,8.5,T))],pad:.72*D*Je(1.1,2.8,E)*Je(1.2,3.45,T)*(1-Je(5.1,7.55,T))}}function md(i,e,t){let n=i.map(()=>an()),s=i.map(h=>h[t]),r=new Uint16Array(i.length),a=an(),o=an(),l=()=>{for(let h of n)h.set(0,0,0)};for(let h of e)r[h]++;function c(){l();for(let h=0;h<e.length;h+=3){let u=e[h],f=e[h+1],g=e[h+2];a.subVectors(s[f],s[u]).cross(o.subVectors(s[g],s[u])),n[u].add(a),n[f].add(a),n[g].add(a)}}let d=i.map((h,u)=>h.soften[+(t==="open")]/Wo(1,r[u]));for(let h=0;h<22;h++){if(h===9&&t==="open"){c();for(let u=0;u<i.length;u++)s[u].addScaledVector(n[u].normalize(),i[u].pad)}l();for(let u=0;u<e.length;u+=3){let f=e[u],g=e[u+1],v=e[u+2];n[f].add(a.subVectors(s[g],s[f])),n[g].add(a.subVectors(s[v],s[g])),n[v].add(a.subVectors(s[f],s[v]))}for(let u=0;u<i.length;u++)s[u].addScaledVector(n[u],d[u])}c();for(let h=0;h<i.length;h++)i[h][t+"N"]=n[h].lengthSq()>1e-9?n[h].normalize():i[h].normal}function _1(i,e){let t=i.x-25,n=e*i.y-18,s=i.z+17,r=-.821*t-.571*s,a=-.265*t-.89*n+.37*s,o=(e<0?2.45:2.7)*Je(3,14,r)*(1-Je(14,27,r))*Je(-4,4.6,a);return i.x-=.265*o,i.y-=e*.89*o,i.z+=.37*o,i}function T1(i,e){let t=-i.x;if(t<=42||t>=162)return;let s=t<81&&xd(i.y,i.z)>6.3+.72*(t-74)?0:Math.min(26,Wo(0,t-74)),r=Je(100,162,t);i.x+=(7+.4*s)*(1-r);let a=(i.y<0?.3:1.6)/12,o=Math.min(1,Wo(0,(-i.x-82.64)/4)),l=1-Je(106,127,t),c=1+a*o*l,d=1-(s>0&&s<26?.4:0)+17.4*gd(100,162,t),h=a*i.y*(o*gd(106,127,t)-(o>0&&o<1?d*l/4:0));i.y*=c,e.y/=c,e.x=(e.x-h*e.y)/d,e.normalize()}function gd(i,e,t){let n=(t-i)/(e-i);return n<=0||n>=1?0:6*n*(1-n)/(e-i)}function yd(i,e,t,n){let s=i.length/3,r=new Int32Array(s).fill(-1),a=[],o=new Uint8Array(s),l=0;for(;l<s&&(t[l*4]!==7||t[l*4+1]!==6);)l++;let c=l;for(;c>0&&t[c*4-4]===7&&t[c*4-3]===0;)c--;let d=(f,g,v,p)=>{f[g]=p*v.y,f[g+1]=p*v.z,f[g+2]=-p*v.x};for(let f=0;f<s;f++){let g=4*f,v=t[g],p=t[g+1],m=t[g+2]/32767,b=v===0&&p===3,M=v===7&&f>=c,x=v===0&&p===0||v===4,A=v===0&&(p===10||p===11);if(!b&&!M&&!x&&!A)continue;let w=f*3,T=an(-i[w+2],i[w],i[w+1]).multiplyScalar(100),E=an(-e[w+2],e[w],e[w+1]);if(A)Wh(T,E,y=>_1(y,p===10?-1:1));else if(x)T1(T,E);else if(b||p===0){if(b&&(T.z>=59.4||T.x>=42.6||vd(T.y-.26)>=7.4))continue;Wh(T,E,y=>M1(y,m,b))}else if(p>=4){let y=Fr[p%2];if(o[f]=1,p>=6&&m===1){r[f]=a.length,a.push({...w1(T,E,y),i:w,arm:y});continue}p<6&&(t[g+3]=-4096),Wh(T,E,S=>S1(S,y))}else continue;d(i,w,T,.01),d(e,w,E,1)}let h=[];for(let f=0;f<n.length;f+=3){let g=n[f],v=n[f+1],p=n[f+2];o[g]&&(r[g]>=0&&r[v]>=0&&r[p]>=0&&h.push(r[g],r[v],r[p]),n[f+1]=p,n[f+2]=v)}md(a,h,"closed"),md(a,h,"open");let u=Fr.map(f=>{let g=a.filter(b=>b.arm===f),v=g[0].i,p=g.at(-1).i+3,m={};for(let b of["closed","open","fitted"]){let M=i.slice(v,p),x=e.slice(v,p);for(let A of g)d(M,A.i-v,A[b].add(f.rest),.01),d(x,A.i-v,A[b+"N"],1);m[b]={P:M,N:x}}return{start:v,end:p,data:m,last:-1}});return(f,g,v,p)=>{for(let m=0;m<2;m++){let b=u[m],{start:M,end:x,data:A}=b,w=(m?v>=.34:p>=.32)?2:m?g.y:g.x;if(b.last!==w){if(b.last=w,w===2||w===0){let T=w?A.fitted:A.closed;i.set(T.P,M),e.set(T.N,M)}else for(let T=M;T<x;T++)i[T]=Go(A.closed.P[T-M],A.open.P[T-M],w),e[T]=Go(A.closed.N[T-M],A.open.N[T-M],w);for(let T of[f.attributes.position,f.attributes.normal])T.addUpdateRange(M,x-M),T.needsUpdate=!0}}}}var Be=(i=0,e=0,t=0)=>new O(i,e,t),Dn=Math.PI/180,{abs:Os,max:Ct,min:Pi,sin:Ht,cos:zr,sqrt:ns,exp:yS}=Math,it=(i,e,t)=>Ct(e,Pi(t,i)),qe=(i,e,t)=>{let n=it((t-i)/(e-i),0,1);return n*n*(3-2*n)},Xh=Float32Array.from({length:256},(i,e)=>e<=10?e/3294.6:((e/255+.055)/1.055)**2.4);async function A1(){let i=await fetch("./rider/flight.bin?v=a5c9293b334e52");if(!i.ok)throw Error("Failed to load rider: "+i.status);let e=await i.arrayBuffer(),t=new Uint8Array(e)[0]===31?await new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer():e,[n,s,r,a]=new Uint32Array(t,0,4);if(n!==826431307||t.byteLength!==16+20*s+72*a+1458+4*r)throw Error("Invalid Kestrel flight mesh");let o=16;function l(R,C){let D=new R(t,o,C);return o+=D.byteLength,D}let c=l(Int16Array,s*3),d=l(Int8Array,s*3),h=l(Uint8Array,s*3),u=l(Int16Array,s*4),f=l(Int16Array,36*a),g=l(Uint16Array,729),v=new Float32Array(s*3),p=new Float32Array(s*3),m=new Float32Array(s*3),b=new Float32Array(3*g.length),M=[];for(let R=0;R<s;R++){let C=R*3;if(v[C]=c[C+1]/12800,v[C+1]=c[C+2]/12800,v[C+2]=-c[C]/12800,p[C]=d[C+1]/127,p[C+1]=d[C+2]/127,p[C+2]=-d[C]/127,m[C]=Xh[h[C]],m[C+1]=Xh[h[C+1]],m[C+2]=Xh[h[C+2]],u[4*R]===8&&M.push(C),u[4*R]===4&&u[4*R+2]===32767){let D=3*u[4*R+1];b[D]+=c[C+1]/128,b[D+1]+=c[C+2]/128,b[D+2]++}}let x=Float32Array.from(g,(R,C)=>{let D=3*C,N=Ct(1,b[D+2]),V=Math.hypot(b[D]/N,b[D+1]/N+6.7);return .65+2.65*qe(9,20,V)}),A=new DataView(t,o),w=new Uint32Array(r),T=0;for(let R=0;R<r;R++)T+=A.getInt32(R*4,!0),w[R]=T;let E=yd(v,p,u,w),y=new ot;y.setAttribute("position",new ht(v,3).setUsage(Tn)),y.setAttribute("normal",new ht(p,3).setUsage(Tn)),y.setAttribute("color",new ht(m,3)),y.setAttribute("riderBind",new ht(u,4)),y.setIndex(new ht(w,1)),y.boundingSphere=new Gn(Be(),2.4);function S(R,C,D){let N=Os(C)*(1-R),V=Os(D)*(1-R),F=4*R*(1-R),H=C<0?6:12,U=D>=0?18:24;for(let $=0;$<a;$++){let Z=M[$];for(let Y=0;Y<3;Y++){let ne=(Y+1)%3,ie=$*36+ne,ee=Z+ne,de=ne===0?-1:1;v[Z+Y]=de*.01*(c[ee]/128+(R*f[ie]+N*f[ie+H]+V*f[ie+U]+F*f[ie+30])/2048),p[Z+Y]=de*(d[ee]/127+(R*f[ie+3]+N*f[ie+3+H]+V*f[ie+3+U]+F*f[ie+33])/2048)}}for(let $ of[y.attributes.position,y.attributes.normal])$.clearUpdateRanges(),$.addUpdateRange(M[0],M[a-1]+3-M[0]),$.needsUpdate=!0}return{geom:y,flex:g,sweep:x,expression:S,fitHands:E}}var qo=i=>Be(i.y,i.z,-i.x),Xo=i=>Be(-i.z,i.x,i.y);function Br(i,e){i=i.clone().normalize();let t=Be().crossVectors(i,e).normalize();return new Ut().setFromRotationMatrix(new at().makeBasis(i,Be().crossVectors(t,i),t))}var ol=(i,e)=>Br(i.clone().cross(e).normalize().cross(i),i.clone().cross(e)),bd=(i,e)=>Br(i,e.clone().cross(i)),qh=(i,e)=>new Ut().setFromAxisAngle(i,e*Dn),Or=new Ut;function Md(i,e,t){i.position.copy(qo(e)).multiplyScalar(.01),i.quaternion.set(-t.y,-t.z,t.x,t.w)}function E1(i,e,t,n,s,r,a,o,l){let{archery:c,tension:d,kick:h,archFrame:u}=e,{rest:f,along:g,grip:v,plane:p}=Fr[t>0?1:0],m=Be(0,0,1).applyQuaternion(u),b=Be(1,0,0).applyQuaternion(u);if(t<0){let C=u.clone().multiply(ol(Ri,g).invert()),D=Or.clone().slerp(C,qe(.18,.7,i.bowDraw)),N=v.clone().sub(f);i.bowDraw>=.32&&N.reflect(p);let V=12.5+16*Ct(0,b.y),F=.4*d-.22*r-.27*a-11.5*Ct(0,b.z),H=b.multiplyScalar(38+8*d-1.2*h).add(Be(0,-V,F)).clampLength(0,s-.45).add(n),U=f.clone().lerp(H,c).addScaledVector(Be(1,-8,5),4*c*(1-c));return e.grip=U.clone().add(N.applyQuaternion(D)),Md(i.bowSocket,e.grip,u),{hand:U,e:D}}let M=Be(0,1.8,5).applyQuaternion(u).add(e.grip),x=o(1,Be(25,0,41)).x+19,A=it((M.x-x)/b.x,27,29+17*d),w=M.addScaledVector(b,-A);i.nock.copy(qo(w)).multiplyScalar(.01),i.nockLocal.set(.018,.05,A*.01);let T=Be(-.05,-1,.04).addScaledVector(b,-.08*d).normalize(),E=qh(T,58).multiply(bd(T,m)).multiply(bd(g,Ri.clone().negate()).invert()),y=Or.clone().slerp(E,c);l.y=c*(.05+.66*h);let S=w.sub(v.clone().sub(f).applyQuaternion(y)).addScaledVector(Be(-4,3,1),h);return{hand:f.clone().lerp(S,c).addScaledVector(Be(3,9,5),4*c*(1-c)).sub(n).clampLength(0,s-.7).add(n),e:y}}function R1(i,e,t,n,s){let{side:r,rest:a,along:o,wide:l}=e,{age:c,wrist:d,rotation:h}=i.dry,u=w=>qe(.1,.166,w)*(1-qe(.166,.232,w))+.66*qe(.246,.294,w)*(1-qe(.294,.363,w)),f=qe(0,.132,c),g=u(c),v=u(c+.022),p=Be(t.x+3,t.y+r*(35+4*v),it(t.z-3,14,27)-8*v),m=d.clone().lerp(p,f).lerp(a,n);m.z+=20*n*(1-n);let b=Be(.42,r*(.89-.28*g),.12-1.13*g).normalize(),M=qh(b,r*(19-43*g)).multiply(Br(b,Be(1,0,0))).multiply(Br(o,l).invert()),x=h.clone().slerp(M,f).slerp(Or,n);s[r>0?"y":"x"]=(.93-.12*g)*(1-qe(.38,.5,c));let A=o.clone().multiplyScalar(16.65).applyQuaternion(x).add(m);return i.e.copy(qo(A)).applyQuaternion(i.object.quaternion).multiplyScalar(.01).add(i.object.position),{hand:m,e:x}}function P1(i,e,t,n,s,r,a,o,l,c,d){let{quaternion:h,position:u}=i.object,f=h.clone().invert(),g=Be(0,0,-1).applyQuaternion(h);g.y=0,g.normalize();let v=Be(-g.z,0,g.x).multiplyScalar(t),p=v.clone().addScaledVector(g,-.32).normalize(),m=qo(s).applyQuaternion(h),b=m.y+100*(u.y-e),M=it((b+.6)/(o+16.65)+.055,.38,.965),x=p.clone().multiplyScalar(ns(1-M*M));x.y=-M;let A=it(b+16.65*x.y+.6+.48*l,0,.887*o),w=m.addScaledVector(p,ns(Ct(0,o*o-A*A)));w.y-=A;let T=a.clone().lerp(Xo(w.applyQuaternion(f)),n).addScaledVector(Be(-4,t*12,11),4*n*(1-n)).sub(s).clampLength(0,o).add(s),E=a.clone().sub(r).normalize(),y=Be().crossVectors(E,Be(0,0,t)).normalize(),S=Br(Xo(x.applyQuaternion(f)),Xo(g.addScaledVector(v,.42).applyQuaternion(f))),R=new Ut().slerp(S.multiply(Br(E,y).invert()),n),C=()=>i.e.copy(qo(E.clone().multiplyScalar(16.65).applyQuaternion(R).add(T))).applyQuaternion(h).multiplyScalar(.01).add(u),D=(C().y-e)*100,N=i.rebound;if((N.side!==t||n<.65||D>7)&&(N.side=0),!N.side&&n>=.85&&D<=1?(N.side=t,N.age=0,N.height=1.8+5.2*qe(30,118,d)):N.side&&(N.age+=c),N.side&&N.age<.255){let F=N.height*qe(0,.065,N.age)*(1-qe(.065,.255,N.age)),H=Xo(Be(0,1,0).applyQuaternion(f)),U=E.clone().applyQuaternion(R).cross(H).normalize();R.premultiply(qh(U,1.25*F)),T.addScaledVector(H,.72*F).sub(s).clampLength(0,o).add(s),C()}i.o=qe(.78,.99,n)*(1-qe(.01,.05,i.e.y-e));let V=i.dry;return(i.bowDraw||i.staffDraw)&&(i.o=0),i.o>.1&&(V.side=t,V.damp=.36),V.damp>0&&V.side===t&&(V.wrist.copy(T),V.rotation.copy(R)),{hand:T,e:R}}function C1(i,e,t,n,s,r){let a=Be(2,10*i,8),o=Be(25,18*i,-17),l=Be(-21,18.7*i,-49),c=e(2,a),d=Be(-87,i<0?-16.63:16,1.5),h=it(.36*(i*c.y-10)+.11*(c.x-2),-1,1),u=Be(-31.6,i*(7+.36*h),-9+.66*h),{hover:f,plant:g,rider:v,ground:p}=n,m=qe(0,.22,f),b=Be(2,i*(12.24-.32*h),8).lerp(c,m);if(f>0){let M=.5*Math.PI*f,x=1.6*Ht(r*2.38+.38*i)-3*s*i,A=d.y+((i<0?-13:11.35)-d.y)*qe(.1,.25,f),w=Be(-81.5+(76+x)*(1-zr(M)),A*(1-f)+i*(19*f+4.5*Ht(2*M)),-70*Ht(M));if(g>0){let H=Be(.19*i,0,-.33).applyQuaternion(v.object.quaternion).add(v.object.position),U=p?it((p(H.x,H.z)-n.m)*100,-5,9):0;w.lerp(Be(33+Pi(0,U),19*i,-68.6+U),g)}let T=o.distanceTo(a),E=o.distanceTo(l),y=w.clone().sub(c),S=it(y.length(),E-T+.9,T+E-.9);y.normalize(),d.lerp(w.copy(c).addScaledVector(y,S),m);let R=(T*T-E*E+S*S)/(2*S),C=c.clone().addScaledVector(y,R),D=ns(Ct(0,T*T-R*R)),N=Be(0,i,0).addScaledVector(y,-i*y.y).normalize(),V=Be().crossVectors(y,N).multiplyScalar(i),F=it((14-i*C.y)/(i*N.y),.08*D,.82*D);u.lerp(C.addScaledVector(N,F).addScaledVector(V,ns(Ct(0,D*D-F*F))),m)}t(i<0?8:9,o,a,u,b),t(i<0?10:11,o,l,u,d)}function I1(i,e,t,n,s,r,a,o,l,c,d){let h=(I,_,k)=>new Ut().setFromEuler(new fn(-k*Dn,-I*Dn,_*Dn,"ZYX")),u=(I,_,k,J)=>{e[I].copy(_),i[I].makeRotationFromQuaternion(_),i[I].setPosition(J.clone().sub(k.clone().applyQuaternion(_)))},f=(I,_,k,J,te)=>{let j=k.clone().sub(_).normalize(),Te=te.clone().sub(J).normalize();u(I,new Ut().setFromUnitVectors(j,Te),_,J)},g=(I,_)=>_.clone().applyMatrix4(i[I]),{rider:v,race:p,skim:m,phase:b,release:M,eddy:x,brace:A,surge:w,vertical:T,pitchRate:E,m:y,streamline:S}=d,R=n*n,{archery:C,tension:D,kick:N,cast:V,carry:F,flow:H,counter:U,heave:$,dive:Z}=d,Y=b*(1.5-.5*b*b)*d.leanScale,ne=m*Y,ie=p?qe(8,36,a):0,ee=p?qe(22,45,a):0,de=p?Ct(0,a-36)*.51:0,G=(p?-16*U:(19-9*qe(31,56,Os(o)))*n)*(1-m)+m*((b<0?41:36)*Y-.54*o+2*n),se=p?1-m:0,ae=t*(1-se)+(.24*t-.42*U)*se,re=Be(1,0,6),q=Be(5,0,14),Ee=Be(34.56,0,53.99);u(2,h(0,-4*ae,6.5*ae),re,re.clone().add(Be(1.45*R+w-3.5*ie+2.4*ee+2.5*S+1.7*d.hover,6.1*ae+6*ne,-1.6*Os(ae)+.75*T-1.5*ie+.38*de-.55*d.plant)));let L=(12*n+4*A-2.3*r)*(1-.7*se)+10*ne+C*(7+12*D);u(1,h(-a,L,G),q,g(2,q).add(Be(-1.1*Z,0,-.8*zr(l*4.7)+.62*de+1.65*$)));let De=p?-.055*E+.8*x+4*$+6*Pi(0,$):-.08*c,ge=-.24*a-3.5*ee-7.2*S+2*R+Ht(l*1.46)+De,ve=it(d.chin,0,Ct(0,10+11*Z-ge)),he=28*s+4*n-4.3*r+1.6*Ht(l*1.95),Fe=.37*G-.33*o+4*(s-n),xe=h(ge+ve,L+it(he-L,-20,20),G+it(Fe-G,-14,14)),Le=e[1].angleTo(xe)/Dn;Le>49&&xe.slerp(e[1],1-49/Le);let Ke=1-.62*qe(16,41,Le),Oe=Ee.clone().add(Be(-.3+.7*ee,0,.42+.32*ee+1.68*qe(24,55,a+ge+ve))).addScaledVector(Be(-.64+.6*ee,0,-1.22+.26*ee),Ke);if(u(3,xe,Ee,g(1,Oe)),C){let I=Xo((d.aim||Be(0,0,-1)).clone().applyQuaternion(v.object.quaternion.clone().invert())),_=it(Math.atan2(I.z,Math.hypot(I.x,I.y))/Dn,-21,18);d.archFrame=h(_-8*(1-D)+4*N,it(Math.atan2(I.y,I.x)/Dn,-24,24),-25+8*D-3*N)}for(let I=0;I<2;I++){let _=I?1:-1,k=Be(25,15*_,41),{rest:J,elbow:te,along:j,plane:Te,grip:pe}=Fr[I],Ae=te.distanceTo(k),Re=te.distanceTo(J)*rl,le=g(1,k).add(Be(-1.9*_*A-2.3*Z,.8*n,-1.85*_*(n*(1-se)-U*se)-1.2*w+.85*Z)),Me=d.active===_?M:0,Ne=I?F:0,we=J,be=Or;if(C)({hand:we,e:be}=E1(v,d,_,le,Ae+Re,G,a,g,H));else if(Ne){let Ot=Be(le.x+28.25+6*V,Ct(43,49+.32*(le.y-15))+.5*V,Ct(18,le.z-14.5)+20*V+.65*x);we=J.clone().lerp(Ot,Ne).addScaledVector(Be(-2,6,6),4*Ne*(1-Ne)).sub(le).clampLength(0,Ae+Re-.8).add(le)}else Me&&({hand:we,e:be}=v.shakeSide?R1(v,Fr[I],le,d.gripReturn,H):P1(v,y,_,Me,le,te,J,Ae+Re-.36,x,d.dt,d.speed));let We=le.clone().sub(we).clampLength(0,Ae+Re-.35).add(we),B=we.clone().sub(We),fe=B.length();B.normalize();let ye=te.clone().lerp(g(1,te),.23).sub(We);p&&ye.add(Be(-.4*R-14*Me-8*ee*(1-Me)-4*S-5*Z,1.3*n+_*(.65*R+9*Me-2*S+2*Z),-.4*_*n+2*$)),Ne&&ye.lerp(Be(-7,12,-26),Ne),C&&ye.lerp(I?Be(18-7*D,23,-5+8*D+5*N):Be(-3,-16,-23+8*D),C);let Pe=ye.addScaledVector(B,-B.dot(ye)).normalize(),ue=(fe*fe+Ae*Ae-Re*Re)/(2*fe),oe=We.clone().addScaledVector(B,ue).addScaledVector(Pe,ns(Ct(0,Ae*Ae-ue*ue))),Ce=te.clone().sub(J),He=new Ut().setFromUnitVectors(Ce.clone().normalize(),oe.sub(we).normalize()),ct=2*Math.acos(it(He.w,0,1))/Dn;if(ct>14){let Ot=ct-14,Yt=14+10*Ot/ns(100+Ot*Ot);He.slerp(Or,(1-Yt/ct)*(1-Ct(Me,.72*ie,C,Ne)))}let st=Ce.multiplyScalar(rl).applyQuaternion(He).add(we);if(Ne&&!C){let Ot=Be(.17+.08*ee-.22*V,.14+.02*V,1).normalize(),Yt=ol(Ot,we.clone().sub(st)).multiply(ol(Ri,j).invert());be=Or.clone().slerp(Yt,qe(.18,.78,v.staffDraw));let pi=Ri.clone().applyQuaternion(be),Kt=pe.clone().sub(J);v.staffDraw>=.34&&Kt.reflect(Te);let Bi=Kt.applyQuaternion(be).add(we);Md(v.staffSocket,Bi,ol(pi,Be(0,1,0).cross(pi)))}u(12+I,be,J,we),f(4+I,te,k,st,We),u(6+I,He,J,we),C1(_,g,f,d,t,l)}}function L1(i,e){let n=new Float32Array(8136),s=new Float32Array(1017*3),r=new $n(n,2,1017,pn,_n),a=new Float32Array(1017),o=new Float32Array(1017),l=new Float32Array(1017),c=7143,d=()=>((c=Math.imul(c,196314165)+907633515)>>>0)/4294967296;for(let u=0;u<1017;u++)n[8*u+3]=a[u]=d()*Math.PI*2,o[u]=.74+.82*d(),l[u]=.81+.4*d();function h(u,f,g,v,p,m,b,M,x,A,w){let T=Ct(1,Math.ceil(u*120)),E=u/T,y=.82*qe(27,87,g)+.18*qe(55,135,g),S=.68*f+.24*Ht(.43*f),R=y*(.88*Ht(S)+.12*Ht(1.13*f+.65)),C=y*(.18*Ht(S+.85)+.05*Ht(1.27*f));for(let D=0;D<1017;D++){let N=a[D],V=f*o[D]+N,F=Ht(V)+.45*Ht(V*1.43+N),H=zr(.87*V)+.51*zr(1.29*V-N),U,$,Z,Y,ne;if(D<288){let z=(.14+.48*v)*b;U=-2.3*v-.36*A+.48*z*H,$=2.1*m+.3*M+z*.66*F,Z=1.8*p+z*.75*H,Y=(31+5*v)*l[D],ne=.93}else{let z=D-288,G=i[z]/16384,se=z*2.39996323;n[D*8+3]=R*e[z],n[D*8+7]=C*e[z];let ae=b*v*(.07+.06*Ht(5*se-.34*f));U=0,$=(.42*m+ae*F)*G*x,Z=(.19*p+.08*A+ae*H)*G*x,Y=37*l[D]/ns(G),ne=1.06}let ie=Pi(.92,E*Y*1.85),ee=E*Y*Y,de=1/(1+2*ne*Y*E);for(let z=0;z<3;z++){let G=D*8+z,se=z===0?U:z===1?$:Z,ae=n[G],re=n[G+4],q=s[D*3+z];w&&(ae=re=se,q=0);for(let Ee=0;Ee<T;Ee++)ae+=(se-ae)*ie,q=(q+(ae-re)*ee)*de,re+=q*E;n[G]=ae,n[G+4]=re,s[D*3+z]=q}D>=288&&(n[D*8+4]=.0082*(n[D*8+5]**2+n[D*8+6]**2))}r.needsUpdate=!0}return{texture:r,update:h}}async function Sd(){let{geom:i,expression:e,flex:t,sweep:n,fitHands:s}=await A1(),r=Array.from({length:14},()=>new at),a=r.map(()=>new Ut),o=L1(t,n),l=new tt,c=new tt,d=new tt,h=new Io({vertexColors:!0,side:gt,roughness:.65,metalness:.02});pd(h,r,o.texture,l,c,a,d);let u=h.clone();u.defines={...h.defines,KESTREL_RIDER_DETAIL:1},u.onBeforeCompile=h.onBeforeCompile;let f=new $e(i,h);function g(R){f.material=R?u:h}f.name="Max \xB7 Chestnut";let v=new Dt;v.add(f);let p={object:v,update:S,setDetail:g,e:Be(),o:0,fold:0,bowSocket:new Dt,staffSocket:new Dt,nock:Be(),nockLocal:Be(.018,.05,.27),bowDraw:0,staffDraw:0,shakeSide:0,shakeDrop:0,shakeTime:-1,rebound:{side:0},dry:{age:1,damp:0,side:0,wrist:Be(),rotation:new Ut}};p.staffSocket.visible=p.bowSocket.visible=!1,v.add(p.bowSocket,p.staffSocket);let m=0,b=0,M=0,x=0,A=0,w=!1,T=new Float64Array(11),E=new Float64Array(T.length);function y(R,C,D,N,V,F){if(F)return T[R]=C,E[R]=0,C;let H=Ct(1,Math.ceil(V*120)),U=V/H;for(let $=0;$<H;$++)E[R]=(E[R]+(C-T[R])*D*D*U)/(1+2*N*D*U),T[R]+=E[R]*U;return T[R]}function S(R,C){let D=Os(C.speed||0),N=C.bank||0,V=it(C.boost||0,0,1),F=C.pitch||0,H=!!C.race,U=!w||R>.15||C.time!=null&&C.time<m-.1;R=it(R,0,.1),m=C.time??m+R,b+=R*(13+Pi(D,115)*.13);let $=.6025*D*D,Z=$/($+990),Y=qe(430,3600,$),ne=.044+.956*Y,ie=U?0:it((D-M)/Ct(1e-4,R)*.013,-1,1),ee=U||!H||R<=0?0:1/R,de=it((F-A)*ee,-90,90),z=it((N-x)*ee*.006,-1,1),G=it(de*Dn*D*.027,-1,1);A=F,x=N,M=D,w=!0;let se=it(.67*(C._||0)/69+.33*N/56,-1,1),ae=se*(1.71-.71*Os(se))*(.23+.77*qe(1.5,34.5,D)),re=y(0,ae,18.4,.85,R,U),q=y(1,1.19*re-.21*ae,18.5,.76,R,U),Ee=y(2,.66*q+.34*ae,14,.84,R,U),L=y(3,.25*re+.75*ae,8.8,.56,R,U),De=Pi(1,1.32*$/($+920)),ge=y(4,De,13.5,.57,R,U),ve=it(y(5,-se*Z-.34*z,12,.49,R,U),-1.3,1.3),he=qe(45,149,D),Fe=qe(.07,.97,V),xe=.82*qe(.045,.43,V)+.18*Fe,Le=qe(8,62,-F),Ke=H?Pi(1,.76*he+.34*Fe+.28*Le):0,Oe=p.dry;U&&(Oe.age=1,Oe.damp=0,p.rebound.side=0,p.staffDraw=+(C.weapon==="staff"),p.bowDraw=+(C.weapon==="bow"));let I=(Pn,fs)=>it(Pn+(fs?1:-1)*R*3.8,0,1);p.bowDraw=I(p.bowDraw,C.weapon==="bow"&&p.staffDraw<.18),p.staffDraw=I(p.staffDraw,C.weapon==="staff"&&p.bowDraw<.18);let _=Ct(p.bowDraw,p.staffDraw),k=qe(0,.18,_),J=qe(.18,.88,p.bowDraw),te=qe(.18,.88,p.staffDraw);for(let[Pn,fs]of[[p.bowSocket,p.bowDraw],[p.staffSocket,p.staffDraw]])Pn.visible=fs>.5,Pn.scale.setScalar(Ct(.001,qe(.5,.96,fs)));let j=H?qe(.01,.99,C.D||0)*(1-k):0,Te=it(C.skim||0,-1,1),pe=j*qe(.03,1,Os(Te)),Ae=pe?Math.sign(Te):0;_&&(Oe.damp=0,Oe.age=Ct(Oe.age,.5*k)),Oe.damp>0&&(Ae!==Oe.side||pe<.9)&&(Oe.age=0,Oe.damp=0,p.rebound.side=0),Oe.age=Pi(1,Oe.age+R),Oe.damp=Ct(0,Oe.damp-R);let Re=qe(.35,.5,Oe.age),le=qe(.5,.66,Oe.age),Me=1-qe(0,.14,Oe.age)+le;p.shakeSide=Oe.age<.5?Oe.side:0,p.shakeTime=p.shakeSide?Oe.age:-1;let Ne=Pn=>Oe.age>=Pn&&Oe.age-R<Pn;p.shakeDrop=_||!p.shakeSide?0:Ne(.154)?1:Ne(.284)?2:0;let we=p.shakeSide?1-Re:pe*le,be=p.shakeSide||(we?Ae:0);be||(p.rebound.side=0);let We=qe(.025,.68,we);d.set(be<0?We:0,be>0?We:0,Ke,p.bowDraw>=.32?2:p.staffDraw>=.34?-1:0);let B=it(C.hoverPose||0,0,1),fe=it(C.landingPose||0,0,1),ye=it((C._||0)*Dn*D*zr(F*Dn)/72,-1,1),Pe=.65*N/56+.35*ye+.28*z,ue=(1-B)*qe(2,18,D),oe=ue*Ht(F*Dn)+(1-ue)*.55*it((C.vertical||0)/6,-1,1),Ce=H?it(y(8,Pe,17,.68,R,U),-1.16,1.16):0,He=(1-j)*(1-fe),ct=H?He*it(y(9,-oe-.34*de/90,16,.69,R,U),-1.15,1.15):0,st=H?He*it(y(10,(1-B)*qe(24,70,-F),14,.78,R,U),0,1):0,Ot=y(7,(18*qe(24,41,-F)+(H?10:5)*qe(43,72,-F))*(.68+.32*qe(36,112,D)),23,.86,R,U),Yt=H?y(6,5.6*De+3.4*ie+6.5*he+32*xe-7*(C.brake||0),16,.86,R,U):y(6,8.1*ge+6.4*ie+6.5*V,14.5,.75,R,U),pi=.06+.94*ns(Pi(D/65,1.32)),Kt=pi*(Ht(.63*b)+.57*Ht(1.06*b-.82)),Bi=1.4+Yt+(H?4:5)*q*q+(H?1.2:1.3)*Kt+1.1*Ht(3.6*m),eo=H?qe(24,41,Yt)*xe*(.62+.38*he)*(1-j):0;p.fold=H?it(Bi*(1-j)+(34+7.5*xe+.7*Kt)*j,-2,46)+7.5*eo:it(Bi,-1,24),p.fold-=J*Ct(0,p.fold-18),p.fold+=(-6.5+.72*Ht(m*2.18)+4*fe-p.fold)*B,H&&(p.fold=it(p.fold-9*ct-.5*st*Ct(0,p.fold-16),-10,53.5)),p.e.set(0,0,0),p.o=0,I1(r,a,re,q,Ee,L,p.fold,N,m,F,{rider:p,race:H,skim:j,streamline:eo,hover:B,plant:fe,counter:Ce,heave:ct,dive:st,ground:C.ground,phase:Te,release:we,eddy:Kt,brace:H?it(.085*E[1],-1,1):0,speed:D,dt:R,active:be,gripReturn:Re,leanScale:Me,chin:Ot,flow:d,archery:J,carry:te,aim:C.aim,tension:qe(0,1,C.pull||0),kick:it(C.kick||0,0,1),cast:it(C.cast||0,0,1),surge:H?ie:0,vertical:G,pitchRate:de,m:C.m||0}),o.update(R,b,D,Z,ge,ve,pi,Kt,ne,ie,U),l.set(b,ge,ve,pi),c.set(Kt,ne,ie,Z);let to=(m+2)%3.37;e(qe(0,.074,to)*(1-qe(.122,.255,to)),.55*Ee+.08*Ht(m*3.7),.09*zr(m*2.1)),s(i,d,p.staffDraw,p.bowDraw)}return p}var Gt,wd,D1=["fly","stopping","hover","landing","landed","takeoff"],U1=["","Sunward Isles","Needle Strait","Rose Ridge","The Plunge","Midnight Circuit","Steam Viaduct","Amber Sound","Daisy Vale","Lanternwood","Storm Crown","Highlands"];var al=i=>U1[i]||"";function _d(i){if(wd=i,Gt=i.G,!Gt||Gt(17,0,0,0)!==2200)throw Error("The flight engine and courses need the same version.")}var Ft=(i,e)=>Gt(0,i,e,0),Ci=(i,e)=>Gt(1,i,e,0),It=(i,e,t)=>Gt(2,i,-t,e),Yo=i=>Gt(9,9,i,0),Td=(i,e)=>Gt(10,i,e,0);function cl(i){return{x:0,y:Gt(6,i,0,0),z:0,heading:Gt(4,i,0,0),pitch:0,speed:Gt(5,i,0,0)}}function N1(i){let e=Gt(18,i,0,0);return Array.from({length:e},(t,n)=>{let s=(n+1)*2200/e;return{x:Ft(i,s),y:Ci(i,s),z:-s,radius:Gt(3,i,n,0)}})}function Ad(i){return Array.from({length:Gt(7,i,0,0)},(e,t)=>[Gt(8,i,t,0),Gt(8,i,t,1),Gt(8,i,t,2),Gt(8,i,t,3)])}function Jo(i){let e=t=>Gt(t,10,i,0);return{event:e(11),age:e(12),light:e(13),x:e(14),y:e(15),z:e(16)}}function Ed(i,e=!1){return wd.F(i,+e),{course:i,journey:e,goal:e?{x:Ft(i,2200),y:Ci(i,2200),z:-2200}:null,gates:e?[]:N1(i),next:0,hits:0,penalty:0,elapsed:0,result:0,finished:!1,v:!1,banner:0,peak:0,time:0,boost:0,R:0,side:0,drop:0,tip:0,reach:0,T:1,control:"",mode:"fly",float:0,grounded:0,water:!1,vertical:0}}function Rd(i,e,t,n,s,r,a,o,l,c=!1){let d=i.control==="hover"?1:i.control==="land"?2:i.control==="depart"?3:0;i.control="",e.I(n,s,r,+a,+o,(l?1:0)|(c?2:0)|(i.journey?4:0)|d<<3,t.x,t.y,t.z);let h=e.H;return t.x=h(0),t.y=h(1),t.z=h(2),i.next=h(4),i.hits=h(5),i.penalty=h(6),i.elapsed=h(7),i.result=h(8),i.finished=!!h(9),i.v=!!h(10),i.banner=h(11),i.peak=h(12),i.time=h(13),i.boost=h(14),i.R=h(15),i.side=h(16),i.mode=D1[h(29)],i.float=h(30),i.grounded=h(31),i.water=!!h(32),i.vertical=h(33),h(3)}function Pd(i,e,t,n,s,r=0,a=0,o=!1,l=!1){e.J(n,r,a,(o?1:0)|(l?2:0),s.aspect,t.x,t.y,t.z);let c=e.H;i.drop=c(17),i.tip=c(18),i.reach=c(19),i.T=c(20),s.position.set(c(21),c(22),c(23)),s.lookAt(c(24),c(25),c(26)),s.rotateZ(c(27)),s.fov=c(28)}var An=Math.PI*2,kr=(i,e,t)=>i+(e-i)*t,Un=(i,e,t)=>(t=Math.min(1,Math.max(0,(t-i)/(e-i))),t*t*(3-2*t));function si(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296}function Cd(){let e=new Uint8Array(262144),t=si(428159),n=Float32Array.from({length:256*256},()=>t()),s=a=>a*a*(3-2*a);for(let a=0;a<256;a++)for(let o=0;o<256;o++){let l=a*256+o,c=l*4,d=0,h=0;for(let u=4,f=.48;u<=128;u*=2,f*=.54){let g=o*u/256,v=a*u/256,p=Math.floor(g),m=Math.floor(v),b=(p+1)%u,M=(m+1)%u,x=s(g-p),A=s(v-m),w=p+m*256,T=b+m*256,E=p+M*256,y=b+M*256;d+=f*kr(kr(n[w],n[T],x),kr(n[E],n[y],x),A),h+=f*kr(kr(n[w+128],n[T+128],x),kr(n[E+128],n[y+128],x),A)}e[c]=Math.min(255,d*255),e[c+1]=Math.min(255,h*255),e[c+2]=n[l]*255,e[c+3]=255}let r=new $n(e,256,256);return r.wrapS=r.wrapT=pr,r.generateMipmaps=!0,r.minFilter=dh,r.magFilter=on,r.needsUpdate=!0,r}var F1=new O(0,1,0);function En(i,e=i.root){let t=new Map,n=new Bt,s=new ze;function r(u,f){let g=u+":"+f,v=t.get(g);return v||t.set(g,v={type:u,glow:f,transforms:[],colors:[]}),v}function a(u,f,g,v,p,m,b,M,x=0,A=0,w=1){let T=r(u,x>0);n.position.set(f,g,-v),n.scale.set(p,m,b),typeof A=="number"?n.rotation.set(0,A,0):A.isQuaternion?n.quaternion.copy(A):n.rotation.set(...A),n.updateMatrix(),n.matrix.toArray(T.transforms,T.transforms.length),s.set(M).multiplyScalar((x||1)*w).toArray(T.colors,T.colors.length)}let o=new Ut,l=new O;function c(u,f,g,v,p,m,b,M,x=0,A=!1){l.set(v-u,p-f,g-m);let w=l.length();w<1e-4||(o.setFromUnitVectors(F1,l.normalize()),a(A?"taper":"rod",(u+v)/2,(f+p)/2,(g+m)/2,b,w,b,M,x,o))}function d(){for(let{type:u,glow:f,transforms:g,colors:v}of t.values()){let p=new _o(i.shape(u),f?i.light:i.diffuse,v.length/3);p.instanceMatrix.array.set(g),p.instanceColor=new ei(Float32Array.from(v),3),p.computeBoundingSphere(),e.add(p)}t.clear()}let h=u=>(...f)=>a(u,...f);return{box:h("box"),stone:h("stone"),ball:h("ball"),orb:h("orb"),tree:h("tree"),cyl:h("cyl"),beam:c,finish:d}}function Id(i=!1){let e={};return t=>e[t]??(e[t]={box:()=>new Zi,stone:()=>new _r(1,i?1:0),ball:()=>new _r(1,i?2:1),orb:()=>new ws(1,16,10),tree:()=>new Ro(1,1,6,1,!0),cyl:()=>new ti(1,1,1,18),taper:()=>new ti(.45,1,1,6,1,!0),rod:()=>new ti(1,1,1,i?10:6,1,!0)}[t]())}function Ii(i,e,t,n,s,r){let a=new $e(e,new Mt({uniforms:t,vertexShader:n,fragmentShader:s,...r}));return i.add(a),a}var ri=`
#include <colorspace_fragment>
}`,ll=`
vec3 skyline(vec3 ray,vec3 base,vec3 key){
  float glow=max(0.,dot(ray,key));
  return base*(1.-.24*smoothstep(.045,.32,-ray.y))
    +vec3(.26,.138,.091)*pow(glow,8.)+vec3(.23,.18,.15)*pow(glow,56.);
}
`,hl=`
uniform vec3 horizon;
uniform vec3 sun;
uniform float fog;
vec3 mist(vec3 c,vec3 view){
  float f=length(view)*fog;
  float glow=max(0., dot(normalize(view),sun));
  vec3 scatter=horizon+vec3(.26,.138,.091)*pow(glow,8.);
  return mix(c,scatter,1.-exp(-f*(.6+f*.62)));
}
`;function is(i,...e){let t=[i];for(let[n,s]of e){let r=Math.ceil((n-i)/s);for(let a=1;a<=r;a++)t.push(i+(n-i)*a/r);i=n}return t}var Yh=`
varying vec3 world,n;
void main(){
  world=position; n=normal;
  gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
}`,Ld=hl+ll+`
uniform int course;
uniform float cloudAmount;
vec3 distantHaze(vec3 color,vec3 ray){
  vec3 lit=mist(color,ray);
  if(course==1||course==10){
    float fade=(1.-cloudAmount)*smoothstep(5400.,10900.,length(ray));
    lit=mix(lit,skyline(normalize(ray),horizon,sun),fade);
  }
  return lit;
}
`,Dd=Ld+`
varying vec3 world,n;
uniform sampler2D grain;
void main(){
  vec2 p=world.xz;
  vec3 view=world-cameraPosition;
  vec3 N=normalize(n);
  float dist=length(view), y=world.y;
#ifdef RELIEF
  // The Sunward mesh is biased towards the camera. Clip the submerged
  // triangles by their true height before they can cover the water.
  if((course==1||course==10)&&y<0.)discard;
#endif
  vec2 a=texture2D(grain,p*.00245).rg;
  vec2 b=texture2D(grain,p*.0205).rg;
  vec3 c=texture2D(grain,p*.145).rgb;
  float high=texture2D(grain,p*.57).b;
  float patchiness=clamp(.41+.84*(a.r-.41)+.8*(b.g-.48)+.54*(c.r-.48),.0,1.);
  float wind=sin(1.57*p.x+.38*p.y+6.*c.g)*(1.-smoothstep(36.,136.,dist));
  float sunward=max(dot(N,sun),0.);
  vec3 green=mix(vec3(.019,.072,.022),vec3(.276,.455,.057),patchiness);
  if(course==3 || course==8){
    bool rose=course==3;
    vec3 shaded=rose?vec3(.10,.094,.035):vec3(.011,.091,.011);
    vec3 fresh=rose?vec3(.73,.474,.129):vec3(.384,.697,.083);
    green=mix(shaded,fresh,patchiness);
    float clump=smoothstep(.40,.82,b.r*.48+c.g*.52+.097*wind);
    vec3 pollen=rose?mix(vec3(.86,.112,.321),vec3(1.,.704,.712),c.r):vec3(1.1,1.12,.87);
    green=mix(green,pollen,clump*(.17+.59*smoothstep(8.,80.,dist))*(.37+.63*high));
  }
  vec2 bed=vec2((p.x+p.y)*.019,y*.015)+a*.116+b*.042+.024*c.rg;
  vec2 crust=texture2D(grain,vec2(p.x-p.y,y)*vec2(.061,.036)+.21*b).rg;
  float edge=sin(y*.72+crust.r*9.+b.y*4.+c.x*2.1);
  vec2 strata=texture2D(grain,bed).rg;
  float shelf=texture2D(grain,vec2(p.x*.006+p.y*.012,y*.127)+.045*strata).r;
  float rock=clamp(.86*strata.x+.053*edge+.39*crust.y+.3*shelf-.296,0.,1.);
  vec3 basalt=mix(vec3(.009,.01,.031),vec3(.416,.282,.246),rock*rock);
  if(course==7)basalt*=vec3(1.27,.67,1.19);
  if(course==4)basalt=mix(basalt,vec3(.67,.521,.38)*(.74+edge*.14),smoothstep(.38,.95,N.y));
  float cloud=smoothstep(.22,.85,texture2D(grain,p*.00075).r);
  float grow=smoothstep(.42,.85,N.y+.38*(b.y-.5))*smoothstep(.7,19.,y);
  if(course==7||course==2){
    grow=max(grow,smoothstep(.48,.93,N.y+strata.y*.66+crust.r*.19)*smoothstep(8.,30.,y)*.77);
    green*=vec3(.71,.68,.84);
  }
  if(course==6)grow=smoothstep(.38,.86,N.y);
  vec3 col=mix(basalt,green,grow);
  if(course==6)col*=vec3(.42,.61,.7);
  col*=.755+.17*b.x+.12*c.z+.22*high;
  col*=vec3(.57,.7,.83)+vec3(1.21,.97,.72)*sunward;
  col*=mix(1.,.69+.43*cloud,cloudAmount);
  if(course==9){
    float pool=smoothstep(.31,.91,a.x*.36+b.g*.64);
    col=mix(vec3(.003,.009,.036),vec3(.021,.202,.29),pool)*(.4+.56*high+.2*c.g);
    col+=vec3(.03,.18,.31)*pow(max(.0,sin(p.y*.062)),8.)*c.r;
  }else if(course!=6){
    col*=.54+.46*smoothstep(.0,10.,y);
    col=mix(col,vec3(.69,.8,.96),smoothstep(640.,940.,y+103.*a.y)*smoothstep(.28,.89,N.y));
  }
  if(course==10)col*=mix(vec3(.71,.79,.98),vec3(.065,.081,.21),cloudAmount);
  if(course==1){
    col*=vec3(.87,.71,.91);
    float reef=1.-smoothstep(.7,9.+a.r*5.,y);
    col=mix(col,vec3(.138,.44,.57),reef*.8*smoothstep(380.,1300.,cameraPosition.y));
    col=mix(col,vec3(.042,.084,.242),smoothstep(1100.,6000.,dist)*.58);
  }
  if(course==3||course==8)col=mix(col,vec3(.062,.19,.363),smoothstep(380.,1350.,dist)*.56);
#ifdef RELIEF
  // Layer the cliff faces along the grain of the rock. A low band of
  // wetted stone picks up blue skylight beneath the dry overhangs.
  if(course==2||course==4||course==7){
    vec2 bands=texture2D(grain,vec2(dot(p,vec2(.009,-.013)),y*.058)+.052*strata+.017*crust).rg;
    float exposure=smoothstep(.12,.79,bands.r+.16*(edge+crust.g-.5));
    float ledge=smoothstep(.4,.94,bands.g+.36*shelf);
    float lit=smoothstep(.02,.89,sunward);
    vec3 shale=mix(vec3(.011,.019,.045),vec3(.139,.154,.193),exposure);
    shale*=vec3(.49,.61,.83)+vec3(1.88,1.46,.93)*lit;
    shale*=.61+.46*ledge+.33*rock+.15*c.z;
    if(course==7)shale*=vec3(1.5,.71,1.14);
    col=mix(col,shale,(1.-grow)*(.57+.28*(1.-N.y)));
    float wet=1.-smoothstep(.24,2.9,y+.83*(b.r-.5)+.28*edge);
    col=mix(col,col*vec3(.22,.39,.61)+vec3(.003,.009,.02),wet);
  }else if(course==1){
    // Distinguish pale shell beaches, warm volcanic stone and the cool
    // shaded slopes even when the whole island spans only a few pixels.
    vec2 fold=texture2D(grain,p*.00097+.067*a).rg;
    float relief=smoothstep(.09,.68,sunward+.29*(fold.g-.5));
    vec3 slopes=mix(vec3(.017,.022,.058),vec3(.286,.154,.122),relief);
    slopes=mix(slopes,vec3(.039,.077,.065),grow*smoothstep(39.,120.,y)*.58);
    slopes*=.58+.61*fold.x+.28*rock;
    float sand=1.-smoothstep(.1,6.+a.g*9.,y);
    vec3 beach=mix(vec3(.216,.096,.084),vec3(.66,.39,.30),a.x);
    slopes=mix(slopes,beach,sand*.72);
    slopes=mix(slopes,vec3(.042,.051,.176),.53*smoothstep(1400.,5500.,dist));
    col=mix(col,slopes,smoothstep(220.,1050.,cameraPosition.y));
  }else if(course==3||course==8||course==6){
    float cover=texture2D(grain,p*.009+.057*b).r;
    col*=.83+.38*smoothstep(.13,.82,cover+.15*wind);
    col+=vec3(.069,.063,.023)*grow*sunward*smoothstep(.52,.77,c.g+.13*wind);
  }
#endif
  gl_FragColor=vec4(distantHaze(col,view),1.);
`+ri;function O1(i,e,t){let n=t?512:256,s=t?512:1024,r=t?32:3,a=t?-6500:-400,o=new Uint8Array(n*s).fill(255);for(let c=0;c<e.length;c+=3){if(e[c+1]<0)continue;let d=Math.floor(e[c]/r+n*.5),h=Math.floor((-e[c+2]-a)/r);d>=0&&d<n&&h>=0&&h<s&&(o[h*n+d]=0)}for(let c of[1,-1]){let d=c*n;for(let h=c>0?0:s-1;h>=0&&h<s;h+=c){let u=h-c>=0&&h-c<s;for(let f=c>0?0:n-1;f>=0&&f<n;f+=c){let g=h*n+f,v=o[g];f-c>=0&&f-c<n&&(v=Math.min(v,o[g-c]+10)),u&&(v=Math.min(v,o[g-d]+10),f>0&&(v=Math.min(v,o[g-d-1]+14)),f<n-1&&(v=Math.min(v,o[g-d+1]+14))),o[g]=v}}}let l=new $n(o,n,s,Ir);return l.minFilter=l.magFilter=on,l.needsUpdate=!0,i.free.push(()=>l.dispose()),{shoreMap:{value:l},shoreGrid:{value:new tt(1/(n*r),1/(s*r),a,r*25.5)}}}var Jh=i=>i.detail?{defines:{RELIEF:1}}:void 0;function Ud(i){let{id:e,root:t,uniforms:n}=i;if(e===5)return;let s=e===1||e===10,r=e===2||e===4||e===7,a=e===9,o=s?12e3:a?680:6e3,l=i.detail&&s,c=l?is(0,[3100,32],[6100,66],[o,175]):s?is(0,[2200,58],[o,180]):a?is(0,[45,2.1],[170,9],[o,80]):is(0,[26,r?1.31:2.1],[65,2.87],[152,5.7],[405,14],[1250,56],[o,143]),d=l?is(-o,[-3500,165],[-500,69],[4500,32],[7800,68],[o,138]):s?is(-o,[-500,170],[3200,51],[o,138]):is(-o,[-260,80],[-50,15],[e===4?1100:2400,r?1.64:2.8],...e===4?[[2370,2.4]]:[],[2650,7],[3160,22],[Math.max(3420,o),97]),h=c.slice(1).reverse().map(m=>-m).concat(c),u=new Float32Array(h.length*d.length*3),f=[],g=h.length;for(let m=0;m<d.length;m++){let b=d[m],M=Ft(e,b);for(let x=0;x<g;x++){let A=h[x],w=M+A,T=m*g+x,E=3*T,y=It(e,w,-b),S=y;if(e===6&&Math.abs(w)<=9&&(S=It(e,w<0?-9.1:9.1,-b)),(r||s)&&(S=y<.003?-.43:y),(e===7||e===2)&&S>5&&Math.abs(A)>23){let R=Un(5,24,S)*Un(23,40,Math.abs(A)),C=Math.sin(S*.175+w*.087)+.45*Math.sin(S*.87-b*.123),D=Math.sin(w*.487+b*.19)+.36*Math.sin(1.46*w-.27*b);u[E]=w+R*(.097*S*Math.sin(.043*b)+2.58*C+1.31*D),u[E+1]=S+R*(3.61*D+Math.sin(b*.23)*4.7),u[E+2]=-b+R*(3.24*Math.cos(S*.19+w*.07)+1.68*D)}else u[E]=w,u[E+1]=S,u[E+2]=-b;if(x&&m){let R=T-g-1,C=T-g,D=T-1;if((r||s)&&Math.max(S,u[3*R+1],u[3*C+1],u[3*D+1])<0)continue;f.push(R,C,D,D,C,T)}}}let v=new ot;v.setAttribute("position",new ht(u,3)),v.setIndex(f),v.computeVertexNormals();let p=Jh(i);l&&Object.assign(p,{polygonOffset:!0,polygonOffsetFactor:0,polygonOffsetUnits:-4}),Ii(t,v,n,Yh,Dd,p),(r||s)&&(i.shoals=O1(i,u,s)),r&&z1(i)}function z1(i){let{id:e,rand:t}=i,n=En(i);for(let[o,l,c]of Ad(e)){let d=Ft(e,o)+l;for(let h=0;h<26;h++){let u=An*(h+t()*.65)/26,f=.46+t()*.89,g=.08+t()*.14;i.detail||n.stone(d+Math.cos(u)*c,.056,o+Math.sin(u)*c*1.75,f,g,f*1.62,12246247,.93,u)}for(let h=0;h<3;h++){let u=d+(t()-.5)*c,f=o+(t()-.5)*c*1.4,g=It(e,u,-f);g>2&&n.stone(u,g*.88,f,c*.35,g*.245,c*.34,6642026,0,t()*An)}}let s=[],r=[];for(let o=0;o<76;o++){let l=t()*5100-550,c=(o%2?1:-1)*(339+t()*1630),d=37+143*t(),h=d*(.39+t()*.86),u=t()-.5,f=t()*.78,g=t()*An;for(let v=-9;v<=9;v++)for(let p=-9;p<=9;p++){let m=s.length/3,b=p/9,M=v/9,x=Math.atan2(M,b),A=Math.hypot(b,M)+.12*Math.sin(5*x+g)+.077*Math.cos(9*x),w=Un(1.03,.41,A+t()*.105),T=.61+.22*Math.sin(b*8+M*5+g)+.14*Math.cos(16*b+g)+.14*t(),E=w*h*(T+f*Math.exp(-21*((b-.27)**2+M*M)));s.push(c+b*d+u*E,E-4,-l-M*d*1.29),v>-9&&p>-9&&A<1.24&&r.push(m-20,m-19,m-1,m-1,m-19,m)}}let a=new ot;if(a.setAttribute("position",new Qe(s,3)),a.setIndex(r),a.computeVertexNormals(),Ii(i.root,a,i.uniforms,Yh,Dd,Jh(i)),e===4)for(let o=0;o<1750;o++){let l=130+t()*810,c=o%2?1:-1,d=c*(7+t()*76),h=Ft(4,l)+d,u=It(4,h,-l);if(u<1||u>Ci(4,l)+4&&Math.abs(d)<23)continue;let f=.35+t()**2*1.7;n.stone(h,u-.18,l,f,f*(.51+t()),f*1.55,t()<.35?7635513:8812133,0,t()*An)}n.finish()}var Nd=`
    uniform float clock;
    uniform sampler2D grain;
    vec3 wave(vec2 xy,vec2 k,float amplitude,float frequency,float drift){
      float phase=dot(xy,k)-clock*frequency+drift;
      return amplitude*vec3(sin(phase),cos(phase)*k);
    }
    vec3 inshore(vec2 xy){
      float turn=sin(dot(xy,vec2(.021,.034))-.37*clock);
      vec2 bends=texture2D(grain,xy*.0037+vec2(-.009,.005)*clock).rg-.5;
      return wave(xy,vec2(.148,-.107),.18,1.339,.75*turn+4.6*bends.x)
           + wave(xy,vec2(.102,.229),.087,1.568,1.6-.53*turn+5.5*bends.y)
           + wave(xy,vec2(-.062,.081),.155,1.,3.1+.28*turn+2.8*(bends.x-bends.y));
    }
`;function B1(){let i=is(0,[94,2],[186,4],[316,13],[1e3,90],[18e3,4e3]),e=i.slice(1).reverse().map(s=>-s).concat(i),t=e.length,n=new dn(1,1,t-1,t-1);for(let s=0;s<t;s++)for(let r=0;r<t;r++)n.attributes.position.setXYZ(r+s*t,e[r],0,e[s]);return n}var k1=Nd+`
    varying vec3 world,n;
    void main(){
      world=position;
      world.xz+=floor(cameraPosition.xz*.5)*2.;
      n=vec3(0.,1.,0.);
      float weight=1.-smoothstep(95.,188.,length(position.xz));
      // Limit displacement to 4.7 cm beneath the fingertips, leaving the
      // collision and skimming probes on the mean waterline.
      if(weight>0.)world.y=.11*weight*inshore(vec2(-world.z,world.x)).x;
      gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
    }`;function Fd(i){let{id:e,root:t,uniforms:n,scene:s,renderer:r}=i,a=e===2||e===4||e===7,o=a?B1():new dn(36e3,36e3).rotateX(-Math.PI/2),l=i.detail&&e!==1&&e!==10,c=new un(l?640:448,l?360:252,{depthBuffer:!0}),d=new zt,h=new O,u=new at,f={...n,...i.shoals,mirror:{value:c.texture},reflectionMatrix:{value:u},useMirror:{value:0}},g=Ii(t,o,f,a?k1:Yh,Ld+Nd+`
    varying vec3 world,n;
    uniform sampler2D mirror;
    uniform mat4 reflectionMatrix;
    uniform float useMirror;
    uniform sampler2D shoreMap;
    uniform vec4 shoreGrid;
    float coastDistance(vec2 p){
      vec2 uv=vec2(.5+p.x*shoreGrid.x,(-p.y-shoreGrid.z)*shoreGrid.y);
      vec2 border=min(uv,1.-uv)/shoreGrid.xy;
      float weight=smoothstep(0.,shoreGrid.w*.34,min(border.x,border.y));
      return mix(1.,texture2D(shoreMap,uv).r,weight)*shoreGrid.w;
    }
    void main(){
      vec3 ray=world-cameraPosition;
      vec3 dir=normalize(ray);
      vec2 p=world.xz;
      float shore=coastDistance(p);
      vec2 xy=vec2(-p.y,p.x);
      float pixel=length(fwidth(xy));
      vec2 wind=texture2D(grain,xy*.00061-clock*vec2(.0021,-.0014)).rg;
      float gust=wind.r;
      float drift=(wind.g-.5)*3.;
      // Crossing long waves survive from the island flight. Filter the
      // shorter components out of the distance before they can shimmer.
      vec3 offshore=wave(xy,vec2(.022,-.017),1.37,.522,4.8*gust+.48*drift)
                   +wave(xy,vec2(-.009,.038),.83,.619,-2.64*gust+drift);
      offshore*=1.-smoothstep(16.,76.,pixel);
#ifdef RELIEF
      offshore+=(wave(xy,vec2(.051,-.036),.50,.783,1.8*drift+1.2*gust)
                +wave(xy,vec2(.084,.024),.26,.926,2.3-1.2*drift-2.7*gust))*(1.-smoothstep(6.,29.,pixel));
#endif
      offshore*=.53+.69*gust;
      vec3 offshoreNormal=normalize(vec3(-offshore.z,1.,offshore.y));
      vec3 mirrorRay=reflect(dir,offshoreNormal);
      float lightPath=pow(max(0.,dot(mirrorRay,sun)),91.);
      float roll=.075*offshore.x+.39*(gust-.5)-3.5*offshore.z;
#ifdef RELIEF
      // At altitude capillary ripples are smaller than a pixel. Sample the
      // ocean and cloud shadow at kilometre scale instead, with a distinct
      // shoal, broken reef and thin band of breaking surf around each island.
      float aerial=(course==1?1.:course==10?1.-cloudAmount:0.)*smoothstep(215.,650.,cameraPosition.y);
      vec3 blue=vec3(0.);
      if(aerial>0.){
        vec2 deep=texture2D(grain,p*.000211+vec2(.0004,.00013)*clock).rg;
        vec2 banks=texture2D(grain,p*.00147+.18*deep).rg;
        vec2 comb=texture2D(grain,p*vec2(.011,.027)+banks*.085-clock*vec2(.003,.012)).rg;
        float d=max(0.,shore*(.76+.44*banks.x)+16.*(comb.g-.48));
        float shallows=1.-smoothstep(26.,202.+96.*banks.y,d);
        float reef=1.-smoothstep(0.,64.,d);
        float surf=(1.-smoothstep(0.,33.,d))*smoothstep(.19,.82,comb.r+.27*banks.x);
        blue=mix(vec3(.009,.013,.074),vec3(.062,.057,.197),deep.x);
        blue*=1.+roll*.61;
        blue+=vec3(.62,.436,.443)*lightPath*(.27+.8*comb.r);
        blue+=vec3(.012,.027,.049)*smoothstep(-.23,.49,roll);
        blue=mix(blue,vec3(.029,.237,.361),shallows*(.27+.55*banks.y));
        blue=mix(blue,vec3(.238,.483,.598),reef*(.42+.39*comb.g));
        blue=mix(blue,vec3(.69,.769,.833),surf*.54);
        blue*=mix(1.,.69+.53*smoothstep(.18,.79,deep.y+.18*banks.x),cloudAmount);
        if(aerial>=1.){
          gl_FragColor=vec4(distantHaze(blue,ray),1.);
          #include <colorspace_fragment>
          return;
        }
      }
#endif
      float nearWater=1.-smoothstep(45.,184.,length(ray));
      vec2 swell=texture2D(grain,p*.005+vec2(.017,.01)*clock).rg;
      vec2 waves=texture2D(grain,p*vec2(.017,.091)-vec2(.006,.029)*clock+.117*swell).rg;
      vec2 ripple=texture2D(grain,p*vec2(.113,.295)+vec2(.053,.006)*clock+.147*waves).gr;
      float glint=sin(p.y*3.51+ripple.x*10.-clock*2.);
      vec2 bend=.15*(swell-.5)+.31*(waves-.5)+nearWater*(.24*(ripple-.5)+.023*glint);
#ifdef RELIEF
      // Two oblique wave trains move independently. Fade out the short
      // crests where the view grazes the surface, before they can shimmer.
      float resolve=1.-smoothstep(.09,.66,length(fwidth(p)));
      vec2 crossSea=mat2(.8,-.6,.6,.8)*p;
      vec2 chop=texture2D(grain,crossSea*vec2(.054,.127)+clock*vec2(.024,-.045)+.099*swell).rg;
      vec2 slope=sin(vec2(dot(p,vec2(.83,.56)),dot(p,vec2(-.48,1.62)))+
                     vec2(-1.91,2.47)*clock+5.8*waves+2.7*chop);
      bend=.15*(swell-.5)+.36*(waves-.5)+nearWater*(.29*(chop-.5)+resolve*(.19*(ripple-.5)+.054*slope));
      glint*=resolve;
#endif
      vec3 coastal=inshore(xy)*(1.-smoothstep(2.,10.,pixel));
      vec3 crossing=wave(xy,vec2(1.34,-.54),.031,3.764,3.*(ripple.x-.5))
                   +wave(xy,vec2(.95,.87),.021,3.555,1.9-2.*(ripple.y-.5));
      crossing*=1.-smoothstep(.27,1.35,pixel);
      vec3 train=coastal+offshore+crossing;
      bend+=vec2(-train.z,train.y);
      vec3 N=normalize(vec3(bend.x,1.,bend.y));
      float facing=clamp(-dot(N,dir),0.,1.);
      float fresnel=pow(1.-facing,3.);
      vec3 back=reflect(dir,N);
      float hot=max(dot(back,sun),.0);
      float glitter=.27*pow(hot,53.)+.93*pow(hot,374.)+3.7*pow(hot,1720.);
      bool dusk=course==7;
      vec3 color=dusk?mix(vec3(.015,.012,.087),vec3(.102,.055,.22),swell.x):mix(vec3(.003,.018,.069),vec3(.018,.163,.215),swell.x);
      vec3 reflection=mix(horizon,dusk?vec3(.18,.112,.37):vec3(.055,.22,.57),clamp(back.y,0.,1.));
      if(useMirror>.01){
        vec4 proj=reflectionMatrix*vec4(world,1.);
        vec2 uv=proj.xy/proj.w*.5+.5;
#ifdef RELIEF
        uv+=clamp(bend,-.24,.24)*vec2(.24,.46)*(.26+.74*nearWater);
#else
        uv+=clamp(bend,-.21,.21)*vec2(.118,.347)*(.39+.61*nearWater);
#endif
        float inside=smoothstep(0.,.068,min(min(uv.x,1.-uv.x),min(uv.y,1.-uv.y)));
        reflection=mix(reflection,texture2D(mirror,uv).rgb,inside*useMirror);
      }
#ifdef RELIEF
      float d=shore*(.78+.44*swell.r);
      float bank=1.-smoothstep(3.,39.,d);
      float bar=smoothstep(.48,.89,swell.g+.29*waves.x);
      vec3 depths=dusk?vec3(.022,.011,.068):vec3(.002,.016,.053);
      vec3 shelf=dusk?vec3(.124,.081,.225):vec3(.009,.175,.244);
      color=mix(depths,shelf,.77*bank+.21*bar);
      color*=.49+.58*waves.g+.39*chop.y;
      if(!dusk)reflection*=vec3(.51,.8,1.04);
      color=mix(color,reflection,.167+.725*fresnel);
      color+=glitter*(dusk?vec3(1.13,.68,.34):vec3(.88,1.,1.14))*(.31+.54*chop.g);
      // Irregular trains of foam break and recede along actual shoals,
      // including the small rocks that pass close to the rider's hands.
      float crest=.5+.5*sin(1.64*d-2.24*clock+5.7*waves.g+2.9*chop.x);
      float froth=smoothstep(.54,.91,.49*chop.x+.5*waves.g+.33*crest);
      float surf=(1.-smoothstep(1.,8.4,d+2.4*(waves.x-.5)))*(.16+.77*froth);
      float caps=smoothstep(.85,1.11,waves.x+.14*glint+.27*chop.y)*nearWater;
      color=mix(color,dusk?vec3(.798,.602,.68):vec3(.53,.808,.959),max(.31*caps,surf));
#else
      color=mix(color*(.48+.43*waves.g+.24*ripple.x),reflection,.102+.612*fresnel);
      color+=glitter*(dusk?vec3(1.23,.626,.39):vec3(1.1,1.,.91));
      color+=vec3(.29,.4,.52)*smoothstep(.83,1.11,waves.x+.116*glint*nearWater+.23*ripple.x)*nearWater;
#endif
#ifdef RELIEF
      if(course==1||course==10)color=mix(color,blue,aerial);
#else
      if(course==1||course==10){
        // From the high pass the small wave glints merge into broad blue
        // reflections. Leave the full detail for a dive to the surface.
        float high=smoothstep(280.,1500.,cameraPosition.y);
        vec3 ocean=mix(vec3(.003,.018,.098),vec3(.030,.115,.352),swell.x*.48+.22*fresnel);
        ocean*=1.+roll*.68;
        ocean+=vec3(.86,.70,.76)*lightPath*(.25+.75*waves.g);
        ocean=mix(ocean,vec3(.16,.51,.58),.67*(1.-smoothstep(3.,180.,shore)));
        color=mix(color*vec3(.57,.54,.88),ocean,high);
      }else{
        float breakers=1.-smoothstep(.5,7.,shore+2.9*(waves.x-.5));
        float fringe=.5+.5*sin(shore*1.82+clock*2.3+5.*swell.g);
        color=mix(color,vec3(.64,.81,.92),breakers*(.24+.68*fringe)*(.35+.65*waves.x));
      }
#endif
      // Broken trains of tiny crests shear across the racing line rather
      // than following the rider. Keep their coverage low at sunset.
      float breaking=crossing.x*19.+coastal.x*.96+.48*(gust-.5)+.28*(ripple.x-.5);
      float white=smoothstep(.51,.91,breaking)*smoothstep(.41,.77,waves.g+.45*(ripple.x-.5));
      float patchiness=(.26+.74*smoothstep(.14,.8,gust))*(1.-smoothstep(.075,.70,pixel));
      color=mix(color,dusk?vec3(.91,.656,.66):vec3(.56,.845,.99),white*patchiness*.86);
      if(course==10)color*=mix(vec3(1.),vec3(.05,.07,.109),cloudAmount);
      gl_FragColor=vec4(distantHaze(color,ray),1.);
  `+ri,Jh(i));g.renderOrder=1,g.frustumCulled=!1,i.free.push(()=>c.dispose()),!(e===1||e===10)&&(i.reflection=v=>{let p=v.position.y;if(f.useMirror.value=(1-Un(37,89,p))*Un(.02,.55,p),f.useMirror.value<.01)return;v.updateMatrixWorld(),d.position.copy(v.position),d.position.y=-p,v.getWorldDirection(h),h.y*=-1,d.up.set(0,1,0).applyQuaternion(v.quaternion),d.up.y*=-1,d.lookAt(h.add(d.position)),d.projectionMatrix.copy(v.projectionMatrix),d.projectionMatrixInverse.copy(v.projectionMatrixInverse),d.updateMatrixWorld(),u.multiplyMatrices(d.projectionMatrix,d.matrixWorldInverse);let m=r.getRenderTarget();g.visible=!1;try{r.setRenderTarget(c),r.clear(),r.render(s,d)}finally{r.setRenderTarget(m),g.visible=!0}})}function Od(i){let{root:e,detail:t}=i,n=192,s=t?9:7,r=new _s({vertexColors:!0,side:gt}),a=new Xt({vertexColors:!0,side:gt}),o=new Map,l=[],c=(g,v)=>It(11,g,v),d=(g,v)=>.5+.26*Math.sin(g*.077+v*.065)+.17*Math.sin(g*.23-v*.28)+.13*Math.sin(v*.52);function h(g,v,p){let m=g*n,b=v*n,M=n/p,x=new Dt,A=[],w=[],T=[],E=p+1,y=si(Math.imul(g,45473)^Math.imul(v,92317)^2601),S=new ze,R=new ze,C=new ze,D=new ze(.035,.105,.032),N=new ze(.38,.52,.086),V=new ze(.09,.105,.155),F=new ze(.35,.29,.3),H=new ze(.84,.9,1);for(let Z=0;Z<=p;Z++)for(let Y=0;Y<=p;Y++){let ne=Y*M,ie=Z*M,ee=m+ne,de=b+ie;A.push(ne,c(ee,de),ie);let z=Z*E+Y;Z&&Y&&T.push(z-E-1,z-1,z,z,z-E,z-E-1)}let U=Z=>A[3*Z+1];for(let Z=0;Z<=p;Z++)for(let Y=0;Y<=p;Y++){let ne=Z*E+Y,ie=m+Y*M,ee=b+Z*M,de=U(ne),z=(U(ne+ +(Y<p))-U(ne-+(Y>0)))/(M*(Y>0&&Y<p?2:1)),G=(U(ne+E*+(Z<p))-U(ne-E*+(Z>0)))/(M*(Z>0&&Z<p?2:1)),se=1/Math.hypot(1,z,G),ae=.46+.18*Math.sin(.11*ie+.022*ee)+.21*Math.cos(ee*.06-ie*.018)+.16*y();R.copy(D).lerp(N,ae);let re=Un(.52,.94,d(ie,ee))*.32;R.r+=re,R.b+=re*.66,C.copy(V).lerp(F,ae).lerp(H,Un(188,256,de+13*Math.sin(ie*.03+ee*.04))*Un(.6,.94,se)),S.copy(C).lerp(R,Un(.75,.94,se)*(1-Un(145,210,de))),w.push(S.r,S.g,S.b)}for(let Z of[Y=>Y,Y=>p*E+Y,Y=>E*Y,Y=>E*Y+p])for(let Y=0;Y<=p;Y++){let ne=Z(Y),ie=A.length/3;A.push(A[3*ne],U(ne)-M*1.8,A[3*ne+2]),w.push(w[3*ne],w[3*ne+1],w[3*ne+2]),Y&&T.push(ne,Z(Y-1),ie,ie,Z(Y-1),ie-1)}function $(Z,Y,ne,ie){let ee=new ot;ee.setAttribute("position",new Qe(Z,3)),ee.setAttribute("color",new Qe(Y,3)),ne&&(ee.setIndex(ne),ee.computeVertexNormals()),x.add(new $e(ee,ie))}if($(A,w,T,r),p===64){let Z=[],Y=[];for(let ne=0;ne<(t?5500:2400);ne++){let ie=n*y(),ee=n*y(),de=ie+m,z=ee+b;if(d(de,z)<y())continue;let G=c(de,z);if(G>163||Math.abs(G-c(de+1,z))>.38)continue;let se=Math.sin(de*.036+z*.018)+y()*.56,ae=se<-.1?[.73,.42,1.16]:se<.88?[1.3,.37,.49]:[1.3,.9,.32],re=.1+y()*.33,q=G+re*1.65;Z.push(ie-re,G-.25,ee,ie,q,ee,ie+re,G-.25,ee,ie-re,q-.06,ee,ie+re,q-.06,ee,ie,q+re,ee+re*.7),Y.push(.03,.12,.02,.5,.65,.04,.04,.13,.04,...ae,...ae,1.55,1.37,.95)}Z.length&&$(Z,Y,null,a)}return x.position.set(m,0,b),x.userData.n=p,x}function u(g){if(g){e.remove(g);for(let v of g.children)v.geometry.dispose()}}let f="";i.ticks.push(g=>{let v=Math.floor(g.x/n),p=Math.floor(g.z/n),m=v+","+p,b=!f;if(f!==m){f=m,l.length=0;let M=new Set;for(let x=v-s;x<=v+s;x++)for(let A=p-s;A<=p+s;A++){let w=Math.max(Math.abs(x-v),Math.abs(A-p)),T=x+","+A;if(Math.hypot(x-v,A-p)>s+.56)continue;let E=w<2?64:w<=3?16:w<=5?8:4;M.add(T),o.get(T)?.userData.n!==E&&l.push({k:T,i:x,j:A,n:E,r:w})}for(let[x,A]of o)M.has(x)||(u(A),o.delete(x));l.sort((x,A)=>A.r-x.r)}for(let M=b?l.length:3;M>0&&l.length;M--){let{k:x,i:A,j:w,n:T}=l.pop();u(o.get(x));let E=h(A,w,T);e.add(E),o.set(x,E)}})}var V1=[null,[10663151,6519759,4411026,16770518,16769489,0,.33,39e-6,2.68,1.09],[11653086,5282513,1394839,16773333,11982591,.37,.41,83e-5,2.82,.83],[15454682,7916024,2722251,16765358,16767936,-.55,.28,34e-5,2.72,1.08],[12376557,5678820,2776508,16772553,13492991,.32,.55,67e-5,2.69,.88],[2966116,1055543,330522,11654911,14019839,.54,.73,.00214,2.49,1.51],[11259367,4955858,1984132,16771532,12905983,-.42,.66,94e-5,2.07,1.34],[16764085,9213143,3027580,16762515,16759965,.14,.154,88e-5,3.33,1.14],[12442607,5420790,2319790,16773073,16769985,-.57,.51,36e-5,2.91,.89],[1463998,407420,1056854,9366271,12433151,-.21,.67,.0095,1.91,1.02],[3556961,1120563,264466,10603007,11777279,.39,.17,.00112,.78,1.56],[13230829,6732533,2319786,16770498,13819887,-.45,.49,29e-5,2.76,.97]];function zd(i){let{root:e,scene:t,id:n,uniforms:s,rand:r}=i,a=i.meadowRun&&n===3,[o,l,c,d,h,u,f,g,v,p]=a?[10866663,4234970,1467558,16770508,14085375,-.55,.36,25e-5,2.63,1.04]:V1[n],m=new Er(d,v),b=new O(u,f,-1).normalize(),M=new Er(h,p);m.position.copy(b).multiplyScalar(90),M.position.set(29,38,45);let x=new Uo(n===9?12439551:15789311,n===7?9402300:8881061,n===10?1.04:n===9?1.24:1.83);if(e.add(m,M,x),t.fog=new wo(o,g),Object.assign(s,{horizon:{value:t.fog.color},mid:{value:new ze(l)},zenith:{value:new ze(c)},sun:{value:b},fog:{value:g},flash:{value:0},stormPoint:{value:new O}}),n===10){let T=new ze(o),E=new ze(8757185);i.ticks.push(()=>{let y=s.cloudAmount.value;s.fog.value=t.fog.density=58e-6+(g-58e-6)*y*y,t.fog.color.copy(E).lerp(T,y)})}let A=Ii(e,new ws(1,40,20),s,`
  varying vec3 skyRay;
  void main(){
    skyRay=position;
    gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
    gl_Position.z=gl_Position.w;
  }`,`
  varying vec3 skyRay;
  uniform vec3 horizon,mid,zenith,sun,stormPoint;
  uniform int course;
  uniform float clock,flash,cloudAmount;
  uniform sampler2D grain;
  ${ll}
  void main(){
    vec3 v=normalize(skyRay);
    float h=max(v.y,0.);
    float s=max(dot(v,sun),0.);
    vec3 c=mix(horizon,mid,smoothstep(.012,.44,h));
    if(course==1)c=mix(c,mid,.49*smoothstep(.02,.24,h));
    c=mix(c,zenith,smoothstep(.33,.97,h));
    c=mix(c,zenith*.36,smoothstep(.03,.39,-v.y));
    vec2 p=v.xz/(abs(v.y)+.062);
    if(course==5){
      c+=.6*smoothstep(.984,1.,texture2D(grain,v.xy*1.24).b)*smoothstep(.1,.65,h);
    }else if(course==9){
      c*=mix(1.,.46+texture2D(grain,p*.36).g,cloudAmount);
    }else{
      vec2 s1=texture2D(grain,.053*p+clock*.00054).rg;
      float s2=texture2D(grain,p*.177+s1*.14).r;
      float thickness=cloudAmount*smoothstep(.32,.68,.54*s1.y+.31*s2+.23*s1.x);
      if(course==10){
        vec3 loc=normalize(stormPoint-cameraPosition);
        float glow=max(.0,dot(loc,v));
        c=mix(c,vec3(.076,.105,.165),thickness*.47);
        c+=vec3(.66,.61,1.)*(pow(glow,4.)+.13)*flash*(.31+thickness*.72);
        c+=(1.-cloudAmount)*(vec3(.028,.091,.19)*smoothstep(0.,.38,h)
          +vec3(.82,.91,1.)*(.45*pow(s,96.)+3.*smoothstep(.99955,.99985,s)));
      }else{
        vec3 cloud=course==7?mix(vec3(.184,.139,.365),vec3(1.,.786,.732),s1.x):vec3(.96,.947,1.);
        #ifdef HIGH_SKY
        // Project a broken higher deck on the sky. The two scales share a
        // world-space wind, with finer flecks fading out near the horizon.
        vec2 plane=v.xz/(h+.045)+cameraPosition.xz*.00029+vec2(.002,-.001)*clock;
        vec2 curl=texture2D(grain,.52*plane+.11*s1).rg;
        float fleck=texture2D(grain,1.71*plane+.21*curl).g;
        float cover=.57*curl.r+.23*curl.g+.20*fleck;
        float tuft=cloudAmount*smoothstep(.578,.765,cover)*smoothstep(.024,.22,h);
        if(course==1){
          c*=mix(vec3(.92,.97,1.),vec3(.54,.68,.94),smoothstep(.02,.44,h));
          c+=vec3(.098,.061,.090)*thickness*smoothstep(.02,.25,h);
          cloud=mix(vec3(.52,.48,.73),vec3(1.20,.85,.76),.38+.55*curl.g);
          c=mix(c,cloud,tuft*(.38+.34*s));
        }else{
          if(course==7){
            // Amber Sound has a cool upper sky over a low band of sunlight.
            c=mix(c,vec3(.39,.47,.82),.54*smoothstep(.09,.43,h));
            cloud=mix(vec3(.29,.25,.50),vec3(1.18,1.09,1.12),s1.x);
          }
          c=mix(c,cloud,thickness*(course==7?.65:.35)*smoothstep(.017,.27,h)+.33*tuft);
        }
        #else
        c=mix(c,cloud,thickness*(course==7?.76:course==1?.23:.45)*smoothstep(.017,.27,h));
        #endif
        vec3 peach=(course==7||course==1)?vec3(1.26,.66,.476):vec3(1.,.87,.65);
        if(course==7){
          #ifdef HIGH_SKY
          // Separate the white disc from the wider amber aureole. The
          // broken high layer softens the outer glow over the water.
          float veil=1.-.28*thickness-.17*tuft;
          c+=vec3(1.,.63,.43)*(.33*pow(s,8.)+.41*pow(s,64.))*veil;
          c+=vec3(1.,.84,.66)*(.49*pow(s,341.)+.72*pow(s,1550.));
          c+=vec3(5.,4.68,4.24)*smoothstep(.99959,.99974,s);
          #else
          c+=vec3(1.33,.484,.102)*(.14*pow(s,20.)+.39*pow(s,218.)+.5*pow(s,1048.));
          c=mix(c,vec3(3.72,1.12,.276),smoothstep(.9987,.99905,s));
          #endif
        }else{
          c+=peach*(.18*pow(s,10.)+.57*pow(s,99.)+1.48*pow(s,1340.));
          c+=vec3(3.3,3.,2.3)*smoothstep(.99958,.99988,s);
          #ifdef HIGH_SKY
          if(course==1)c+=vec3(1.,.79,.46)*(.74*pow(s,152.)+1.48*pow(s,624.));
          #endif
        }
      }
    }
    if(course==1||course==10){
      float blend=(1.-cloudAmount)*(1.-smoothstep(.0,.21,h));
      c=mix(c,skyline(v,horizon,sun),blend);
    }
    gl_FragColor=vec4(c,1.);
  `+ri,{side:Jt,depthWrite:!1,defines:i.detail?{HIGH_SKY:1}:{}});if(A.frustumCulled=!1,A.renderOrder=7,n===10&&G1(i,m,M,v,p),n===5||n===9)return;if(n===1){H1(i);return}let w=[];for(let T=0;T<69;T++){let E=T*2.39996,y=2760+8200*r(),S=1660+3310*r(),R=(n===10?1730:n===7?190:680)+y*(.001+.234*r());w.push([Math.sin(E)*y,R+(a?870:0),1040+Math.cos(E)*y,S,S*(.234+r()*.37),(.69+.3*r())*(a?.32:1)])}if(n===10)for(let T=0;T<39;T++){let E=(T-2)*80,y=T%2?1:-1,S=Ft(n,E),R=Ci(n,E),C=43+r()*139;w.push([S+y*(C*.39+14),R-18-r()*36,E,C,C*.58,.95]),T%3===1&&w.push([S,R-48-r()*61,E,190,81,.8]);for(let D of[-1,1]){let N=228+r()*447;w.push([S+D*(N*.55+74+r()*271),R+(r()-.56)*245,E,N,N*(.32+.41*r()),.91])}}if(n===6)for(let T=0;T<69;T++)w.push([(r()-.5)*267,-28-r()*82,T*44,97+r()*167,47+r()*71,.84]);ul(i,w)}function H1(i){let e=[],t=si(701);function n(s,r,a,o,l,c=.94){e.push([r,a,s,o,l,c])}for(let s=0;s<22;s++){let r=s*2.4,a=5200+t()*5400,o=1400+t()*2100;n(1040+Math.cos(r)*a,Math.sin(r)*a,2e3+t()*300,o,o*(.05+.08*t()),.58)}n(2180,652,2270,1230,1168),n(2180,48,2164,950,674),n(2130,1090,2058,828,622),n(3040,-505,2267,1550,1264),n(3320,-1010,1913,1450,670),n(2730,-2650,2020,2260,1026),n(3890,2910,1940,1480,268,.76),n(4630,1670,1992,1910,252,.71);for(let s=690;s<2800;s+=80){let r=Ft(1,s),a=Ci(1,s),o=t()<.5?-1:1,l=43+t()*106;if(n(s,r+o*(.39*l+18),a-20-t()*38,l,l*.55),!(s<1250))for(let c of[-1,1]){let d=228+t()*366;n(s,r+c*(d*.55+150+t()*230),a+(t()-.42)*190,d,d*(.32+.35*t()),.88)}}n(551,-98,1982,144,98),n(422,-49,1979,118,96);for(let[s,r,a,o,l]of[[82,4,1908,48,12],[97,20,1912,46,14],[108,35,1919,22,8],[161,68,1925,68,16],[169,36,1921,62,20],[179,103,1928,56,18],[201,112,1936,48,12],[242,59,1933,54,16],[311,48,1937,64,12]])n(s,r,a,o,l),n(s-6,r+o*.19,a+l*.24,o*.66,l*.81,.64),n(s+7,r-o*.17,a+l*.14,o*.79,l*.84,.74);i.detail&&e.push([2250,1980,4280,2720,334,.65,3],[135,1900,5590,2560,432,.71,1],[-810,2180,2710,802,490,.91,2],[-304,2028,2480,646,296,.91,0],[476,2362,2060,520,636,.91,5],[816,2154,1910,564,425,.96,3],[127,2076,1780,502,328,.96,4],[-424,1915,1640,578,192,.84,2],[384,1909,1300,375,104,.88,1],[-231,1902,1164,269,76,.86,5],[148,1896,988,192,57,.87,3],[-103,1874,857,125,40,.78,4],[-131,1963,489,141,64,.93,3],[-31,1966,382,108,63,.88,1]),e.sort((s,r)=>r[2]-s[2]),ul(i,e)}function ul(i,e,t=i.root,n=!1){let s=[],r=[],a=[],o=[],l=[];for(let h=0;h<e.length;h++){let[u,f,g,v,p,m]=e[h],b=e[h][6]??Math.floor(i.rand()*6),M=h*4;for(let[x,A]of[[0,0],[1,0],[1,1],[0,1]])s.push(u,f,-g),r.push((x-.5)*v,(A-.5)*p),l.push(v,m,h),o.push((b%3+.014+.972*x)/3,((b<3?1:0)+.02+.96*A)/2);a.push(M,M+1,M+2,M+2,M+3,M)}let c=new ot;for(let[h,u,f]of[["position",s,3],["local",r,2],["params",l,3],["uv",o,2]])c.setAttribute(h,new Qe(u,f));c.setIndex(a);let d=Ii(t,c,{...i.uniforms,steam:{value:n}},`
    attribute vec2 local;
    attribute vec3 params;
    uniform vec3 sun,stormPoint;
    uniform float clock,cloudAmount;
    uniform int course;
    uniform bool steam;
    varying vec2 st;
    varying vec3 shades;
    varying vec3 skyRay;
    varying float opacity;
    void main(){
      vec3 origin=(modelMatrix*vec4(position,1.)).xyz;
      if(course==11)origin.xz+=cameraPosition.xz;
      float age=fract(params.z*.027778+clock*.53);
      float w=1.;
      if(steam){
        origin+=vec3(2.1*age*sin(params.z*3.1),5.8*sqrt(age),age*51.);
        w=.19+1.29*sqrt(age);
      }
      vec3 v=origin-cameraPosition;
      float distanceToCamera=length(v);
      // Clear nearby banks first and erode their silhouettes as they fade.
      float delay=.53*smoothstep(40.,5300.,distanceToCamera);
      float density=steam?1.:1.-smoothstep(delay,delay+.47,1.-cloudAmount);
      w*=.25+.75*density;
      vec3 side=normalize(vec3(-v.z,.00001,v.x));
      vec3 up=normalize(cross(side,v));
      vec3 world=origin+(side*local.x+up*local.y)*w;
      skyRay=world-cameraPosition;
      shades=vec3(max(0.,dot(normalize(v),sun)),length(world-stormPoint),local.y/params.x);
      opacity=params.y*density*smoothstep(.134,.45,distanceToCamera/(params.x*w));
      if(steam)opacity*=1.-smoothstep(.26,1.,age);
      st=uv;
      gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
    }`,`
    uniform sampler2D cloudAtlas;
    #ifdef HIGH_CLOUDS
    uniform sampler2D grain;
    #endif
    uniform vec3 sun;
    uniform float flash;
    uniform int course;
    varying vec2 st;
    varying vec3 shades;
    varying vec3 skyRay;
    varying float opacity;
    void main(){
      #ifdef HIGH_CLOUDS
      // Erode the baked volume at its own scale. Stay within the atlas
      // gutters and keep the relief anchored to the cloud through a turn.
      vec2 billow=texture2D(grain,st*vec2(5.6,2.34)).rg-.51;
      vec2 at=st+billow*vec2(.006,.011);
      vec4 tex=texture2D(cloudAtlas,at);
      // Sample toward the baked light to estimate rim exposure. Stay
      // inside this tile even on the thinnest, most distorted edges.
      vec2 tile=floor(st*vec2(3.,2.));
      vec2 lit=at+vec2(-.004,.008);
      lit.x=max(lit.x,tile.x/3.+.001);
      lit.y=min(lit.y,(tile.y+1.)*.5-.002);
      float shelter=texture2D(cloudAtlas,lit).a;
      float rim=1.-shelter*tex.a;
      tex.r=clamp(tex.r+.13*billow.y+.07*billow.x,0.,1.);
      #else
      vec4 tex=texture2D(cloudAtlas,st);
      #endif
      float a=tex.a*opacity;
      if(a<.015)discard;
      vec3 value=tex.rgb;
      float s=pow(shades.x,9.);
      if(course==1){
        // Violet shadow under the relief with a peach edge toward the sun.
        #ifdef HIGH_CLOUDS
        float light=smoothstep(.204,.863,tex.r);
        float disc=max(dot(normalize(skyRay),sun),0.);
        float scatter=pow(disc,45.);
        value=mix(vec3(.054,.045,.147),vec3(1.07,.837,.884),light);
        value+=vec3(1.,.71,.47)*(.20*s*light+(.15+.55*s)*rim+.32*scatter*(.23+light+rim));
        float haze=smoothstep(1800.,6700.,length(skyRay));
        value=mix(value,vec3(.48,.53,.91),.58*haze);
        a*=1.-.38*haze;
        #else
        float density=smoothstep(.06,.88,tex.r);
        value=mix(vec3(.123,.141,.354),vec3(1.04,.838,.911),density);
        value+=vec3(1.,.73,.55)*s*(.12+tex.r*.45);
        float haze=smoothstep(1400.,7600.,length(skyRay));
        value=mix(value,vec3(.57,.61,.98),.49*haze);
        a*=1.-.31*haze;
        #endif
      }else if(course==10){
        value=mix(vec3(.006,.014,.039),vec3(.091,.13,.241),value.r);
        value+=vec3(1.39,1.,1.8)*flash*(.046+1.54*exp(-shades.y*.0048))*tex.r;
      }else if(course==7){
        float proximity=max(dot(sun,normalize(skyRay)),0.);
        #ifdef HIGH_CLOUDS
        // Let the fringe stay visible against the broad glow and clear
        // the much smaller core, including in the reflection pass.
        a*=.84*(1.-smoothstep(.991,.99949,proximity));
        value=mix(vec3(.155,.136,.326),vec3(1.15,.998,1.05),value.r);
        value+=vec3(1.,.79,.66)*s*(.18+tex.r*.70);
        #else
        a*=.8*(1.-smoothstep(.98,.9987,proximity));
        value=mix(vec3(.113,.127,.31),vec3(1.19,.793,.717),value.r);
        value+=vec3(1.,.537,.31)*s*(.16+tex.r*.64);
        #endif
      }else{
        value*=course==6?vec3(.889,1.07,1.31):vec3(.99,.967,1.05);
        value+=vec3(1.,.71,.49)*s*(.68*tex.r+.08);
      }
      #ifdef HIGH_CLOUDS
      if(course!=1){
        value*=.75+.30*tex.r+.18*rim;
        if(course!=10)value+=vec3(1.,.73,.50)*rim*(.07+.26*s);
      }
      #endif
      gl_FragColor=vec4(value,a);
    `+ri,{transparent:!0,depthWrite:!1,side:gt,forceSinglePass:!0,defines:i.detail&&!n?{HIGH_CLOUDS:1}:{}});d.frustumCulled=!1,d.renderOrder=n?2:-3,n||i.ticks.push(()=>{d.visible=i.uniforms.cloudAmount.value>0})}function G1(i,e,t,n,s){let{root:r,uniforms:a}=i,o=si(12347),l=[],c=[.58,3.54,7.28,10,14.17];for(let d of c){let v=function(p,m,b,M,x,A,w){let T=o()-.5;for(let E=0;E<x;E++){E%6===0&&(T=o()-.5);let y=p+(o()-.5)*10+T*8,S=m+M*(3+o()*6),R=b+(o()-.5)*8;g.beam(p,m,b,y,S,R,A*(1-.8*E/x),w?10530047:15788287,w?1.7:5),!w&&E%7===2&&v(y,S,R,M,12,.56,!0),p=y,m=S,b=R}},h=Jo(d+.03),u=new Dt;u.position.set(h.x,h.y,h.z),r.add(u),u.visible=!1;let f=new Xt({fog:!1,transparent:!0,depthWrite:!1,blending:Ps}),g=En({...i,light:f},u);v(0,0,0,1,62,1.16,!1),v(0,0,0,-1,61,1.11,!1),g.finish(),l.push([u,f])}i.ticks.push((d,h)=>{let u=Jo(h),f=a.cloudAmount.value<1?0:Math.max(0,u.light||0);a.flash.value=f,u.event>=0&&a.stormPoint.value.set(u.x,u.y,u.z);for(let g=0;g<l.length;g++){let[v,p]=l[g];v.visible=u.event>=0&&u.event%5===g&&f>.014,p.opacity=Math.min(1,f*2.2)}e.intensity=n+4.2*f,t.intensity=s+2.2*f})}function Bd(i){let{id:e,rand:t,root:n}=i,s=[],r=En(i),a=e===3,o=[-.26,0,.06,-.16,0,.08,-.49,.57,-.21,.13,0,.29,.22,0,.27,.45,.51,.32,-.14,0,-.2,-.07,0,-.2,.07,.82,-.11,.31,0,-.18,.37,0,-.12,.53,.39,-.29,-.11,.35,.02,.06,.23,0,-.45,.49,.16],l=Array.from({length:o.length/3},(d,h)=>h+9),c=new Mt({uniforms:i.uniforms,side:gt,defines:i.detail?{FULL_MEADOW:1}:{},vertexShader:`
      attribute vec4 stem;
      attribute vec3 variation;
      #ifdef FULL_MEADOW
        varying vec2 bloom;
        uniform vec3 sun,horizon;
      #endif
      uniform float clock;
      uniform int course;
      varying vec3 dye;
      varying vec2 bud;
      void main(){
        vec3 foot=stem.xyz;
        float dist=distance(foot,cameraPosition);
        float size=stem.w*(1.-smoothstep(110.,178.,dist));
        float sway=.095*sin(2.1*clock+.81*foot.z+.53*foot.x);
        float lean=.21*(variation.y-.5)+sway;
        vec3 p=foot;
        #ifdef FULL_MEADOW
          float face=variation.y*6.283;
          float aspect=sin(face);
          mat2 orient=mat2(cos(face),aspect,-aspect,cos(face));
          float sunPatch=.84+.20*sin(foot.x*.46+foot.z*.213)+.095*cos(foot.z*.87);
          float gust=.082*sin(clock*3.62+foot.x*.82-.57*foot.z);
          lean+=gust;
          bloom=vec2(variation.x,variation.y);
        #endif
        if(position.z>1.){
          if(variation.z<=0.)size=0.;
          float turn=variation.y*6.28;
          vec2 uv=position.xy;
          bud=mat2(cos(turn),sin(turn),-sin(turn),cos(turn))*uv;
          #ifdef FULL_MEADOW
            float r=.16+.14*variation.x;
            p+=vec3(lean+r*uv.x,1.+r*(uv.y*(.42+.27*aspect)+.23*uv.x*cos(face)),
                    .29-r*uv.y*(.67+.25*variation.z))*size;
          #else
            p+=vec3(lean+.24*uv.x,1.+.165*uv.y,.29-.123*uv.y)*size;
          #endif
          vec3 petal=course==3 ? mix(vec3(1.,.042,.174),vec3(1.12,.674,.765),variation.z)
            : (variation.z<.19?vec3(1.2,.703,.028):vec3(1.21,1.24,1.14));
          dye=petal*(.74+.44*variation.x);
          #ifdef FULL_MEADOW
            dye*=sunPatch*(1.+.22*aspect);
          #endif
        }else{
          float h=position.y;
          #ifdef FULL_MEADOW
            vec2 a=orient*position.xz;
            p+=vec3(a.x+lean*h,h,a.y+.29*h)*size;
          #else
            p+=vec3(lean*h+position.x,h,position.z+.29*h)*size;
          #endif
          bud=vec2(-3.);
          vec3 tip=course==3?vec3(.423,.43,.061):vec3(.293,.598,.037);
          dye=mix(vec3(.018,.057,.003),tip,h*(.68+.33*variation.x));
        }
          #ifdef FULL_MEADOW
            if(position.z<1.){
              float h=position.y;
              vec3 low=course==3?vec3(.023,.027,.006):vec3(.008,.032,.009);
              vec3 light=course==3?vec3(.69,.53,.115):vec3(.54,.72,.109);
              float sheen=max(0.,dot(sun,normalize(vec3(-aspect,.61,cos(face)))));
              dye=mix(low,light*sunPatch,(.44+.34*variation.x+.42*sheen)*h*h);
              dye*=mix(vec3(.85,1.,1.18),vec3(1.19,.87,.59),variation.y);
            }
            dye=mix(dye,horizon,.24*smoothstep(24.,158.,dist));
          #endif
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }`,fragmentShader:`
      varying vec3 dye;
      varying vec2 bud;
      #ifdef FULL_MEADOW
        varying vec2 bloom;
      #endif
      void main(){
        vec3 c=dye;
        if(bud.x>-2.){
          #ifdef FULL_MEADOW
          float r=length(bud),a=atan(bud.y,bud.x+.00001);
          float petals=5.+floor(5.*bloom.x);
          float lobes=.5+.5*cos(petals*a+.24*sin(3.*a));
          float edge=.58+.39*sqrt(lobes);
          if(r>edge)discard;
          float disk=.19+.075*bloom.y;
          float veins=.08*cos(a*petals*3.+r*2.)*smoothstep(disk,.65,r);
          c*=.53+.62*r+.24*lobes+veins+.12*bud.y;
          vec3 pollen=mix(vec3(.61,.125,.007),vec3(1.62,.87,.035),
                          .45+.27*sin(39.*bud.x)*sin(31.*bud.y)+.25*bud.y);
          c=mix(pollen,c,smoothstep(disk-.038,disk+.052,r));
          #else
          float petals=cos(7.*atan(bud.y,bud.x));
          float d=length(bud);
          if(d>.81+.165*petals)discard;
          c=mix(vec3(1.29,.649,.032),c*(1.+.09*petals),smoothstep(.18,.35,d));
          #endif
        }
        gl_FragColor=vec4(c,1.);
      `+ri});for(let d=-1;d<=37;d++){let h=i.meadowRun&&i.detail?11520:8650,u=new Float32Array(4*h),f=new Float32Array(3*h);for(let p=0;p<h;p++){let m=i.meadowRun?p<1350?35:p<5600?87:152:p<5400?18:p<7600?41:86,b=64*(d+t()),M=Ft(e,b)+(t()*2-1)*m,x=It(e,M,-b),A=Math.sin(b*.197+M*.108)+.6*Math.cos(b*.493-M*.415)+.39*Math.sin(b*.913+M*.27),w=t(),T=(.34+t()*.42)*(1+.135*A);u[p*4]=M,u[p*4+1]=x-.059,u[p*4+2]=-b,u[p*4+3]=i.meadowRun?1.35*T:T,f[p*3]=w,f[p*3+1]=t(),f[p*3+2]=t()<(i.meadowRun?.69:.43)+.233*A?t():0}let g=new Rs;g.setAttribute("position",new Qe([-.071,0,0,.053,0,0,.012,1,0,.131,0,.08,.243,.82,-.03,-1,-1,2,1,-1,2,1,1,2,-1,1,2,...i.detail?o:[]],3)),g.setIndex([0,1,2,1,3,4,5,6,7,5,7,8,...i.detail?l:[]]),g.instanceCount=h,g.setAttribute("stem",new ei(u,4)),g.setAttribute("variation",new ei(f,3));let v=new $e(g,c);v.frustumCulled=!1,s.push([v,d*64+32]),n.add(v)}i.ticks.push(d=>{for(let[h,u]of s){let f=Math.abs(d.z+u);h.visible=f<218,i.detail&&h.geometry.setDrawRange(0,f<116?12+l.length:12)}});for(let d=0;d<(a?126:238);d++){let h=-180+t()*2850,u=Ft(e,h)+(d%2?-1:1)*((i.meadowRun?112:35)+t()**2*363),f=It(e,u,-h),g=3+t()*10;if(!(a&&f<210)){r.beam(u,f-1,h,u+.1*g,f+.77*g,h,.055*g,4272677,0,!0);for(let v=0;v<6;v++){let p=g*(.16+t()*.147),m=An*v/5,b=v===5?0:g*.23*Math.cos(m),M=u+.07*g+b,x=f+g*(v===5?.89:.63+t()*.17),A=h+g*.19*Math.sin(m);v%2===0&&r.beam(u+.05*g,f+.46*g,h,M,x,A,.024*g,4405546,0,!0),r.ball(M,x,A,p*1.21,p*.91,p,a?6578746:3434036,0,m,.57+1.02*t())}}}r.finish()}function kd(i){let{rand:e,root:t}=i,n=[],s=[],r=si(41771),a=[],o=En(i);for(let h of[-1,1])for(let u=-5;u<167;u++){let f=u*15.8+e()*4,g=Ft(9,f)+h*(Yo(f)+5.6+e()*4);if(i.detail&&(u+5)%10===0){o.finish();let w=new Dt;t.add(w),a.push([w,f+79]),o=En(i,w)}let v=It(9,g,-f),p=3.55+e()*1.71,m=29+e()*16,b=g,M=v-1.2,x=f;for(let w=0;w<4;w++){let T=g+Math.sin(w*2+u)*1.8+h*1.6,E=v+m*(w+1)*.25,y=f+(e()-.5)*3;o.beam(b,M,x,T,E,y,p*(1-w*.157),w%2?1057611:1320003),i.detail&&o.ball(T,E,y,p*(1-w*.157),p*.92,p*(1-w*.157),1192796),b=T,M=E,x=y}for(let w=0;w<4;w++){let T=e()*An,E=g+Math.cos(T)*p,y=f+Math.sin(T)*p*2.8;o.beam(E,It(9,E,-y)-.46,y,g,v+9*e(),f,1.68,1190216,0,!0)}if(i.detail){for(let w=0;w<11;w++){let T=f+r()*16,E=Ft(9,T)+h*(Yo(T)+.65+r()*4),y=It(9,E,-T),S=.5+r()*1.5,R=y+.55+r()*2.05;if(o.stone(E,y+.12,T,S,R-y,S*1.14,w%3?1522024:1399148,0,T,.52+r()),w%3===0)o.beam(E,y,T,g,v+4+r()*7,f,.76,1401978,0,!0);else{let C=.12+.28*r(),D=w%4?4773357:15688903;o.beam(E,R-.38,T,E,R+.19,T,.041,8042957,.45),o.ball(E,R+.18,T,C,.34*C,.82*C,D,1.2+r(),[0,T,.23*h])}}for(let w=0;w<36;w++){let T=f+r()*16,E=Ft(9,T)+h*(Yo(T)-4+r()*4),y=It(9,E,-T),S=.24+.75*r();o.beam(E,y-.14,T,E-.35*h*r(),y+S,T+.31*r(),.066,w%7?1332324:3718340,w%7?0:.65,!0)}}let A=g-h*(9+e()*11);if(o.beam(g,v+m*.61,f,A,v+m*.88,f+6,1.93,1323354,0,!0),o.stone(A,v+m,f+6,10,6,9,1062788,0,e()*An,.63+e()*.54),u%3===0)for(let w=0;w<12;w++){let T=f+e()*8,E=Ft(9,T)+h*(11.15+e()*2.6),y=v+6+e()*14;o.beam(E,v+m*.84,T,E+.31,y,T,.034,6288639,1.5),o.stone(E+.31,y,T,.115,.33,.13,5564671,3)}for(let w=0;w<4;w++){let T=f+e()*12,E=Yo(T)+.75+e()*2.8,y=Ft(9,T)+h*E,S=It(9,y,-T)+1.32+e()*11.71,R=(w+u)%3?3725311:16665560,C=.36+e()*.71;o.stone(y,S,T,.27*C,.58*C,.28*C,13760767,3.11);for(let D=0;D<4;D++){let N=An*D/4+u;o.stone(y+.29*C*Math.cos(N),S+.24*C,T+.29*C*Math.sin(N),.23*C,.93*C,.19*C,R,1.56,[.23,N,-.64])}}}for(let h=0;h<4400;h++){let u=e()*2540-140;n.push(Ft(9,u)+(e()-.5)*28,28+e()*18,-u),s.push(e()>.95?2.4:.43,.91,1.6)}let l=new ot;l.setAttribute("position",new Qe(n,3)),l.setAttribute("color",new Qe(s,3));let c=new _i(l,new wr({size:.064,vertexColors:!0,transparent:!0,depthWrite:!1,opacity:.68,blending:Ps}));t.add(c);let d=new As(5430783,100,29);t.add(d),i.ticks.push((h,u)=>{for(let[f,g]of a)f.visible=Math.abs(h.z+g)<370;c.position.y=Math.sin(u*.73)*.51,d.position.set(h.x+Math.cos(u)*7,h.y+3,h.z-7),d.intensity=92+31*Math.sin(-h.z*.072)}),o.finish()}function Vd(i,e){let t=new Dt;return t.name=i.id===5?"Circuit rival":"Night train",i.root.add(t),i.ticks.push((n,s)=>t.position.set(e,0,-Td(i.id,s))),t}function Hd(i){let{root:e,rand:t}=i,n=En(i),s=new dn(32,3552);s.rotateX(-Math.PI/2),s.translate(0,.021,-1344);let r=Vd(i,3),a={value:new O(3,.5,-5)};Ii(e,s,{...i.uniforms,lamp:a},`
    varying vec3 world;
    void main(){world=position;gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);}
  `,hl+`
    uniform sampler2D grain;
    uniform vec3 lamp;
    varying vec3 world;
    void main(){
      vec2 p=world.xz;
      vec3 view=world-cameraPosition;
      float x=abs(p.x),d=-p.y;
      float grainy=texture2D(grain,p*.113).b;
      float seam=texture2D(grain,p*vec2(.09,.008)).r;
      float pool=pow(max(0.,.5+.5*cos(d*.19634954)),3.);
      vec3 c=vec3(.092,.121,.172)*(.74+.33*grainy+.41*seam);
      c*=.72+.23*smoothstep(0.,1.,abs(x-3.));
      if(x>8.54)c=vec3(.78,.88,.98);
      if(x>8.85&&x<10.1&&mod(d,8.)<4.)c=vec3(.92,.024,.018);
      if(x>10.38)c=mod(x-10.38,.85)<.56?vec3(.003,.46,.76):vec3(.014,.107,.271);
      if((d<200.||d>2070.)&&x>2.&&x<5.5&&mod(d+3.*sign(p.x),27.)<.21)c=vec3(.68,.81,.92);
      c*=.65+.43*pool;
      c+=vec3(.14,.19,.27)*exp(-abs(10.8-x)*.46)*(.37+.87*pool);
      vec2 delta=p-lamp.xz;
      c*=1.-.92*exp(-dot(delta*vec2(1.,.43),delta*vec2(1.,.43)));
      c+=vec3(.96,.075,.008)*exp(-abs(delta.x)*1.47-abs(delta.y-2.9)*.75);
      gl_FragColor=vec4(mist(c,view),1.);
  `+ri);let o=7374243,l=13364735;for(let f=-13;f<98;f++){let g=f*32;for(let v of[-1,1]){n.box(14*v,.68,g,1,1.4,32,4347771),n.box(13.45*v,1.1,g,.076,.139,32,3070207,1.71);for(let x=0;x<4;x++)n.box(14*v,2.88,g-16+8*x,.11,3.5,.12,o),n.box(14*v,1.82+.84*x,g,.088,.057,32,o);if(n.box(14*v,7.4,g,.21,14.8,.23,o),n.beam(14*v,14.42,g,10.54*v,14.21,g,.152,o),n.box(10.8*v,14,g,1.87,.37,2.16,5334141),n.box(10.8*v,13.82,g,1.68,.13,2.03,l,4.8),f%8===0){n.box(0,18.1,g,30,1.58,1.49,2176599),n.box(0,17.33,g,27,.19,.36,l,1.81);for(let x=-4;x<=4;x++)n.box(x*1.49,18,g-.79,.73,.27,.12,x===0?16733754:4515327,2.1)}if(v<0&&f%13<8||v>0&&f%17>10){n.box(v*25,7,g,17,3.9,31.75,2832722,0,[0,0,v*.46]),n.box(v*26,16,g,20,.55,31.9,2504529,0,[0,0,v*.093]),n.box(v*16,15.02,g,.23,.15,31.95,l,2.23),n.box(v*34,8,g,1,16,32,3555688);for(let x=0;x<58;x++){let A=t()*14;n.box(v*(17.71+A),5.9+.49*A,g+t()*31-15.5,.56,.87,.57,[11451355,2123972,15387003,9320266][x%4],.65)}}let m=t()*26+9,b=t()**2*63+14,M=v*(46+t()*110);n.box(M,b/2,g,m,b,26,1318966);for(let x=6;x<b;x+=4.2)t()<.21||(n.box(M-v*.5*m,x,g,.053,.42,22,7976921,.47),n.box(M,x,g-13.05,m*.68,.46,.1,11197951,.54))}}n.finish();let c=En(i,r),d=16721422,h=1513254;c.box(0,.146,0,1.76,.112,4.18,h),c.orb(0,.47,-.28,.493,.397,1.78,d),c.orb(0,.392,1.63,.254,.194,1.14,d),c.box(0,.196,2.57,2.07,.129,.46,d),c.orb(0,.889,.24,.22,.239,.214,1456453),c.orb(0,.958,.34,.222,.083,.172,16765033),c.orb(0,.84,-.79,.27,.387,.7,d);for(let f of[-1,1]){c.orb(f*.56,.345,-.49,.317,.244,1.07,d),c.box(.76*f,.77,-2.14,.095,.558,.57,d),c.beam(f*.169,.396,-1.85,.25*f,.986,-2.12,.054,h),c.beam(.22*f,.705,-.11,.25*f,.958,.41,.028,h);for(let g of[-1.58,1.65])c.cyl(f*.894,.404,g,.4,.414,.4,1119003,0,[0,0,Math.PI*.5]),c.cyl(f*1.102,.404,g,.254,.021,.254,7567236,0,[0,0,Math.PI*.5]),c.cyl(f*1.123,.404,g,.193,.021,.193,1184795,0,[0,0,Math.PI*.5]),c.beam(0,.448,g+.46,f*.89,.407,g,.043,h)}c.box(0,.904,-2.139,1.725,.141,.47,h),c.box(0,1.048,-2.268,1.71,.064,.22,d),c.box(0,.391,-2.216,.277,.334,.119,16735496,4.3),c.finish();let u=new As(l,1120,29);e.add(u),i.ticks.push(f=>{a.value.copy(r.position),u.position.set(f.x<0?-10.8:10.8,14,Math.round(f.z/32)*32)})}function Gd(i){let{rand:e,root:t}=i,n=En(i),s=3358806,r=7833758,a=8668725;for(let h=-5;h<=38;h++){let u=h*80;n.box(0,-.55,u+40,17.97,1.06,80,4212818);for(let f=0;f<80;f++)n.box(0,.002,u+f,13.42,.055,.614,6703927,0,0,.71+.48*e());for(let f of[-1,1]){for(let g of[-1,1])n.box(f*4+g*.86,.081,u+40,.142,.19,80,11251631);n.box(f*8.77,.98,u+40,.101,.117,80,r),n.box(f*8.77,.43,u+40,.085,.079,80,r),n.box(f*8.1,-2.2,u+40,.57,4.2,80,s);for(let g=0;g<20;g++)n.box(f*8.77,.51,u+g*4,.118,1.14,.123,s);n.box(f*6.72,-83,u,4.04,166,8.19,5398633);for(let g=0;g<4;g++){let v=u+g*20;n.beam(6.71*f,-2,v,6.71*f,-16,v+10,.35,a),n.beam(6.71*f,-16,v+10,6.71*f,-2,v+20,.35,a)}if(n.box(f*6.71,-16,u+40,.81,.58,80,s),h%2===0){n.box(f*8.02,2.84,u,.238,5.8,.25,s),n.box(f*8.02,5.49,u,.74,1.88,.61,s);for(let g=0;g<2;g++)n.ball(f*8.02,5.1+g*.8,u-.31,.241,.244,.18,g===0?16746264:3866274,2.4)}}}for(let h=0;h<4800;h++){let u=e()*3360-490,f=(h%2?1:-1)*(16+e()**1.27*410),g=It(6,f,-u),v=6+e()*26,p=[1197621,2381372,1663310,3233597][h%4];n.tree(f,g+v*.4-1,u,.252*v,v,.225*v,p,0,e()*An,.54+e()*.67),n.tree(f,g+v*.75-1,u,.171*v,v*.67,.16*v,p,0,e()*An,1.17)}n.finish();let o=Vd(i,-4),l=En(i,o),c=1318439,d=12290627;l.box(0,1.34,-.47,2.79,.54,14.7,s),l.cyl(0,3,.48,1.137,9.27,1.137,c,0,[Math.PI*.5,0,0]);for(let h=0;h<6;h++)l.cyl(0,3,-3.94+h*1.72,1.172,.126,1.172,d,0,[Math.PI*.5,0,0]);l.cyl(0,4.33,4.45,.341,1.53,.341,c),l.cyl(0,5.02,4.45,.431,.167,.431,s),l.cyl(0,4.08,-1,.41,.73,.41,d),l.orb(0,4.4,-1,.407,.284,.407,d),l.box(0,2.87,-5.99,2.83,2.89,3.77,1652537),l.box(0,4.55,-5.99,3.09,.232,4.08,c),l.box(0,3.53,-7.91,2.16,.68,.11,16758385,1.65),l.box(0,1.17,6.76,2.893,.54,.277,a),l.orb(0,3,5.24,.329,.329,.176,16777124,3.2);for(let h of[-1,1]){l.beam(h*1.26,3.28,-4.08,h*1.26,3.28,5.12,.068,d);for(let u=0;u<6;u++)l.cyl(h*1.14,.911,-5.21+u*2.02,.881,.287,.881,c,0,[0,0,Math.PI*.5]),l.cyl(h*1.31,.911,-5.21+u*2.02,.586,.121,.586,a,0,[0,0,Math.PI*.5]);l.beam(h*1.39,.75,-5.5,h*1.39,.75,5.1,.09,r)}for(let h=0;h<9;h++){let u=-16.88-h*18.42;l.box(0,2.1,u,2.86,3.21,17.94,h===0?c:5122082),l.box(0,3.61,u,2.97,.533,18.05,s),l.box(0,3.91,u,1.84,.16,17.91,r);for(let f of[-1,1]){l.box(f*1.44,2.065,u,.09,.144,17.95,d);for(let g=0;g<9;g++)l.box(f*1.449,2.746,u-7.53+g*1.87,.041,.827,1.29,g%5?16758620:1581359,g%5?.81:0)}}l.finish(),ul(i,Array.from({length:36},()=>[(e()-.5)*.55,5.24,4.5,6+e()*3.6,6.9,.7]),o,!0)}function Wd(i,e){let t=Cd(),n=new Do().load("./world/clouds.png");n.colorSpace=rn;let s;function r(){if(!s)return;let c=new Set,d=new Set([s.diffuse,s.light]);s.root.traverse(h=>{h.isInstancedMesh&&h.dispose(),h.geometry&&c.add(h.geometry),h.material&&d.add(h.material)});for(let h of d)h.dispose();for(let h of c)h.dispose();for(let h of s.free)h();i.remove(s.root),i.fog=null,s=null}function a(c,d=!1,h=!1){let u=h&&(c===3||c===8);if(s?.id===c&&s.detail===d&&s.meadowRun===u)return;r();let f=new Dt;f.name="Kestrel race environment "+c,i.add(f),s={scene:i,renderer:e,root:f,id:c,detail:d,meadowRun:u,uniforms:{detail:{value:d},clock:{value:0},course:{value:c},grain:{value:t},cloudAtlas:{value:n},cloudAmount:{value:1}},shape:Id(d),rand:si(45507+c*3959),ticks:[],free:[],diffuse:new _s,light:new Xt},zd(s),c===11?Od(s):Ud(s),[1,2,4,7,10].includes(c)&&Fd(s),(c===3||c===8)&&Bd(s),c===9&&kd(s),c===5&&Hd(s),c===6&&Gd(s)}function o(c,d,h,u,f=1){if(s){s.uniforms.clock.value=u,s.uniforms.cloudAmount.value=f;for(let g of s.ticks)g(d,u,c)}}function l(){r(),t.dispose(),n.dispose()}return{select:a,update:o,reflect:c=>s?.reflection?.(c),dispose:l,ground:(c,d)=>It(s?.id||1,c,d),spawn:cl,get U(){return s?.uniforms.sun.value}}}var W1=[[53,10,1911,9,7,3,.32,217],[83,28,1914,14,10,4,.79,137],[115,46,1923,7,8,3,.92,531],[162,58,1930,9,12,3,.84,644],[160,69,1930,14,16,4,.83,649],[176,66,1933,10,9,3,.9,518],[179,74,1931,8,11,2,.64,553],[179,84,1934,11,10,5,.7,251],[197,90,1938,7,9,4,.76,930],[247,90,1940,6,7,2,.63,745],[249,93,1940,5,6,2,.56,732],[242,75,1940,10,10,4,.91,945],[310,70,1943,9,10,3,.95,1371],[425,13,1951,25,11,5,.31,1782]],ks=5.1,ai=ks/11,Vr=48*ai,{sin:oi,cos:Wn,abs:Xn,max:Zh,min:Xd,imul:zs,floor:Bs}=Math,Li=_t.smoothstep,cn=()=>new O;function qd(i){let n=new Rs;n.setAttribute("position",new Qe([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),n.setIndex([0,1,2,0,2,3]);let s=new Float32Array(14*2016),r=new No(s,14).setUsage(Tn);for(let[z,G,se]of[["centre",3,0],["lengthAxis",3,3],["widthAxis",3,6],["tint",4,9],["mist",1,13]])n.setAttribute(z,new ji(r,G,se));let a=new $e(n,new Mt({transparent:!0,depthWrite:!1,side:gt,forceSinglePass:!0,vertexShader:`
      attribute vec3 centre,lengthAxis,widthAxis;
      attribute vec4 tint;
      attribute float mist;
      varying vec2 p;
      varying vec4 ink;
      varying float vapour;
      void main(){
        p=position.xy;
        float tip=mix(1.,mix(.58,.86,mist),.5+.5*p.x);
        gl_Position=projectionMatrix*vec4(centre+p.x*lengthAxis+tip*p.y*widthAxis,1.);
        ink=tint;
        vapour=mist;
      }`,fragmentShader:`
      varying vec2 p;
      varying vec4 ink;
      varying float vapour;
      void main(){
        float r=1.-dot(p,p);
        if(vapour>.5){
          r+=.06*sin(9.*p.x+7.*p.y)*sin(12.*p.y-6.*p.x);
          r=clamp(r,0.,1.);
          r*=r;
        }else{
          r=max(0.,r)*(.8+.2*p.x);
        }
        gl_FragColor=vec4(ink.rgb,r*ink.a);
        #include <colorspace_fragment>
      }`}));a.frustumCulled=!1,a.visible=!1,a.renderOrder=-1,i.add(a);let o;function l(){return o=zs(o,196314165)+907633515|0,(o>>>9)/8388608}let c=cn();function d(){do c.set(l()*2-1,l()*2-1,l()*2-1);while(c.lengthSq()>1||c.lengthSq()<1e-4);return c.normalize()}let h=W1.slice();for(let z=0;z<32;z++){let G=615+50*z,se=Ft(1,G)+(z%2?1:-1)*(13+6*oi(1.6*z));h.push([G,se,Ci(1,G)+4*Wn(2.4*z)-4,19,9,4,.28,z*131+382])}let u=new at,f=new Ze,g=cn(),v=cn(),p=cn(),m=cn(),b=cn(),M=cn(),x=cn(),A=cn(),w=cn(),T=cn(),E=cn(),y=cn(),S=cn(),R=cn(),C,D,N,V,F,H,U,$,Z=!1;a.onBeforeRender=(z,G,se)=>{n.instanceCount=se.matrixWorldInverse===C?U:0};function Y(z,G,se){let ae=-se;if(ae<=1.1||ae>=Vr)return 0;let re=Zh(Xn(z)/D,Xn(G)/N)/ae;return(1-Li(re,.96,1.08))*(1-Li(ae,.79*Vr,.97*Vr))}function ne(z,G,se,ae,re,q=!1){g.copy(z).applyMatrix4(C);let Ee=-g.z,L=q&&z.z>-590,De=$?.51:L?2.15:q?3.7:re?1.85:1.1,ge=L?43:q?98:Vr,ve=3*G+8;if(Ee<De||Ee>ge||Xn(g.x)>Ee*D+ve||Xn(g.y)>Ee*N+ve)return;let he=H*ae*Li(Ee,De,De*2.2)*(1-Li(Ee,(q?.48:.6)*ge,ge));if(he<.005||U>=2016)return;if(v.copy(z).addScaledVector(T,-V).applyMatrix4(u).sub(g),!q){let Le=1/(30*V),Ke=v.x*Le,Oe=v.y*Le,I=v.z*Le;if(he*=.12+.88*Zh(Y(g.x+Ke,g.y+Oe,g.z+I),Y(g.x-Ke,g.y-Oe,g.z-I)),he<.005)return}if(v.multiplyScalar(se/V),p.copy(w).applyMatrix3(f).addScaledVector(v,.5),m.crossVectors(g,p).normalize(),b.crossVectors(m,g).normalize(),p.addScaledVector(b,G),m.multiplyScalar(G),g.addScaledVector(v,q?.42:.26),-g.z-Xn(p.z)<($?.32:1))return;let Fe=U++*14;g.toArray(s,Fe),p.toArray(s,Fe+3),m.toArray(s,Fe+6);let xe=re?.94:1.34;s[Fe+9]=y.x*xe,s[Fe+10]=y.y*xe,s[Fe+11]=y.z*xe,s[Fe+12]=Xd(1,he),s[Fe+13]=+re}function ie(){let z=oi(.34*F),G=.34*Wn(.34*F);for(let[se,ae,re,q,Ee,L,De,ge]of h){g.set(ae,re,-se).applyMatrix4(C);let ve=Math.hypot(q,Ee,L)+18,he=-g.z;if(!(he<-ve||he>(se<590?43:98)+ve||Xn(g.x)>he*D+2*ve||Xn(g.y)>he*N+2*ve)){o=ge;for(let Fe=0;Fe<15;Fe++){let xe=d(),Le=.19+.81*l(),Ke=l()*Math.PI*2+.79*F,Oe=oi(Ke),I=.79*Wn(Ke);x.set(ae+xe.y*Ee*Le+1.1*Oe-2.1*z,re+xe.z*L*Le+.63*Oe+.32*z,-se-xe.x*q*Le-Oe-1.4*z),T.set(1.1*I-2.1*G,.63*I+.32*G,-I-1.4*G);let _=Zh(0,Xd(1,.6+.53*xe.z-.18*xe.y));y.set(.29+.71*_,.34+.48*_,.67+.13*_);let k=1.3+3.3*l(),J=De*(.45+.55*l());E.set(-.55+1.25*l(),-.21+.42*l(),-1);for(let te=0;te<5;te++){let j=d(),Te=.54*k;A.set(x.x+j.y*Te,x.y+j.z*Te,x.z-j.x*Te);let pe=te?k*(.065+.435*l()):k;w.copy(E).multiplyScalar((.34+.98*l())*k),ne(A,pe,.023+.039*l(),J*(te?.62:1),!0,!0)}}}}}function ee(z){let G=E.set(-3.7,.36,-.8);z.getWorldDirection(M).multiplyScalar(.5*Vr).add(z.position).addScaledVector(G,-F);let se=Bs(-M.z/ks),ae=Bs(M.x/ks),re=Bs(M.y/ks);for(let q=re-6;q<=re+6;q++)for(let Ee=ae-6;Ee<=ae+6;Ee++)for(let L=se-6;L<=se+6;L++){M.set((Ee+.5)*ks,(q+.5)*ks,-(L+.5)*ks).addScaledVector(G,F),g.copy(M).applyMatrix4(C);let De=-g.z;if(De<-13*ai||De>Vr+13*ai||Xn(g.x)>De*D+20*ai||Xn(g.y)>De*N+20*ai)continue;let ge=(zs(L,73856093)^zs(Ee,19349663)^zs(q,83492791))>>>0;if(o=ge^6174491,l()<.26)continue;let ve=d(),he=4.6*ai;x.set(M.x+he*ve.y,M.y+he*ve.z,M.z-he*ve.x);let Fe=(2*l()-1)*Math.PI,xe=.34+.66*l();S.set(2*Wn(Fe),1.4*Wn(Fe+.74),-1.3*oi(Fe)).multiplyScalar(ai),d(),R.set(c.y,c.z,-c.x);let Le=2+Bs(8*l());for(let Ke=0;Ke<Le;Ke++){let Oe=Fe+1.9*F+.22*Ke,I=(.55+4.95*l())*ai;d(),A.set(x.x+I*c.y,x.y+I*c.z,x.z-I*c.x).addScaledVector(S,oi(Oe)),T.copy(G).addScaledVector(S,1.9*Wn(Oe));let _=(.016+.045*l())*ai,k=.013+.016*l(),J=xe*(.2+.54*l()),te=l();if(y.set(.49+.51*te,.68+.25*te,.97-.09*te),w.copy(R).multiplyScalar(.035),ne(A,_,k,J,!1),Ke<3&&ge%5<2){let j=(Ke?.46:1.26)*_*21,Te=xe*(Ke?.145:.21);w.set(.38*S.x,.3*S.y,-1.6*ai),A.lerp(x,.48),ne(A,j,k+.016,Te,!0),w.multiplyScalar(.6),ne(A.addScaledVector(R,.54*j),j*.34,k+.008,Te*.72,!0)}}}}function de(z,G,se){let ae=z.position,re=2.65,q=Bs(ae.x/re),Ee=Bs(ae.z/re);for(let L=Ee-8;L<=Ee+8;L++)for(let De=q-8;De<=q+8;De++){o=zs(De,73856093)^zs(L,19349663)^zs(G,83492791);let ge=(De+l())*re,ve=(L+l())*re,he=ge-ae.x,Fe=ve-ae.z,xe=he*he+Fe*Fe;if(xe>400)continue;let Le=se?0:It(G,ge,ve);if(g.set(ge,Le,ve).applyMatrix4(C),g.z>1||Xn(g.x)>3-g.z*D||Xn(g.y)>3-g.z*N)continue;let Ke=(1-Li(xe,56,320))*(.29+.71*l()),Oe=6.28*l()+F*(se?2.2:3.4),I=3+Bs(7*l());for(let _=0;_<I;_++){let k=Oe+.4*_,J=l();if(se){let te=_===0&&J>.7?.34:.036;A.set(ge+2.1*l()-1,.048+te*(.5+.5*oi(k)),ve+.5*l()+.22*oi(k)),T.set(0,1.1*te*Wn(k),.484*Wn(k)),y.set(.41+.49*J,G===7?.45+.33*J:.8,.96),w.set(.065*l(),.011,0),ne(A,.021+.032*l(),.003+.011*l(),Ke*(.2+.34*J),!1)}else{let te=J>.57;A.set(ge+1.5*l()-.75+.24*oi(k),Le+.49+.33*l()+.16*Wn(k)+(_===0?.5:0),ve+1.5*l()-.75),T.set(.816*Wn(k),-.544*oi(k),0),te?G===3?y.set(1,.13+.4*J,.27+.35*J):y.set(1,.84,J>.68?.88:.04):y.set(.26,G===3?.31:.49,.043),w.set(.062*oi(k),.048*Wn(k),0),ne(A,(te?.053:.044)+.044*l(),.004+.011*l(),Ke*(te?.52:.54),!1)}}}}return{reset(){Z=!1,a.visible=!1},update(z,G,se,ae,re){a.visible=!1;let q=G.course,Ee=q===2||q===4||q===7;if($=q===11||G.journey&&(Ee||q===3||q===8),!re||!$&&q!==1||ae<1e-5){Z=!1;return}z.updateMatrixWorld(),C=z.matrixWorldInverse;let L=z.position,De=$?1-Li(L.y-(Ee?0:It(q,L.x,L.z)),4,13):Li(L.y,950,1560);H=Li(se,39,98)*(.68+.32*Li(se,98,163))*De,q===1&&(H*=G.cloudAmount??1),Z&&H>.01&&(f.setFromMatrix4(C),D=1/z.projectionMatrix.elements[0],N=1/z.projectionMatrix.elements[5],F=G.time,V=ae,U=0,$?de(z,q,Ee):(ie(),ee(z)),U&&(a.visible=!0,n.instanceCount=U,r.clearUpdateRanges(),r.addUpdateRange(0,U*14),r.needsUpdate=!0)),u.copy(C),Z=!0}}}function Yd(i){let n=_t.smoothstep,s=Array.from({length:160},()=>({})),r=new ot,a=[];for(let v=0;v<159;v++)for(let p=0;p<2;p++){let m=v*3+p;a.push(m,m+1,m+3,m+3,m+1,m+4)}r.setIndex(a);let o=new ht(new Float32Array(1440),3).setUsage(Tn),l=new ht(new Float32Array(1920),4).setUsage(Tn);r.setAttribute("position",o),r.setAttribute("foam",l);let c=new $e(r,Jd());c.frustumCulled=!1,c.visible=!1,c.renderOrder=3,i.add(c);let d=0,h=0,u=-1;function f(){c.visible=!1,h=0,u=-1}function g(v,p,m,b){let M=p<.22?n(m,27,70)*(1-n(v.y,2.6,5.3)):0;if(M>0&&(u=b),u<0||b-u>.82)return f();let x=s[d];if(!h||b>x.time){let w=s[d=(d+1)%160];w.x=v.x,w.z=v.z,w.time=b,w.load=M,w.d=h?x.d+Math.hypot(w.x-x.x,w.z-x.z):0,h=Math.min(160,h+1)}let A=0;for(;A<h;A++){let w=(d+160-A)%160,T=s[w],E=b-T.time,y=A?s[(w+1)%160]:T,S=A+1<h?s[(w+160-1)%160]:T,R=y.x-S.x,C=y.z-S.z,D=s[d].d-T.d,N=(.34+.23*n(D,0,3)+1.26*E)/Math.max(.001,Math.hypot(R,C)),V=T.load*(1-n(E,.21,.82)),F=.04+.34*V*(1-n(E,0,.23));for(let H=-1;H<=1;H++){let U=3*A+H+1;o.setXYZ(U,T.x+H*C*N,H?.035:F,T.z-H*R*N),l.setXYZW(U,H,T.d,E,V)}if(E>.82){h=++A;break}}r.setDrawRange(0,(A-1)*12),o.needsUpdate=l.needsUpdate=!0,c.visible=A>1}return{reset:f,update:g}}function Jd(){return new Mt({transparent:!0,depthWrite:!1,side:gt,forceSinglePass:!0,vertexShader:`
      attribute vec4 foam;
      varying vec4 wave;
      void main(){
        wave=foam;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying vec4 wave;
      float hash(vec2 p){
        vec3 q=fract(p.xyx*vec3(.1031,.103,.0973));
        q+=dot(q,q.yzx+33.33);
        return fract((q.x+q.y)*q.z);
      }
      float noise(vec2 p){
        vec2 i=floor(p),t=fract(p);
        t=t*t*(3.-2.*t);
        return mix(mix(hash(i),hash(i+vec2(1.,0.)),t.x),
                   mix(hash(i+vec2(0.,1.)),hash(i+1.),t.x),t.y);
      }
      void main(){
        vec2 p=vec2(wave.x*7.,wave.y*1.7-wave.z*5.);
        float froth=.64*noise(p)+.36*noise(3.9*p);
        float side=abs(wave.x);
        float cap=1.-smoothstep(.14,.64,side+.34*(froth-.5));
        float spray=(1.-smoothstep(.23,1.,side))*smoothstep(.29,.76,froth);
        float alpha=(.66*cap+.53*spray)*wave.w*smoothstep(0.,.015,wave.z);
        gl_FragColor=vec4(mix(vec3(.47,.73,.89),vec3(1.21,1.34,1.47),froth),alpha);
        #include <colorspace_fragment>
      }`})}function Zd(i){let n=_t.smoothstep,s=Array.from({length:320},()=>({})),r=new ot,a=new ot;function o(E,y,S,R){let C=new ht(new Float32Array(S*R),R).setUsage(Tn);return E.setAttribute(y,C),C}let l=o(r,"position",320*4,3),c=o(r,"foam",320*4,4),d=new Uint16Array(320*12),h=new ht(d,1).setUsage(Tn);r.setIndex(h);let u=new $e(r,Jd()),f={value:1},g=o(a,"position",344,3),v=o(a,"bead",344,2),p=new _i(a,new Mt({uniforms:{scale:f},transparent:!0,depthWrite:!1,vertexShader:`
      uniform float scale;
      attribute vec2 bead;
      varying float opacity;
      void main(){
        vec4 p=modelViewMatrix*vec4(position,1.);
        gl_Position=projectionMatrix*p;
        gl_PointSize=clamp(scale*bead.x/max(.2,-p.z),1.,28.);
        opacity=bead.y*smoothstep(.25,.8,-p.z);
      }`,fragmentShader:`
      varying float opacity;
      void main(){
        vec2 v=gl_PointCoord*2.-1.;
        gl_FragColor=vec4(.76,1.08,1.32,opacity*(1.-smoothstep(.11,.88,dot(v,v))));
        #include <colorspace_fragment>
      }`}));for(let E of[u,p])E.visible=E.frustumCulled=!1,E.renderOrder=4,i.add(E);let m=Array.from({length:22},()=>({t:-1})),b=0,M=0,x=0,A=0;function w(){if(M||A)for(let E of m)E.t=-1;M=x=A=0,u.visible=p.visible=!1}function T(E,y,S,R,C){let D=E.time,N=y.e,V=R*Math.PI/180,F=Math.cos(V),H=Math.sin(V),U=y.o*n(S,23,64),$=U>.01?E.T<0?-1:1:0;for(;M&&D-s[(b+320+1-M)%320].t>.62;)M--;if($&&(!M||D>s[b].t)){let ie=s[b],ee=M?Math.hypot(ie.x-N.x,ie.z-N.z):0,de=$===x&&M&&ee<40&&D-ie.t<.14,z=de?Math.max(1,Math.ceil(ee/.65)):1;for(let G=1;G<=z;G++){let se=s[b=(b+1)%320],ae=G/z;se.x=de?ie.x+(N.x-ie.x)*ae:N.x,se.z=de?ie.z+(N.z-ie.z)*ae:N.z,se.t=de?ie.t+(D-ie.t)*ae:D,se.d=de?ie.d+ee*ae:0,se.load=U,se.speed=S,se.rx=$*F,se.rz=$*H,se.join=de,M=Math.min(M+1,320)}}x=$;let Z=y.shakeDrop;if(Z&&D!==A){A=D;let ie=Z===1?0:14,ee=Z===1?14:22;for(let de=ie;de<ee;de++){let z=m[de],G=y.shakeSide*(.95+3.6*Math.random());z.x=N.x,z.y=N.y,z.z=N.z,z.t=D,z.dx=F*G+H*S,z.dz=H*G-F*S,z.dy=-3.4+4.5*Math.random(),z.drag=3.5+Math.random()*5,z.size=(.0091+.015*Math.random())*(Z===1?1:.8)}}if(!M&&D-A>.18){u.visible=p.visible=!1;return}let Y=0,ne=0;for(let ie=0;ie<M;ie++){let ee=s[(b+320+1-M+ie)%320],de=D-ee.t,z=1-de/.62,G=n(de*ee.speed,0,1.45),se=ee.load*z*z,ae=Math.sin(-ee.z*2.1+ee.x*1.3)+.48*Math.sin(-ee.z*4.9-ee.x*2.7);for(let re=0;re<2;re++){let q=re?G*(.31+.04*ae)+de*(4.45+.019*ee.speed):de*.84,Ee=(re?.026:.038)+G*(re?.1:.075)*(1+.16*ae)+de*(re?.94:.59),L=.048+G*z*(re?.12+.038*ae:.03),De=se*(re?.81*G:.93-.42*G)*(.9+.09*ae),ge=ie*4+re*2;for(let ve=0;ve<2;ve++){let he=ve*2-1,Fe=q+he*Ee;l.setXYZ(ge+ve,ee.x+ee.rx*Fe,L+he*re*G*z*.06,ee.z+ee.rz*Fe),c.setXYZW(ge+ve,he,ee.d,de+.015,De)}ie&&ee.join&&(d[Y++]=ge-4,d[Y++]=ge-3,d[Y++]=ge,d[Y++]=ge,d[Y++]=ge-3,d[Y++]=ge+1),re&&De>.02&&(g.setXYZ(ne,ee.x+ee.rx*q,L+G*z*(.13+.07*ae),ee.z+ee.rz*q),v.setXY(ne++,.035+.017*ae,De))}}for(let ie of m){let ee=D-ie.t;if(ie.t<0||ee<0||ee>=.17)continue;let de=(1-Math.exp(-ie.drag*ee))/ie.drag,z=ie.y+ie.dy*de-4.9*ee*ee;z<.01||(g.setXYZ(ne,ie.x+de*ie.dx,z,ie.z+de*ie.dz),v.setXY(ne++,ie.size*(1+ee*6),.94*(1-n(ee,.052,.17))))}r.setDrawRange(0,Y),a.setDrawRange(0,ne),f.value=C,u.visible=Y>0,p.visible=ne>0,Y&&(l.needsUpdate=c.needsUpdate=h.needsUpdate=!0),ne&&(g.needsUpdate=v.needsUpdate=!0)}return{reset:w,update:T}}function jd(i){let e=new Co(.84,1.62,192),t=e.attributes.uv;for(let s=0;s<t.count;s++)t.setXY(s,s%193/192,s<193?.84:1.62);let n=[1,.54,.31].map(s=>{let r=new Mt({side:gt,forceSinglePass:!0,transparent:!0,depthWrite:!1,uniforms:{opacity:{value:s},phase:{value:0},gain:{value:1},finish:{value:0}},vertexShader:`
        varying vec2 radial;
        void main(){
          radial=uv;
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        }`,fragmentShader:`
        varying vec2 radial;
        uniform float phase,gain,finish,opacity;
        const float tau=6.28318530718;
        void main(){
          float a=radial.x*tau, r=radial.y-1.;
          float px=max(.0001,length(vec2(dFdx(r),dFdy(r))));
          float footprint=max(px,length(vec2(dFdx(a),dFdy(a))));
          float detail=1.-smoothstep(.009,.030,footprint);
          float width=mix(.365,.185,smoothstep(.012,.050,footprint));
          float aa=clamp(.78*px,.001,.075);
          float edge=min(r,width-r),rim=abs(edge-.016);
          float band=smoothstep(-aa,aa,edge);
          float core=1.-smoothstep(.009-aa,.019+aa,rim);
          float sweep=.5+.5*cos(3.*a-phase*1.65+.6*sin(a+phase));
          float pulse=.94+.13*sweep+.15*pow(sweep,8.);
          vec3 cyan=vec3(.001,1.98,.84);
          vec3 light=vec3(.001,.216,.096)+cyan*(.025+.34*exp2(-29.*rim)+.68*core)*pulse;
          float alpha=max(.962*band,.80*exp2(-24.*abs(edge)));
          light=mix(cyan*.83,light,band);
          // Alternating masks bring each of the three strands over one cord
          // and under the next. Filter into a solid rim at long distance.
          vec3 phi=12.*a+vec3(0.,tau/3.,2.*tau/3.);
          vec3 s=sin(phi),c=cos(phi);
          vec3 d=abs(r-.5*width-.093*c)*inversesqrt(1.+.89*s*s);
          vec3 top=smoothstep(.1,.64,2.*s*c);
          vec3 border=top*(1.-smoothstep(.024-aa,.029+aa,d));
          float above=max(border.x,max(border.y,border.z));
          vec3 ink=(1.-smoothstep(.015-aa,.018+aa,d))*(1.-.94*above*(1.-top));
          vec3 mint=vec3(.285,2.52,1.15)*(1.01+.1*cos(5.*a+phase*1.28));
          vec3 bed=light*(1.-.38*above)+vec3(.005,.085,.05)*exp2(-40.*min(d.x,min(d.y,d.z)));
          vec3 woven=mix(bed,mint,max(ink.x,max(ink.y,ink.z)));
          light=mix(light+vec3(.036,.43,.195)*(1.-core),woven,detail*band);
          float thread=finish*(1.-smoothstep(.005-aa,.009+aa,abs(r-width-.064)));
          float u=radial.x*36.-phase*.42;
          float seed=(floor(u)+.5)*tau/36.;
          float drift=.5+.5*cos(13.*seed+phase*1.64);
          float z=length(vec2((fract(u)-.5)*.24,r-width-.041-.066*drift));
          float size=.004+.008*drift*drift;
          float sparks=max(thread,(1.-smoothstep(size-aa,size+aa,z)+.38*exp2(-74.*z))*drift*detail);
          light=mix(light,mint*1.4,clamp(sparks,0.,1.));
          alpha=max(alpha,sparks)*smoothstep(-.16,-.082,edge);
          gl_FragColor=vec4(light*gain,opacity*min(1.,alpha));
          #include <colorspace_fragment>
        }`}),a=new $e(e,r);return i.add(a),a});return(s,r)=>{let a=s.course;for(let o=0;o<n.length;o++){let l=n[o],c=s.next+o,d=s.gates[c];if(l.visible=r&&!!d&&!s.finished,!l.visible)continue;l.position.copy(d),l.scale.setScalar(d.radius);let h=l.material.uniforms;h.phase.value=s.time+c*.4,h.finish.value=+(c===s.gates.length-1),h.gain.value=1.65*(a===9?.26:a===5?.62:a===1||a===10?.94:.72)}}}var X1=()=>new O;function Kd(i,e,t){let n=qd(i),s=Yd(i),r=Zd(i),a=jd(i),o=new ot,l={value:1},c=new _i(o,new Mt({uniforms:{scale:l},transparent:!0,depthWrite:!1,vertexShader:`
    uniform float scale;
    attribute vec4 style;
    varying vec4 ink;
    varying vec2 axis;
    varying float stretch;
    void main(){
      vec4 p=modelViewMatrix*vec4(position,1.);
      gl_Position=projectionMatrix*p;
      float k=style.z;
      float extent=k==0.?1.:k==1.?1.22:k==2.?1.85:.98;
      gl_PointSize=clamp(scale*extent*style.x/max(.08,-p.z),1.,128.);
      float fade=smoothstep(k==0.?.65:.16,k==0.?2.65:.72,-p.z);
      ink=vec4(k==0.?vec3(.68,.82,.98):k==1.?vec3(1.18,1.37,1.69):
        k==2.?vec3(.27,.56,.048):k==3.?vec3(1.53,.072,.34):k==4.?vec3(1.7,1.61,1.3):vec3(.14,1.3,1.17),style.y*fade*(k==1.?.66:1.));
      stretch=k==0.?0.:k==1.?6.6:k==2.?5.6:1.55;
      axis=vec2(cos(style.w),sin(style.w));
    }`,fragmentShader:`
    varying vec4 ink;
    varying vec2 axis;
    varying float stretch;
    void main(){
      vec2 p=gl_PointCoord*2.-1.;
      p=vec2(dot(axis,p),dot(vec2(-axis.y,axis.x),p));
      p.x*=max(stretch,1.);
      float a=max(0.,1.-dot(p,p));
      gl_FragColor=vec4(ink.rgb,ink.a*(stretch==0.?a*a:smoothstep(0.,.35,a)));
      #include <colorspace_fragment>
    }`}));c.frustumCulled=!1,c.renderOrder=10;let d=new Float32Array(e.a.buffer,e.M(0,0,0),1680*7),h=new Mr(d,7).setUsage(Tn);o.setAttribute("position",new ji(h,3,0)),o.setAttribute("style",new ji(h,4,3)),i.add(c);let u=document.getElementById("trace"),f=Array.from({length:9},()=>u.appendChild(document.createElement("i"))),g=X1();return{reset(v,p){n.reset(),s.reset(),r.reset(),e.M(v.x,p,v.z),o.setDrawRange(0,0)},update(v,p,m,b,M,x,A,w,T,E){a(v,w&&!T),n.update(p,v,e.O(),x,w);let y=w&&(v.course===2||v.course===4||v.course===7);if(y&&v.journey?s.update(m,b,e.O(),v.time):s.reset(),y?r.update(v,A,e.O(),M,t.domElement.height*p.projectionMatrix.elements[5]):r.reset(),c.visible=w,w){let S=e.p(v.course,x,e.O(),M,m.x,b,m.z,m.y-b,A.o||0,A.e?.x||m.x,A.e?.z||m.z);o.setDrawRange(0,S),c.visible=!!S,S&&(h.clearUpdateRanges(),h.addUpdateRange(0,S*7),h.needsUpdate=!0,l.value=t.domElement.height*p.projectionMatrix.elements[5])}if(u.hidden=!E||!w||v.finished,!u.hidden){p.updateMatrixWorld();let S=Math.max(1,Math.ceil((-m.z+6)/16));for(let[R,C]of f.entries()){let D=e.w(v.course,(S+R)*2-1);if(C.hidden=!0,!D)continue;g.fromArray(new Float32Array(e.a.buffer,D,3));let N=m.z-g.z;N>123||N<6||(g.y+=2.8,g.project(p),!(Math.abs(g.z)>1||Math.abs(g.x)>.985||g.y<-.74)&&(C.hidden=!1,C.style.left=50+50*g.x+"%",C.style.top=Math.max(50-50*g.y,17+.069*N)+"%",C.style.opacity=1-_t.smoothstep(N,75,123)))}}}}}var q1=`
varying vec2 v;
void main(){v=uv; gl_Position=vec4(position.xy,0.,1.);}
`,Y1=`
varying vec2 v;
uniform sampler2D image;
uniform vec2 delta;
uniform float threshold;
void main(){
  vec2 d=delta;
  vec3 col=(texture2D(image,v+d).rgb+texture2D(image,v-d).rgb+
            texture2D(image,v+vec2(d.x,-d.y)).rgb+texture2D(image,v+vec2(-d.x,d.y)).rgb)*.25;
  float l=dot(col,vec3(.26,.64,.1));
  if(threshold>=0.) col*=smoothstep(threshold*.7,threshold*1.55+.17,l);
  gl_FragColor=vec4(min(col,vec3(5.)),1.);
}`,J1=`
varying vec2 v;
uniform sampler2D image,pearl,inner,middle,outer,edge;
uniform vec3 light,fringe,shadow;
uniform vec4 mids;
uniform vec4 sunUV;
uniform bool detailed;
uniform float gain,contrast,saturation,exposure,vignette;
void main(){
  vec3 source=max(texture2D(image,v).rgb,vec3(0.));
  vec3 rgb=source*exposure;
  float lum=dot(rgb,vec3(.21,.72,.07));
  float w=smoothstep(.012,.19,lum);
  vec3 balance=mix(shadow,mids.rgb*mids.w,w);
  rgb*=mix(balance,mix(vec3(1.),light,.29),smoothstep(.25,.84,lum));
  rgb=mix(vec3(dot(rgb,vec3(.21,.72,.07))),rgb,saturation);
  rgb=.20*pow(max(rgb*5.,vec3(.00001)),vec3(contrast));
  vec3 glow=texture2D(pearl,v).rgb*.19*mix(vec3(1.),light,.28);
  glow+=(texture2D(inner,v).rgb*.16+texture2D(middle,v).rgb*.122+texture2D(outer,v).rgb*.091)*light;
  glow+=texture2D(edge,v).rgb*.062*fringe;
  rgb+=glow*gain;
  if(detailed){
    // Use light already visible in the scene. The effect closes behind a
    // mountain, the canopy or the rider without a second scene render.
    vec2 delta=sunUV.xy-v;
    vec2 ray=delta*vec2(sunUV.z,1.);
    float scatter=sunUV.w*exp(-9.*dot(ray,ray));
    if(scatter>.002){
      vec3 halo=texture2D(inner,v+delta*.16).rgb+
                texture2D(inner,v+delta*.32).rgb+
                texture2D(inner,v+delta*.48).rgb+
                texture2D(inner,v+delta*.64).rgb+
                texture2D(inner,v+delta*.80).rgb;
      rgb+=scatter*vec3(1.,.79,.67)*min(vec3(1.4),halo*.10);
    }
    // Keep the luminous core nearly white and let the surrounding haze
    // carry its colour. Recover contrast in the midtones under bloom.
    float peak=max(rgb.r,max(rgb.g,rgb.b));
    float neutral=smoothstep(1.1,3.6,peak);
    rgb=mix(rgb,vec3(peak),.65*neutral);
  }
  vec2 d=v-.5;
  rgb*=1.-vignette*smoothstep(.075,.50,dot(d,d));
  vec3 high=max(rgb-.64,vec3(0.));
  rgb=min(rgb,vec3(.64))+.36*high/(high+.36);
  gl_FragColor=vec4(rgb,1.);
  #include <colorspace_fragment>
}`;function jh(i=1,e=1,t=1){return new O(i,e,t)}function Qd(i,e){let t=i.extensions.has("EXT_color_buffer_float"),n=Array.from({length:6},(p,m)=>new un(1,1,{type:t?ts:wn,depthBuffer:m===0,samples:m===0&&t&&matchMedia("(pointer:fine)").matches?2:0})),s={},r=p=>n[p].texture;for(let[p,m]of Object.entries({image:null,delta:new je,threshold:0,pearl:r(1),inner:r(2),middle:r(3),outer:r(4),edge:r(5),light:jh(),fringe:jh(),shadow:jh(),mids:new tt,sunUV:new tt,detailed:!1,gain:1,contrast:1,saturation:1,exposure:1,vignette:0}))s[p]={value:m};let a=p=>new Mt({uniforms:s,vertexShader:q1,fragmentShader:p,depthTest:!1,depthWrite:!1}),o=a(Y1),l=a(J1),c=new Ss,d=new Es(-1,1,1,-1,0,1),h=new $e(new dn(2,2),o);h.frustumCulled=!1,c.add(h);let u=new je,f=new tt,g=0,v;return(p,m,b,M,x,A,w,T)=>{if(!M){i.render(p,m);return}b!==g&&(g=b,v=new Float32Array(e.a.buffer,e.u(b),12));let E=v,y=b===10,S=b===9;i.getDrawingBufferSize(u);let R=u.x,C=u.y;for(let N of n)N.setSize(R,C),R=Math.max(1,R>>1),C=Math.max(1,C>>1);i.setRenderTarget(n[0]),i.render(p,m),h.material=o;let D=E[0]-(b===1?.25*_t.smoothstep(x,700,1750):0);s.exposure.value=2**(D*.64);for(let N=1;N<n.length;N++){let V=n[N-1];s.image.value=V.texture,s.threshold.value=N===1?E[1]/s.exposure.value:-1;let F=N===1?.65:1.52;s.delta.value.set(F/V.width,F/V.height),i.setRenderTarget(n[N]),i.render(c,d)}if(s.image.value=r(0),s.light.value.fromArray(E,9),y&&(s.light.value.x+=.19*A),s.fringe.value.set(...S?[.6,.91,1.44]:y?[.94,.79,1.26]:[1.11,.87,1.16]),s.shadow.value.set(...S?[.9,.96,1.35]:y?[1,1,1]:[.97,.946,1.126]).multiplyScalar(b===7?.84:.93),b===1&&s.shadow.value.set(.74,.98,1.29).multiplyScalar(.9),s.mids.value.fromArray(E,5),s.contrast.value=E[3],s.saturation.value=E[4],s.gain.value=(E[2]+(y?A*1.87:0))*(S?.21:b===5?.29:.195),s.detailed.value=w,w){let N=0;if(T&&!y&&!S&&b!==5&&(f.set(T.x,T.y,T.z,0).applyMatrix4(m.matrixWorldInverse).applyMatrix4(m.projectionMatrix),f.w>.1)){let V=.5+.5*f.x/f.w,F=.5+.5*f.y/f.w;N=(1-_t.smoothstep(Math.max(Math.abs(V-.5),Math.abs(F-.5)),.42,.56))*(b===7?.21:.135),s.sunUV.value.set(V,F,m.aspect,N)}N||s.sunUV.value.set(0,0,1,0),s.contrast.value*=S?1.02:1.045,s.gain.value*=S?1.46:b===7?1.18:1.08,b===7&&s.shadow.value.set(.91,.93,1.21).multiplyScalar(.84)}s.vignette.value=y?.32:S?.29:.235,h.material=l,i.setRenderTarget(null),i.render(c,d)}}var fl=i=>Math.min(1,Math.max(0,i)),xt,Hr,Kh=!0,Qh=!1,$d=[];function ss(i,e){if(Kh=i,Qh=e,i&&e&&!xt){if(!globalThis.AudioContext)return;xt=new AudioContext,Hr=xt.createGain(),Hr.gain.value=0,Hr.connect(xt.destination),["wind","rush","surf","field"].forEach(async(t,n)=>{try{let s=await(await fetch("./audio/"+t+".mp3")).arrayBuffer(),r=await xt.decodeAudioData(s),a=xt.createBufferSource(),o=xt.createGain();a.buffer=r,a.loop=!0,o.gain.value=0,a.connect(o).connect(Hr),a.start(),$d[n]={source:a,gain:o}}catch{console.warn("Audio unavailable",t)}})}xt&&(i&&e&&xt.state==="suspended"&&xt.resume().catch(()=>{}),Hr.gain.setTargetAtTime(i&&e?.8:0,xt.currentTime,.065))}function ep(i,e,t,n,s){if(!xt||!Kh||!Qh)return;let r=fl(i/166),a=[.09+.84*r*r,.001+.58*fl((i-85)/95)+.42*n,[2,4,7].includes(s)?.61*fl(1-e/88):0,[3,4,6,8,9].includes(s)&&t>.01?.38*fl(1-(e-t)/62):.001],o=[.76+.58*r,.85+.35*r,.9+.17*r,1];$d.forEach(({source:l,gain:c},d)=>{c.gain.setTargetAtTime(a[d],xt.currentTime,.09),l.playbackRate.setTargetAtTime(o[d],xt.currentTime,.08)})}var dl,pl;function qn(i,e=1){if(i==="clear"&&pl&&xt&&(pl.gain.cancelScheduledValues(xt.currentTime),pl.gain.setTargetAtTime(0,xt.currentTime,.06)),!xt||!Qh||!Kh)return;let t=xt.createGain(),n=xt.currentTime;if(t.connect(Hr),i==="storm"){if(pl=t,!dl){dl=xt.createBuffer(1,xt.sampleRate*4,xt.sampleRate);let a=dl.getChannelData(0),o=0;for(let l=0;l<a.length;l++)a[l]=o=(o+(Math.random()-.5)*.22)*.976}let s=xt.createBufferSource(),r=xt.createBiquadFilter();s.buffer=dl,s.playbackRate.value=.83+Math.random()*.22,r.type="lowpass",r.frequency.setValueAtTime(1700,n),r.frequency.exponentialRampToValueAtTime(95,n+.33),t.gain.setValueAtTime(.01,n),t.gain.linearRampToValueAtTime(1.45,n+.03),t.gain.exponentialRampToValueAtTime(.5,n+.28),t.gain.linearRampToValueAtTime(1.1,n+.55),t.gain.exponentialRampToValueAtTime(.002,n+3.8),s.connect(r).connect(t),s.start()}else if(["clear","nock","loose","star"].includes(i)){let s=i==="clear"?[392,493.88,587.33,783.99]:i==="star"?[1174.66,1568]:[i==="loose"?260-12*e:523.25*2**((e-1)/4)],r=i==="clear"?.86:i==="nock"?.17:.3;s.forEach((a,o)=>{let l=n+.067*o,c=xt.createOscillator(),d=xt.createGain();c.type=i==="loose"?"triangle":"sine",c.frequency.setValueAtTime(a,l),c.frequency.exponentialRampToValueAtTime(a*(i==="loose"?.35:1.005),l+r),d.gain.setValueAtTime(0,l),d.gain.linearRampToValueAtTime(.085,l+.009),d.gain.exponentialRampToValueAtTime(1e-4,l+r),c.connect(d).connect(t),c.start(l),c.stop(l+r+.02)})}else{let s=xt.createOscillator(),r=i==="pass";s.frequency.setValueAtTime(r?660:230,n),s.frequency.exponentialRampToValueAtTime(r?988:108,n+.125),t.gain.setValueAtTime(0,n),t.gain.linearRampToValueAtTime(.081,n+.019),t.gain.exponentialRampToValueAtTime(.001,n+.35),s.connect(t),s.start(),s.stop(n+.37)}}var tp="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";var{cos:sp,sin:rp,PI:op,abs:ap,max:Z1}=Math,yt=(i=0,e=0,t=0)=>new O(i,e,t),j1=yt(0,1,0),rs=yt(1),Zo=yt(0,0,-1),cp=[],tu=(async()=>{let i=Uint8Array.from(atob(tp),s=>s.charCodeAt(0)),e=await new Response(new Blob([i]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),t=new DataView(e),n=0;for(let s=0;s<5;s++){let r=t.getUint32(n,!0),a=t.getUint32(n+4,!0);n+=8;let o=new Float32Array(r*3),l=new Uint16Array(a);for(let u=0;u<3;u++)for(let f=0;f<r;f++,n+=2)o[f*3+u]=t.getInt16(n,!0)/32e3;let c=new Uint8Array(e,n,r*3);n+=r*3;let d=0;for(let u=0;u<a;u++,n+=2)l[u]=d=d+t.getUint16(n,!0)&65535;let h=new ot;h.setAttribute("position",new ht(o,3)),h.setAttribute("color",new ht(c,3,!0)),h.setIndex(new ht(l,1)),cp.push(h)}if(n!==e.byteLength)throw Error("Invalid staff mesh")})(),$h=()=>new Xt({vertexColors:!0,side:gt,fog:!1});function lp(i){let e=cp.map((t,n)=>{let s=new $e(t,$h());return n===4?s.material.color.setRGB(1.94,1.52,.13):s.material.color.setScalar(n===0?1.42:2.65),s.position.y=.091+(n?.7225:0),i.add(s),s});return{origin:t=>e[4].getWorldPosition(t),pose(t){e[1].rotation.z=-1.92*t,e[2].rotation.z=1.18*t,e[3].rotation.z=-.78*t,e[4].scale.setScalar(1+.39*t)}}}var Ko=(...i)=>i.map(e=>[e,e,e]),Di=Ko(.26,1.65,3.4),jo=Ko(.16,.94,2.25),np=Ko(.38,1.26,3.9),eu=Ko(.74,2.15,4.1),ip=Ko(.18,.65,1.15);function hp(){let i=[],e=[],t=[];function n(a,o,l,c,d=!0){let h=i.length/3;for(let u=0;u<8;u++){let f=op*u/4,g=a.clone().addScaledVector(o,sp(f)).addScaledVector(l,rp(f)).multiplyScalar(.01);i.push(g.x,g.y,g.z),e.push(...c[u&1?0:u&2?2:1]);let v=h+u,p=h+(u+1)%8;d&&t.push(v-8,v,p-8,p-8,v,p)}}function s(a,o,l,c,d,h){let u=o.clone().sub(a).normalize(),f=u.clone().cross(l).setLength(d),g=f.clone().cross(u).setLength(c),v=g.clone().multiplyScalar(.01),p=f.clone().multiplyScalar(.01);n(a,v,p,h,!1),n(a.clone().lerp(o,.24),g,f,h),n(o,v,p,h)}function r(){let a=new ot;return a.setAttribute("position",new Qe(i,3)),a.setAttribute("color",new Qe(e,3)),a.setIndex(t),a}return{ring:n,shard:s,finish:r}}function nu(i=!1){let{ring:e,shard:t,finish:n}=hp(),s=i?1.3:.82;for(let[r,a,o]of[[77,.18,jo],[74,s,Di],[13,s,Di],[10,1.1,eu]])e(yt(0,0,r),yt(a),yt(0,a),o,r!==77);t(yt(0,0,16),yt(),rs,2.74,2.74,Di);for(let r=0;r<3;r++){let a=r*2*op/3,o=yt(rp(a),sp(a));t(yt(0,0,7),yt(0,0,17).addScaledVector(o,4.85),o,1.49,.64,Di),t(yt(0,0,57),yt(0,0,75).addScaledVector(o,3.2),o,1.46,.41,jo)}return i&&t(yt(0,0,60),yt(0,0,123),rs,1.6,1.6,eu),n()}function K1(){let{ring:i,shard:e,finish:t}=hp();i(yt(0,-5),yt(1.83),yt(0,0,-1.83),ip,!1),i(yt(0,5),yt(1.83),yt(0,0,-1.83),ip);for(let a of[-1,1]){let l=function(c,d,h,u,f,g,v,p=!1){let m=new Po(c,d,h,u);for(let b=p?0:1;b<=v;b++){let M=b/v,x=_t.lerp(f,g,M);i(m.getPoint(M),rs.clone().cross(m.getTangent(M)).multiplyScalar(x),yt(.67*x),Di,b>0)}},o=(c,d,h=0)=>yt(h,d*a,-c);l(o(0,5),o(0,9),o(4,10),o(4,17),1.86,4.2,7,!0),l(o(4,17),o(4,47),o(-13,61),o(-24.5,69),4.2,1.63,24),l(o(-24.5,69),o(-28,71.45),o(-27,75),o(-20,80),1.63,.04,9),e(o(1,12),o(18,9),rs,1.9,3.8,Di),e(o(3,14),o(-6,31),rs,1.44,2.5,jo),e(o(-20,65),o(-36,70),rs,1.46,2.1,Di),e(o(-13,60),o(-13,70),rs,.88,1.4,jo);for(let c of[-1,1])e(o(4,14),o(-1,28,6.2*c),Zo,2.5,1.12,Di),e(o(3,13),o(-2,22,7.8*c),Zo,1.36,.65,jo),e(o(-20,65),o(-29,77,3.8*c),Zo,1.45,.86,Di),e(o(3,13,2.22*c),o(3,23,2.29*c),Zo,1.75,.92,np);e(o(-.08,14),o(-1.6,30),rs,1.38,.95,eu);for(let[c,d]of[[4.25,1.66],[4.6,2.28],[5.1,2.28],[5.45,1.66]])i(o(0,c),yt(0,0,-a*d),yt(d),np,c!==4.25)}let n=t(),s=n.attributes.position,r=new Float32Array(3*s.count);for(let a=0;a<s.count;a++){let o=s.getY(a),l=Z1(0,(ap(o)-.09)/.6)**2;r[a*3+1]=-Math.sign(o)*.029*l,r[a*3+2]=.098*l}return n.morphTargetsRelative=!0,n.morphAttributes.position=[new ht(r,3)],n}function up(i){let e=new $e(K1(),$h()),t=new ti(.0035,.0035,1,5),n=new Xt({color:new ze(2,2,2),fog:!1}),s=[new $e(t,n),new $e(t,n)],r=nu(),a=$h(),o=Array.from({length:5},()=>new $e(r,a));i.add(e,...s,...o);let l=yt(),c=yt(),d=yt();return function(u,f,g,v){let p=_t.smoothstep(u.z,.27,.51);e.morphTargetInfluences[0]=p,e.material.color.setScalar(1+f*.21+g*.46);for(let m=0;m<2;m++){let b=s[m];l.set(0,(m?1:-1)*(.69-.029*p),.245+.098*p),b.position.copy(l).lerp(u,.5),l.sub(u),b.scale.y=l.length(),b.quaternion.setFromUnitVectors(j1,l.normalize())}c.set(.018,.05,0).sub(u).normalize();for(let m=0;m<5;m++){let b=o[m];if(b.visible=m<v&&g<.22,!b.visible)continue;let M=[0,1,-1,2,-2][m];d.set(.093*M,.032*ap(M),0).add(c).normalize(),b.position.copy(u).addScaledVector(d,.77),b.quaternion.setFromUnitVectors(Zo,d)}return o[0].getWorldPosition(l)}}var{sin:Gr,cos:Qo,PI:$o}=Math,iu=2*$o,fp=[.15,.045,.009],ml=[1.4,.32,.015],Wr=[3.4,1.62,.11],os=[4.3,3.25,1.34],Q1=[.01,.38,.95],$1=[1.77,3.51,3.83];function gl(){let i=[],e=[],t=[];function n(c,d,h,u){let f=i.length/3;return i.push(c,d,h),e.push(...u),f}function s(c,d,h,u){t.push(c,d,h,c,h,u)}function r(c,d,h,u=0){return n(Qo(c)*d,Gr(c)*d,u,h)}function a(c,d,h,u,f,g=()=>!0){for(let v=0;v<c;v++){if(!g(v))continue;let p=iu*v/c,m=iu*(v+1)/c;s(r(p,d,u),r(p,h,f),r(m,h,f),r(m,d,u))}}function o(c,d,h,u,f,g){let v=d+.4*(h-d);s(r(c,d,g),n(Qo(c)*v+Gr(c)*u,Gr(c)*v-Qo(c)*u,0,f),r(c,h,f),n(Qo(c)*v-Gr(c)*u,Gr(c)*v+Qo(c)*u,0,g))}function l(){let c=new ot;return c.setAttribute("position",new Qe(i,3)),c.setAttribute("color",new Qe(e,3)),c.setIndex(t),c}return{vertex:n,point:r,quad:s,ring:a,ray:o,finish:l,index:t}}function dp(){let i=gl();i.ring(144,.985,1,os,Wr,e=>e%36>0&&e%36<35),i.ring(144,.825,.831,os,Wr,e=>e%18<12);for(let e=0;e<48;e++){let t=e*iu/48;if(e%12===0)i.ray(t,.75,1.25,.054,os,Wr);else{let n=1.02+.16*Gr(e*3.9)**2;i.ray(t,n,n+.082,.008,os,Wr)}}return i.finish()}function pp(){let i=gl();i.ring(32,.668,.815,Wr,fp);for(let t=0;t<4;t++)i.ray((t+.5)*$o/2,.61,.98,.078,os,ml);let e=i.vertex(0,0,.29,os);for(let t=0;t<16;t++){let n=$o*t/8,s=t&1?.285:t&2?.515:.997,r=i.point(n,s*.76,t&1?ml:Wr,.105);i.point(n,s,fp,.055);let a=1+2*((t+1)%16);i.index.push(e,r,a),i.quad(r,r+1,a+1,a)}return i.finish()}function su(i){let e=gl(),t=i?os:$1,n=i?ml:Q1;e.ring(32,.557,.59,t,n);for(let s=0;s<12;s++){let r=$o*s/6;s%3===0?(e.ray(r,.36,1,.044,t,n),e.ray(r+.29,.73,.94,.04,os,ml)):e.ray(r,.475,.81,.029,t,n)}return e.finish()}function mp(){let i=gl(),e=[3.8,3.8,3.8],t=[.93,.93,.93],n=i.vertex(0,0,0,e),s=i.vertex(0,0,1,[.38,.38,.38]);for(let r=0;r<8;r++){let a=$o*r/4,o=i.point(a,1,r&1?t:e,.08);i.point(a,.46,r&1?t:e,.46);let l=2+2*((r+1)%8);i.index.push(n,l,o,o,l,l+1,o,l+1,o+1,o+1,l+1,s)}return i.finish()}var{min:ru,max:ea,sin:vl,cos:gp,PI:ey,sqrt:vp}=Math,{clamp:Xr,smoothstep:xl}=_t,Vs=()=>new O,xp=new O(0,0,-1),yp=[[0,-28],[-27,9],[27,9],[-149,45],[146,-74]],ou=(i,e)=>Array.from({length:i},(t,n)=>e(n));function qr(i,e=0){i.mesh.visible=!1,i.age=-e,i.size=0}function yl(i){i.tip.visible=i.tail.visible=!1}function bp(i,e){let t=up(e.bowSocket),n=lp(e.staffSocket),s=new Xt({vertexColors:!0,side:gt,fog:!1});function r(F){let H=new $e(F,s);return H.visible=!1,i.add(H),H}let a=pp(),o=nu(!0),l=mp(),c=su(!1),d=su(!0),h=ou(5,F=>({mesh:r(a),i:F,cycle:0,size:0,age:0})),u=ou(24,()=>({tip:r(o),tail:r(l),origin:Vs(),axis:Vs()})),f=ou(12,()=>({mesh:r(c)})),g=r(dp()),v=Vs(),p=Vs(),m=Vs(),b=Vs(),M=Vs(),x=0,A=0,w=0,T=0;function E(){x=A=w=T=0,g.visible=!1;for(let F of h)qr(F),F.cycle=0;for(let F of u)yl(F);for(let F of f)F.mesh.visible=!1}function y(F,H,U){let $=H.cast||0;if(e.staffSocket.visible&&n.pose($),$>T&&H.weapon==="staff"&&(n.origin(g.position),g.quaternion.copy(F.quaternion),g.visible=!0,g.userData.age=0,v.copy(xp).applyQuaternion(e.object.quaternion).multiplyScalar(H.speed),v.addScaledVector(p,22),v.y+=3.3),T=$,!g.visible)return;let Z=g.userData.age;if(Z>=.87){g.visible=!1;return}g.scale.setScalar(.16+Z*(3.35+Z*38.5)),g.rotateZ(.58*U),g.position.addScaledVector(v,U),g.userData.age+=U}function S(F,H,U,$,Z){return F.set(2*U/innerWidth-1,1-2*$/innerHeight,0).unproject(H).sub(H.position).setLength(Z).add(H.position)}function R(F,H,U,$){let Z=U.unit,Y=H.position;for(let ne of h){if(U.weapon!=="bow"||!U.practice){ne.size&&qr(ne);continue}let{mesh:ie,i:ee}=ne;if(ne.age+=F,ne.age<0)continue;if(!ne.size){let G=ne.cycle*2.4+ee*1.24,se=(ne.cycle?147*gp(G):yp[ee][0])*Z,ae=(ne.cycle?90*vl(G)-19:yp[ee][1])*Z,re=Xr(U.speed*5.4,415,745)+8*ee;S(ie.position,H,innerWidth*.5+se,innerHeight*.5+ae,re);for(let q=1;q<=14;q++){let Ee=q/14;M.lerpVectors(Y,ie.position,Ee),ie.position.y+=ea(0,($.ground(M.x,M.z)+Ee*9.8-M.y)/Ee)}ne.size=re*.015,ne.cycle++,ne.age=0,ie.visible=!0}b.subVectors(ie.position,Y);let de=b.length();if(de<49||de>1340||b.dot(p)<.54*de){qr(ne,.23+.053*ee);continue}if(m.copy(ie.position).project(H),Math.abs(m.x)>1.45||Math.abs(m.y)>1.5){qr(ne,.23+.053*ee);continue}let z=ru(ne.size,de*.032)*xl(ne.age,0,.2)*xl(de,49,94);ie.scale.setScalar(ea(.001,z*(1+.055*vl(4*U.time+ee)))),ie.quaternion.copy(H.quaternion),ie.rotateZ(.15*vl(2*U.time+ee))}}function C(F,{count:H,cursor:U,radius:$},Z){for(let Y=0;Y<H;Y++){let ne=U.x*innerWidth,ie=U.y*innerHeight;if(H>=3||Y>0){let de=2*ey*Math.random(),z=$*vp(Math.random());ne+=z*gp(de),ie+=z*vl(de)}let ee=u[x++%u.length];ee.origin.copy(Z),ee.tip.position.copy(Z),S(ee.axis,F,ne,ie,300).sub(Z).normalize(),ee.tip.quaternion.setFromUnitVectors(xp,ee.axis),ee.tail.quaternion.copy(ee.tip.quaternion),ee.age=ee.travel=0,ee.tip.visible=ee.tail.visible=!0}}function D(F,H){let U=f[A++%f.length];U.mesh.position.copy(F),U.mesh.geometry=H?d:c,U.age=0,U.hit=H,U.mesh.visible=!0}function N(F,H,U,$,Z){let Y=H*(205+359*xl(F.age,0,.145)),ne=F.tip.position,ie=F.axis,ee=Y,de=null;for(let L of h)if(L.size&&L.age>=.06){b.subVectors(L.mesh.position,ne);let De=b.dot(ie),ge=ru(L.size,L.mesh.position.distanceTo(U.position)*.032),ve=ge*ge-(b.lengthSq()-De*De);if(ve<0||De<0)continue;let he=ea(0,De-vp(ve));he<=ee&&(ee=he,de=L)}let z=ea(1,Math.ceil(ee/4.2));for(let L=1;L<=z;L++){let De=ee*L/z;if(M.copy(ne).addScaledVector(ie,De),M.y>Z.ground(M.x,M.z))continue;let ge=ee*(L-1)/z,ve=De;for(let he=0;he<6;he++){let Fe=(ge+ve)/2;M.copy(ne).addScaledVector(ie,Fe),M.y>Z.ground(M.x,M.z)?ge=Fe:ve=Fe}D(M,!1),yl(F);return}if(ne.addScaledVector(ie,ee),F.age+=H,F.travel+=Y,de){w++,$.hit=1,D(de.mesh.position,!0),qr(de,.73+.085*de.i),yl(F);return}if(F.travel>=850){D(ne,!1),yl(F);return}let G=ne.distanceTo(U.position),se=2*G/(innerHeight*U.projectionMatrix.elements[5]),ae=Xr(ea(G*.0029,se*1.65),.016,1.65),re=Xr(G*.11,1,45),q=Xr(se*85,re,75);F.tip.scale.set(q,q,re);let Ee=Xr(b.subVectors(e.object.position,F.origin).dot(F.axis)+1.05,0,F.travel*.85);F.tail.position.copy(ne),F.tail.scale.set(ae,ae,ru(F.travel-Ee,28+.37*G))}function V(F,H,U,$){H.getWorldDirection(p),y(H,U,F);let Z=U.weapon==="bow";if(Z||e.bowSocket.visible){let Y=t(e.nockLocal,U.pull,U.kick,U.count);R(F,H,U,$),Z&&U.fire&&C(H,U,Y)}else if(h.some(Y=>Y.size))for(let Y of h)qr(Y);if(F>0)for(let Y of u)Y.tip.visible&&N(Y,F,H,U,$);U.stars=w;for(let Y of f)if(Y.mesh.visible){Y.age+=F;let ne=Y.age/(Y.hit?.43:.28);if(ne>=1){Y.mesh.visible=!1;continue}let ie=Y.mesh.position.distanceTo(H.position),ee=Xr(ie*(Y.hit?.062:.029),.35,27)*(1-(1-ne)**2)*(1-xl(ne,.72,1));Y.mesh.scale.setScalar(ee),Y.mesh.quaternion.copy(H.quaternion),Y.mesh.rotateZ(ne*.79)}}return{reset:E,update:V}}var mn=i=>document.getElementById(i),au=_t.clamp,bl=()=>matchMedia("(pointer:coarse)").matches,cu=i=>bl()||i.pointerType==="touch"||i.pointerType==="pen"||i.sourceCapabilities?.firesTouchEvents,ty=1e3;function Mp(i,e,t,n,s,r,a){let o=bp(i,e),l=mn("sight"),c=mn("equipment"),d=mn("weaponInfo"),h=mn("ring"),u=mn("aimPoint"),f=mn("action"),g=mn("drawMeter"),v={x:.5,y:.5},p="",m=1,b=!1,M=!1,x=0,A=0,w=0,T=0,E=0,y=!1,S=!1,R=0,C=null,D="",N=0,V=null,F=new O;Object.assign(s,{cursor:{...v},aim:new O,stars:0,hit:0});function H(){ee(),b=M=y=!1,C=null,m=1,w=0}function U(){document.body.dataset.weapon=p;for(let q of["bow","staff"])mn(q).setAttribute("aria-pressed",String(p===q));f.hidden=!p,mn("addArrow").hidden=p!=="bow",f.textContent=p==="staff"?S?"Clear":"Cast":"Fire",f.ariaLabel=p==="bow"&&bl()?"Hold for one second to fire":f.textContent,f.disabled=p==="staff"&&S,d.hidden=!p}function $(){H(),p="",E=R=x=A=T=N=s.stars=s.hit=0,S=!1,Object.assign(s.cursor,v),o.reset(),U()}function Z(q){r()&&(H(),p=p===q?"":q,x=R=0,Object.assign(s.cursor,v),p&&qn("nock"),U())}function Y(){!r()||!p||(p==="staff"?S||(y=!0):(b=!1,M=!0))}function ne(q=!0){p!=="bow"||!r()||M||m>=5||(q&&(b=!0),m++,qn("nock",m))}function ie(){V||(b?ne():Y())}mn("bow").onclick=()=>Z("bow"),mn("staff").onclick=()=>Z("staff"),mn("addArrow").onclick=q=>ne(!cu(q)),f.onclick=q=>{(p==="staff"||!cu(q))&&Y()},f.oncontextmenu=q=>q.preventDefault(),f.onpointerdown=q=>{p!=="bow"||!r()||!cu(q)||q.button!==0||(q.preventDefault(),!(V||M)&&(f.setPointerCapture(q.pointerId),V={id:q.pointerId,start:q.timeStamp,x:q.clientX,y:q.clientY,done:!1},b=!1,g.style.setProperty("--draw",0),g.hidden=!1))},f.onpointermove=q=>{if(q.pointerId!==V?.id||V.done||C!==null)return;let Ee=q.clientX-V.x,L=q.clientY-V.y;Math.hypot(Ee,L)<3||(s.cursor.x+=Ee/innerWidth,s.cursor.y+=L/innerHeight,V.x=q.clientX,V.y=q.clientY)};function ee(){V=null,g.hidden=!0}function de(q){if(!V||V.done)return 0;let Ee=au((q-V.start)/ty,0,1);return g.style.setProperty("--draw",Ee),Ee===1&&(V.done=!0,g.hidden=!0,Y()),Ee}f.onpointerup=q=>{q.pointerId===V?.id&&(de(q.timeStamp),ee())},f.onpointercancel=f.onlostpointercapture=q=>{q.pointerId===V?.id&&ee()};function z(q){p!=="bow"||!r()||(s.cursor.x=q.clientX/innerWidth,s.cursor.y=q.clientY/innerHeight)}let G=mn("view");G.addEventListener("mousedown",q=>{!r()||!p||V||q.sourceCapabilities?.firesTouchEvents||q.button!==0&&q.button!==2||(q.preventDefault(),z(q),q.button===2&&p==="bow"?!M&&!b&&(b=!0,qn("nock")):q.button===0&&ie())}),addEventListener("mouseup",q=>{q.button===2&&r()&&p==="bow"&&b&&Y()}),G.addEventListener("pointerdown",q=>{!r()||!p||q.pointerType==="mouse"||(q.preventDefault(),p==="bow"&&C===null&&(C=q.pointerId,G.setPointerCapture(C),z(q)))}),G.addEventListener("pointermove",q=>{(q.pointerType==="mouse"||C===q.pointerId)&&z(q)}),G.addEventListener("lostpointercapture",q=>{q.pointerId===C&&(C=null)});function se(q){q==="KeyX"&&Z("bow"),q==="KeyE"&&Z("staff"),q==="KeyF"&&ie()}function ae(q,Ee,L,De){let ge=p==="bow";c.hidden=!Ee;let ve=Math.max(.72,Math.min(1.6,innerWidth/1200,innerHeight/675)),he=(k,J,te)=>k+(J-k)*(1-Math.exp(-te*q));R=Math.max(0,R-5.3*q),x=Math.max(0,x-q),E=Math.max(0,E-q/1.25),y&&e.staffDraw>=.99&&r()&&q>0&&(y=!1,E=1,S=!0,qn("clear"),a("Clear Skies"),U()),T=he(T,p?1:0,16),N=he(N,ge?1:0,14);let Fe=V?de(performance.now()):0;A=he(A,ge&&(b||M&&m>1)?1:Fe,16),w=he(w,m>1?14+12*(m-1):0,31);let xe=M&&ge&&e.bowDraw>=.99&&x<=0&&q>0&&r();xe&&(M=!1,R=1,x=.21+.032*m,qn("loose",m)),Ee&&(F.set(1,0,0).applyQuaternion(t.quaternion),t.position.addScaledVector(F,-N*(t.aspect<.85?.57:.84)),t.fov*=1-.105*A),t.updateProjectionMatrix(),t.updateMatrixWorld();let Le=m>1?(15+w)*ve:0,Ke=(Le+12)/innerWidth,Oe=(Le+14)/innerHeight,I=(Le+26)/innerHeight;s.cursor.x=au(s.cursor.x,Ke,1-Ke),s.cursor.y=au(s.cursor.y,Oe,1-I),s.aim.set(s.cursor.x*2-1,1-s.cursor.y*2,.5).unproject(t).sub(t.position).normalize();let _=xe||b||M?1:.24*(1-R)+.76*Fe;return Object.assign(s,{weapon:p,count:m,fire:xe,pull:_,kick:xe?0:R,cast:E,practice:L,unit:ve,radius:Le,hit:Math.max(0,s.hit-q*3.8),cloudAmount:S?_t.smoothstep(E,0,1):1}),l.hidden=!Ee||!ge||!De,1-T}function re(q){if(o.update(q,t,s,n),s.hit===1&&q>0&&qn("star"),s.fire&&(m=1,w=0),!l.hidden){let{unit:De,cursor:ge,hit:ve}=s,he=m>1?s.radius:0;l.style.left=100*ge.x+"%",l.style.top=100*ge.y+"%",l.style.setProperty("--u",De),l.classList.toggle("hit",ve>.1),u.hidden=m>2,h.hidden=m===1,h.style.width=h.style.height=2*he+"px",g.hidden||(g.style.top=he+19+"px")}mn("addArrow").disabled=m>=5;let Ee=s.practice?"   \u2726 "+s.stars:"",L=p==="bow"?m+" / 5"+Ee+(bl()?"":b?"    Click +1   \xB7   Release RMB to fire":"    Click to shoot   \xB7   Hold RMB for volley"):S?"Skies clear":bl()?"Clear skies":"Click or F   \xB7   Clear skies";D!==L&&(D=L,d.textContent=L)}return $(),{before:ae,after:re,reset:$,cancel:H,key:se,get armed(){return!!p},get bow(){return p==="bow"}}}var ce=i=>document.getElementById(i),On,hu=7,Yn=ce("view"),Jn=ce("sheet"),gn=new Set,Rl=Array.from({length:10},(i,e)=>al(e+1)),us=ce("result"),Ml=Math.PI/180,la=_t.clamp,Qr=i=>la(i,-1,1),Lt=new O,lu=new O,Yr=new Ss,Zt=new zt(52,1,.11,26e3),Et={race:!0,time:0,speed:0,pitch:0,bank:0,_:0,boost:0},Ve,_p,gu,cs,ci,Fi,Rt,Zr,ut=!1,Zn=!1,uu=!0,dt=7,Tp=0,Nn=0,hi=!1,ui=!1,Sl=!1,Oi=0,zi=0,Ws=0,$r=0,Xs=0,qs=0,hs=!1,Ys=0,fi=!0,li=!1,fu=0,Ui=0,_l=0,du=0,Hs=0,Js=0,Sp=0,na=1,ta=0,Jr=0,vu="kestrel.graphics.v1",vn=!0;try{vn=localStorage.getItem(vu)!=="standard"}catch{}new URLSearchParams(location.search).get("graphics")==="standard"&&(vn=!1);var ls=!1,ia=!0,sa=!1,ra=!1,Ni=!1,oa=!1,pu=-1,jr=!1,Zs=[{id:"open",name:"Open run",hint:"Reach the gold light by any route.",rule:"The gold light marks the finish. Bank left and right to carve, or hold a turn to circle back."},{id:"rings",name:"Time trial",hint:"Race through all ten rings.",rule:"Fly through all ten rings. Each miss adds three seconds."},{id:"free",name:"Free flight",hint:"Explore and shoot stars without a timer.",rule:"Explore without rings. Fly below four metres to build a low run."},{id:"endless",name:"Endless",hint:"Roam the Highlands in any direction.",rule:"Follow the mountain valleys as far as you like. No gates, timer or finish line."}],ny=new URLSearchParams(location.search).get("mode"),jt=Zs.find(i=>i.id===ny)||Zs[0],Tl=()=>jt.id==="free"||jt.id==="endless",Ap=()=>Zs[(Zs.indexOf(jt)+1)%Zs.length],wl=Array.from({length:10},()=>ce("splits").appendChild(document.createElement("i"))),js=()=>ut&&!Jn.open&&!us.open,aa=i=>String(i).padStart(2,"0");function Al(i){let e=Math.max(0,Math.round(100*i));return aa(Math.floor(e/6e3))+":"+aa(Math.floor(e/100)%60)+"."+aa(e%100)}var Ep=()=>(Ve.journey?"kestrel.open.v1.":"kestrel.races.v1.")+dt+"."+Ys;function wp(){let i=!oa&&(!Ui||Ve.result<Ui);if(i){Ui=Ve.result;try{localStorage.setItem(Ep(),String(Ui))}catch{}}ce("resultCourse").textContent=Rl[dt-1]+"   /   "+(oa?"Demo run":Ve.journey?"Open run":"Finish"),ce("finish").textContent=Al(Ve.result),ce("detail").textContent=(Ve.journey?"Destination reached":Ve.hits+" of 10 rings   \xB7   +"+Ve.penalty+" s")+"   \xB7   "+Math.round(Ve.peak)+" km/h peak",ce("record").textContent=oa?"Demo times are excluded from your records.":i?"New personal best":"Best time  "+Al(Ui),Ks(),ss(!li,!1),us.showModal()}function xu(i=!1){us.close(),Rn(dt+Number(i)),ss(!li,!0),Yn.focus()}ce("retry").onclick=()=>xu();ce("another").onclick=()=>xu(!0);ce("back").onclick=()=>{us.close(),Pp()};us.oncancel=i=>{i.preventDefault(),ce("back").click()};function Fn(i){clearTimeout(fu),ce("toast").textContent=i,ce("toast").classList.add("visible"),fu=setTimeout(()=>ce("toast").classList.remove("visible"),1850)}function Ks(){On?.cancel(),gn.clear(),Oi=zi=Xs=qs=0,ui=!1,ce("stick").firstElementChild.style.transform=""}function El(){if(!cs)return;let i=innerWidth,e=innerHeight;Zt.aspect=i/e;let t=matchMedia("(pointer:coarse)").matches,n=vn?t?235e4:33e5:175e4,s=vn?la(devicePixelRatio||1,1.2,2.5):Math.min(devicePixelRatio||1,1.65),r=cs.capabilities.maxTextureSize/Math.max(i,e);cs.setPixelRatio(Math.min(s,Math.sqrt(n/(i*e)),r)*na),cs.setSize(i,e,!1)}var iy={stopping:"BRAKING",hover:"HOVER",landing:"LANDING",landed:"LANDED",takeoff:"LIFTING"};function ca(){ce("hud").hidden=!ut||!fi,ce("timing").hidden=!ut||!fi||jt.id!=="rings",ce("hudRoute").textContent=(dt===11?"Highlands":aa(dt)+"  "+Rl[dt-1])+"  /  "+(Ys?"Stock":"Tuned");let i=Ve.mode,e=i==="fly",t=i==="landed",n=i==="landing",s=i==="hover"&&Ve.water&&Lt.y-Nn<1.27;if(document.body.dataset.flight!==i){document.body.dataset.flight=i;let r=e||i==="takeoff";ce("airAction").textContent=ce("hover").textContent=r?"Hover":"Fly",ce("groundAction").textContent=ce("land").textContent=t?"Lift":n?"Cancel":"Land",ce("hover").classList.toggle("down",!r),ce("land").classList.toggle("down",n||t)}ce("assist").textContent=e?[Ni?"DEMO":"",hs?"BOOST":"",ls?"SHARP":"",Tl()?jt.name.toUpperCase():""].filter(Boolean).join("   "):s?"WATER HOVER":iy[i],ce("clock").textContent=Al(Ve.elapsed+Ve.penalty),ce("gateCount").textContent=Ve.hits+" / 10",ce("penalty").textContent="+"+Ve.penalty+" s",ce("speed").textContent=Math.round(Rt.O()*3.6),ce("alt").textContent=Math.max(0,Lt.y-Nn).toFixed(1)+" m AGL",ce("run").textContent=e?Tl()?"Low run  "+Math.floor(_l)+" m":Ui?"Best  "+Al(Ui):jt.name:t?"Lift to turn":s?"A / D turn \xB7 S rise":n?"A / D turn":"A / D turn \xB7 W / S height"}function di(){ce("profile").textContent="Flight \xB7 "+(Ys?"Stock":"Tuned"),document.body.dataset.ui=fi?"full":"minimal",ce("readout").textContent="Interface \xB7 "+(fi?"Full":"Minimal");let i=fi?"Hide interface":"Show interface";ce("minimal").setAttribute("aria-label",i),ce("minimal").title=i+" (H)";let e="Graphics \xB7 "+(vn?"High":"Standard");ce("quality").textContent=ce("presetName").textContent=e,ce("preset").setAttribute("aria-label",e+", switch graphics quality"),ce("preset").disabled=ce("quality").disabled=!Zn,ce("light").textContent="Afterglow \xB7 "+(ia?"On":"Off"),ce("viewMode").textContent="View \xB7 "+(sa?"Wide":"Close"),ce("mode").textContent=jt.name;for(let t of document.querySelectorAll("#modes [data-flight]"))t.setAttribute("aria-pressed",String(t.dataset.flight===jt.id));ce("mode").title="Switch to "+Ap().name+" (G)",ce("objective").textContent=jt.hint,ce("rule").textContent=jt.rule;for(let[t,n]of[["boost",hs],["sharp",ls]])ce(t).classList.toggle("down",n),ce(t).setAttribute("aria-pressed",String(n));Zn&&ca()}function Rn(i){let e=jt.id==="endless";!e&&i!==11&&(hu=(i+9)%10+1),dt=e?11:hu,ce("courseNo").textContent=e?"Endless flight":"Course "+aa(dt)+"  /  10",ce("route").textContent=al(dt);for(let n of["prev","next","dots"])ce(n).style.visibility=e?"hidden":"";for(let[n,s]of[...ce("dots").children].entries())s.setAttribute("aria-current",String(n+1===dt));if(!Zn)return;Ks(),On.reset(),Ni=oa=hs=ls=!1,pu=-1,Ve=Ed(dt,jt.id==="open"),Fi.select(dt,vn,Ve.journey),ce("beacon").hidden=!0;let t=cl(dt);Tp=t.heading,Lt.set(t.x,t.y,t.z),Nn=Fi.ground(Lt.x,Lt.z),gu.reset(Lt,Nn),Rt.L(t.speed,t.pitch,Lt.y,Lt.y-Nn),Ws=$r=Oi=zi=_l=du=0,hi=ui=!1,uu=!0,Js=0;try{Ui=Number(localStorage.getItem(Ep()))||0}catch{Ui=0}for(let[n,s]of wl.entries())s.className=n===0?"now":"";ce("toast").classList.remove("visible"),di()}function Rp(i=!1){!Zn||ut||Jn.open||(Ks(),ut=!0,document.body.dataset.mode="playing",Rn(dt),hs=i,di(),ss(!li,!0),Yn.focus({preventScroll:!0}))}function ha(i=!1){if(Jn.open)return ua();ut&&ca(),Ks(),document.pointerLockElement&&document.exitPointerLock(),ce("sheetTitle").textContent=i?"Flight controls":"Paused",ce("subheading").textContent=ut?al(dt):"Kestrel Races",ce("resume").textContent=ut?"Resume":"Back",ce("menu").hidden=!ut,ce("toast").classList.remove("visible"),Jn.showModal(),ss(!li,!1)}function ua(){Jn.close(),Js=0,Ks(),ss(!li,ut),Yn.focus()}function Pp(){ut=!1,document.body.dataset.mode="home",ua(),Rn(dt)}function Cp(){Zn&&(Ys=1-Ys,Rt.N(Ys),Rn(dt),Fn(Ys?"Stock flight":"Tuned flight"))}function Ip(i){jt=i,ra=!1,Rn(hu),ut&&Fn(jt.name)}function Lp(){Ip(Ap())}ce("allModes").onclick=()=>ce("modes").showModal();ce("closeModes").onclick=()=>ce("modes").close();for(let i of document.querySelectorAll("#modes [data-flight]"))i.onclick=()=>{ce("modes").close(),Ip(Zs.find(e=>e.id===i.dataset.flight)),ce("fly").focus({preventScroll:!0})};function Dp(){ia=!ia,di(),Jn.open||Fn(ia?"Afterglow on":"Afterglow off"),jr=!0}function Up(){sa=!sa,di(),Jn.open||Fn(sa?"Wide view":"Close view"),jr=!0}function Kr(i){js()&&(Ni=hs=!1,Oi=zi=0,Ve.control=i,di())}function Np(){Ve.mode!=="fly"&&Kr("depart"),hs=!hs,di()}ce("hover").onclick=()=>Kr("hover");ce("land").onclick=()=>Kr("land");function Fp(){ls=!ls,di(),Fn(ls?"Sharp turns":"Standard turns")}ce("light").onclick=Dp;ce("viewMode").onclick=Up;ce("mode").onclick=Lp;ce("boost").onclick=Np;ce("sharp").onclick=Fp;function yu(){fi=!fi,clearTimeout(fu),ce("toast").classList.remove("visible"),di()}ce("minimal").onclick=i=>{yu(),i.detail&&ce("minimal").blur()};function sy(){if(!Zn)return;vn=!vn;let i=new URL(location.href);if(i.searchParams.has("graphics")){i.searchParams.delete("graphics");try{history.replaceState(null,"",i)}catch{}}try{localStorage.setItem(vu,vn?"high":"standard")}catch{}na=1,ta=Jr=Js=0,El(),Fi.select(dt,vn,Ve.journey),ci.setDetail(vn),jr=!0,di()}ce("quality").onclick=ce("preset").onclick=sy;for(let[i,e]of Rl.entries()){let t=document.createElement("button");t.ariaLabel=e,t.title=e+" ("+(i+1)%10+")",t.onclick=()=>Rn(i+1),ce("dots").append(t)}ce("fly").onclick=()=>Rp();ce("prev").onclick=()=>Rn(dt-1);ce("next").onclick=()=>Rn(dt+1);ce("guide").onclick=()=>ha(!0);ce("pause").onclick=()=>ha();ce("resume").onclick=ua;ce("menu").onclick=Pp;ce("profile").onclick=Cp;ce("readout").onclick=yu;ce("mute").onclick=()=>{li=!li,ce("mute").classList.toggle("muted",li),ce("mute").ariaLabel=li?"Enable sound":"Mute sound",ss(!li,js())};document.fullscreenEnabled||(ce("screen").hidden=!0);ce("screen").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{Fn("Full screen unavailable")}};Jn.oncancel=i=>{i.preventDefault(),ua()};var ry=["KeyK","KeyV","KeyG","KeyQ","KeyL","KeyT","KeyW","KeyS","KeyA","KeyD","KeyB","KeyZ","KeyP","KeyR","KeyM","KeyC","KeyH","ShiftLeft","ShiftRight","AltLeft","ControlLeft","Space","Enter","ArrowLeft","ArrowRight","ArrowDown","ArrowUp","Escape","F1","F2"];addEventListener("keydown",i=>{let e=i.code;if(!(i.metaKey||i.ctrlKey&&e!=="ControlLeft"||i.altKey&&e!=="AltLeft")&&Zn&&!ce("modes").open){if(us.open){e==="KeyR"&&(i.preventDefault(),xu());return}if(e==="KeyK"&&!i.repeat)return i.preventDefault(),Dp();if(Jn.open){(e==="KeyP"||e==="F1"||e==="Escape")&&(i.preventDefault(),i.repeat||ua());return}if(!(!ry.includes(e)&&!/^Digit[0-9]$/.test(e)&&!["KeyX","KeyE","KeyF"].includes(e))&&!((e==="Enter"||e==="Space")&&i.target.tagName==="BUTTON")&&(i.preventDefault(),!i.repeat)){if(e.startsWith("Digit"))return jt.id==="endless"&&(jt=Zs[2]),Rn(Number(e.slice(-1))||10);if(e==="F1")return ha(!0);if(e==="F2")return Cp();if(e==="KeyG")return Lp();if(e==="KeyV")return Up();if(!ut){(e==="Enter"||e==="Space"||e.startsWith("Shift"))&&Rp(e.startsWith("Shift")),(e==="ArrowLeft"||e==="ArrowRight")&&Rn(dt+(e==="ArrowLeft"?-1:1));return}switch(gn.add(e),e){case"KeyX":case"KeyE":case"KeyF":On.key(e);break;case"Escape":case"KeyP":ha();break;case"KeyR":Rn(dt);break;case"KeyH":yu();break;case"KeyB":Kr("hover");break;case"KeyZ":Kr("land");break;case"ShiftLeft":case"ShiftRight":Np();break;case"KeyQ":Fp();break;case"KeyL":ra=!ra,Fn(ra?[2,3,7,8].includes(dt)?"Slalom guide":"Guide on courses 2, 3, 7 and 8":"Guide off");break;case"KeyT":!Ni&&Ve.mode!=="fly"&&Kr("depart"),Ni=!Ni,oa||=Ni,Fn(Ni?"Demo pilot":"Manual flight");break;case"KeyC":On.bow||(hi=!hi,Fn(hi?"Orbit camera":"Chase camera"));break;case"KeyM":On.bow||(Sl=!Sl,Oi=zi=0,Fn(Sl?"Mouse steering on":"Mouse steering off"));break}}}});addEventListener("keyup",i=>gn.delete(i.code));addEventListener("blur",Ks);document.addEventListener("visibilitychange",()=>{document.hidden&&js()&&ha(),Js=0});Yn.oncontextmenu=i=>i.preventDefault();Yn.onpointerdown=i=>{!js()||On.bow||On.armed&&i.button===0||(i.button===2||i.pointerType==="touch"||i.button===0)&&(ui=!0,Yn.setPointerCapture(i.pointerId))};Yn.onlostpointercapture=()=>{ui=!1};Yn.onpointermove=i=>{!js()||On.bow||(hi||ui?(Ws+=i.movementX*.36,$r=la($r-i.movementY*.36,-55,55)):Sl&&(Oi=Qr(Oi+.02*i.movementX),zi=Qr(zi+.019*i.movementY)))};{let e=function(t){if(!i.hasPointerCapture(t.pointerId))return;let n=i.getBoundingClientRect();Xs=Qr((t.clientX-n.left-n.width/2)/40),qs=Qr((t.clientY-n.top-n.height/2)/40);let s=Math.max(1,Math.hypot(Xs,qs));i.firstElementChild.style.transform="translate("+36*Xs/s+"px,"+36*qs/s+"px)"},i=ce("stick");i.onpointerdown=t=>{t.preventDefault(),i.setPointerCapture(t.pointerId),i.classList.add("down"),e(t)},i.onpointermove=e,i.onlostpointercapture=()=>{i.classList.remove("down"),Xs=qs=0,i.firstElementChild.style.transform=""}}function oy(i){On.bow&&(hi=ui=!1,Oi=zi=Ws=$r=0);let e=Ve.mode!=="fly",t=e&&Math.abs(Xs)<.23?0:Xs,n=e&&Math.abs(qs)<.23?0:qs,s=Qr(t+Oi+Number(gn.has("KeyD")||gn.has("ArrowRight"))-Number(gn.has("KeyA")||gn.has("ArrowLeft"))),r=Qr(n+zi+Number(gn.has("KeyS")||gn.has("Space")||gn.has("ArrowDown"))-Number(gn.has("KeyW")||gn.has("ControlLeft")||gn.has("ArrowUp")));Oi*=Math.exp(-i*5),zi*=Math.exp(-i*5);let a=Ve.next;Nn=Rd(Ve,Rt,Lt,i,s,r,hs,gn.has("AltLeft"),ls,Ni),Ve.journey&&Ve.finished?(qn("pass"),ca(),wp()):a!==Ve.next&&jt.id==="rings"&&(wl[a].className=Ve.v?"hit":"miss",wl[Ve.next]&&(wl[Ve.next].className="now"),qn(Ve.v?"pass":"miss"),Ve.v||Fn("Missed ring   +3 s"),Ve.finished&&(ca(),wp())),Lt.y-Nn<4&&Rt.O()>26?(_l+=Math.hypot(Rt.r(),Rt.s(),Rt.t()),du=1.15):(du-=i)<0&&(_l=0),!hi&&!ui&&(Ws=((Ws+540)%360+360)%360-180,Ws*=Math.exp(-6*i),$r*=Math.exp(-6*i)),(Sp-=i)<=0&&(Sp=.065,ca(),ep(Rt.O(),Lt.y,Nn,Rt.E(),dt))}var as=ce("beacon"),Gs=new O;function ay(i){if(!i){as.hidden=!0;return}let e=Lt.distanceTo(Ve.goal),t=1-_t.smoothstep(e,180,425),n=Ve.time%5.6,s=_t.smoothstep(n,0,.4)*(1-_t.smoothstep(n,1.35,2.15)),r=Math.max(t,s);if(as.hidden=r<.01,as.hidden)return;Zt.updateMatrixWorld(),Gs.copy(Ve.goal).applyMatrix4(Zt.matrixWorldInverse);let a=Gs.z>=0;Gs.z=Math.min(-.1,Gs.z),Gs.applyMatrix4(Zt.projectionMatrix);let o=Gs.x,l=-Gs.y;a&&(o=o<0?-1:1,l=0);let c=Math.max(Math.abs(o)/.9,Math.abs(l)/.62),d=c>1,h=d?Math.atan2(l*innerHeight,o*innerWidth):0;d&&(o/=c,l/=c),as.classList.toggle("outside",d),as.style.left=50+50*o+"%",as.style.top=50+50*l+"%",as.style.opacity=r*(.8+.2*t),as.style.transform="translate(-50%,-50%) rotate("+h+"rad) scale("+(1+.42*t)+")"}function mu(i){Hs+=i,js()&&oy(i);let e=Tp+Rt.x(),t=Zt.aspect<.8&&innerHeight>540,n=Zt.position;if(ut)Zt.view?.enabled&&Zt.clearViewOffset(),Pd(Ve,Rt,Lt,i,Zt,Ws,$r,hi||ui,sa);else{let c=t,d=Zt.aspect;n.set(0,1.07+.04*Math.cos(Hs*.5),c?Math.max(4.7,3.35/d):4.45),lu.set(0,.58,0),n.add(Lt),lu.add(Lt),Zt.lookAt(lu),Zt.fov=c?54:Math.max(35,64/d),Zt.setViewOffset(innerWidth,innerHeight,-innerWidth*(c?.105:.195),c?innerHeight*.23:0,innerWidth,innerHeight)}let s=On.before(i,ut,Tl()&&ut,fi);Et.course=dt,Et.sharp=ls,Et.speed=ut?Rt.O():26,Et.pitch=ut?Rt.A():4,Et.time=Hs,Et.m=Nn,Et.skim=ut?Ve.T:0,Et.D=ut?Ve.reach*s:0,Et.bank=ut?Rt.d():-9+3*Math.sin(.7*Hs),Et._=ut?Rt.S():0,Et.boost=ut?Rt.C():0,Et.hoverPose=ut?Ve.float:0,Et.landingPose=ut?Ve.grounded:0,Et.ground=Fi.ground,Et.vertical=ut&&i>0?Rt.s()/i:0,ci.object.position.copy(Lt);let r=Rt.f()+.028*Et.hoverPose*Math.sin(2.1*Ve.time);ci.object.position.y+=ut?r*(1-Et.landingPose)-Ve.drop*s:.35+.06*Math.sin(1.5*Hs),ci.object.rotation.set(Ml*(Et.pitch-Ve.tip*s),-Ml*(e+(ut?0:57+5*Math.cos(.28*Hs))),-Ml*Et.bank*(1-.38*Ve.reach*s),"YXZ"),ci.update(uu?.2:i,Et),uu=!1,On.after(i);let a=ut?Ve.time:Hs;Ve.cloudAmount=Et.cloudAmount,Fi.update(i,Lt,e,a,Ve.cloudAmount),gu.update(Ve,Zt,Lt,Nn,e,i,ci,ut,Tl(),ra&&!hi&&!ui&&fi&&dt!==11),ay(ut&&Ve.journey&&!Ve.finished&&fi&&!hi&&!ui);let o=dt===10&&Ve.cloudAmount===1&&!Et.cast?Jo(a):null;o&&ut&&o.event>=0&&o.event!==pu&&o.age>.25&&(pu=o.event,qn("storm"));let l=Lt.y-Nn;Zr.visible=l<11,Zr.position.set(Lt.x,Nn+.052,Lt.z),Zr.material.opacity=.34*Math.max(0,1-l/11),Zr.rotation.y=-Ml*e,Fi.reflect(Zt),_p(Yr,Zt,dt===11?8:dt,ia,Lt.y,o?.light||0,vn,Fi.U)}function Op(i){if(Zn){if(!Jn.open&&!us.open&&!document.hidden){let e=Js?(i-Js)*.001:.0167;if(Js=i,mu(la(e,.001,.08)),jr=!1,e<.8&&e>0&&(ta+=e,Jr++,Jr===50)){let t=la(na+(ta/Jr>.024?-.12:ta/Jr<.0175?.07:0),.58,1);t!==na&&(na=t,El()),ta=Jr=0}}else jr&&!document.hidden&&(mu(0),jr=!1);requestAnimationFrame(Op)}}function zp(i){Zn=!1,ce("load").textContent="Unable to fly",ce("fly").disabled=!0,ce("problem").textContent=i,ce("problem").hidden=!1}async function cy(){let i=Number(new URLSearchParams(location.search).get("course"));Rn(Number.isInteger(i)&&i>=1&&i<=Rl.length?i:7);let e=Yn.getContext("webgl2",{antialias:!0,alpha:!1,powerPreference:"high-performance"});if(!e)throw Error("This device needs WebGL 2. Enable graphics acceleration or try another browser.");cs=new il({canvas:Yn,context:e,antialias:!0,alpha:!1}),El(),addEventListener("resize",El),Yn.addEventListener("webglcontextlost",o=>{o.preventDefault();let l=vn;if(l)try{localStorage.setItem(vu,"standard")}catch{}Zn=!1,ut=!1,Jn.close(),us.close(),Ks(),document.body.dataset.mode="home",ss(!1,!1),ce("preset").disabled=ce("quality").disabled=!0,zp(l?"Graphics interrupted. Reload to try Standard graphics.":"Graphics interrupted. Reload to fly again.")});let t=fetch("./flight.wasm?v=bbbbe810234445").then(async o=>{if(!o.ok)throw Error("Flight engine failed to load.");return WebAssembly.instantiate(await o.arrayBuffer(),{})}),n=await Promise.all([t,Sd(),tu]);Rt=n[0].instance.exports,ci=n[1],Yr.add(ci.object),_d(Rt),ce("load").textContent="Preparing course\u2026",ci.setDetail(vn),Fi=Wd(Yr,cs),On=Mp(Yr,ci,Zt,Fi,Et,js,Fn),_p=Qd(cs,Rt),gu=Kd(Yr,Rt,cs);let s=document.createElement("canvas");s.width=s.height=96;let r=s.getContext("2d"),a=r.createRadialGradient(48,48,0,48,48,48);a.addColorStop(0,"black"),a.addColorStop(1,"transparent"),r.fillStyle=a,r.fillRect(0,0,96,96),Zr=new $e(new dn(2.2,4.2).rotateX(-Math.PI/2),new Xt({map:new To(s),transparent:!0,depthWrite:!1,color:789016})),Yr.add(Zr),Zn=!0,Rn(dt),di(),mu(.016),ce("load").textContent="Take flight",ce("fly").disabled=!1,requestAnimationFrame(Op)}cy().catch(i=>{console.error(i),zp(i.message||"Reload to try again.")});
