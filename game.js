var qu=0,nh=1,Yu=2;var ih=1,Ju=2,$n=3,bi=0,Wt=1,mt=2,wi=0,ms=1,Ts=2,sh=3,rh=4,Zu=5,Vi=100,ju=101,Ku=102,Qu=103,$u=104,ef=200,tf=201,nf=202,sf=203,Ea=204,Ra=205,rf=206,of=207,af=208,cf=209,lf=210,hf=211,uf=212,ff=213,df=214,Qa=0,$a=1,ec=2,gs=3,tc=4,nc=5,ic=6,sc=7,rc=0,pf=1,mf=2,_i=0,gf=1,vf=2,xf=3,yf=4,bf=5,Mf=6,Sf=7;var oh=300,As=301,Es=302,oc=303,ac=304,Ro=306,cr=1e3,ki=1001,Pa=1002,cn=1003,wf=1004;var Po=1005;var nn=1006,cc=1007;var qi=1008,ah=1008,bn=1009,ch=1010,lh=1011,Sr=1012,lc=1013,Yi=1014,Mn=1015,Ji=1016,hc=1017,uc=1018,wr=1020,hh=35902,uh=35899,fh=1021,dh=1022,fn=1023,lr=1026,_r=1027,Tr=1028,fc=1029,ph=1030,dc=1031;var pc=1033,Co=33776,Io=33777,Lo=33778,Do=33779,mc=35840,gc=35841,vc=35842,xc=35843,yc=36196,bc=37492,Mc=37496,Sc=37808,wc=37809,_c=37810,Tc=37811,Ac=37812,Ec=37813,Rc=37814,Pc=37815,Cc=37816,Ic=37817,Lc=37818,Dc=37819,Uc=37820,Nc=37821,Fc=36492,Oc=36494,zc=36495,Bc=36283,kc=36284,Vc=36285,Hc=36286;var so=2300,Ca=2301,Ta=2302,Jl=2400,Zl=2401,jl=2402;var _f=3200,Tf=3201;var Gc=0,Af=1,Ti="",tn="srgb",vs="srgb-linear",ro="linear",pt="srgb";var ps=7680;var Kl=519,Ef=512,Rf=513,Pf=514,mh=515,Cf=516,If=517,Lf=518,Df=519,Ia=35044,Sn=35048;var gh="300 es",zn=2e3,oo=2001;var Mi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Zt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Mu=1234567,no=Math.PI/180,hr=180/Math.PI;function xi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Zt[i&255]+Zt[i>>8&255]+Zt[i>>16&255]+Zt[i>>24&255]+"-"+Zt[e&255]+Zt[e>>8&255]+"-"+Zt[e>>16&15|64]+Zt[e>>24&255]+"-"+Zt[t&63|128]+Zt[t>>8&255]+"-"+Zt[t>>16&255]+Zt[t>>24&255]+Zt[n&255]+Zt[n>>8&255]+Zt[n>>16&255]+Zt[n>>24&255]).toLowerCase()}function nt(i,e,t){return Math.max(e,Math.min(t,i))}function vh(i,e){return(i%e+e)%e}function Yp(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Jp(i,e,t){return i!==e?(t-i)/(e-i):0}function io(i,e,t){return(1-t)*i+t*e}function Zp(i,e,t,n){return io(i,e,1-Math.exp(-t*n))}function jp(i,e=1){return e-Math.abs(vh(i,e*2)-e)}function Kp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Qp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function $p(i,e){return i+Math.floor(Math.random()*(e-i+1))}function em(i,e){return i+Math.random()*(e-i)}function tm(i){return i*(.5-Math.random())}function nm(i){i!==void 0&&(Mu=i);let e=Mu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function im(i){return i*no}function sm(i){return i*hr}function rm(i){return(i&i-1)===0&&i!==0}function om(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function am(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function cm(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),f=o((e+n)/2),h=r((e-n)/2),u=o((e-n)/2),d=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*f,l*h,l*u,a*c);break;case"YZY":i.set(l*u,a*f,l*h,a*c);break;case"ZXZ":i.set(l*h,l*u,a*f,a*c);break;case"XZX":i.set(a*f,l*g,l*d,a*c);break;case"YXY":i.set(l*d,a*f,l*g,a*c);break;case"ZYZ":i.set(l*g,l*d,a*f,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function On(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function dt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var _t={DEG2RAD:no,RAD2DEG:hr,generateUUID:xi,clamp:nt,euclideanModulo:vh,mapLinear:Yp,inverseLerp:Jp,lerp:io,damp:Zp,pingpong:jp,smoothstep:Kp,smootherstep:Qp,randInt:$p,randFloat:em,randFloatSpread:tm,seededRandom:nm,degToRad:im,radToDeg:sm,isPowerOfTwo:rm,ceilPowerOfTwo:om,floorPowerOfTwo:am,setQuaternionFromProperEuler:cm,normalize:dt,denormalize:On},Ye=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},It=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],f=n[s+2],h=n[s+3],u=r[o+0],d=r[o+1],g=r[o+2],v=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=f,e[t+3]=h;return}if(a===1){e[t+0]=u,e[t+1]=d,e[t+2]=g,e[t+3]=v;return}if(h!==v||l!==u||c!==d||f!==g){let m=1-a,p=l*u+c*d+f*g+h*v,y=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){let T=Math.sqrt(M),w=Math.atan2(T,p*y);m=Math.sin(m*w)/T,a=Math.sin(a*w)/T}let x=a*y;if(l=l*m+u*x,c=c*m+d*x,f=f*m+g*x,h=h*m+v*x,m===1-a){let T=1/Math.sqrt(l*l+c*c+f*f+h*h);l*=T,c*=T,f*=T,h*=T}}e[t]=l,e[t+1]=c,e[t+2]=f,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],f=n[s+3],h=r[o],u=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+f*h+l*d-c*u,e[t+1]=l*g+f*u+c*h-a*d,e[t+2]=c*g+f*d+a*u-l*h,e[t+3]=f*g-a*h-l*u-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),f=a(s/2),h=a(r/2),u=l(n/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=u*f*h+c*d*g,this._y=c*d*h-u*f*g,this._z=c*f*g+u*d*h,this._w=c*f*h-u*d*g;break;case"YXZ":this._x=u*f*h+c*d*g,this._y=c*d*h-u*f*g,this._z=c*f*g-u*d*h,this._w=c*f*h+u*d*g;break;case"ZXY":this._x=u*f*h-c*d*g,this._y=c*d*h+u*f*g,this._z=c*f*g+u*d*h,this._w=c*f*h-u*d*g;break;case"ZYX":this._x=u*f*h-c*d*g,this._y=c*d*h+u*f*g,this._z=c*f*g-u*d*h,this._w=c*f*h+u*d*g;break;case"YZX":this._x=u*f*h+c*d*g,this._y=c*d*h+u*f*g,this._z=c*f*g-u*d*h,this._w=c*f*h-u*d*g;break;case"XZY":this._x=u*f*h-c*d*g,this._y=c*d*h-u*f*g,this._z=c*f*g+u*d*h,this._w=c*f*h+u*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],f=t[6],h=t[10],u=n+a+h;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(f-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(f-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+f)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(nt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,f=t._w;return this._x=n*f+o*a+s*c-r*l,this._y=s*f+o*l+r*a-n*c,this._z=r*f+o*c+n*l-s*a,this._w=o*f-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),f=Math.atan2(c,a),h=Math.sin((1-t)*f)/c,u=Math.sin(t*f)/c;return this._w=o*h+this._w*u,this._x=n*h+this._x*u,this._y=s*h+this._y*u,this._z=r*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Su.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Su.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),f=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+l*c+o*h-a*f,this.y=n+l*f+a*c-r*h,this.z=s+l*h+r*f-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return _l.copy(this).projectOnVector(e),this.sub(_l)}reflect(e){return this.sub(_l.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},_l=new F,Su=new It,Je=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let f=this.elements;return f[0]=e,f[1]=s,f[2]=a,f[3]=t,f[4]=r,f[5]=l,f[6]=n,f[7]=o,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],f=n[4],h=n[7],u=n[2],d=n[5],g=n[8],v=s[0],m=s[3],p=s[6],y=s[1],M=s[4],x=s[7],T=s[2],w=s[5],A=s[8];return r[0]=o*v+a*y+l*T,r[3]=o*m+a*M+l*w,r[6]=o*p+a*x+l*A,r[1]=c*v+f*y+h*T,r[4]=c*m+f*M+h*w,r[7]=c*p+f*x+h*A,r[2]=u*v+d*y+g*T,r[5]=u*m+d*M+g*w,r[8]=u*p+d*x+g*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8];return t*o*f-t*a*c-n*r*f+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8],h=f*o-a*c,u=a*l-f*r,d=c*r-o*l,g=t*h+n*u+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=h*v,e[1]=(s*c-f*n)*v,e[2]=(a*n-s*o)*v,e[3]=u*v,e[4]=(f*t-s*l)*v,e[5]=(s*r-a*t)*v,e[6]=d*v,e[7]=(n*l-c*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Tl.makeScale(e,t)),this}rotate(e){return this.premultiply(Tl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Tl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Tl=new Je;function xh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ur(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Uf(){let i=ur("canvas");return i.style.display="block",i}var wu={};function fr(i){i in wu||(wu[i]=!0,console.warn(i))}function Nf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var _u=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Tu=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function lm(){let i={enabled:!0,workingColorSpace:vs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===pt&&(s.r=yi(s.r),s.g=yi(s.g),s.b=yi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===pt&&(s.r=ar(s.r),s.g=ar(s.g),s.b=ar(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ti?ro:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return fr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return fr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[vs]:{primaries:e,whitePoint:n,transfer:ro,toXYZ:_u,fromXYZ:Tu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:tn},outputColorSpaceConfig:{drawingBufferColorSpace:tn}},[tn]:{primaries:e,whitePoint:n,transfer:pt,toXYZ:_u,fromXYZ:Tu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:tn}}}),i}var ct=lm();function yi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ar(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ys,La=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ys===void 0&&(Ys=ur("canvas")),Ys.width=e.width,Ys.height=e.height;let s=Ys.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ys}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ur("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=yi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(yi(t[n]/255)*255):t[n]=yi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},hm=0,dr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:hm++}),this.uuid=xi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Al(s[o].image)):r.push(Al(s[o]))}else r=Al(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Al(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?La.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var um=0,El=new F,Kt=class i extends Mi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ki,s=ki,r=nn,o=qi,a=fn,l=bn,c=i.DEFAULT_ANISOTROPY,f=Ti){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:um++}),this.uuid=xi(),this.name="",this.source=new dr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ye(0,0),this.repeat=new Ye(1,1),this.center=new Ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(El).x}get height(){return this.source.getSize(El).y}get depth(){return this.source.getSize(El).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==oh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case cr:e.x=e.x-Math.floor(e.x);break;case ki:e.x=e.x<0?0:1;break;case Pa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case cr:e.y=e.y-Math.floor(e.y);break;case ki:e.y=e.y<0?0:1;break;case Pa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Kt.DEFAULT_IMAGE=null;Kt.DEFAULT_MAPPING=oh;Kt.DEFAULT_ANISOTROPY=1;var tt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],f=l[4],h=l[8],u=l[1],d=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(f-u)<.01&&Math.abs(h-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(f+u)<.1&&Math.abs(h+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,x=(d+1)/2,T=(p+1)/2,w=(f+u)/4,A=(h+v)/4,E=(g+m)/4;return M>x&&M>T?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=w/n,r=A/n):x>T?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=w/s,r=E/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=A/r,s=E/r),this.set(n,s,r,t),this}let y=Math.sqrt((m-g)*(m-g)+(h-v)*(h-v)+(u-f)*(u-f));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(h-v)/y,this.z=(u-f)/y,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this.w=nt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this.w=nt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Da=class extends Mi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:nn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new tt(0,0,e,t),this.scissorTest=!1,this.viewport=new tt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new Kt(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:nn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new dr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ln=class extends Da{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ao=class extends Kt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ua=class extends Kt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Jn=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Un.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Un.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Un.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Un):Un.fromBufferAttribute(r,o),Un.applyMatrix4(e.matrixWorld),this.expandByPoint(Un);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),sa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),sa.copy(n.boundingBox)),sa.applyMatrix4(e.matrixWorld),this.union(sa)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Un),Un.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Zr),ra.subVectors(this.max,Zr),Js.subVectors(e.a,Zr),Zs.subVectors(e.b,Zr),js.subVectors(e.c,Zr),Di.subVectors(Zs,Js),Ui.subVectors(js,Zs),hs.subVectors(Js,js);let t=[0,-Di.z,Di.y,0,-Ui.z,Ui.y,0,-hs.z,hs.y,Di.z,0,-Di.x,Ui.z,0,-Ui.x,hs.z,0,-hs.x,-Di.y,Di.x,0,-Ui.y,Ui.x,0,-hs.y,hs.x,0];return!Rl(t,Js,Zs,js,ra)||(t=[1,0,0,0,1,0,0,0,1],!Rl(t,Js,Zs,js,ra))?!1:(oa.crossVectors(Di,Ui),t=[oa.x,oa.y,oa.z],Rl(t,Js,Zs,js,ra))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Un).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Un).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(di),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},di=[new F,new F,new F,new F,new F,new F,new F,new F],Un=new F,sa=new Jn,Js=new F,Zs=new F,js=new F,Di=new F,Ui=new F,hs=new F,Zr=new F,ra=new F,oa=new F,us=new F;function Rl(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){us.fromArray(i,r);let a=s.x*Math.abs(us.x)+s.y*Math.abs(us.y)+s.z*Math.abs(us.z),l=e.dot(us),c=t.dot(us),f=n.dot(us);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>a)return!1}return!0}var fm=new Jn,jr=new F,Pl=new F,Bn=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):fm.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;jr.subVectors(e,this.center);let t=jr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(jr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Pl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(jr.copy(e.center).add(Pl)),this.expandByPoint(jr.copy(e.center).sub(Pl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},pi=new F,Cl=new F,aa=new F,Ni=new F,Il=new F,ca=new F,Ll=new F,co=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,pi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=pi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(pi.copy(this.origin).addScaledVector(this.direction,t),pi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Cl.copy(e).add(t).multiplyScalar(.5),aa.copy(t).sub(e).normalize(),Ni.copy(this.origin).sub(Cl);let r=e.distanceTo(t)*.5,o=-this.direction.dot(aa),a=Ni.dot(this.direction),l=-Ni.dot(aa),c=Ni.lengthSq(),f=Math.abs(1-o*o),h,u,d,g;if(f>0)if(h=o*l-a,u=o*a-l,g=r*f,h>=0)if(u>=-g)if(u<=g){let v=1/f;h*=v,u*=v,d=h*(h+o*u+2*a)+u*(o*h+u+2*l)+c}else u=r,h=Math.max(0,-(o*u+a)),d=-h*h+u*(u+2*l)+c;else u=-r,h=Math.max(0,-(o*u+a)),d=-h*h+u*(u+2*l)+c;else u<=-g?(h=Math.max(0,-(-o*r+a)),u=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+u*(u+2*l)+c):u<=g?(h=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(h=Math.max(0,-(o*r+a)),u=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+u*(u+2*l)+c);else u=o>0?-r:r,h=Math.max(0,-(o*u+a)),d=-h*h+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Cl).addScaledVector(aa,u),d}intersectSphere(e,t){pi.subVectors(e.center,this.origin);let n=pi.dot(this.direction),s=pi.dot(pi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,f=1/this.direction.y,h=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),f>=0?(r=(e.min.y-u.y)*f,o=(e.max.y-u.y)*f):(r=(e.max.y-u.y)*f,o=(e.min.y-u.y)*f),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-u.z)*h,l=(e.max.z-u.z)*h):(a=(e.max.z-u.z)*h,l=(e.min.z-u.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,pi)!==null}intersectTriangle(e,t,n,s,r){Il.subVectors(t,e),ca.subVectors(n,e),Ll.crossVectors(Il,ca);let o=this.direction.dot(Ll),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ni.subVectors(this.origin,e);let l=a*this.direction.dot(ca.crossVectors(Ni,ca));if(l<0)return null;let c=a*this.direction.dot(Il.cross(Ni));if(c<0||l+c>o)return null;let f=-a*Ni.dot(Ll);return f<0?null:this.at(f/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ot=class i{constructor(e,t,n,s,r,o,a,l,c,f,h,u,d,g,v,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,f,h,u,d,g,v,m)}set(e,t,n,s,r,o,a,l,c,f,h,u,d,g,v,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=f,p[10]=h,p[14]=u,p[3]=d,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Ks.setFromMatrixColumn(e,0).length(),r=1/Ks.setFromMatrixColumn(e,1).length(),o=1/Ks.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),f=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let u=o*f,d=o*h,g=a*f,v=a*h;t[0]=l*f,t[4]=-l*h,t[8]=c,t[1]=d+g*c,t[5]=u-v*c,t[9]=-a*l,t[2]=v-u*c,t[6]=g+d*c,t[10]=o*l}else if(e.order==="YXZ"){let u=l*f,d=l*h,g=c*f,v=c*h;t[0]=u+v*a,t[4]=g*a-d,t[8]=o*c,t[1]=o*h,t[5]=o*f,t[9]=-a,t[2]=d*a-g,t[6]=v+u*a,t[10]=o*l}else if(e.order==="ZXY"){let u=l*f,d=l*h,g=c*f,v=c*h;t[0]=u-v*a,t[4]=-o*h,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*f,t[9]=v-u*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let u=o*f,d=o*h,g=a*f,v=a*h;t[0]=l*f,t[4]=g*c-d,t[8]=u*c+v,t[1]=l*h,t[5]=v*c+u,t[9]=d*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let u=o*l,d=o*c,g=a*l,v=a*c;t[0]=l*f,t[4]=v-u*h,t[8]=g*h+d,t[1]=h,t[5]=o*f,t[9]=-a*f,t[2]=-c*f,t[6]=d*h+g,t[10]=u-v*h}else if(e.order==="XZY"){let u=o*l,d=o*c,g=a*l,v=a*c;t[0]=l*f,t[4]=-h,t[8]=c*f,t[1]=u*h+v,t[5]=o*f,t[9]=d*h-g,t[2]=g*h-d,t[6]=a*f,t[10]=v*h+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(dm,e,pm)}lookAt(e,t,n){let s=this.elements;return vn.subVectors(e,t),vn.lengthSq()===0&&(vn.z=1),vn.normalize(),Fi.crossVectors(n,vn),Fi.lengthSq()===0&&(Math.abs(n.z)===1?vn.x+=1e-4:vn.z+=1e-4,vn.normalize(),Fi.crossVectors(n,vn)),Fi.normalize(),la.crossVectors(vn,Fi),s[0]=Fi.x,s[4]=la.x,s[8]=vn.x,s[1]=Fi.y,s[5]=la.y,s[9]=vn.y,s[2]=Fi.z,s[6]=la.z,s[10]=vn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],f=n[1],h=n[5],u=n[9],d=n[13],g=n[2],v=n[6],m=n[10],p=n[14],y=n[3],M=n[7],x=n[11],T=n[15],w=s[0],A=s[4],E=s[8],S=s[12],b=s[1],P=s[5],I=s[9],U=s[13],N=s[2],G=s[6],B=s[10],Z=s[14],V=s[3],q=s[7],Y=s[11],J=s[15];return r[0]=o*w+a*b+l*N+c*V,r[4]=o*A+a*P+l*G+c*q,r[8]=o*E+a*I+l*B+c*Y,r[12]=o*S+a*U+l*Z+c*J,r[1]=f*w+h*b+u*N+d*V,r[5]=f*A+h*P+u*G+d*q,r[9]=f*E+h*I+u*B+d*Y,r[13]=f*S+h*U+u*Z+d*J,r[2]=g*w+v*b+m*N+p*V,r[6]=g*A+v*P+m*G+p*q,r[10]=g*E+v*I+m*B+p*Y,r[14]=g*S+v*U+m*Z+p*J,r[3]=y*w+M*b+x*N+T*V,r[7]=y*A+M*P+x*G+T*q,r[11]=y*E+M*I+x*B+T*Y,r[15]=y*S+M*U+x*Z+T*J,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],f=e[2],h=e[6],u=e[10],d=e[14],g=e[3],v=e[7],m=e[11],p=e[15];return g*(+r*l*h-s*c*h-r*a*u+n*c*u+s*a*d-n*l*d)+v*(+t*l*d-t*c*u+r*o*u-s*o*d+s*c*f-r*l*f)+m*(+t*c*h-t*a*d-r*o*h+n*o*d+r*a*f-n*c*f)+p*(-s*a*f-t*l*h+t*a*u+s*o*h-n*o*u+n*l*f)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8],h=e[9],u=e[10],d=e[11],g=e[12],v=e[13],m=e[14],p=e[15],y=h*m*c-v*u*c+v*l*d-a*m*d-h*l*p+a*u*p,M=g*u*c-f*m*c-g*l*d+o*m*d+f*l*p-o*u*p,x=f*v*c-g*h*c+g*a*d-o*v*d-f*a*p+o*h*p,T=g*h*l-f*v*l-g*a*u+o*v*u+f*a*m-o*h*m,w=t*y+n*M+s*x+r*T;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/w;return e[0]=y*A,e[1]=(v*u*r-h*m*r-v*s*d+n*m*d+h*s*p-n*u*p)*A,e[2]=(a*m*r-v*l*r+v*s*c-n*m*c-a*s*p+n*l*p)*A,e[3]=(h*l*r-a*u*r-h*s*c+n*u*c+a*s*d-n*l*d)*A,e[4]=M*A,e[5]=(f*m*r-g*u*r+g*s*d-t*m*d-f*s*p+t*u*p)*A,e[6]=(g*l*r-o*m*r-g*s*c+t*m*c+o*s*p-t*l*p)*A,e[7]=(o*u*r-f*l*r+f*s*c-t*u*c-o*s*d+t*l*d)*A,e[8]=x*A,e[9]=(g*h*r-f*v*r-g*n*d+t*v*d+f*n*p-t*h*p)*A,e[10]=(o*v*r-g*a*r+g*n*c-t*v*c-o*n*p+t*a*p)*A,e[11]=(f*a*r-o*h*r-f*n*c+t*h*c+o*n*d-t*a*d)*A,e[12]=T*A,e[13]=(f*v*s-g*h*s+g*n*u-t*v*u-f*n*m+t*h*m)*A,e[14]=(g*a*s-o*v*s-g*n*l+t*v*l+o*n*m-t*a*m)*A,e[15]=(o*h*s-f*a*s+f*n*l-t*h*l-o*n*u+t*a*u)*A,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,f=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,f*a+n,f*l-s*o,0,c*l-s*a,f*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,f=o+o,h=a+a,u=r*c,d=r*f,g=r*h,v=o*f,m=o*h,p=a*h,y=l*c,M=l*f,x=l*h,T=n.x,w=n.y,A=n.z;return s[0]=(1-(v+p))*T,s[1]=(d+x)*T,s[2]=(g-M)*T,s[3]=0,s[4]=(d-x)*w,s[5]=(1-(u+p))*w,s[6]=(m+y)*w,s[7]=0,s[8]=(g+M)*A,s[9]=(m-y)*A,s[10]=(1-(u+v))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Ks.set(s[0],s[1],s[2]).length(),o=Ks.set(s[4],s[5],s[6]).length(),a=Ks.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Nn.copy(this);let c=1/r,f=1/o,h=1/a;return Nn.elements[0]*=c,Nn.elements[1]*=c,Nn.elements[2]*=c,Nn.elements[4]*=f,Nn.elements[5]*=f,Nn.elements[6]*=f,Nn.elements[8]*=h,Nn.elements[9]*=h,Nn.elements[10]*=h,t.setFromRotationMatrix(Nn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=zn,l=!1){let c=this.elements,f=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s),g,v;if(l)g=r/(o-r),v=o*r/(o-r);else if(a===zn)g=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===oo)g=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=zn,l=!1){let c=this.elements,f=2/(t-e),h=2/(n-s),u=-(t+e)/(t-e),d=-(n+s)/(n-s),g,v;if(l)g=1/(o-r),v=o/(o-r);else if(a===zn)g=-2/(o-r),v=-(o+r)/(o-r);else if(a===oo)g=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ks=new F,Nn=new ot,dm=new F(0,0,0),pm=new F(1,1,1),Fi=new F,la=new F,vn=new F,Au=new ot,Eu=new It,hn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],f=s[9],h=s[2],u=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(nt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-nt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(nt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-nt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(nt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-f,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Au.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Au,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Eu.setFromEuler(this),this.setFromQuaternion(Eu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hn.DEFAULT_ORDER="XYZ";var lo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},mm=0,Ru=new F,Qs=new It,mi=new ot,ha=new F,Kr=new F,gm=new F,vm=new It,Pu=new F(1,0,0),Cu=new F(0,1,0),Iu=new F(0,0,1),Lu={type:"added"},xm={type:"removed"},$s={type:"childadded",child:null},Dl={type:"childremoved",child:null},Ot=class i extends Mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:mm++}),this.uuid=xi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new F,t=new hn,n=new It,s=new F(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ot},normalMatrix:{value:new Je}}),this.matrix=new ot,this.matrixWorld=new ot,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new lo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Qs.setFromAxisAngle(e,t),this.quaternion.multiply(Qs),this}rotateOnWorldAxis(e,t){return Qs.setFromAxisAngle(e,t),this.quaternion.premultiply(Qs),this}rotateX(e){return this.rotateOnAxis(Pu,e)}rotateY(e){return this.rotateOnAxis(Cu,e)}rotateZ(e){return this.rotateOnAxis(Iu,e)}translateOnAxis(e,t){return Ru.copy(e).applyQuaternion(this.quaternion),this.position.add(Ru.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Pu,e)}translateY(e){return this.translateOnAxis(Cu,e)}translateZ(e){return this.translateOnAxis(Iu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(mi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ha.copy(e):ha.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Kr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mi.lookAt(Kr,ha,this.up):mi.lookAt(ha,Kr,this.up),this.quaternion.setFromRotationMatrix(mi),s&&(mi.extractRotation(s.matrixWorld),Qs.setFromRotationMatrix(mi),this.quaternion.premultiply(Qs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Lu),$s.child=e,this.dispatchEvent($s),$s.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(xm),Dl.child=e,this.dispatchEvent(Dl),Dl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),mi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),mi.multiply(e.parent.matrixWorld)),e.applyMatrix4(mi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Lu),$s.child=e,this.dispatchEvent($s),$s.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Kr,e,gm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Kr,vm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),f=o(e.images),h=o(e.shapes),u=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),f.length>0&&(n.images=f),h.length>0&&(n.shapes=h),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let f=a[c];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Ot.DEFAULT_UP=new F(0,1,0);Ot.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ot.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Fn=new F,gi=new F,Ul=new F,vi=new F,er=new F,tr=new F,Du=new F,Nl=new F,Fl=new F,Ol=new F,zl=new tt,Bl=new tt,kl=new tt,Bi=class i{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Fn.subVectors(e,t),s.cross(Fn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Fn.subVectors(s,t),gi.subVectors(n,t),Ul.subVectors(e,t);let o=Fn.dot(Fn),a=Fn.dot(gi),l=Fn.dot(Ul),c=gi.dot(gi),f=gi.dot(Ul),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let u=1/h,d=(c*l-a*f)*u,g=(o*f-a*l)*u;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,vi)===null?!1:vi.x>=0&&vi.y>=0&&vi.x+vi.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,vi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,vi.x),l.addScaledVector(o,vi.y),l.addScaledVector(a,vi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return zl.setScalar(0),Bl.setScalar(0),kl.setScalar(0),zl.fromBufferAttribute(e,t),Bl.fromBufferAttribute(e,n),kl.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(zl,r.x),o.addScaledVector(Bl,r.y),o.addScaledVector(kl,r.z),o}static isFrontFacing(e,t,n,s){return Fn.subVectors(n,t),gi.subVectors(e,t),Fn.cross(gi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Fn.subVectors(this.c,this.b),gi.subVectors(this.a,this.b),Fn.cross(gi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;er.subVectors(s,n),tr.subVectors(r,n),Nl.subVectors(e,n);let l=er.dot(Nl),c=tr.dot(Nl);if(l<=0&&c<=0)return t.copy(n);Fl.subVectors(e,s);let f=er.dot(Fl),h=tr.dot(Fl);if(f>=0&&h<=f)return t.copy(s);let u=l*h-f*c;if(u<=0&&l>=0&&f<=0)return o=l/(l-f),t.copy(n).addScaledVector(er,o);Ol.subVectors(e,r);let d=er.dot(Ol),g=tr.dot(Ol);if(g>=0&&d<=g)return t.copy(r);let v=d*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(tr,a);let m=f*g-d*h;if(m<=0&&h-f>=0&&d-g>=0)return Du.subVectors(r,s),a=(h-f)/(h-f+(d-g)),t.copy(s).addScaledVector(Du,a);let p=1/(m+v+u);return o=v*p,a=u*p,t.copy(n).addScaledVector(er,o).addScaledVector(tr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ff={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Oi={h:0,s:0,l:0},ua={h:0,s:0,l:0};function Vl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Be=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=tn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ct.workingColorSpace){return this.r=e,this.g=t,this.b=n,ct.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ct.workingColorSpace){if(e=vh(e,1),t=nt(t,0,1),n=nt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Vl(o,r,e+1/3),this.g=Vl(o,r,e),this.b=Vl(o,r,e-1/3)}return ct.colorSpaceToWorking(this,s),this}setStyle(e,t=tn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=tn){let n=Ff[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=yi(e.r),this.g=yi(e.g),this.b=yi(e.b),this}copyLinearToSRGB(e){return this.r=ar(e.r),this.g=ar(e.g),this.b=ar(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=tn){return ct.workingToColorSpace(jt.copy(this),e),Math.round(nt(jt.r*255,0,255))*65536+Math.round(nt(jt.g*255,0,255))*256+Math.round(nt(jt.b*255,0,255))}getHexString(e=tn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ct.workingColorSpace){ct.workingToColorSpace(jt.copy(this),t);let n=jt.r,s=jt.g,r=jt.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,f=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=f<=.5?h/(o+a):h/(2-o-a),o){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=f,e}getRGB(e,t=ct.workingColorSpace){return ct.workingToColorSpace(jt.copy(this),t),e.r=jt.r,e.g=jt.g,e.b=jt.b,e}getStyle(e=tn){ct.workingToColorSpace(jt.copy(this),e);let t=jt.r,n=jt.g,s=jt.b;return e!==tn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Oi),this.setHSL(Oi.h+e,Oi.s+t,Oi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Oi),e.getHSL(ua);let n=io(Oi.h,ua.h,t),s=io(Oi.s,ua.s,t),r=io(Oi.l,ua.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},jt=new Be;Be.NAMES=Ff;var ym=0,Zn=class extends Mi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ym++}),this.uuid=xi(),this.name="",this.type="Material",this.blending=ms,this.side=bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ea,this.blendDst=Ra,this.blendEquation=Vi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Be(0,0,0),this.blendAlpha=0,this.depthFunc=gs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Kl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ps,this.stencilZFail=ps,this.stencilZPass=ps,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ms&&(n.blending=this.blending),this.side!==bi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ea&&(n.blendSrc=this.blendSrc),this.blendDst!==Ra&&(n.blendDst=this.blendDst),this.blendEquation!==Vi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==gs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Kl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ps&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ps&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ps&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ht=class extends Zn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.combine=rc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ut=new F,fa=new Ye,bm=0,lt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:bm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ia,this.updateRanges=[],this.gpuType=Mn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)fa.fromBufferAttribute(this,t),fa.applyMatrix3(e),this.setXY(t,fa.x,fa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix3(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix4(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyNormalMatrix(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.transformDirection(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=On(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=dt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=On(t,this.array)),t}setX(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=On(t,this.array)),t}setY(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=On(t,this.array)),t}setZ(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=On(t,this.array)),t}setW(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),s=dt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),s=dt(s,this.array),r=dt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ia&&(e.usage=this.usage),e}};var ho=class extends lt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var uo=class extends lt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ke=class extends lt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Mm=0,Cn=new ot,Hl=new Ot,nr=new F,xn=new Jn,Qr=new Jn,Vt=new F,st=class i extends Mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Mm++}),this.uuid=xi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(xh(e)?uo:ho)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Je().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Cn.makeRotationFromQuaternion(e),this.applyMatrix4(Cn),this}rotateX(e){return Cn.makeRotationX(e),this.applyMatrix4(Cn),this}rotateY(e){return Cn.makeRotationY(e),this.applyMatrix4(Cn),this}rotateZ(e){return Cn.makeRotationZ(e),this.applyMatrix4(Cn),this}translate(e,t,n){return Cn.makeTranslation(e,t,n),this.applyMatrix4(Cn),this}scale(e,t,n){return Cn.makeScale(e,t,n),this.applyMatrix4(Cn),this}lookAt(e){return Hl.lookAt(e),Hl.updateMatrix(),this.applyMatrix4(Hl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(nr).negate(),this.translate(nr.x,nr.y,nr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ke(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Jn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];xn.setFromBufferAttribute(r),this.morphTargetsRelative?(Vt.addVectors(this.boundingBox.min,xn.min),this.boundingBox.expandByPoint(Vt),Vt.addVectors(this.boundingBox.max,xn.max),this.boundingBox.expandByPoint(Vt)):(this.boundingBox.expandByPoint(xn.min),this.boundingBox.expandByPoint(xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let n=this.boundingSphere.center;if(xn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Qr.setFromBufferAttribute(a),this.morphTargetsRelative?(Vt.addVectors(xn.min,Qr.min),xn.expandByPoint(Vt),Vt.addVectors(xn.max,Qr.max),xn.expandByPoint(Vt)):(xn.expandByPoint(Qr.min),xn.expandByPoint(Qr.max))}xn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Vt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Vt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,f=a.count;c<f;c++)Vt.fromBufferAttribute(a,c),l&&(nr.fromBufferAttribute(e,c),Vt.add(nr)),s=Math.max(s,n.distanceToSquared(Vt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new lt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let E=0;E<n.count;E++)a[E]=new F,l[E]=new F;let c=new F,f=new F,h=new F,u=new Ye,d=new Ye,g=new Ye,v=new F,m=new F;function p(E,S,b){c.fromBufferAttribute(n,E),f.fromBufferAttribute(n,S),h.fromBufferAttribute(n,b),u.fromBufferAttribute(r,E),d.fromBufferAttribute(r,S),g.fromBufferAttribute(r,b),f.sub(c),h.sub(c),d.sub(u),g.sub(u);let P=1/(d.x*g.y-g.x*d.y);isFinite(P)&&(v.copy(f).multiplyScalar(g.y).addScaledVector(h,-d.y).multiplyScalar(P),m.copy(h).multiplyScalar(d.x).addScaledVector(f,-g.x).multiplyScalar(P),a[E].add(v),a[S].add(v),a[b].add(v),l[E].add(m),l[S].add(m),l[b].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let E=0,S=y.length;E<S;++E){let b=y[E],P=b.start,I=b.count;for(let U=P,N=P+I;U<N;U+=3)p(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let M=new F,x=new F,T=new F,w=new F;function A(E){T.fromBufferAttribute(s,E),w.copy(T);let S=a[E];M.copy(S),M.sub(T.multiplyScalar(T.dot(S))).normalize(),x.crossVectors(w,S);let P=x.dot(l[E])<0?-1:1;o.setXYZW(E,M.x,M.y,M.z,P)}for(let E=0,S=y.length;E<S;++E){let b=y[E],P=b.start,I=b.count;for(let U=P,N=P+I;U<N;U+=3)A(e.getX(U+0)),A(e.getX(U+1)),A(e.getX(U+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new lt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new F,r=new F,o=new F,a=new F,l=new F,c=new F,f=new F,h=new F;if(e)for(let u=0,d=e.count;u<d;u+=3){let g=e.getX(u+0),v=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),f.subVectors(o,r),h.subVectors(s,r),f.cross(h),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),a.add(f),l.add(f),c.add(f),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,d=t.count;u<d;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),f.subVectors(o,r),h.subVectors(s,r),f.cross(h),n.setXYZ(u+0,f.x,f.y,f.z),n.setXYZ(u+1,f.x,f.y,f.z),n.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Vt.fromBufferAttribute(e,t),Vt.normalize(),e.setXYZ(t,Vt.x,Vt.y,Vt.z)}toNonIndexed(){function e(a,l){let c=a.array,f=a.itemSize,h=a.normalized,u=new c.constructor(l.length*f),d=0,g=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?d=l[v]*a.data.stride+a.offset:d=l[v]*f;for(let p=0;p<f;p++)u[g++]=c[d++]}return new lt(u,f,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let f=0,h=c.length;f<h;f++){let u=c[f],d=e(u,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let h=0,u=c.length;h<u;h++){let d=c[h];f.push(d.toJSON(e.data))}f.length>0&&(s[l]=f,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let f=s[c];this.setAttribute(c,f.clone(t))}let r=e.morphAttributes;for(let c in r){let f=[],h=r[c];for(let u=0,d=h.length;u<d;u++)f.push(h[u].clone(t));this.morphAttributes[c]=f}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,f=o.length;c<f;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Uu=new ot,fs=new co,da=new Bn,Nu=new F,pa=new F,ma=new F,ga=new F,Gl=new F,va=new F,Fu=new F,xa=new F,Qe=class extends Ot{constructor(e=new st,t=new Ht){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){va.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let f=a[l],h=r[l];f!==0&&(Gl.fromBufferAttribute(h,e),o?va.addScaledVector(Gl,f):va.addScaledVector(Gl.sub(t),f))}t.add(va)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),da.copy(n.boundingSphere),da.applyMatrix4(r),fs.copy(e.ray).recast(e.near),!(da.containsPoint(fs.origin)===!1&&(fs.intersectSphere(da,Nu)===null||fs.origin.distanceToSquared(Nu)>(e.far-e.near)**2))&&(Uu.copy(r).invert(),fs.copy(e.ray).applyMatrix4(Uu),!(n.boundingBox!==null&&fs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,fs)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,h=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=u.length;g<v;g++){let m=u[g],p=o[m.materialIndex],y=Math.max(m.start,d.start),M=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let x=y,T=M;x<T;x+=3){let w=a.getX(x),A=a.getX(x+1),E=a.getX(x+2);s=ya(this,p,e,n,c,f,h,w,A,E),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){let y=a.getX(m),M=a.getX(m+1),x=a.getX(m+2);s=ya(this,o,e,n,c,f,h,y,M,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=u.length;g<v;g++){let m=u[g],p=o[m.materialIndex],y=Math.max(m.start,d.start),M=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let x=y,T=M;x<T;x+=3){let w=x,A=x+1,E=x+2;s=ya(this,p,e,n,c,f,h,w,A,E),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){let y=m,M=m+1,x=m+2;s=ya(this,o,e,n,c,f,h,y,M,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Sm(i,e,t,n,s,r,o,a){let l;if(e.side===Wt?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===bi,a),l===null)return null;xa.copy(a),xa.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(xa);return c<t.near||c>t.far?null:{distance:c,point:xa.clone(),object:i}}function ya(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,pa),i.getVertexPosition(l,ma),i.getVertexPosition(c,ga);let f=Sm(i,e,t,n,pa,ma,ga,Fu);if(f){let h=new F;Bi.getBarycoord(Fu,pa,ma,ga,h),s&&(f.uv=Bi.getInterpolatedAttribute(s,a,l,c,h,new Ye)),r&&(f.uv1=Bi.getInterpolatedAttribute(r,a,l,c,h,new Ye)),o&&(f.normal=Bi.getInterpolatedAttribute(o,a,l,c,h,new F),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new F,materialIndex:0};Bi.getNormal(pa,ma,ga,u.normal),f.face=u,f.barycoord=h}return f}var Hi=class i extends st{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],f=[],h=[],u=0,d=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ke(c,3)),this.setAttribute("normal",new Ke(f,3)),this.setAttribute("uv",new Ke(h,2));function g(v,m,p,y,M,x,T,w,A,E,S){let b=x/A,P=T/E,I=x/2,U=T/2,N=w/2,G=A+1,B=E+1,Z=0,V=0,q=new F;for(let Y=0;Y<B;Y++){let J=Y*P-U;for(let ae=0;ae<G;ae++){let ee=ae*b-I;q[v]=ee*y,q[m]=J*M,q[p]=N,c.push(q.x,q.y,q.z),q[v]=0,q[m]=0,q[p]=w>0?1:-1,f.push(q.x,q.y,q.z),h.push(ae/A),h.push(1-Y/E),Z+=1}}for(let Y=0;Y<E;Y++)for(let J=0;J<A;J++){let ae=u+J+G*Y,ee=u+J+G*(Y+1),te=u+(J+1)+G*(Y+1),se=u+(J+1)+G*Y;l.push(ae,ee,se),l.push(ee,te,se),V+=6}a.addGroup(d,V,S),d+=V,u+=Z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Rs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Qt(i){let e={};for(let t=0;t<i.length;t++){let n=Rs(i[t]);for(let s in n)e[s]=n[s]}return e}function wm(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function yh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ct.workingColorSpace}var Of={clone:Rs,merge:Qt},_m=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Tm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Mt=class extends Zn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_m,this.fragmentShader=Tm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Rs(e.uniforms),this.uniformsGroups=wm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},fo=class extends Ot{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ot,this.projectionMatrix=new ot,this.projectionMatrixInverse=new ot,this.coordinateSystem=zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},zi=new F,Ou=new Ye,zu=new Ye,Ft=class extends fo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=hr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(no*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return hr*2*Math.atan(Math.tan(no*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(zi.x,zi.y).multiplyScalar(-e/zi.z),zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(zi.x,zi.y).multiplyScalar(-e/zi.z)}getViewSize(e,t){return this.getViewBounds(e,Ou,zu),t.subVectors(zu,Ou)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(no*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ir=-90,sr=1,Na=class extends Ot{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ft(ir,sr,e,t);s.layers=this.layers,this.add(s);let r=new Ft(ir,sr,e,t);r.layers=this.layers,this.add(r);let o=new Ft(ir,sr,e,t);o.layers=this.layers,this.add(o);let a=new Ft(ir,sr,e,t);a.layers=this.layers,this.add(a);let l=new Ft(ir,sr,e,t);l.layers=this.layers,this.add(l);let c=new Ft(ir,sr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===zn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===oo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,f]=this.children,h=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),e.render(t,f),e.setRenderTarget(h,u,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},po=class extends Kt{constructor(e=[],t=As,n,s,r,o,a,l,c,f){super(e,t,n,s,r,o,a,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Fa=class extends ln{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new po(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Hi(5,5,5),r=new Mt({name:"CubemapFromEquirect",uniforms:Rs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Wt,blending:wi});r.uniforms.tEquirect.value=t;let o=new Qe(s,r),a=t.minFilter;return t.minFilter===qi&&(t.minFilter=nn),new Na(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Ct=class extends Ot{constructor(){super(),this.isGroup=!0,this.type="Group"}},Am={type:"move"},pr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ct,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ct,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ct,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let f=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],u=f.position.distanceTo(h.position),d=.02,g=.005;c.inputState.pinching&&u>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Am)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ct;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},mo=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Be(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var xs=class extends Ot{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hn,this.environmentIntensity=1,this.environmentRotation=new hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},mr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ia,this.updateRanges=[],this.version=0,this.uuid=xi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=xi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=xi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},en=new F,Gi=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyMatrix4(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyNormalMatrix(e),this.setXYZ(t,en.x,en.y,en.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.transformDirection(e),this.setXYZ(t,en.x,en.y,en.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=On(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=dt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=On(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=On(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=On(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=On(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),s=dt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),s=dt(s,this.array),r=dt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new lt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var jn=class extends Kt{constructor(e=null,t=1,n=1,s,r,o,a,l,c=cn,f=cn,h,u){super(null,o,a,l,c,f,s,r,h,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Kn=class extends lt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},rr=new ot,Bu=new ot,ba=[],ku=new Jn,Em=new ot,$r=new Qe,eo=new Bn,go=class extends Qe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Kn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Em)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Jn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,rr),ku.copy(e.boundingBox).applyMatrix4(rr),this.boundingBox.union(ku)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Bn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,rr),eo.copy(e.boundingSphere).applyMatrix4(rr),this.boundingSphere.union(eo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if($r.geometry=this.geometry,$r.material=this.material,$r.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),eo.copy(this.boundingSphere),eo.applyMatrix4(n),e.ray.intersectsSphere(eo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,rr),Bu.multiplyMatrices(n,rr),$r.matrixWorld=Bu,$r.raycast(e,ba);for(let o=0,a=ba.length;o<a;o++){let l=ba[o];l.instanceId=r,l.object=this,t.push(l)}ba.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Kn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new jn(new Float32Array(s*this.count),s,this.count,Tr,Mn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Wl=new F,Rm=new F,Pm=new Je,Yn=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Wl.subVectors(n,t).cross(Rm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Wl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Pm.getNormalMatrix(e),s=this.coplanarPoint(Wl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ds=new Bn,Cm=new Ye(.5,.5),Ma=new F,gr=class{constructor(e=new Yn,t=new Yn,n=new Yn,s=new Yn,r=new Yn,o=new Yn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=zn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],f=r[4],h=r[5],u=r[6],d=r[7],g=r[8],v=r[9],m=r[10],p=r[11],y=r[12],M=r[13],x=r[14],T=r[15];if(s[0].setComponents(c-o,d-f,p-g,T-y).normalize(),s[1].setComponents(c+o,d+f,p+g,T+y).normalize(),s[2].setComponents(c+a,d+h,p+v,T+M).normalize(),s[3].setComponents(c-a,d-h,p-v,T-M).normalize(),n)s[4].setComponents(l,u,m,x).normalize(),s[5].setComponents(c-l,d-u,p-m,T-x).normalize();else if(s[4].setComponents(c-l,d-u,p-m,T-x).normalize(),t===zn)s[5].setComponents(c+l,d+u,p+m,T+x).normalize();else if(t===oo)s[5].setComponents(l,u,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ds.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ds.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ds)}intersectsSprite(e){ds.center.set(0,0,0);let t=Cm.distanceTo(e.center);return ds.radius=.7071067811865476+t,ds.applyMatrix4(e.matrixWorld),this.intersectsSphere(ds)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ma.x=s.normal.x>0?e.max.x:e.min.x,Ma.y=s.normal.y>0?e.max.y:e.min.y,Ma.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ma)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var vr=class extends Zn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Be(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Vu=new ot,Ql=new co,Sa=new Bn,wa=new F,Si=class extends Ot{constructor(e=new st,t=new vr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Sa.copy(n.boundingSphere),Sa.applyMatrix4(s),Sa.radius+=r,e.ray.intersectsSphere(Sa)===!1)return;Vu.copy(s).invert(),Ql.copy(e.ray).applyMatrix4(Vu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){let u=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=u,v=d;g<v;g++){let m=c.getX(g);wa.fromBufferAttribute(h,m),Hu(wa,m,l,s,e,t,this)}}else{let u=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let g=u,v=d;g<v;g++)wa.fromBufferAttribute(h,g),Hu(wa,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Hu(i,e,t,n,s,r,o){let a=Ql.distanceSqToPoint(i);if(a<t){let l=new F;Ql.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var vo=class extends Kt{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},xo=class extends Kt{constructor(e,t,n=Yi,s,r,o,a=cn,l=cn,c,f=lr,h=1){if(f!==lr&&f!==_r)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:h};super(u,s,r,o,a,l,f,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new dr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},yo=class extends Kt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Qn=class i extends st{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let f=[],h=[],u=[],d=[],g=0,v=[],m=n/2,p=0;y(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(f),this.setAttribute("position",new Ke(h,3)),this.setAttribute("normal",new Ke(u,3)),this.setAttribute("uv",new Ke(d,2));function y(){let x=new F,T=new F,w=0,A=(t-e)/n;for(let E=0;E<=r;E++){let S=[],b=E/r,P=b*(t-e)+e;for(let I=0;I<=s;I++){let U=I/s,N=U*l+a,G=Math.sin(N),B=Math.cos(N);T.x=P*G,T.y=-b*n+m,T.z=P*B,h.push(T.x,T.y,T.z),x.set(G,A,B).normalize(),u.push(x.x,x.y,x.z),d.push(U,1-b),S.push(g++)}v.push(S)}for(let E=0;E<s;E++)for(let S=0;S<r;S++){let b=v[S][E],P=v[S+1][E],I=v[S+1][E+1],U=v[S][E+1];(e>0||S!==0)&&(f.push(b,P,U),w+=3),(t>0||S!==r-1)&&(f.push(P,I,U),w+=3)}c.addGroup(p,w,0),p+=w}function M(x){let T=g,w=new Ye,A=new F,E=0,S=x===!0?e:t,b=x===!0?1:-1;for(let I=1;I<=s;I++)h.push(0,m*b,0),u.push(0,b,0),d.push(.5,.5),g++;let P=g;for(let I=0;I<=s;I++){let N=I/s*l+a,G=Math.cos(N),B=Math.sin(N);A.x=S*B,A.y=m*b,A.z=S*G,h.push(A.x,A.y,A.z),u.push(0,b,0),w.x=G*.5+.5,w.y=B*.5*b+.5,d.push(w.x,w.y),g++}for(let I=0;I<s;I++){let U=T+I,N=P+I;x===!0?f.push(N,N+1,U):f.push(N+1,N,U),E+=3}c.addGroup(p,E,x===!0?1:2),p+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},bo=class i extends Qn{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Oa=class i extends st{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),f(),this.setAttribute("position",new Ke(r,3)),this.setAttribute("normal",new Ke(r.slice(),3)),this.setAttribute("uv",new Ke(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let M=new F,x=new F,T=new F;for(let w=0;w<t.length;w+=3)d(t[w+0],M),d(t[w+1],x),d(t[w+2],T),l(M,x,T,y)}function l(y,M,x,T){let w=T+1,A=[];for(let E=0;E<=w;E++){A[E]=[];let S=y.clone().lerp(x,E/w),b=M.clone().lerp(x,E/w),P=w-E;for(let I=0;I<=P;I++)I===0&&E===w?A[E][I]=S:A[E][I]=S.clone().lerp(b,I/P)}for(let E=0;E<w;E++)for(let S=0;S<2*(w-E)-1;S++){let b=Math.floor(S/2);S%2===0?(u(A[E][b+1]),u(A[E+1][b]),u(A[E][b])):(u(A[E][b+1]),u(A[E+1][b+1]),u(A[E+1][b]))}}function c(y){let M=new F;for(let x=0;x<r.length;x+=3)M.x=r[x+0],M.y=r[x+1],M.z=r[x+2],M.normalize().multiplyScalar(y),r[x+0]=M.x,r[x+1]=M.y,r[x+2]=M.z}function f(){let y=new F;for(let M=0;M<r.length;M+=3){y.x=r[M+0],y.y=r[M+1],y.z=r[M+2];let x=m(y)/2/Math.PI+.5,T=p(y)/Math.PI+.5;o.push(x,1-T)}g(),h()}function h(){for(let y=0;y<o.length;y+=6){let M=o[y+0],x=o[y+2],T=o[y+4],w=Math.max(M,x,T),A=Math.min(M,x,T);w>.9&&A<.1&&(M<.2&&(o[y+0]+=1),x<.2&&(o[y+2]+=1),T<.2&&(o[y+4]+=1))}}function u(y){r.push(y.x,y.y,y.z)}function d(y,M){let x=y*3;M.x=e[x+0],M.y=e[x+1],M.z=e[x+2]}function g(){let y=new F,M=new F,x=new F,T=new F,w=new Ye,A=new Ye,E=new Ye;for(let S=0,b=0;S<r.length;S+=9,b+=6){y.set(r[S+0],r[S+1],r[S+2]),M.set(r[S+3],r[S+4],r[S+5]),x.set(r[S+6],r[S+7],r[S+8]),w.set(o[b+0],o[b+1]),A.set(o[b+2],o[b+3]),E.set(o[b+4],o[b+5]),T.copy(y).add(M).add(x).divideScalar(3);let P=m(T);v(w,b+0,y,P),v(A,b+2,M,P),v(E,b+4,x,P)}}function v(y,M,x,T){T<0&&y.x===1&&(o[M]=y.x-1),x.x===0&&x.z===0&&(o[M]=T/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var za=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let f=n[s],u=n[s+1]-f,d=(o-f)/u;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new Ye:new F);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new F,s=[],r=[],o=[],a=new F,l=new ot;for(let d=0;d<=e;d++){let g=d/e;s[d]=this.getTangentAt(g,new F)}r[0]=new F,o[0]=new F;let c=Number.MAX_VALUE,f=Math.abs(s[0].x),h=Math.abs(s[0].y),u=Math.abs(s[0].z);f<=c&&(c=f,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(nt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(nt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}};function Im(i,e){let t=1-i;return t*t*t*e}function Lm(i,e){let t=1-i;return 3*t*t*i*e}function Dm(i,e){return 3*(1-i)*i*i*e}function Um(i,e){return i*i*i*e}function Xl(i,e,t,n,s){return Im(i,e)+Lm(i,t)+Dm(i,n)+Um(i,s)}var Mo=class extends za{constructor(e=new F,t=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new F){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Xl(e,s.x,r.x,o.x,a.x),Xl(e,s.y,r.y,o.y,a.y),Xl(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}};var xr=class i extends Oa{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var un=class i extends st{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,f=l+1,h=e/a,u=t/l,d=[],g=[],v=[],m=[];for(let p=0;p<f;p++){let y=p*u-o;for(let M=0;M<c;M++){let x=M*h-r;g.push(x,-y,0),v.push(0,0,1),m.push(M/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<a;y++){let M=y+c*p,x=y+c*(p+1),T=y+1+c*(p+1),w=y+1+c*p;d.push(M,x,w),d.push(x,T,w)}this.setIndex(d),this.setAttribute("position",new Ke(g,3)),this.setAttribute("normal",new Ke(v,3)),this.setAttribute("uv",new Ke(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},So=class i extends st{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],f=[],h=e,u=(t-e)/s,d=new F,g=new Ye;for(let v=0;v<=s;v++){for(let m=0;m<=n;m++){let p=r+m/n*o;d.x=h*Math.cos(p),d.y=h*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/t+1)/2,g.y=(d.y/t+1)/2,f.push(g.x,g.y)}h+=u}for(let v=0;v<s;v++){let m=v*(n+1);for(let p=0;p<n;p++){let y=p+m,M=y,x=y+n+1,T=y+n+2,w=y+1;a.push(M,x,w),a.push(x,T,w)}}this.setIndex(a),this.setAttribute("position",new Ke(l,3)),this.setAttribute("normal",new Ke(c,3)),this.setAttribute("uv",new Ke(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var ys=class i extends st{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,f=[],h=new F,u=new F,d=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){let y=[],M=p/n,x=0;p===0&&o===0?x=.5/t:p===n&&l===Math.PI&&(x=-.5/t);for(let T=0;T<=t;T++){let w=T/t;h.x=-e*Math.cos(s+w*r)*Math.sin(o+M*a),h.y=e*Math.cos(o+M*a),h.z=e*Math.sin(s+w*r)*Math.sin(o+M*a),g.push(h.x,h.y,h.z),u.copy(h).normalize(),v.push(u.x,u.y,u.z),m.push(w+x,1-M),y.push(c++)}f.push(y)}for(let p=0;p<n;p++)for(let y=0;y<t;y++){let M=f[p][y+1],x=f[p][y],T=f[p+1][y],w=f[p+1][y+1];(p!==0||o>0)&&d.push(M,x,w),(p!==n-1||l<Math.PI)&&d.push(x,T,w)}this.setIndex(d),this.setAttribute("position",new Ke(g,3)),this.setAttribute("normal",new Ke(v,3)),this.setAttribute("uv",new Ke(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var wo=class extends Zn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Be(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gc,this.normalScale=new Ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var bs=class extends Zn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gc,this.normalScale=new Ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.combine=rc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ba=class extends Zn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_f,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ka=class extends Zn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function _a(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Nm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ms=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Va=class extends Ms{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Jl,endingEnd:Jl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Zl:r=e,a=2*t-n;break;case jl:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Zl:o=e,l=2*n-t;break;case jl:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,f=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*f,this._offsetNext=o*f}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,f=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,d=this._weightNext,g=(n-t)/(s-t),v=g*g,m=v*g,p=-u*m+2*u*v-u*g,y=(1+u)*m+(-1.5-2*u)*v+(-.5+u)*g+1,M=(-1-d)*m+(1.5+d)*v+.5*g,x=d*m-d*v;for(let T=0;T!==a;++T)r[T]=p*o[f+T]+y*o[c+T]+M*o[l+T]+x*o[h+T];return r}},Ha=class extends Ms{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,f=(n-t)/(s-t),h=1-f;for(let u=0;u!==a;++u)r[u]=o[c+u]*h+o[l+u]*f;return r}},Ga=class extends Ms{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},yn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=_a(t,this.TimeBufferType),this.values=_a(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:_a(e.times,Array),values:_a(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ga(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ha(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Va(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case so:t=this.InterpolantFactoryMethodDiscrete;break;case Ca:t=this.InterpolantFactoryMethodLinear;break;case Ta:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return so;case this.InterpolantFactoryMethodLinear:return Ca;case this.InterpolantFactoryMethodSmooth:return Ta}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Nm(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ta,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],f=e[a+1];if(c!==f&&(a!==1||c!==e[0]))if(s)l=!0;else{let h=a*n,u=h-n,d=h+n;for(let g=0;g!==n;++g){let v=t[h+g];if(v!==t[u+g]||v!==t[d+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*n,u=o*n;for(let d=0;d!==n;++d)t[u+d]=t[h+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};yn.prototype.ValueTypeName="";yn.prototype.TimeBufferType=Float32Array;yn.prototype.ValueBufferType=Float32Array;yn.prototype.DefaultInterpolation=Ca;var Wi=class extends yn{constructor(e,t,n){super(e,t,n)}};Wi.prototype.ValueTypeName="bool";Wi.prototype.ValueBufferType=Array;Wi.prototype.DefaultInterpolation=so;Wi.prototype.InterpolantFactoryMethodLinear=void 0;Wi.prototype.InterpolantFactoryMethodSmooth=void 0;var Wa=class extends yn{constructor(e,t,n,s){super(e,t,n,s)}};Wa.prototype.ValueTypeName="color";var Xa=class extends yn{constructor(e,t,n,s){super(e,t,n,s)}};Xa.prototype.ValueTypeName="number";var qa=class extends Ms{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let f=c+a;c!==f;c+=4)It.slerpFlat(r,0,o,c-a,o,c,l);return r}},_o=class extends yn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new qa(this.times,this.values,this.getValueSize(),e)}};_o.prototype.ValueTypeName="quaternion";_o.prototype.InterpolantFactoryMethodSmooth=void 0;var Xi=class extends yn{constructor(e,t,n){super(e,t,n)}};Xi.prototype.ValueTypeName="string";Xi.prototype.ValueBufferType=Array;Xi.prototype.DefaultInterpolation=so;Xi.prototype.InterpolantFactoryMethodLinear=void 0;Xi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ya=class extends yn{constructor(e,t,n,s){super(e,t,n,s)}};Ya.prototype.ValueTypeName="vector";var Aa={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Ja=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(f){a++,r===!1&&s.onStart!==void 0&&s.onStart(f,o,a),r=!0},this.itemEnd=function(f){o++,s.onProgress!==void 0&&s.onProgress(f,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,h){return c.push(f,h),this},this.removeHandler=function(f){let h=c.indexOf(f);return h!==-1&&c.splice(h,2),this},this.getHandler=function(f){for(let h=0,u=c.length;h<u;h+=2){let d=c[h],g=c[h+1];if(d.global&&(d.lastIndex=0),d.test(f))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},zf=new Ja,yr=class{constructor(e){this.manager=e!==void 0?e:zf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};yr.DEFAULT_MATERIAL_NAME="__DEFAULT";var or=new WeakMap,Za=class extends yr{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Aa.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=or.get(o);h===void 0&&(h=[],or.set(o,h)),h.push({onLoad:t,onError:s})}return o}let a=ur("img");function l(){f(),t&&t(this);let h=or.get(this)||[];for(let u=0;u<h.length;u++){let d=h[u];d.onLoad&&d.onLoad(this)}or.delete(this),r.manager.itemEnd(e)}function c(h){f(),s&&s(h),Aa.remove(`image:${e}`);let u=or.get(this)||[];for(let d=0;d<u.length;d++){let g=u[d];g.onError&&g.onError(h)}or.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function f(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Aa.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var To=class extends yr{constructor(e){super(e)}load(e,t,n,s){let r=new Kt,o=new Za(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},br=class extends Ot{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Be(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ao=class extends br{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Be(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},ql=new ot,Gu=new F,Wu=new F,ja=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ye(512,512),this.mapType=bn,this.map=null,this.mapPass=null,this.matrix=new ot,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new gr,this._frameExtents=new Ye(1,1),this._viewportCount=1,this._viewports=[new tt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Gu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Gu),Wu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Wu),t.updateMatrixWorld(),ql.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ql,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ql)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Xu=new ot,to=new F,Yl=new F,$l=class extends ja{constructor(){super(new Ft(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ye(4,2),this._viewportCount=6,this._viewports=[new tt(2,1,1,1),new tt(0,1,1,1),new tt(3,1,1,1),new tt(1,1,1,1),new tt(3,0,1,1),new tt(1,0,1,1)],this._cubeDirections=[new F(1,0,0),new F(-1,0,0),new F(0,0,1),new F(0,0,-1),new F(0,1,0),new F(0,-1,0)],this._cubeUps=[new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,0,1),new F(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),to.setFromMatrixPosition(e.matrixWorld),n.position.copy(to),Yl.copy(n.position),Yl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Yl),n.updateMatrixWorld(),s.makeTranslation(-to.x,-to.y,-to.z),Xu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Xu,n.coordinateSystem,n.reversedDepth)}},Ss=class extends br{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new $l}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},ws=class extends fo{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=f*this.view.offsetY,l=a-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},eh=class extends ja{constructor(){super(new ws(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Mr=class extends br{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.target=new Ot,this.shadow=new eh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var _s=class extends st{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Ka=class extends Ft{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var bh="\\[\\]\\.:\\/",Fm=new RegExp("["+bh+"]","g"),Mh="[^"+bh+"]",Om="[^"+bh.replace("\\.","")+"]",zm=/((?:WC+[\/:])*)/.source.replace("WC",Mh),Bm=/(WCOD+)?/.source.replace("WCOD",Om),km=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Mh),Vm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Mh),Hm=new RegExp("^"+zm+Bm+km+Vm+"$"),Gm=["material","materials","bones","map"],th=class{constructor(e,t,n){let s=n||wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},wt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Fm,"")}static parseTrackName(e){let t=Hm.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Gm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===c){c=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};wt.Composite=th;wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};wt.prototype.GetterByBindingType=[wt.prototype._getValue_direct,wt.prototype._getValue_array,wt.prototype._getValue_arrayElement,wt.prototype._getValue_toArray];wt.prototype.SetterByBindingTypeAndVersioning=[[wt.prototype._setValue_direct,wt.prototype._setValue_direct_setNeedsUpdate,wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_array,wt.prototype._setValue_array_setNeedsUpdate,wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_arrayElement,wt.prototype._setValue_arrayElement_setNeedsUpdate,wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_fromArray,wt.prototype._setValue_fromArray_setNeedsUpdate,wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var oy=new Float32Array(1);var Eo=class extends mr{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}};function Sh(i,e,t,n){let s=Wm(n);switch(t){case fh:return i*e;case Tr:return i*e/s.components*s.byteLength;case fc:return i*e/s.components*s.byteLength;case ph:return i*e*2/s.components*s.byteLength;case dc:return i*e*2/s.components*s.byteLength;case dh:return i*e*3/s.components*s.byteLength;case fn:return i*e*4/s.components*s.byteLength;case pc:return i*e*4/s.components*s.byteLength;case Co:case Io:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Lo:case Do:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case gc:case xc:return Math.max(i,16)*Math.max(e,8)/4;case mc:case vc:return Math.max(i,8)*Math.max(e,8)/2;case yc:case bc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Mc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Sc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case wc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case _c:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Tc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ac:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ec:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Rc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Pc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Cc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ic:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Lc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Dc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Uc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Nc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Fc:case Oc:case zc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Bc:case kc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Vc:case Hc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Wm(i){switch(i){case bn:case ch:return{byteLength:1,components:1};case Sr:case lh:case Ji:return{byteLength:2,components:1};case hc:case uc:return{byteLength:2,components:4};case Yi:case lc:case Mn:return{byteLength:4,components:1};case hh:case uh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function cd(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function qm(i){let e=new WeakMap;function t(a,l){let c=a.array,f=a.usage,h=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,f),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){let f=l.array,h=l.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,f);else{h.sort((d,g)=>d.start-g.start);let u=0;for(let d=1;d<h.length;d++){let g=h[u],v=h[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++u,h[u]=v)}h.length=u+1;for(let d=0,g=h.length;d<g;d++){let v=h[d];i.bufferSubData(c,v.start*f.BYTES_PER_ELEMENT,f,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let f=e.get(a);(!f||f.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Ym=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Jm=`#ifdef USE_ALPHAHASH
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
#endif`,Zm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,jm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Km=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Qm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$m=`#ifdef USE_AOMAP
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
#endif`,eg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,tg=`#ifdef USE_BATCHING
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
#endif`,ng=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ig=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,sg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,rg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,og=`#ifdef USE_IRIDESCENCE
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
#endif`,ag=`#ifdef USE_BUMPMAP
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
#endif`,cg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,lg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,hg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ug=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,fg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,dg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,pg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,mg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,gg=`#define PI 3.141592653589793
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
} // validated`,vg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,xg=`vec3 transformedNormal = objectNormal;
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
#endif`,yg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,bg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Mg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Sg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wg="gl_FragColor = linearToOutputTexel( gl_FragColor );",_g=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Tg=`#ifdef USE_ENVMAP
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
#endif`,Ag=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Eg=`#ifdef USE_ENVMAP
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
#endif`,Rg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Pg=`#ifdef USE_ENVMAP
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
#endif`,Cg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ig=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Lg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Dg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ug=`#ifdef USE_GRADIENTMAP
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
}`,Ng=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Fg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Og=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,zg=`uniform bool receiveShadow;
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
#endif`,Bg=`#ifdef USE_ENVMAP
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
#endif`,kg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Vg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Hg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Gg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Wg=`PhysicalMaterial material;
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
#endif`,Xg=`struct PhysicalMaterial {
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
}`,qg=`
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
#endif`,Yg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Jg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Zg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,jg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$g=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,e0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,t0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,n0=`#if defined( USE_POINTS_UV )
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
#endif`,i0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,s0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,r0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,o0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,a0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,c0=`#ifdef USE_MORPHTARGETS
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
#endif`,l0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,h0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,u0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,f0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,d0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,p0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,m0=`#ifdef USE_NORMALMAP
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
#endif`,g0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,v0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,x0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,y0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,b0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,M0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,S0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,w0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,T0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,A0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,E0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,R0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,P0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,C0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,I0=`float getShadowMask() {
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
}`,L0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,D0=`#ifdef USE_SKINNING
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
#endif`,U0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,N0=`#ifdef USE_SKINNING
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
#endif`,F0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,O0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,z0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,B0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,k0=`#ifdef USE_TRANSMISSION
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
#endif`,V0=`#ifdef USE_TRANSMISSION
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
#endif`,H0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,G0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,W0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,X0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,q0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Y0=`uniform sampler2D t2D;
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
}`,J0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Z0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,j0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,K0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Q0=`#include <common>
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
}`,$0=`#if DEPTH_PACKING == 3200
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
}`,ev=`#define DISTANCE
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
}`,tv=`#define DISTANCE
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
}`,nv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,iv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sv=`uniform float scale;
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
}`,rv=`uniform vec3 diffuse;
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
}`,ov=`#include <common>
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
}`,av=`uniform vec3 diffuse;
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
}`,cv=`#define LAMBERT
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
}`,lv=`#define LAMBERT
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
}`,hv=`#define MATCAP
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
}`,uv=`#define MATCAP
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
}`,fv=`#define NORMAL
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
}`,dv=`#define NORMAL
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
}`,pv=`#define PHONG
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
}`,mv=`#define PHONG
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
}`,gv=`#define STANDARD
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
}`,vv=`#define STANDARD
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
}`,xv=`#define TOON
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
}`,yv=`#define TOON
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
}`,bv=`uniform float size;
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
}`,Mv=`uniform vec3 diffuse;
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
}`,Sv=`#include <common>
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
}`,wv=`uniform vec3 color;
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
}`,_v=`uniform float rotation;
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
}`,Tv=`uniform vec3 diffuse;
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
}`,$e={alphahash_fragment:Ym,alphahash_pars_fragment:Jm,alphamap_fragment:Zm,alphamap_pars_fragment:jm,alphatest_fragment:Km,alphatest_pars_fragment:Qm,aomap_fragment:$m,aomap_pars_fragment:eg,batching_pars_vertex:tg,batching_vertex:ng,begin_vertex:ig,beginnormal_vertex:sg,bsdfs:rg,iridescence_fragment:og,bumpmap_pars_fragment:ag,clipping_planes_fragment:cg,clipping_planes_pars_fragment:lg,clipping_planes_pars_vertex:hg,clipping_planes_vertex:ug,color_fragment:fg,color_pars_fragment:dg,color_pars_vertex:pg,color_vertex:mg,common:gg,cube_uv_reflection_fragment:vg,defaultnormal_vertex:xg,displacementmap_pars_vertex:yg,displacementmap_vertex:bg,emissivemap_fragment:Mg,emissivemap_pars_fragment:Sg,colorspace_fragment:wg,colorspace_pars_fragment:_g,envmap_fragment:Tg,envmap_common_pars_fragment:Ag,envmap_pars_fragment:Eg,envmap_pars_vertex:Rg,envmap_physical_pars_fragment:Bg,envmap_vertex:Pg,fog_vertex:Cg,fog_pars_vertex:Ig,fog_fragment:Lg,fog_pars_fragment:Dg,gradientmap_pars_fragment:Ug,lightmap_pars_fragment:Ng,lights_lambert_fragment:Fg,lights_lambert_pars_fragment:Og,lights_pars_begin:zg,lights_toon_fragment:kg,lights_toon_pars_fragment:Vg,lights_phong_fragment:Hg,lights_phong_pars_fragment:Gg,lights_physical_fragment:Wg,lights_physical_pars_fragment:Xg,lights_fragment_begin:qg,lights_fragment_maps:Yg,lights_fragment_end:Jg,logdepthbuf_fragment:Zg,logdepthbuf_pars_fragment:jg,logdepthbuf_pars_vertex:Kg,logdepthbuf_vertex:Qg,map_fragment:$g,map_pars_fragment:e0,map_particle_fragment:t0,map_particle_pars_fragment:n0,metalnessmap_fragment:i0,metalnessmap_pars_fragment:s0,morphinstance_vertex:r0,morphcolor_vertex:o0,morphnormal_vertex:a0,morphtarget_pars_vertex:c0,morphtarget_vertex:l0,normal_fragment_begin:h0,normal_fragment_maps:u0,normal_pars_fragment:f0,normal_pars_vertex:d0,normal_vertex:p0,normalmap_pars_fragment:m0,clearcoat_normal_fragment_begin:g0,clearcoat_normal_fragment_maps:v0,clearcoat_pars_fragment:x0,iridescence_pars_fragment:y0,opaque_fragment:b0,packing:M0,premultiplied_alpha_fragment:S0,project_vertex:w0,dithering_fragment:_0,dithering_pars_fragment:T0,roughnessmap_fragment:A0,roughnessmap_pars_fragment:E0,shadowmap_pars_fragment:R0,shadowmap_pars_vertex:P0,shadowmap_vertex:C0,shadowmask_pars_fragment:I0,skinbase_vertex:L0,skinning_pars_vertex:D0,skinning_vertex:U0,skinnormal_vertex:N0,specularmap_fragment:F0,specularmap_pars_fragment:O0,tonemapping_fragment:z0,tonemapping_pars_fragment:B0,transmission_fragment:k0,transmission_pars_fragment:V0,uv_pars_fragment:H0,uv_pars_vertex:G0,uv_vertex:W0,worldpos_vertex:X0,background_vert:q0,background_frag:Y0,backgroundCube_vert:J0,backgroundCube_frag:Z0,cube_vert:j0,cube_frag:K0,depth_vert:Q0,depth_frag:$0,distanceRGBA_vert:ev,distanceRGBA_frag:tv,equirect_vert:nv,equirect_frag:iv,linedashed_vert:sv,linedashed_frag:rv,meshbasic_vert:ov,meshbasic_frag:av,meshlambert_vert:cv,meshlambert_frag:lv,meshmatcap_vert:hv,meshmatcap_frag:uv,meshnormal_vert:fv,meshnormal_frag:dv,meshphong_vert:pv,meshphong_frag:mv,meshphysical_vert:gv,meshphysical_frag:vv,meshtoon_vert:xv,meshtoon_frag:yv,points_vert:bv,points_frag:Mv,shadow_vert:Sv,shadow_frag:wv,sprite_vert:_v,sprite_frag:Tv},_e={common:{diffuse:{value:new Be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new Ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Be(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new Be(16777215)},opacity:{value:1},center:{value:new Ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},ei={basic:{uniforms:Qt([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:Qt([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new Be(0)}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:Qt([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new Be(0)},specular:{value:new Be(1118481)},shininess:{value:30}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:Qt([_e.common,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.roughnessmap,_e.metalnessmap,_e.fog,_e.lights,{emissive:{value:new Be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:Qt([_e.common,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.gradientmap,_e.fog,_e.lights,{emissive:{value:new Be(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:Qt([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:Qt([_e.points,_e.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:Qt([_e.common,_e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:Qt([_e.common,_e.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:Qt([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:Qt([_e.sprite,_e.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distanceRGBA:{uniforms:Qt([_e.common,_e.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distanceRGBA_vert,fragmentShader:$e.distanceRGBA_frag},shadow:{uniforms:Qt([_e.lights,_e.fog,{color:{value:new Be(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};ei.physical={uniforms:Qt([ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new Ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new Be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new Ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new Be(0)},specularColor:{value:new Be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new Ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};var Wc={r:0,b:0,g:0},Ps=new hn,Av=new ot;function Ev(i,e,t,n,s,r,o){let a=new Be(0),l=r===!0?0:1,c,f,h=null,u=0,d=null;function g(M){let x=M.isScene===!0?M.background:null;return x&&x.isTexture&&(x=(M.backgroundBlurriness>0?t:e).get(x)),x}function v(M){let x=!1,T=g(M);T===null?p(a,l):T&&T.isColor&&(p(T,1),x=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(M,x){let T=g(x);T&&(T.isCubeTexture||T.mapping===Ro)?(f===void 0&&(f=new Qe(new Hi(1,1,1),new Mt({name:"BackgroundCubeMaterial",uniforms:Rs(ei.backgroundCube.uniforms),vertexShader:ei.backgroundCube.vertexShader,fragmentShader:ei.backgroundCube.fragmentShader,side:Wt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(w,A,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(f)),Ps.copy(x.backgroundRotation),Ps.x*=-1,Ps.y*=-1,Ps.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Ps.y*=-1,Ps.z*=-1),f.material.uniforms.envMap.value=T,f.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(Av.makeRotationFromEuler(Ps)),f.material.toneMapped=ct.getTransfer(T.colorSpace)!==pt,(h!==T||u!==T.version||d!==i.toneMapping)&&(f.material.needsUpdate=!0,h=T,u=T.version,d=i.toneMapping),f.layers.enableAll(),M.unshift(f,f.geometry,f.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new Qe(new un(2,2),new Mt({name:"BackgroundMaterial",uniforms:Rs(ei.background.uniforms),vertexShader:ei.background.vertexShader,fragmentShader:ei.background.fragmentShader,side:bi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=ct.getTransfer(T.colorSpace)!==pt,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(h!==T||u!==T.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=T,u=T.version,d=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,x){M.getRGB(Wc,yh(i)),n.buffers.color.setClear(Wc.r,Wc.g,Wc.b,x,o)}function y(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,x=1){a.set(M),l=x,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(a,l)},render:v,addToRenderList:m,dispose:y}}function Rv(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(b,P,I,U,N){let G=!1,B=h(U,I,P);r!==B&&(r=B,c(r.object)),G=d(b,U,I,N),G&&g(b,U,I,N),N!==null&&e.update(N,i.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,x(b,P,I,U),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function l(){return i.createVertexArray()}function c(b){return i.bindVertexArray(b)}function f(b){return i.deleteVertexArray(b)}function h(b,P,I){let U=I.wireframe===!0,N=n[b.id];N===void 0&&(N={},n[b.id]=N);let G=N[P.id];G===void 0&&(G={},N[P.id]=G);let B=G[U];return B===void 0&&(B=u(l()),G[U]=B),B}function u(b){let P=[],I=[],U=[];for(let N=0;N<t;N++)P[N]=0,I[N]=0,U[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:I,attributeDivisors:U,object:b,attributes:{},index:null}}function d(b,P,I,U){let N=r.attributes,G=P.attributes,B=0,Z=I.getAttributes();for(let V in Z)if(Z[V].location>=0){let Y=N[V],J=G[V];if(J===void 0&&(V==="instanceMatrix"&&b.instanceMatrix&&(J=b.instanceMatrix),V==="instanceColor"&&b.instanceColor&&(J=b.instanceColor)),Y===void 0||Y.attribute!==J||J&&Y.data!==J.data)return!0;B++}return r.attributesNum!==B||r.index!==U}function g(b,P,I,U){let N={},G=P.attributes,B=0,Z=I.getAttributes();for(let V in Z)if(Z[V].location>=0){let Y=G[V];Y===void 0&&(V==="instanceMatrix"&&b.instanceMatrix&&(Y=b.instanceMatrix),V==="instanceColor"&&b.instanceColor&&(Y=b.instanceColor));let J={};J.attribute=Y,Y&&Y.data&&(J.data=Y.data),N[V]=J,B++}r.attributes=N,r.attributesNum=B,r.index=U}function v(){let b=r.newAttributes;for(let P=0,I=b.length;P<I;P++)b[P]=0}function m(b){p(b,0)}function p(b,P){let I=r.newAttributes,U=r.enabledAttributes,N=r.attributeDivisors;I[b]=1,U[b]===0&&(i.enableVertexAttribArray(b),U[b]=1),N[b]!==P&&(i.vertexAttribDivisor(b,P),N[b]=P)}function y(){let b=r.newAttributes,P=r.enabledAttributes;for(let I=0,U=P.length;I<U;I++)P[I]!==b[I]&&(i.disableVertexAttribArray(I),P[I]=0)}function M(b,P,I,U,N,G,B){B===!0?i.vertexAttribIPointer(b,P,I,N,G):i.vertexAttribPointer(b,P,I,U,N,G)}function x(b,P,I,U){v();let N=U.attributes,G=I.getAttributes(),B=P.defaultAttributeValues;for(let Z in G){let V=G[Z];if(V.location>=0){let q=N[Z];if(q===void 0&&(Z==="instanceMatrix"&&b.instanceMatrix&&(q=b.instanceMatrix),Z==="instanceColor"&&b.instanceColor&&(q=b.instanceColor)),q!==void 0){let Y=q.normalized,J=q.itemSize,ae=e.get(q);if(ae===void 0)continue;let ee=ae.buffer,te=ae.type,se=ae.bytesPerElement,D=te===i.INT||te===i.UNSIGNED_INT||q.gpuType===lc;if(q.isInterleavedBufferAttribute){let z=q.data,H=z.stride,ie=q.offset;if(z.isInstancedInterleavedBuffer){for(let ne=0;ne<V.locationSize;ne++)p(V.location+ne,z.meshPerAttribute);b.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let ne=0;ne<V.locationSize;ne++)m(V.location+ne);i.bindBuffer(i.ARRAY_BUFFER,ee);for(let ne=0;ne<V.locationSize;ne++)M(V.location+ne,J/V.locationSize,te,Y,H*se,(ie+J/V.locationSize*ne)*se,D)}else{if(q.isInstancedBufferAttribute){for(let z=0;z<V.locationSize;z++)p(V.location+z,q.meshPerAttribute);b.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let z=0;z<V.locationSize;z++)m(V.location+z);i.bindBuffer(i.ARRAY_BUFFER,ee);for(let z=0;z<V.locationSize;z++)M(V.location+z,J/V.locationSize,te,Y,J*se,J/V.locationSize*z*se,D)}}else if(B!==void 0){let Y=B[Z];if(Y!==void 0)switch(Y.length){case 2:i.vertexAttrib2fv(V.location,Y);break;case 3:i.vertexAttrib3fv(V.location,Y);break;case 4:i.vertexAttrib4fv(V.location,Y);break;default:i.vertexAttrib1fv(V.location,Y)}}}}y()}function T(){E();for(let b in n){let P=n[b];for(let I in P){let U=P[I];for(let N in U)f(U[N].object),delete U[N];delete P[I]}delete n[b]}}function w(b){if(n[b.id]===void 0)return;let P=n[b.id];for(let I in P){let U=P[I];for(let N in U)f(U[N].object),delete U[N];delete P[I]}delete n[b.id]}function A(b){for(let P in n){let I=n[P];if(I[b.id]===void 0)continue;let U=I[b.id];for(let N in U)f(U[N].object),delete U[N];delete I[b.id]}}function E(){S(),o=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:E,resetDefaultState:S,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function Pv(i,e,t){let n;function s(c){n=c}function r(c,f){i.drawArrays(n,c,f),t.update(f,n,1)}function o(c,f,h){h!==0&&(i.drawArraysInstanced(n,c,f,h),t.update(f,n,h))}function a(c,f,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,f,0,h);let d=0;for(let g=0;g<h;g++)d+=f[g];t.update(d,n,1)}function l(c,f,h,u){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],f[g],u[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,f,0,u,0,h);let g=0;for(let v=0;v<h;v++)g+=f[v]*u[v];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Cv(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==fn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let E=A===Ji&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==bn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Mn&&!E)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",f=l(c);f!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let h=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:x,vertexTextures:T,maxSamples:w}}function Iv(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Yn,a=new Je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||n!==0||s;return s=u,n=h.length,d},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){t=f(h,u,0)},this.setState=function(h,u,d){let g=h.clippingPlanes,v=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!s||g===null||g.length===0||r&&!m)r?f(null):c();else{let y=r?0:n,M=y*4,x=p.clippingState||null;l.value=x,x=f(g,u,M,d);for(let T=0;T!==M;++T)x[T]=t[T];p.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function f(h,u,d,g){let v=h!==null?h.length:0,m=null;if(v!==0){if(m=l.value,g!==!0||m===null){let p=d+v*4,y=u.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,x=d;M!==v;++M,x+=4)o.copy(h[M]).applyMatrix4(y,a),o.normal.toArray(m,x),m[x+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function Lv(i){let e=new WeakMap;function t(o,a){return a===oc?o.mapping=As:a===ac&&(o.mapping=Es),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===oc||a===ac)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Fa(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Er=4,Bf=[.125,.215,.35,.446,.526,.582],Ls=20,wh=new ws,kf=new Be,_h=null,Th=0,Ah=0,Eh=!1,Is=(1+Math.sqrt(5))/2,Ar=1/Is,Vf=[new F(-Is,Ar,0),new F(Is,Ar,0),new F(-Ar,0,Is),new F(Ar,0,Is),new F(0,Is,-Ar),new F(0,Is,Ar),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],Dv=new F,Yc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=Dv}=r;_h=this._renderer.getRenderTarget(),Th=this._renderer.getActiveCubeFace(),Ah=this._renderer.getActiveMipmapLevel(),Eh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(_h,Th,Ah),this._renderer.xr.enabled=Eh,e.scissorTest=!1,Xc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===As||e.mapping===Es?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),_h=this._renderer.getRenderTarget(),Th=this._renderer.getActiveCubeFace(),Ah=this._renderer.getActiveMipmapLevel(),Eh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:nn,minFilter:nn,generateMipmaps:!1,type:Ji,format:fn,colorSpace:vs,depthBuffer:!1},s=Hf(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Hf(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Uv(r)),this._blurMaterial=Nv(r,e,t)}return s}_compileMaterial(e){let t=new Qe(this._lodPlanes[0],e);this._renderer.compile(t,wh)}_sceneToCubeUV(e,t,n,s,r){let l=new Ft(90,1,t,n),c=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(kf),h.toneMapping=_i,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let v=new Ht({name:"PMREM.Background",side:Wt,depthWrite:!1,depthTest:!1}),m=new Qe(new Hi,v),p=!1,y=e.background;y?y.isColor&&(v.color.copy(y),e.background=null,p=!0):(v.color.copy(kf),p=!0);for(let M=0;M<6;M++){let x=M%3;x===0?(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+f[M],r.y,r.z)):x===1?(l.up.set(0,0,c[M]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+f[M],r.z)):(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+f[M]));let T=this._cubeSize;Xc(s,x*T,M>2?T:0,T,T),h.setRenderTarget(s),p&&h.render(m,l),h.render(e,l)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=y}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===As||e.mapping===Es;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Gf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Qe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;Xc(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,wh)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Vf[(s-r-1)%Vf.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let f=3,h=new Qe(this._lodPlanes[s],c),u=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ls-1),v=r/g,m=isFinite(r)?1+Math.floor(f*v):Ls;m>Ls&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ls}`);let p=[],y=0;for(let A=0;A<Ls;++A){let E=A/v,S=Math.exp(-E*E/2);p.push(S),A===0?y+=S:A<m&&(y+=2*S)}for(let A=0;A<p.length;A++)p[A]=p[A]/y;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:M}=this;u.dTheta.value=g,u.mipInt.value=M-n;let x=this._sizeLods[s],T=3*x*(s>M-Er?s-M+Er:0),w=4*(this._cubeSize-x);Xc(t,T,w,3*x,2*x),l.setRenderTarget(t),l.render(h,wh)}};function Uv(i){let e=[],t=[],n=[],s=i,r=i-Er+1+Bf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-Er?l=Bf[o-i+Er-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),f=-c,h=1+c,u=[f,f,h,f,h,h,f,f,h,h,f,h],d=6,g=6,v=3,m=2,p=1,y=new Float32Array(v*g*d),M=new Float32Array(m*g*d),x=new Float32Array(p*g*d);for(let w=0;w<d;w++){let A=w%3*2/3-1,E=w>2?0:-1,S=[A,E,0,A+2/3,E,0,A+2/3,E+1,0,A,E,0,A+2/3,E+1,0,A,E+1,0];y.set(S,v*g*w),M.set(u,m*g*w);let b=[w,w,w,w,w,w];x.set(b,p*g*w)}let T=new st;T.setAttribute("position",new lt(y,v)),T.setAttribute("uv",new lt(M,m)),T.setAttribute("faceIndex",new lt(x,p)),e.push(T),s>Er&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Hf(i,e,t){let n=new ln(i,e,t);return n.texture.mapping=Ro,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Xc(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Nv(i,e,t){let n=new Float32Array(Ls),s=new F(0,1,0);return new Mt({name:"SphericalGaussianBlur",defines:{n:Ls,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Oh(),fragmentShader:`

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
		`,blending:wi,depthTest:!1,depthWrite:!1})}function Gf(){return new Mt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Oh(),fragmentShader:`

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
		`,blending:wi,depthTest:!1,depthWrite:!1})}function Wf(){return new Mt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Oh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:wi,depthTest:!1,depthWrite:!1})}function Oh(){return`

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
	`}function Fv(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===oc||l===ac,f=l===As||l===Es;if(c||f){let h=e.get(a),u=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return t===null&&(t=new Yc(i)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let d=a.image;return c&&d&&d.height>0||f&&d&&s(d)?(t===null&&(t=new Yc(i)),h=c?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let l=0,c=6;for(let f=0;f<c;f++)a[f]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Ov(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&fr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function zv(i,e,t,n){let s={},r=new WeakMap;function o(h){let u=h.target;u.index!==null&&e.remove(u.index);for(let g in u.attributes)e.remove(u.attributes[g]);u.removeEventListener("dispose",o),delete s[u.id];let d=r.get(u);d&&(e.remove(d),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function a(h,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,t.memory.geometries++),u}function l(h){let u=h.attributes;for(let d in u)e.update(u[d],i.ARRAY_BUFFER)}function c(h){let u=[],d=h.index,g=h.attributes.position,v=0;if(d!==null){let y=d.array;v=d.version;for(let M=0,x=y.length;M<x;M+=3){let T=y[M+0],w=y[M+1],A=y[M+2];u.push(T,w,w,A,A,T)}}else if(g!==void 0){let y=g.array;v=g.version;for(let M=0,x=y.length/3-1;M<x;M+=3){let T=M+0,w=M+1,A=M+2;u.push(T,w,w,A,A,T)}}else return;let m=new(xh(u)?uo:ho)(u,1);m.version=v;let p=r.get(h);p&&e.remove(p),r.set(h,m)}function f(h){let u=r.get(h);if(u){let d=h.index;d!==null&&u.version<d.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:f}}function Bv(i,e,t){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*o),t.update(d,n,1)}function c(u,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,u*o,g),t.update(d,n,g))}function f(u,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,n,1)}function h(u,d,g,v){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)c(u[p]/o,d[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,u,0,v,0,g);let p=0;for(let y=0;y<g;y++)p+=d[y]*v[y];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=f,this.renderMultiDrawInstances=h}function kv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Vv(i,e,t){let n=new WeakMap,s=new tt;function r(o,a,l){let c=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=f!==void 0?f.length:0,u=n.get(a);if(u===void 0||u.count!==h){let S=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",S)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],M=0;d===!0&&(M=1),g===!0&&(M=2),v===!0&&(M=3);let x=a.attributes.position.count*M,T=1;x>e.maxTextureSize&&(T=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let w=new Float32Array(x*T*4*h),A=new ao(w,x,T,h);A.type=Mn,A.needsUpdate=!0;let E=M*4;for(let b=0;b<h;b++){let P=m[b],I=p[b],U=y[b],N=x*T*4*b;for(let G=0;G<P.count;G++){let B=G*E;d===!0&&(s.fromBufferAttribute(P,G),w[N+B+0]=s.x,w[N+B+1]=s.y,w[N+B+2]=s.z,w[N+B+3]=0),g===!0&&(s.fromBufferAttribute(I,G),w[N+B+4]=s.x,w[N+B+5]=s.y,w[N+B+6]=s.z,w[N+B+7]=0),v===!0&&(s.fromBufferAttribute(U,G),w[N+B+8]=s.x,w[N+B+9]=s.y,w[N+B+10]=s.z,w[N+B+11]=U.itemSize===4?s.w:1)}}u={count:h,texture:A,size:new Ye(x,T)},n.set(a,u),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Hv(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,f=l.geometry,h=e.get(l,f);if(s.get(h)!==c&&(e.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return h}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var ld=new Kt,Xf=new xo(1,1),hd=new ao,ud=new Ua,fd=new po,qf=[],Yf=[],Jf=new Float32Array(16),Zf=new Float32Array(9),jf=new Float32Array(4);function Pr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=qf[s];if(r===void 0&&(r=new Float32Array(s),qf[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function zt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Bt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Zc(i,e){let t=Yf[e];t===void 0&&(t=new Int32Array(e),Yf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Gv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Wv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;i.uniform2fv(this.addr,e),Bt(t,e)}}function Xv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(zt(t,e))return;i.uniform3fv(this.addr,e),Bt(t,e)}}function qv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;i.uniform4fv(this.addr,e),Bt(t,e)}}function Yv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Bt(t,e)}else{if(zt(t,n))return;jf.set(n),i.uniformMatrix2fv(this.addr,!1,jf),Bt(t,n)}}function Jv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Bt(t,e)}else{if(zt(t,n))return;Zf.set(n),i.uniformMatrix3fv(this.addr,!1,Zf),Bt(t,n)}}function Zv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Bt(t,e)}else{if(zt(t,n))return;Jf.set(n),i.uniformMatrix4fv(this.addr,!1,Jf),Bt(t,n)}}function jv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Kv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;i.uniform2iv(this.addr,e),Bt(t,e)}}function Qv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;i.uniform3iv(this.addr,e),Bt(t,e)}}function $v(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;i.uniform4iv(this.addr,e),Bt(t,e)}}function ex(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function tx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;i.uniform2uiv(this.addr,e),Bt(t,e)}}function nx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;i.uniform3uiv(this.addr,e),Bt(t,e)}}function ix(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;i.uniform4uiv(this.addr,e),Bt(t,e)}}function sx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Xf.compareFunction=mh,r=Xf):r=ld,t.setTexture2D(e||r,s)}function rx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||ud,s)}function ox(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||fd,s)}function ax(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||hd,s)}function cx(i){switch(i){case 5126:return Gv;case 35664:return Wv;case 35665:return Xv;case 35666:return qv;case 35674:return Yv;case 35675:return Jv;case 35676:return Zv;case 5124:case 35670:return jv;case 35667:case 35671:return Kv;case 35668:case 35672:return Qv;case 35669:case 35673:return $v;case 5125:return ex;case 36294:return tx;case 36295:return nx;case 36296:return ix;case 35678:case 36198:case 36298:case 36306:case 35682:return sx;case 35679:case 36299:case 36307:return rx;case 35680:case 36300:case 36308:case 36293:return ox;case 36289:case 36303:case 36311:case 36292:return ax}}function lx(i,e){i.uniform1fv(this.addr,e)}function hx(i,e){let t=Pr(e,this.size,2);i.uniform2fv(this.addr,t)}function ux(i,e){let t=Pr(e,this.size,3);i.uniform3fv(this.addr,t)}function fx(i,e){let t=Pr(e,this.size,4);i.uniform4fv(this.addr,t)}function dx(i,e){let t=Pr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function px(i,e){let t=Pr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function mx(i,e){let t=Pr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function gx(i,e){i.uniform1iv(this.addr,e)}function vx(i,e){i.uniform2iv(this.addr,e)}function xx(i,e){i.uniform3iv(this.addr,e)}function yx(i,e){i.uniform4iv(this.addr,e)}function bx(i,e){i.uniform1uiv(this.addr,e)}function Mx(i,e){i.uniform2uiv(this.addr,e)}function Sx(i,e){i.uniform3uiv(this.addr,e)}function wx(i,e){i.uniform4uiv(this.addr,e)}function _x(i,e,t){let n=this.cache,s=e.length,r=Zc(t,s);zt(n,r)||(i.uniform1iv(this.addr,r),Bt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||ld,r[o])}function Tx(i,e,t){let n=this.cache,s=e.length,r=Zc(t,s);zt(n,r)||(i.uniform1iv(this.addr,r),Bt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||ud,r[o])}function Ax(i,e,t){let n=this.cache,s=e.length,r=Zc(t,s);zt(n,r)||(i.uniform1iv(this.addr,r),Bt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||fd,r[o])}function Ex(i,e,t){let n=this.cache,s=e.length,r=Zc(t,s);zt(n,r)||(i.uniform1iv(this.addr,r),Bt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||hd,r[o])}function Rx(i){switch(i){case 5126:return lx;case 35664:return hx;case 35665:return ux;case 35666:return fx;case 35674:return dx;case 35675:return px;case 35676:return mx;case 5124:case 35670:return gx;case 35667:case 35671:return vx;case 35668:case 35672:return xx;case 35669:case 35673:return yx;case 5125:return bx;case 36294:return Mx;case 36295:return Sx;case 36296:return wx;case 35678:case 36198:case 36298:case 36306:case 35682:return _x;case 35679:case 36299:case 36307:return Tx;case 35680:case 36300:case 36308:case 36293:return Ax;case 36289:case 36303:case 36311:case 36292:return Ex}}var Ph=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=cx(t.type)}},Ch=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Rx(t.type)}},Ih=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Rh=/(\w+)(\])?(\[|\.)?/g;function Kf(i,e){i.seq.push(e),i.map[e.id]=e}function Px(i,e,t){let n=i.name,s=n.length;for(Rh.lastIndex=0;;){let r=Rh.exec(n),o=Rh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Kf(t,c===void 0?new Ph(a,i,e):new Ch(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new Ih(a),Kf(t,h)),t=h}}}var Rr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Px(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Qf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Cx=37297,Ix=0;function Lx(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var $f=new Je;function Dx(i){ct._getMatrix($f,ct.workingColorSpace,i);let e=`mat3( ${$f.elements.map(t=>t.toFixed(4))} )`;switch(ct.getTransfer(i)){case ro:return[e,"LinearTransferOETF"];case pt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function ed(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Lx(i.getShaderSource(e),a)}else return r}function Ux(i,e){let t=Dx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Nx(i,e){let t;switch(e){case gf:t="Linear";break;case vf:t="Reinhard";break;case xf:t="Cineon";break;case yf:t="ACESFilmic";break;case Mf:t="AgX";break;case Sf:t="Neutral";break;case bf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var qc=new F;function Fx(){ct.getLuminanceCoefficients(qc);let i=qc.x.toFixed(4),e=qc.y.toFixed(4),t=qc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ox(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Uo).join(`
`)}function zx(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Bx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Uo(i){return i!==""}function td(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function nd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var kx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Lh(i){return i.replace(kx,Hx)}var Vx=new Map;function Hx(i,e){let t=$e[e];if(t===void 0){let n=Vx.get(e);if(n!==void 0)t=$e[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Lh(t)}var Gx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function id(i){return i.replace(Gx,Wx)}function Wx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function sd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Xx(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ih?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ju?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===$n&&(e="SHADOWMAP_TYPE_VSM"),e}function qx(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case As:case Es:e="ENVMAP_TYPE_CUBE";break;case Ro:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Yx(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Es:e="ENVMAP_MODE_REFRACTION";break}return e}function Jx(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case rc:e="ENVMAP_BLENDING_MULTIPLY";break;case pf:e="ENVMAP_BLENDING_MIX";break;case mf:e="ENVMAP_BLENDING_ADD";break}return e}function Zx(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function jx(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Xx(t),c=qx(t),f=Yx(t),h=Jx(t),u=Zx(t),d=Ox(t),g=zx(r),v=s.createProgram(),m,p,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Uo).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Uo).join(`
`),p.length>0&&(p+=`
`)):(m=[sd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Uo).join(`
`),p=[sd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+f:"",t.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==_i?"#define TONE_MAPPING":"",t.toneMapping!==_i?$e.tonemapping_pars_fragment:"",t.toneMapping!==_i?Nx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",$e.colorspace_pars_fragment,Ux("linearToOutputTexel",t.outputColorSpace),Fx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Uo).join(`
`)),o=Lh(o),o=td(o,t),o=nd(o,t),a=Lh(a),a=td(a,t),a=nd(a,t),o=id(o),a=id(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===gh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===gh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=y+m+o,x=y+p+a,T=Qf(s,s.VERTEX_SHADER,M),w=Qf(s,s.FRAGMENT_SHADER,x);s.attachShader(v,T),s.attachShader(v,w),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function A(P){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(v)||"",U=s.getShaderInfoLog(T)||"",N=s.getShaderInfoLog(w)||"",G=I.trim(),B=U.trim(),Z=N.trim(),V=!0,q=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,T,w);else{let Y=ed(s,T,"vertex"),J=ed(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+G+`
`+Y+`
`+J)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(B===""||Z==="")&&(q=!1);q&&(P.diagnostics={runnable:V,programLog:G,vertexShader:{log:B,prefix:m},fragmentShader:{log:Z,prefix:p}})}s.deleteShader(T),s.deleteShader(w),E=new Rr(s,v),S=Bx(s,v)}let E;this.getUniforms=function(){return E===void 0&&A(this),E};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(v,Cx)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ix++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=T,this.fragmentShader=w,this}var Kx=0,Dh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Uh(e),t.set(e,n)),n}},Uh=class{constructor(e){this.id=Kx++,this.code=e,this.usedTimes=0}};function Qx(i,e,t,n,s,r,o){let a=new lo,l=new Dh,c=new Set,f=[],h=s.logarithmicDepthBuffer,u=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,b,P,I,U){let N=I.fog,G=U.geometry,B=S.isMeshStandardMaterial?I.environment:null,Z=(S.isMeshStandardMaterial?t:e).get(S.envMap||B),V=Z&&Z.mapping===Ro?Z.image.height:null,q=g[S.type];S.precision!==null&&(d=s.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));let Y=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,J=Y!==void 0?Y.length:0,ae=0;G.morphAttributes.position!==void 0&&(ae=1),G.morphAttributes.normal!==void 0&&(ae=2),G.morphAttributes.color!==void 0&&(ae=3);let ee,te,se,D;if(q){let at=ei[q];ee=at.vertexShader,te=at.fragmentShader}else ee=S.vertexShader,te=S.fragmentShader,l.update(S),se=l.getVertexShaderID(S),D=l.getFragmentShaderID(S);let z=i.getRenderTarget(),H=i.state.buffers.depth.getReversed(),ie=U.isInstancedMesh===!0,ne=U.isBatchedMesh===!0,ce=!!S.map,Se=!!S.matcap,L=!!Z,Pe=!!S.aoMap,xe=!!S.lightMap,ue=!!S.bumpMap,le=!!S.normalMap,Ne=!!S.displacementMap,ye=!!S.emissiveMap,ge=!!S.metalnessMap,Fe=!!S.roughnessMap,Ie=S.anisotropy>0,C=S.clearcoat>0,_=S.dispersion>0,k=S.iridescence>0,Q=S.sheen>0,re=S.transmission>0,j=Ie&&!!S.anisotropyMap,Te=C&&!!S.clearcoatMap,de=C&&!!S.clearcoatNormalMap,Ce=C&&!!S.clearcoatRoughnessMap,Re=k&&!!S.iridescenceMap,he=k&&!!S.iridescenceThicknessMap,we=Q&&!!S.sheenColorMap,ke=Q&&!!S.sheenRoughnessMap,Le=!!S.specularMap,Me=!!S.specularColorMap,We=!!S.specularIntensityMap,O=re&&!!S.transmissionMap,me=re&&!!S.thicknessMap,be=!!S.gradientMap,Ae=!!S.alphaMap,fe=S.alphaTest>0,oe=!!S.alphaHash,De=!!S.extensions,ze=_i;S.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(ze=i.toneMapping);let rt={shaderID:q,shaderType:S.type,shaderName:S.name,vertexShader:ee,fragmentShader:te,defines:S.defines,customVertexShaderID:se,customFragmentShaderID:D,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:ne,batchingColor:ne&&U._colorsTexture!==null,instancing:ie,instancingColor:ie&&U.instanceColor!==null,instancingMorph:ie&&U.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:z===null?i.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:vs,alphaToCoverage:!!S.alphaToCoverage,map:ce,matcap:Se,envMap:L,envMapMode:L&&Z.mapping,envMapCubeUVHeight:V,aoMap:Pe,lightMap:xe,bumpMap:ue,normalMap:le,displacementMap:u&&Ne,emissiveMap:ye,normalMapObjectSpace:le&&S.normalMapType===Af,normalMapTangentSpace:le&&S.normalMapType===Gc,metalnessMap:ge,roughnessMap:Fe,anisotropy:Ie,anisotropyMap:j,clearcoat:C,clearcoatMap:Te,clearcoatNormalMap:de,clearcoatRoughnessMap:Ce,dispersion:_,iridescence:k,iridescenceMap:Re,iridescenceThicknessMap:he,sheen:Q,sheenColorMap:we,sheenRoughnessMap:ke,specularMap:Le,specularColorMap:Me,specularIntensityMap:We,transmission:re,transmissionMap:O,thicknessMap:me,gradientMap:be,opaque:S.transparent===!1&&S.blending===ms&&S.alphaToCoverage===!1,alphaMap:Ae,alphaTest:fe,alphaHash:oe,combine:S.combine,mapUv:ce&&v(S.map.channel),aoMapUv:Pe&&v(S.aoMap.channel),lightMapUv:xe&&v(S.lightMap.channel),bumpMapUv:ue&&v(S.bumpMap.channel),normalMapUv:le&&v(S.normalMap.channel),displacementMapUv:Ne&&v(S.displacementMap.channel),emissiveMapUv:ye&&v(S.emissiveMap.channel),metalnessMapUv:ge&&v(S.metalnessMap.channel),roughnessMapUv:Fe&&v(S.roughnessMap.channel),anisotropyMapUv:j&&v(S.anisotropyMap.channel),clearcoatMapUv:Te&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:de&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Re&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:he&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:we&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:ke&&v(S.sheenRoughnessMap.channel),specularMapUv:Le&&v(S.specularMap.channel),specularColorMapUv:Me&&v(S.specularColorMap.channel),specularIntensityMapUv:We&&v(S.specularIntensityMap.channel),transmissionMapUv:O&&v(S.transmissionMap.channel),thicknessMapUv:me&&v(S.thicknessMap.channel),alphaMapUv:Ae&&v(S.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(le||Ie),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!G.attributes.uv&&(ce||Ae),fog:!!N,useFog:S.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:H,skinning:U.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:ae,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:ze,decodeVideoTexture:ce&&S.map.isVideoTexture===!0&&ct.getTransfer(S.map.colorSpace)===pt,decodeVideoTextureEmissive:ye&&S.emissiveMap.isVideoTexture===!0&&ct.getTransfer(S.emissiveMap.colorSpace)===pt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===mt,flipSided:S.side===Wt,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:De&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(De&&S.extensions.multiDraw===!0||ne)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return rt.vertexUv1s=c.has(1),rt.vertexUv2s=c.has(2),rt.vertexUv3s=c.has(3),c.clear(),rt}function p(S){let b=[];if(S.shaderID?b.push(S.shaderID):(b.push(S.customVertexShaderID),b.push(S.customFragmentShaderID)),S.defines!==void 0)for(let P in S.defines)b.push(P),b.push(S.defines[P]);return S.isRawShaderMaterial===!1&&(y(b,S),M(b,S),b.push(i.outputColorSpace)),b.push(S.customProgramCacheKey),b.join()}function y(S,b){S.push(b.precision),S.push(b.outputColorSpace),S.push(b.envMapMode),S.push(b.envMapCubeUVHeight),S.push(b.mapUv),S.push(b.alphaMapUv),S.push(b.lightMapUv),S.push(b.aoMapUv),S.push(b.bumpMapUv),S.push(b.normalMapUv),S.push(b.displacementMapUv),S.push(b.emissiveMapUv),S.push(b.metalnessMapUv),S.push(b.roughnessMapUv),S.push(b.anisotropyMapUv),S.push(b.clearcoatMapUv),S.push(b.clearcoatNormalMapUv),S.push(b.clearcoatRoughnessMapUv),S.push(b.iridescenceMapUv),S.push(b.iridescenceThicknessMapUv),S.push(b.sheenColorMapUv),S.push(b.sheenRoughnessMapUv),S.push(b.specularMapUv),S.push(b.specularColorMapUv),S.push(b.specularIntensityMapUv),S.push(b.transmissionMapUv),S.push(b.thicknessMapUv),S.push(b.combine),S.push(b.fogExp2),S.push(b.sizeAttenuation),S.push(b.morphTargetsCount),S.push(b.morphAttributeCount),S.push(b.numDirLights),S.push(b.numPointLights),S.push(b.numSpotLights),S.push(b.numSpotLightMaps),S.push(b.numHemiLights),S.push(b.numRectAreaLights),S.push(b.numDirLightShadows),S.push(b.numPointLightShadows),S.push(b.numSpotLightShadows),S.push(b.numSpotLightShadowsWithMaps),S.push(b.numLightProbes),S.push(b.shadowMapType),S.push(b.toneMapping),S.push(b.numClippingPlanes),S.push(b.numClipIntersection),S.push(b.depthPacking)}function M(S,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),S.push(a.mask)}function x(S){let b=g[S.type],P;if(b){let I=ei[b];P=Of.clone(I.uniforms)}else P=S.uniforms;return P}function T(S,b){let P;for(let I=0,U=f.length;I<U;I++){let N=f[I];if(N.cacheKey===b){P=N,++P.usedTimes;break}}return P===void 0&&(P=new jx(i,b,S,r),f.push(P)),P}function w(S){if(--S.usedTimes===0){let b=f.indexOf(S);f[b]=f[f.length-1],f.pop(),S.destroy()}}function A(S){l.remove(S)}function E(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:T,releaseProgram:w,releaseShaderCache:A,programs:f,dispose:E}}function $x(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function e1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function rd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function od(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h,u,d,g,v,m){let p=i[e];return p===void 0?(p={id:h.id,object:h,geometry:u,material:d,groupOrder:g,renderOrder:h.renderOrder,z:v,group:m},i[e]=p):(p.id=h.id,p.object=h,p.geometry=u,p.material=d,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=v,p.group=m),e++,p}function a(h,u,d,g,v,m){let p=o(h,u,d,g,v,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):t.push(p)}function l(h,u,d,g,v,m){let p=o(h,u,d,g,v,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function c(h,u){t.length>1&&t.sort(h||e1),n.length>1&&n.sort(u||rd),s.length>1&&s.sort(u||rd)}function f(){for(let h=e,u=i.length;h<u;h++){let d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:f,sort:c}}function t1(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new od,i.set(n,[o])):s>=r.length?(o=new od,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function n1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new F,color:new Be};break;case"SpotLight":t={position:new F,direction:new F,color:new Be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new Be,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new Be,groundColor:new Be};break;case"RectAreaLight":t={color:new Be,position:new F,halfWidth:new F,halfHeight:new F};break}return i[e.id]=t,t}}}function i1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var s1=0;function r1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function o1(i){let e=new n1,t=i1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new F);let s=new F,r=new ot,o=new ot;function a(c){let f=0,h=0,u=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,g=0,v=0,m=0,p=0,y=0,M=0,x=0,T=0,w=0,A=0;c.sort(r1);for(let S=0,b=c.length;S<b;S++){let P=c[S],I=P.color,U=P.intensity,N=P.distance,G=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)f+=I.r*U,h+=I.g*U,u+=I.b*U;else if(P.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(P.sh.coefficients[B],U);A++}else if(P.isDirectionalLight){let B=e.get(P);if(B.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let Z=P.shadow,V=t.get(P);V.shadowIntensity=Z.intensity,V.shadowBias=Z.bias,V.shadowNormalBias=Z.normalBias,V.shadowRadius=Z.radius,V.shadowMapSize=Z.mapSize,n.directionalShadow[d]=V,n.directionalShadowMap[d]=G,n.directionalShadowMatrix[d]=P.shadow.matrix,y++}n.directional[d]=B,d++}else if(P.isSpotLight){let B=e.get(P);B.position.setFromMatrixPosition(P.matrixWorld),B.color.copy(I).multiplyScalar(U),B.distance=N,B.coneCos=Math.cos(P.angle),B.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),B.decay=P.decay,n.spot[v]=B;let Z=P.shadow;if(P.map&&(n.spotLightMap[T]=P.map,T++,Z.updateMatrices(P),P.castShadow&&w++),n.spotLightMatrix[v]=Z.matrix,P.castShadow){let V=t.get(P);V.shadowIntensity=Z.intensity,V.shadowBias=Z.bias,V.shadowNormalBias=Z.normalBias,V.shadowRadius=Z.radius,V.shadowMapSize=Z.mapSize,n.spotShadow[v]=V,n.spotShadowMap[v]=G,x++}v++}else if(P.isRectAreaLight){let B=e.get(P);B.color.copy(I).multiplyScalar(U),B.halfWidth.set(P.width*.5,0,0),B.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=B,m++}else if(P.isPointLight){let B=e.get(P);if(B.color.copy(P.color).multiplyScalar(P.intensity),B.distance=P.distance,B.decay=P.decay,P.castShadow){let Z=P.shadow,V=t.get(P);V.shadowIntensity=Z.intensity,V.shadowBias=Z.bias,V.shadowNormalBias=Z.normalBias,V.shadowRadius=Z.radius,V.shadowMapSize=Z.mapSize,V.shadowCameraNear=Z.camera.near,V.shadowCameraFar=Z.camera.far,n.pointShadow[g]=V,n.pointShadowMap[g]=G,n.pointShadowMatrix[g]=P.shadow.matrix,M++}n.point[g]=B,g++}else if(P.isHemisphereLight){let B=e.get(P);B.skyColor.copy(P.color).multiplyScalar(U),B.groundColor.copy(P.groundColor).multiplyScalar(U),n.hemi[p]=B,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=_e.LTC_FLOAT_1,n.rectAreaLTC2=_e.LTC_FLOAT_2):(n.rectAreaLTC1=_e.LTC_HALF_1,n.rectAreaLTC2=_e.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=h,n.ambient[2]=u;let E=n.hash;(E.directionalLength!==d||E.pointLength!==g||E.spotLength!==v||E.rectAreaLength!==m||E.hemiLength!==p||E.numDirectionalShadows!==y||E.numPointShadows!==M||E.numSpotShadows!==x||E.numSpotMaps!==T||E.numLightProbes!==A)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=x+T-w,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=A,E.directionalLength=d,E.pointLength=g,E.spotLength=v,E.rectAreaLength=m,E.hemiLength=p,E.numDirectionalShadows=y,E.numPointShadows=M,E.numSpotShadows=x,E.numSpotMaps=T,E.numLightProbes=A,n.version=s1++)}function l(c,f){let h=0,u=0,d=0,g=0,v=0,m=f.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){let M=c[p];if(M.isDirectionalLight){let x=n.directional[h];x.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),h++}else if(M.isSpotLight){let x=n.spot[d];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),d++}else if(M.isRectAreaLight){let x=n.rectArea[g];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),x.halfWidth.set(M.width*.5,0,0),x.halfHeight.set(0,M.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){let x=n.point[u];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),u++}else if(M.isHemisphereLight){let x=n.hemi[v];x.direction.setFromMatrixPosition(M.matrixWorld),x.direction.transformDirection(m),v++}}}return{setup:a,setupView:l,state:n}}function ad(i){let e=new o1(i),t=[],n=[];function s(f){c.camera=f,t.length=0,n.length=0}function r(f){t.push(f)}function o(f){n.push(f)}function a(){e.setup(t)}function l(f){e.setupView(t,f)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function a1(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new ad(i),e.set(s,[a])):r>=o.length?(a=new ad(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var c1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,l1=`uniform sampler2D shadow_pass;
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
}`;function h1(i,e,t){let n=new gr,s=new Ye,r=new Ye,o=new tt,a=new Ba({depthPacking:Tf}),l=new ka,c={},f=t.maxTextureSize,h={[bi]:Wt,[Wt]:bi,[mt]:mt},u=new Mt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ye},radius:{value:4}},vertexShader:c1,fragmentShader:l1}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let g=new st;g.setAttribute("position",new lt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Qe(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ih;let p=this.type;this.render=function(w,A,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let S=i.getRenderTarget(),b=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),I=i.state;I.setBlending(wi),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let U=p!==$n&&this.type===$n,N=p===$n&&this.type!==$n;for(let G=0,B=w.length;G<B;G++){let Z=w[G],V=Z.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let q=V.getFrameExtents();if(s.multiply(q),r.copy(V.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/q.x),s.x=r.x*q.x,V.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/q.y),s.y=r.y*q.y,V.mapSize.y=r.y)),V.map===null||U===!0||N===!0){let J=this.type!==$n?{minFilter:cn,magFilter:cn}:{};V.map!==null&&V.map.dispose(),V.map=new ln(s.x,s.y,J),V.map.texture.name=Z.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();let Y=V.getViewportCount();for(let J=0;J<Y;J++){let ae=V.getViewport(J);o.set(r.x*ae.x,r.y*ae.y,r.x*ae.z,r.y*ae.w),I.viewport(o),V.updateMatrices(Z,J),n=V.getFrustum(),x(A,E,V.camera,Z,this.type)}V.isPointLightShadow!==!0&&this.type===$n&&y(V,E),V.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(S,b,P)};function y(w,A){let E=e.update(v);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new ln(s.x,s.y)),u.uniforms.shadow_pass.value=w.map.texture,u.uniforms.resolution.value=w.mapSize,u.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(A,null,E,u,v,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(A,null,E,d,v,null)}function M(w,A,E,S){let b=null,P=E.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(P!==void 0)b=P;else if(b=E.isPointLight===!0?l:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let I=b.uuid,U=A.uuid,N=c[I];N===void 0&&(N={},c[I]=N);let G=N[U];G===void 0&&(G=b.clone(),N[U]=G,A.addEventListener("dispose",T)),b=G}if(b.visible=A.visible,b.wireframe=A.wireframe,S===$n?b.side=A.shadowSide!==null?A.shadowSide:A.side:b.side=A.shadowSide!==null?A.shadowSide:h[A.side],b.alphaMap=A.alphaMap,b.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,b.map=A.map,b.clipShadows=A.clipShadows,b.clippingPlanes=A.clippingPlanes,b.clipIntersection=A.clipIntersection,b.displacementMap=A.displacementMap,b.displacementScale=A.displacementScale,b.displacementBias=A.displacementBias,b.wireframeLinewidth=A.wireframeLinewidth,b.linewidth=A.linewidth,E.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let I=i.properties.get(b);I.light=E}return b}function x(w,A,E,S,b){if(w.visible===!1)return;if(w.layers.test(A.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&b===$n)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,w.matrixWorld);let U=e.update(w),N=w.material;if(Array.isArray(N)){let G=U.groups;for(let B=0,Z=G.length;B<Z;B++){let V=G[B],q=N[V.materialIndex];if(q&&q.visible){let Y=M(w,q,S,b);w.onBeforeShadow(i,w,A,E,U,Y,V),i.renderBufferDirect(E,null,U,Y,w,V),w.onAfterShadow(i,w,A,E,U,Y,V)}}}else if(N.visible){let G=M(w,N,S,b);w.onBeforeShadow(i,w,A,E,U,G,null),i.renderBufferDirect(E,null,U,G,w,null),w.onAfterShadow(i,w,A,E,U,G,null)}}let I=w.children;for(let U=0,N=I.length;U<N;U++)x(I[U],A,E,S,b)}function T(w){w.target.removeEventListener("dispose",T);for(let E in c){let S=c[E],b=w.target.uuid;b in S&&(S[b].dispose(),delete S[b])}}}var u1={[Qa]:$a,[ec]:ic,[tc]:sc,[gs]:nc,[$a]:Qa,[ic]:ec,[sc]:tc,[nc]:gs};function f1(i,e){function t(){let O=!1,me=new tt,be=null,Ae=new tt(0,0,0,0);return{setMask:function(fe){be!==fe&&!O&&(i.colorMask(fe,fe,fe,fe),be=fe)},setLocked:function(fe){O=fe},setClear:function(fe,oe,De,ze,rt){rt===!0&&(fe*=ze,oe*=ze,De*=ze),me.set(fe,oe,De,ze),Ae.equals(me)===!1&&(i.clearColor(fe,oe,De,ze),Ae.copy(me))},reset:function(){O=!1,be=null,Ae.set(-1,0,0,0)}}}function n(){let O=!1,me=!1,be=null,Ae=null,fe=null;return{setReversed:function(oe){if(me!==oe){let De=e.get("EXT_clip_control");oe?De.clipControlEXT(De.LOWER_LEFT_EXT,De.ZERO_TO_ONE_EXT):De.clipControlEXT(De.LOWER_LEFT_EXT,De.NEGATIVE_ONE_TO_ONE_EXT),me=oe;let ze=fe;fe=null,this.setClear(ze)}},getReversed:function(){return me},setTest:function(oe){oe?z(i.DEPTH_TEST):H(i.DEPTH_TEST)},setMask:function(oe){be!==oe&&!O&&(i.depthMask(oe),be=oe)},setFunc:function(oe){if(me&&(oe=u1[oe]),Ae!==oe){switch(oe){case Qa:i.depthFunc(i.NEVER);break;case $a:i.depthFunc(i.ALWAYS);break;case ec:i.depthFunc(i.LESS);break;case gs:i.depthFunc(i.LEQUAL);break;case tc:i.depthFunc(i.EQUAL);break;case nc:i.depthFunc(i.GEQUAL);break;case ic:i.depthFunc(i.GREATER);break;case sc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ae=oe}},setLocked:function(oe){O=oe},setClear:function(oe){fe!==oe&&(me&&(oe=1-oe),i.clearDepth(oe),fe=oe)},reset:function(){O=!1,be=null,Ae=null,fe=null,me=!1}}}function s(){let O=!1,me=null,be=null,Ae=null,fe=null,oe=null,De=null,ze=null,rt=null;return{setTest:function(at){O||(at?z(i.STENCIL_TEST):H(i.STENCIL_TEST))},setMask:function(at){me!==at&&!O&&(i.stencilMask(at),me=at)},setFunc:function(at,An,En){(be!==at||Ae!==An||fe!==En)&&(i.stencilFunc(at,An,En),be=at,Ae=An,fe=En)},setOp:function(at,An,En){(oe!==at||De!==An||ze!==En)&&(i.stencilOp(at,An,En),oe=at,De=An,ze=En)},setLocked:function(at){O=at},setClear:function(at){rt!==at&&(i.clearStencil(at),rt=at)},reset:function(){O=!1,me=null,be=null,Ae=null,fe=null,oe=null,De=null,ze=null,rt=null}}}let r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap,f={},h={},u=new WeakMap,d=[],g=null,v=!1,m=null,p=null,y=null,M=null,x=null,T=null,w=null,A=new Be(0,0,0),E=0,S=!1,b=null,P=null,I=null,U=null,N=null,G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,Z=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(V)[1]),B=Z>=1):V.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),B=Z>=2);let q=null,Y={},J=i.getParameter(i.SCISSOR_BOX),ae=i.getParameter(i.VIEWPORT),ee=new tt().fromArray(J),te=new tt().fromArray(ae);function se(O,me,be,Ae){let fe=new Uint8Array(4),oe=i.createTexture();i.bindTexture(O,oe),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let De=0;De<be;De++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(me,0,i.RGBA,1,1,Ae,0,i.RGBA,i.UNSIGNED_BYTE,fe):i.texImage2D(me+De,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,fe);return oe}let D={};D[i.TEXTURE_2D]=se(i.TEXTURE_2D,i.TEXTURE_2D,1),D[i.TEXTURE_CUBE_MAP]=se(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),D[i.TEXTURE_2D_ARRAY]=se(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),D[i.TEXTURE_3D]=se(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),z(i.DEPTH_TEST),o.setFunc(gs),ue(!1),le(nh),z(i.CULL_FACE),Pe(wi);function z(O){f[O]!==!0&&(i.enable(O),f[O]=!0)}function H(O){f[O]!==!1&&(i.disable(O),f[O]=!1)}function ie(O,me){return h[O]!==me?(i.bindFramebuffer(O,me),h[O]=me,O===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=me),O===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=me),!0):!1}function ne(O,me){let be=d,Ae=!1;if(O){be=u.get(me),be===void 0&&(be=[],u.set(me,be));let fe=O.textures;if(be.length!==fe.length||be[0]!==i.COLOR_ATTACHMENT0){for(let oe=0,De=fe.length;oe<De;oe++)be[oe]=i.COLOR_ATTACHMENT0+oe;be.length=fe.length,Ae=!0}}else be[0]!==i.BACK&&(be[0]=i.BACK,Ae=!0);Ae&&i.drawBuffers(be)}function ce(O){return g!==O?(i.useProgram(O),g=O,!0):!1}let Se={[Vi]:i.FUNC_ADD,[ju]:i.FUNC_SUBTRACT,[Ku]:i.FUNC_REVERSE_SUBTRACT};Se[Qu]=i.MIN,Se[$u]=i.MAX;let L={[ef]:i.ZERO,[tf]:i.ONE,[nf]:i.SRC_COLOR,[Ea]:i.SRC_ALPHA,[lf]:i.SRC_ALPHA_SATURATE,[af]:i.DST_COLOR,[rf]:i.DST_ALPHA,[sf]:i.ONE_MINUS_SRC_COLOR,[Ra]:i.ONE_MINUS_SRC_ALPHA,[cf]:i.ONE_MINUS_DST_COLOR,[of]:i.ONE_MINUS_DST_ALPHA,[hf]:i.CONSTANT_COLOR,[uf]:i.ONE_MINUS_CONSTANT_COLOR,[ff]:i.CONSTANT_ALPHA,[df]:i.ONE_MINUS_CONSTANT_ALPHA};function Pe(O,me,be,Ae,fe,oe,De,ze,rt,at){if(O===wi){v===!0&&(H(i.BLEND),v=!1);return}if(v===!1&&(z(i.BLEND),v=!0),O!==Zu){if(O!==m||at!==S){if((p!==Vi||x!==Vi)&&(i.blendEquation(i.FUNC_ADD),p=Vi,x=Vi),at)switch(O){case ms:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ts:i.blendFunc(i.ONE,i.ONE);break;case sh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case rh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case ms:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ts:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case sh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case rh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}y=null,M=null,T=null,w=null,A.set(0,0,0),E=0,m=O,S=at}return}fe=fe||me,oe=oe||be,De=De||Ae,(me!==p||fe!==x)&&(i.blendEquationSeparate(Se[me],Se[fe]),p=me,x=fe),(be!==y||Ae!==M||oe!==T||De!==w)&&(i.blendFuncSeparate(L[be],L[Ae],L[oe],L[De]),y=be,M=Ae,T=oe,w=De),(ze.equals(A)===!1||rt!==E)&&(i.blendColor(ze.r,ze.g,ze.b,rt),A.copy(ze),E=rt),m=O,S=!1}function xe(O,me){O.side===mt?H(i.CULL_FACE):z(i.CULL_FACE);let be=O.side===Wt;me&&(be=!be),ue(be),O.blending===ms&&O.transparent===!1?Pe(wi):Pe(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let Ae=O.stencilWrite;a.setTest(Ae),Ae&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),ye(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?z(i.SAMPLE_ALPHA_TO_COVERAGE):H(i.SAMPLE_ALPHA_TO_COVERAGE)}function ue(O){b!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),b=O)}function le(O){O!==qu?(z(i.CULL_FACE),O!==P&&(O===nh?i.cullFace(i.BACK):O===Yu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):H(i.CULL_FACE),P=O}function Ne(O){O!==I&&(B&&i.lineWidth(O),I=O)}function ye(O,me,be){O?(z(i.POLYGON_OFFSET_FILL),(U!==me||N!==be)&&(i.polygonOffset(me,be),U=me,N=be)):H(i.POLYGON_OFFSET_FILL)}function ge(O){O?z(i.SCISSOR_TEST):H(i.SCISSOR_TEST)}function Fe(O){O===void 0&&(O=i.TEXTURE0+G-1),q!==O&&(i.activeTexture(O),q=O)}function Ie(O,me,be){be===void 0&&(q===null?be=i.TEXTURE0+G-1:be=q);let Ae=Y[be];Ae===void 0&&(Ae={type:void 0,texture:void 0},Y[be]=Ae),(Ae.type!==O||Ae.texture!==me)&&(q!==be&&(i.activeTexture(be),q=be),i.bindTexture(O,me||D[O]),Ae.type=O,Ae.texture=me)}function C(){let O=Y[q];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function _(){try{i.compressedTexImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function k(){try{i.compressedTexImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Q(){try{i.texSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function re(){try{i.texSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function j(){try{i.compressedTexSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Te(){try{i.compressedTexSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function de(){try{i.texStorage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ce(){try{i.texStorage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Re(){try{i.texImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function he(){try{i.texImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function we(O){ee.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),ee.copy(O))}function ke(O){te.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),te.copy(O))}function Le(O,me){let be=c.get(me);be===void 0&&(be=new WeakMap,c.set(me,be));let Ae=be.get(O);Ae===void 0&&(Ae=i.getUniformBlockIndex(me,O.name),be.set(O,Ae))}function Me(O,me){let Ae=c.get(me).get(O);l.get(me)!==Ae&&(i.uniformBlockBinding(me,Ae,O.__bindingPointIndex),l.set(me,Ae))}function We(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},q=null,Y={},h={},u=new WeakMap,d=[],g=null,v=!1,m=null,p=null,y=null,M=null,x=null,T=null,w=null,A=new Be(0,0,0),E=0,S=!1,b=null,P=null,I=null,U=null,N=null,ee.set(0,0,i.canvas.width,i.canvas.height),te.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:z,disable:H,bindFramebuffer:ie,drawBuffers:ne,useProgram:ce,setBlending:Pe,setMaterial:xe,setFlipSided:ue,setCullFace:le,setLineWidth:Ne,setPolygonOffset:ye,setScissorTest:ge,activeTexture:Fe,bindTexture:Ie,unbindTexture:C,compressedTexImage2D:_,compressedTexImage3D:k,texImage2D:Re,texImage3D:he,updateUBOMapping:Le,uniformBlockBinding:Me,texStorage2D:de,texStorage3D:Ce,texSubImage2D:Q,texSubImage3D:re,compressedTexSubImage2D:j,compressedTexSubImage3D:Te,scissor:we,viewport:ke,reset:We}}function d1(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ye,f=new WeakMap,h,u=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,_){return d?new OffscreenCanvas(C,_):ur("canvas")}function v(C,_,k){let Q=1,re=Ie(C);if((re.width>k||re.height>k)&&(Q=k/Math.max(re.width,re.height)),Q<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let j=Math.floor(Q*re.width),Te=Math.floor(Q*re.height);h===void 0&&(h=g(j,Te));let de=_?g(j,Te):h;return de.width=j,de.height=Te,de.getContext("2d").drawImage(C,0,0,j,Te),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+j+"x"+Te+")."),de}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),C;return C}function m(C){return C.generateMipmaps}function p(C){i.generateMipmap(C)}function y(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(C,_,k,Q,re=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let j=_;if(_===i.RED&&(k===i.FLOAT&&(j=i.R32F),k===i.HALF_FLOAT&&(j=i.R16F),k===i.UNSIGNED_BYTE&&(j=i.R8)),_===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(j=i.R8UI),k===i.UNSIGNED_SHORT&&(j=i.R16UI),k===i.UNSIGNED_INT&&(j=i.R32UI),k===i.BYTE&&(j=i.R8I),k===i.SHORT&&(j=i.R16I),k===i.INT&&(j=i.R32I)),_===i.RG&&(k===i.FLOAT&&(j=i.RG32F),k===i.HALF_FLOAT&&(j=i.RG16F),k===i.UNSIGNED_BYTE&&(j=i.RG8)),_===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(j=i.RG8UI),k===i.UNSIGNED_SHORT&&(j=i.RG16UI),k===i.UNSIGNED_INT&&(j=i.RG32UI),k===i.BYTE&&(j=i.RG8I),k===i.SHORT&&(j=i.RG16I),k===i.INT&&(j=i.RG32I)),_===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(j=i.RGB8UI),k===i.UNSIGNED_SHORT&&(j=i.RGB16UI),k===i.UNSIGNED_INT&&(j=i.RGB32UI),k===i.BYTE&&(j=i.RGB8I),k===i.SHORT&&(j=i.RGB16I),k===i.INT&&(j=i.RGB32I)),_===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),k===i.UNSIGNED_INT&&(j=i.RGBA32UI),k===i.BYTE&&(j=i.RGBA8I),k===i.SHORT&&(j=i.RGBA16I),k===i.INT&&(j=i.RGBA32I)),_===i.RGB&&(k===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),_===i.RGBA){let Te=re?ro:ct.getTransfer(Q);k===i.FLOAT&&(j=i.RGBA32F),k===i.HALF_FLOAT&&(j=i.RGBA16F),k===i.UNSIGNED_BYTE&&(j=Te===pt?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function x(C,_){let k;return C?_===null||_===Yi||_===wr?k=i.DEPTH24_STENCIL8:_===Mn?k=i.DEPTH32F_STENCIL8:_===Sr&&(k=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Yi||_===wr?k=i.DEPTH_COMPONENT24:_===Mn?k=i.DEPTH_COMPONENT32F:_===Sr&&(k=i.DEPTH_COMPONENT16),k}function T(C,_){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==cn&&C.minFilter!==nn?Math.log2(Math.max(_.width,_.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?_.mipmaps.length:1}function w(C){let _=C.target;_.removeEventListener("dispose",w),E(_),_.isVideoTexture&&f.delete(_)}function A(C){let _=C.target;_.removeEventListener("dispose",A),b(_)}function E(C){let _=n.get(C);if(_.__webglInit===void 0)return;let k=C.source,Q=u.get(k);if(Q){let re=Q[_.__cacheKey];re.usedTimes--,re.usedTimes===0&&S(C),Object.keys(Q).length===0&&u.delete(k)}n.remove(C)}function S(C){let _=n.get(C);i.deleteTexture(_.__webglTexture);let k=C.source,Q=u.get(k);delete Q[_.__cacheKey],o.memory.textures--}function b(C){let _=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(_.__webglFramebuffer[Q]))for(let re=0;re<_.__webglFramebuffer[Q].length;re++)i.deleteFramebuffer(_.__webglFramebuffer[Q][re]);else i.deleteFramebuffer(_.__webglFramebuffer[Q]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[Q])}else{if(Array.isArray(_.__webglFramebuffer))for(let Q=0;Q<_.__webglFramebuffer.length;Q++)i.deleteFramebuffer(_.__webglFramebuffer[Q]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let Q=0;Q<_.__webglColorRenderbuffer.length;Q++)_.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[Q]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let k=C.textures;for(let Q=0,re=k.length;Q<re;Q++){let j=n.get(k[Q]);j.__webglTexture&&(i.deleteTexture(j.__webglTexture),o.memory.textures--),n.remove(k[Q])}n.remove(C)}let P=0;function I(){P=0}function U(){let C=P;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),P+=1,C}function N(C){let _=[];return _.push(C.wrapS),_.push(C.wrapT),_.push(C.wrapR||0),_.push(C.magFilter),_.push(C.minFilter),_.push(C.anisotropy),_.push(C.internalFormat),_.push(C.format),_.push(C.type),_.push(C.generateMipmaps),_.push(C.premultiplyAlpha),_.push(C.flipY),_.push(C.unpackAlignment),_.push(C.colorSpace),_.join()}function G(C,_){let k=n.get(C);if(C.isVideoTexture&&ge(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&k.__version!==C.version){let Q=C.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{D(k,C,_);return}}else C.isExternalTexture&&(k.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+_)}function B(C,_){let k=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&k.__version!==C.version){D(k,C,_);return}t.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+_)}function Z(C,_){let k=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&k.__version!==C.version){D(k,C,_);return}t.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+_)}function V(C,_){let k=n.get(C);if(C.version>0&&k.__version!==C.version){z(k,C,_);return}t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+_)}let q={[cr]:i.REPEAT,[ki]:i.CLAMP_TO_EDGE,[Pa]:i.MIRRORED_REPEAT},Y={[cn]:i.NEAREST,[wf]:i.NEAREST_MIPMAP_NEAREST,[Po]:i.NEAREST_MIPMAP_LINEAR,[nn]:i.LINEAR,[cc]:i.LINEAR_MIPMAP_NEAREST,[qi]:i.LINEAR_MIPMAP_LINEAR},J={[Ef]:i.NEVER,[Df]:i.ALWAYS,[Rf]:i.LESS,[mh]:i.LEQUAL,[Pf]:i.EQUAL,[Lf]:i.GEQUAL,[Cf]:i.GREATER,[If]:i.NOTEQUAL};function ae(C,_){if(_.type===Mn&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===nn||_.magFilter===cc||_.magFilter===Po||_.magFilter===qi||_.minFilter===nn||_.minFilter===cc||_.minFilter===Po||_.minFilter===qi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,q[_.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,q[_.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,q[_.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,Y[_.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,Y[_.minFilter]),_.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,J[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===cn||_.minFilter!==Po&&_.minFilter!==qi||_.type===Mn&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let k=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function ee(C,_){let k=!1;C.__webglInit===void 0&&(C.__webglInit=!0,_.addEventListener("dispose",w));let Q=_.source,re=u.get(Q);re===void 0&&(re={},u.set(Q,re));let j=N(_);if(j!==C.__cacheKey){re[j]===void 0&&(re[j]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,k=!0),re[j].usedTimes++;let Te=re[C.__cacheKey];Te!==void 0&&(re[C.__cacheKey].usedTimes--,Te.usedTimes===0&&S(_)),C.__cacheKey=j,C.__webglTexture=re[j].texture}return k}function te(C,_,k){return Math.floor(Math.floor(C/k)/_)}function se(C,_,k,Q){let j=C.updateRanges;if(j.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,k,Q,_.data);else{j.sort((he,we)=>he.start-we.start);let Te=0;for(let he=1;he<j.length;he++){let we=j[Te],ke=j[he],Le=we.start+we.count,Me=te(ke.start,_.width,4),We=te(we.start,_.width,4);ke.start<=Le+1&&Me===We&&te(ke.start+ke.count-1,_.width,4)===Me?we.count=Math.max(we.count,ke.start+ke.count-we.start):(++Te,j[Te]=ke)}j.length=Te+1;let de=i.getParameter(i.UNPACK_ROW_LENGTH),Ce=i.getParameter(i.UNPACK_SKIP_PIXELS),Re=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let he=0,we=j.length;he<we;he++){let ke=j[he],Le=Math.floor(ke.start/4),Me=Math.ceil(ke.count/4),We=Le%_.width,O=Math.floor(Le/_.width),me=Me,be=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,We),i.pixelStorei(i.UNPACK_SKIP_ROWS,O),t.texSubImage2D(i.TEXTURE_2D,0,We,O,me,be,k,Q,_.data)}C.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,de),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ce),i.pixelStorei(i.UNPACK_SKIP_ROWS,Re)}}function D(C,_,k){let Q=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(Q=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(Q=i.TEXTURE_3D);let re=ee(C,_),j=_.source;t.bindTexture(Q,C.__webglTexture,i.TEXTURE0+k);let Te=n.get(j);if(j.version!==Te.__version||re===!0){t.activeTexture(i.TEXTURE0+k);let de=ct.getPrimaries(ct.workingColorSpace),Ce=_.colorSpace===Ti?null:ct.getPrimaries(_.colorSpace),Re=_.colorSpace===Ti||de===Ce?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);let he=v(_.image,!1,s.maxTextureSize);he=Fe(_,he);let we=r.convert(_.format,_.colorSpace),ke=r.convert(_.type),Le=M(_.internalFormat,we,ke,_.colorSpace,_.isVideoTexture);ae(Q,_);let Me,We=_.mipmaps,O=_.isVideoTexture!==!0,me=Te.__version===void 0||re===!0,be=j.dataReady,Ae=T(_,he);if(_.isDepthTexture)Le=x(_.format===_r,_.type),me&&(O?t.texStorage2D(i.TEXTURE_2D,1,Le,he.width,he.height):t.texImage2D(i.TEXTURE_2D,0,Le,he.width,he.height,0,we,ke,null));else if(_.isDataTexture)if(We.length>0){O&&me&&t.texStorage2D(i.TEXTURE_2D,Ae,Le,We[0].width,We[0].height);for(let fe=0,oe=We.length;fe<oe;fe++)Me=We[fe],O?be&&t.texSubImage2D(i.TEXTURE_2D,fe,0,0,Me.width,Me.height,we,ke,Me.data):t.texImage2D(i.TEXTURE_2D,fe,Le,Me.width,Me.height,0,we,ke,Me.data);_.generateMipmaps=!1}else O?(me&&t.texStorage2D(i.TEXTURE_2D,Ae,Le,he.width,he.height),be&&se(_,he,we,ke)):t.texImage2D(i.TEXTURE_2D,0,Le,he.width,he.height,0,we,ke,he.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){O&&me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ae,Le,We[0].width,We[0].height,he.depth);for(let fe=0,oe=We.length;fe<oe;fe++)if(Me=We[fe],_.format!==fn)if(we!==null)if(O){if(be)if(_.layerUpdates.size>0){let De=Sh(Me.width,Me.height,_.format,_.type);for(let ze of _.layerUpdates){let rt=Me.data.subarray(ze*De/Me.data.BYTES_PER_ELEMENT,(ze+1)*De/Me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,fe,0,0,ze,Me.width,Me.height,1,we,rt)}_.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,fe,0,0,0,Me.width,Me.height,he.depth,we,Me.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,fe,Le,Me.width,Me.height,he.depth,0,Me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else O?be&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,fe,0,0,0,Me.width,Me.height,he.depth,we,ke,Me.data):t.texImage3D(i.TEXTURE_2D_ARRAY,fe,Le,Me.width,Me.height,he.depth,0,we,ke,Me.data)}else{O&&me&&t.texStorage2D(i.TEXTURE_2D,Ae,Le,We[0].width,We[0].height);for(let fe=0,oe=We.length;fe<oe;fe++)Me=We[fe],_.format!==fn?we!==null?O?be&&t.compressedTexSubImage2D(i.TEXTURE_2D,fe,0,0,Me.width,Me.height,we,Me.data):t.compressedTexImage2D(i.TEXTURE_2D,fe,Le,Me.width,Me.height,0,Me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):O?be&&t.texSubImage2D(i.TEXTURE_2D,fe,0,0,Me.width,Me.height,we,ke,Me.data):t.texImage2D(i.TEXTURE_2D,fe,Le,Me.width,Me.height,0,we,ke,Me.data)}else if(_.isDataArrayTexture)if(O){if(me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ae,Le,he.width,he.height,he.depth),be)if(_.layerUpdates.size>0){let fe=Sh(he.width,he.height,_.format,_.type);for(let oe of _.layerUpdates){let De=he.data.subarray(oe*fe/he.data.BYTES_PER_ELEMENT,(oe+1)*fe/he.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,oe,he.width,he.height,1,we,ke,De)}_.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,we,ke,he.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Le,he.width,he.height,he.depth,0,we,ke,he.data);else if(_.isData3DTexture)O?(me&&t.texStorage3D(i.TEXTURE_3D,Ae,Le,he.width,he.height,he.depth),be&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,we,ke,he.data)):t.texImage3D(i.TEXTURE_3D,0,Le,he.width,he.height,he.depth,0,we,ke,he.data);else if(_.isFramebufferTexture){if(me)if(O)t.texStorage2D(i.TEXTURE_2D,Ae,Le,he.width,he.height);else{let fe=he.width,oe=he.height;for(let De=0;De<Ae;De++)t.texImage2D(i.TEXTURE_2D,De,Le,fe,oe,0,we,ke,null),fe>>=1,oe>>=1}}else if(We.length>0){if(O&&me){let fe=Ie(We[0]);t.texStorage2D(i.TEXTURE_2D,Ae,Le,fe.width,fe.height)}for(let fe=0,oe=We.length;fe<oe;fe++)Me=We[fe],O?be&&t.texSubImage2D(i.TEXTURE_2D,fe,0,0,we,ke,Me):t.texImage2D(i.TEXTURE_2D,fe,Le,we,ke,Me);_.generateMipmaps=!1}else if(O){if(me){let fe=Ie(he);t.texStorage2D(i.TEXTURE_2D,Ae,Le,fe.width,fe.height)}be&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,we,ke,he)}else t.texImage2D(i.TEXTURE_2D,0,Le,we,ke,he);m(_)&&p(Q),Te.__version=j.version,_.onUpdate&&_.onUpdate(_)}C.__version=_.version}function z(C,_,k){if(_.image.length!==6)return;let Q=ee(C,_),re=_.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+k);let j=n.get(re);if(re.version!==j.__version||Q===!0){t.activeTexture(i.TEXTURE0+k);let Te=ct.getPrimaries(ct.workingColorSpace),de=_.colorSpace===Ti?null:ct.getPrimaries(_.colorSpace),Ce=_.colorSpace===Ti||Te===de?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce);let Re=_.isCompressedTexture||_.image[0].isCompressedTexture,he=_.image[0]&&_.image[0].isDataTexture,we=[];for(let oe=0;oe<6;oe++)!Re&&!he?we[oe]=v(_.image[oe],!0,s.maxCubemapSize):we[oe]=he?_.image[oe].image:_.image[oe],we[oe]=Fe(_,we[oe]);let ke=we[0],Le=r.convert(_.format,_.colorSpace),Me=r.convert(_.type),We=M(_.internalFormat,Le,Me,_.colorSpace),O=_.isVideoTexture!==!0,me=j.__version===void 0||Q===!0,be=re.dataReady,Ae=T(_,ke);ae(i.TEXTURE_CUBE_MAP,_);let fe;if(Re){O&&me&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ae,We,ke.width,ke.height);for(let oe=0;oe<6;oe++){fe=we[oe].mipmaps;for(let De=0;De<fe.length;De++){let ze=fe[De];_.format!==fn?Le!==null?O?be&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,De,0,0,ze.width,ze.height,Le,ze.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,De,We,ze.width,ze.height,0,ze.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,De,0,0,ze.width,ze.height,Le,Me,ze.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,De,We,ze.width,ze.height,0,Le,Me,ze.data)}}}else{if(fe=_.mipmaps,O&&me){fe.length>0&&Ae++;let oe=Ie(we[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ae,We,oe.width,oe.height)}for(let oe=0;oe<6;oe++)if(he){O?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,we[oe].width,we[oe].height,Le,Me,we[oe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,We,we[oe].width,we[oe].height,0,Le,Me,we[oe].data);for(let De=0;De<fe.length;De++){let rt=fe[De].image[oe].image;O?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,De+1,0,0,rt.width,rt.height,Le,Me,rt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,De+1,We,rt.width,rt.height,0,Le,Me,rt.data)}}else{O?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,Le,Me,we[oe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,We,Le,Me,we[oe]);for(let De=0;De<fe.length;De++){let ze=fe[De];O?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,De+1,0,0,Le,Me,ze.image[oe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,De+1,We,Le,Me,ze.image[oe])}}}m(_)&&p(i.TEXTURE_CUBE_MAP),j.__version=re.version,_.onUpdate&&_.onUpdate(_)}C.__version=_.version}function H(C,_,k,Q,re,j){let Te=r.convert(k.format,k.colorSpace),de=r.convert(k.type),Ce=M(k.internalFormat,Te,de,k.colorSpace),Re=n.get(_),he=n.get(k);if(he.__renderTarget=_,!Re.__hasExternalTextures){let we=Math.max(1,_.width>>j),ke=Math.max(1,_.height>>j);re===i.TEXTURE_3D||re===i.TEXTURE_2D_ARRAY?t.texImage3D(re,j,Ce,we,ke,_.depth,0,Te,de,null):t.texImage2D(re,j,Ce,we,ke,0,Te,de,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),ye(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,re,he.__webglTexture,0,Ne(_)):(re===i.TEXTURE_2D||re>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Q,re,he.__webglTexture,j),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ie(C,_,k){if(i.bindRenderbuffer(i.RENDERBUFFER,C),_.depthBuffer){let Q=_.depthTexture,re=Q&&Q.isDepthTexture?Q.type:null,j=x(_.stencilBuffer,re),Te=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=Ne(_);ye(_)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,de,j,_.width,_.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,de,j,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,j,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Te,i.RENDERBUFFER,C)}else{let Q=_.textures;for(let re=0;re<Q.length;re++){let j=Q[re],Te=r.convert(j.format,j.colorSpace),de=r.convert(j.type),Ce=M(j.internalFormat,Te,de,j.colorSpace),Re=Ne(_);k&&ye(_)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Re,Ce,_.width,_.height):ye(_)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Re,Ce,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,Ce,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ne(C,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Q=n.get(_.depthTexture);Q.__renderTarget=_,(!Q.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),G(_.depthTexture,0);let re=Q.__webglTexture,j=Ne(_);if(_.depthTexture.format===lr)ye(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,re,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,re,0);else if(_.depthTexture.format===_r)ye(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,re,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,re,0);else throw new Error("Unknown depthTexture format")}function ce(C){let _=n.get(C),k=C.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==C.depthTexture){let Q=C.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),Q){let re=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,Q.removeEventListener("dispose",re)};Q.addEventListener("dispose",re),_.__depthDisposeCallback=re}_.__boundDepthTexture=Q}if(C.depthTexture&&!_.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");let Q=C.texture.mipmaps;Q&&Q.length>0?ne(_.__webglFramebuffer[0],C):ne(_.__webglFramebuffer,C)}else if(k){_.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[Q]),_.__webglDepthbuffer[Q]===void 0)_.__webglDepthbuffer[Q]=i.createRenderbuffer(),ie(_.__webglDepthbuffer[Q],C,!1);else{let re=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=_.__webglDepthbuffer[Q];i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,j)}}else{let Q=C.texture.mipmaps;if(Q&&Q.length>0?t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),ie(_.__webglDepthbuffer,C,!1);else{let re=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,j)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Se(C,_,k){let Q=n.get(C);_!==void 0&&H(Q.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&ce(C)}function L(C){let _=C.texture,k=n.get(C),Q=n.get(_);C.addEventListener("dispose",A);let re=C.textures,j=C.isWebGLCubeRenderTarget===!0,Te=re.length>1;if(Te||(Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture()),Q.__version=_.version,o.memory.textures++),j){k.__webglFramebuffer=[];for(let de=0;de<6;de++)if(_.mipmaps&&_.mipmaps.length>0){k.__webglFramebuffer[de]=[];for(let Ce=0;Ce<_.mipmaps.length;Ce++)k.__webglFramebuffer[de][Ce]=i.createFramebuffer()}else k.__webglFramebuffer[de]=i.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){k.__webglFramebuffer=[];for(let de=0;de<_.mipmaps.length;de++)k.__webglFramebuffer[de]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(Te)for(let de=0,Ce=re.length;de<Ce;de++){let Re=n.get(re[de]);Re.__webglTexture===void 0&&(Re.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&ye(C)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let de=0;de<re.length;de++){let Ce=re[de];k.__webglColorRenderbuffer[de]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[de]);let Re=r.convert(Ce.format,Ce.colorSpace),he=r.convert(Ce.type),we=M(Ce.internalFormat,Re,he,Ce.colorSpace,C.isXRRenderTarget===!0),ke=Ne(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,ke,we,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,k.__webglColorRenderbuffer[de])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),ie(k.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(j){t.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture),ae(i.TEXTURE_CUBE_MAP,_);for(let de=0;de<6;de++)if(_.mipmaps&&_.mipmaps.length>0)for(let Ce=0;Ce<_.mipmaps.length;Ce++)H(k.__webglFramebuffer[de][Ce],C,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ce);else H(k.__webglFramebuffer[de],C,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);m(_)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Te){for(let de=0,Ce=re.length;de<Ce;de++){let Re=re[de],he=n.get(Re),we=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(we=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(we,he.__webglTexture),ae(we,Re),H(k.__webglFramebuffer,C,Re,i.COLOR_ATTACHMENT0+de,we,0),m(Re)&&p(we)}t.unbindTexture()}else{let de=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(de=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(de,Q.__webglTexture),ae(de,_),_.mipmaps&&_.mipmaps.length>0)for(let Ce=0;Ce<_.mipmaps.length;Ce++)H(k.__webglFramebuffer[Ce],C,_,i.COLOR_ATTACHMENT0,de,Ce);else H(k.__webglFramebuffer,C,_,i.COLOR_ATTACHMENT0,de,0);m(_)&&p(de),t.unbindTexture()}C.depthBuffer&&ce(C)}function Pe(C){let _=C.textures;for(let k=0,Q=_.length;k<Q;k++){let re=_[k];if(m(re)){let j=y(C),Te=n.get(re).__webglTexture;t.bindTexture(j,Te),p(j),t.unbindTexture()}}}let xe=[],ue=[];function le(C){if(C.samples>0){if(ye(C)===!1){let _=C.textures,k=C.width,Q=C.height,re=i.COLOR_BUFFER_BIT,j=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Te=n.get(C),de=_.length>1;if(de)for(let Re=0;Re<_.length;Re++)t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer);let Ce=C.texture.mipmaps;Ce&&Ce.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let Re=0;Re<_.length;Re++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(re|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(re|=i.STENCIL_BUFFER_BIT)),de){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Te.__webglColorRenderbuffer[Re]);let he=n.get(_[Re]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,he,0)}i.blitFramebuffer(0,0,k,Q,0,0,k,Q,re,i.NEAREST),l===!0&&(xe.length=0,ue.length=0,xe.push(i.COLOR_ATTACHMENT0+Re),C.depthBuffer&&C.resolveDepthBuffer===!1&&(xe.push(j),ue.push(j),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ue)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,xe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),de)for(let Re=0;Re<_.length;Re++){t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,Te.__webglColorRenderbuffer[Re]);let he=n.get(_[Re]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.TEXTURE_2D,he,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){let _=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function Ne(C){return Math.min(s.maxSamples,C.samples)}function ye(C){let _=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function ge(C){let _=o.render.frame;f.get(C)!==_&&(f.set(C,_),C.update())}function Fe(C,_){let k=C.colorSpace,Q=C.format,re=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||k!==vs&&k!==Ti&&(ct.getTransfer(k)===pt?(Q!==fn||re!==bn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),_}function Ie(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=I,this.setTexture2D=G,this.setTexture2DArray=B,this.setTexture3D=Z,this.setTextureCube=V,this.rebindTextures=Se,this.setupRenderTarget=L,this.updateRenderTargetMipmap=Pe,this.updateMultisampleRenderTarget=le,this.setupDepthRenderbuffer=ce,this.setupFrameBufferTexture=H,this.useMultisampledRTT=ye}function p1(i,e){function t(n,s=Ti){let r,o=ct.getTransfer(s);if(n===bn)return i.UNSIGNED_BYTE;if(n===hc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===uc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===hh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===uh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ch)return i.BYTE;if(n===lh)return i.SHORT;if(n===Sr)return i.UNSIGNED_SHORT;if(n===lc)return i.INT;if(n===Yi)return i.UNSIGNED_INT;if(n===Mn)return i.FLOAT;if(n===Ji)return i.HALF_FLOAT;if(n===fh)return i.ALPHA;if(n===dh)return i.RGB;if(n===fn)return i.RGBA;if(n===lr)return i.DEPTH_COMPONENT;if(n===_r)return i.DEPTH_STENCIL;if(n===Tr)return i.RED;if(n===fc)return i.RED_INTEGER;if(n===ph)return i.RG;if(n===dc)return i.RG_INTEGER;if(n===pc)return i.RGBA_INTEGER;if(n===Co||n===Io||n===Lo||n===Do)if(o===pt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Co)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Do)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Co)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Io)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Lo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Do)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===mc||n===gc||n===vc||n===xc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===mc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===gc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===vc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===xc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===yc||n===bc||n===Mc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===yc||n===bc)return o===pt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Mc)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Sc||n===wc||n===_c||n===Tc||n===Ac||n===Ec||n===Rc||n===Pc||n===Cc||n===Ic||n===Lc||n===Dc||n===Uc||n===Nc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Sc)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===wc)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===_c)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Tc)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ac)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ec)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Rc)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Pc)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Cc)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ic)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Lc)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Dc)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Uc)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Nc)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Fc||n===Oc||n===zc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Fc)return o===pt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Oc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===zc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Bc||n===kc||n===Vc||n===Hc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Bc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===kc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Vc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Hc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===wr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var m1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,g1=`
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

}`,Nh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new yo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Mt({vertexShader:m1,fragmentShader:g1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Qe(new un(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Fh=class extends Mi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,f=null,h=null,u=null,d=null,g=null,v=typeof XRWebGLBinding<"u",m=new Nh,p={},y=t.getContextAttributes(),M=null,x=null,T=[],w=[],A=new Ye,E=null,S=new Ft;S.viewport=new tt;let b=new Ft;b.viewport=new tt;let P=[S,b],I=new Ka,U=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(D){let z=T[D];return z===void 0&&(z=new pr,T[D]=z),z.getTargetRaySpace()},this.getControllerGrip=function(D){let z=T[D];return z===void 0&&(z=new pr,T[D]=z),z.getGripSpace()},this.getHand=function(D){let z=T[D];return z===void 0&&(z=new pr,T[D]=z),z.getHandSpace()};function G(D){let z=w.indexOf(D.inputSource);if(z===-1)return;let H=T[z];H!==void 0&&(H.update(D.inputSource,D.frame,c||o),H.dispatchEvent({type:D.type,data:D.inputSource}))}function B(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",Z);for(let D=0;D<T.length;D++){let z=w[D];z!==null&&(w[D]=null,T[D].disconnect(z))}U=null,N=null,m.reset();for(let D in p)delete p[D];e.setRenderTarget(M),d=null,u=null,h=null,s=null,x=null,se.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(D){r=D,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(D){a=D,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(D){c=D},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(D){if(s=D,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",B),s.addEventListener("inputsourceschange",Z),y.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(A),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let H=null,ie=null,ne=null;y.depth&&(ne=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,H=y.stencil?_r:lr,ie=y.stencil?wr:Yi);let ce={colorFormat:t.RGBA8,depthFormat:ne,scaleFactor:r};h=this.getBinding(),u=h.createProjectionLayer(ce),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),x=new ln(u.textureWidth,u.textureHeight,{format:fn,type:bn,depthTexture:new xo(u.textureWidth,u.textureHeight,ie,void 0,void 0,void 0,void 0,void 0,void 0,H),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let H={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,H),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new ln(d.framebufferWidth,d.framebufferHeight,{format:fn,type:bn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),se.setContext(s),se.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Z(D){for(let z=0;z<D.removed.length;z++){let H=D.removed[z],ie=w.indexOf(H);ie>=0&&(w[ie]=null,T[ie].disconnect(H))}for(let z=0;z<D.added.length;z++){let H=D.added[z],ie=w.indexOf(H);if(ie===-1){for(let ce=0;ce<T.length;ce++)if(ce>=w.length){w.push(H),ie=ce;break}else if(w[ce]===null){w[ce]=H,ie=ce;break}if(ie===-1)break}let ne=T[ie];ne&&ne.connect(H)}}let V=new F,q=new F;function Y(D,z,H){V.setFromMatrixPosition(z.matrixWorld),q.setFromMatrixPosition(H.matrixWorld);let ie=V.distanceTo(q),ne=z.projectionMatrix.elements,ce=H.projectionMatrix.elements,Se=ne[14]/(ne[10]-1),L=ne[14]/(ne[10]+1),Pe=(ne[9]+1)/ne[5],xe=(ne[9]-1)/ne[5],ue=(ne[8]-1)/ne[0],le=(ce[8]+1)/ce[0],Ne=Se*ue,ye=Se*le,ge=ie/(-ue+le),Fe=ge*-ue;if(z.matrixWorld.decompose(D.position,D.quaternion,D.scale),D.translateX(Fe),D.translateZ(ge),D.matrixWorld.compose(D.position,D.quaternion,D.scale),D.matrixWorldInverse.copy(D.matrixWorld).invert(),ne[10]===-1)D.projectionMatrix.copy(z.projectionMatrix),D.projectionMatrixInverse.copy(z.projectionMatrixInverse);else{let Ie=Se+ge,C=L+ge,_=Ne-Fe,k=ye+(ie-Fe),Q=Pe*L/C*Ie,re=xe*L/C*Ie;D.projectionMatrix.makePerspective(_,k,Q,re,Ie,C),D.projectionMatrixInverse.copy(D.projectionMatrix).invert()}}function J(D,z){z===null?D.matrixWorld.copy(D.matrix):D.matrixWorld.multiplyMatrices(z.matrixWorld,D.matrix),D.matrixWorldInverse.copy(D.matrixWorld).invert()}this.updateCamera=function(D){if(s===null)return;let z=D.near,H=D.far;m.texture!==null&&(m.depthNear>0&&(z=m.depthNear),m.depthFar>0&&(H=m.depthFar)),I.near=b.near=S.near=z,I.far=b.far=S.far=H,(U!==I.near||N!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),U=I.near,N=I.far),I.layers.mask=D.layers.mask|6,S.layers.mask=I.layers.mask&3,b.layers.mask=I.layers.mask&5;let ie=D.parent,ne=I.cameras;J(I,ie);for(let ce=0;ce<ne.length;ce++)J(ne[ce],ie);ne.length===2?Y(I,S,b):I.projectionMatrix.copy(S.projectionMatrix),ae(D,I,ie)};function ae(D,z,H){H===null?D.matrix.copy(z.matrixWorld):(D.matrix.copy(H.matrixWorld),D.matrix.invert(),D.matrix.multiply(z.matrixWorld)),D.matrix.decompose(D.position,D.quaternion,D.scale),D.updateMatrixWorld(!0),D.projectionMatrix.copy(z.projectionMatrix),D.projectionMatrixInverse.copy(z.projectionMatrixInverse),D.isPerspectiveCamera&&(D.fov=hr*2*Math.atan(1/D.projectionMatrix.elements[5]),D.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(D){l=D,u!==null&&(u.fixedFoveation=D),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=D)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function(D){return p[D]};let ee=null;function te(D,z){if(f=z.getViewerPose(c||o),g=z,f!==null){let H=f.views;d!==null&&(e.setRenderTargetFramebuffer(x,d.framebuffer),e.setRenderTarget(x));let ie=!1;H.length!==I.cameras.length&&(I.cameras.length=0,ie=!0);for(let L=0;L<H.length;L++){let Pe=H[L],xe=null;if(d!==null)xe=d.getViewport(Pe);else{let le=h.getViewSubImage(u,Pe);xe=le.viewport,L===0&&(e.setRenderTargetTextures(x,le.colorTexture,le.depthStencilTexture),e.setRenderTarget(x))}let ue=P[L];ue===void 0&&(ue=new Ft,ue.layers.enable(L),ue.viewport=new tt,P[L]=ue),ue.matrix.fromArray(Pe.transform.matrix),ue.matrix.decompose(ue.position,ue.quaternion,ue.scale),ue.projectionMatrix.fromArray(Pe.projectionMatrix),ue.projectionMatrixInverse.copy(ue.projectionMatrix).invert(),ue.viewport.set(xe.x,xe.y,xe.width,xe.height),L===0&&(I.matrix.copy(ue.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),ie===!0&&I.cameras.push(ue)}let ne=s.enabledFeatures;if(ne&&ne.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){h=n.getBinding();let L=h.getDepthInformation(H[0]);L&&L.isValid&&L.texture&&m.init(L,s.renderState)}if(ne&&ne.includes("camera-access")&&v){e.state.unbindTexture(),h=n.getBinding();for(let L=0;L<H.length;L++){let Pe=H[L].camera;if(Pe){let xe=p[Pe];xe||(xe=new yo,p[Pe]=xe);let ue=h.getCameraImage(Pe);xe.sourceTexture=ue}}}}for(let H=0;H<T.length;H++){let ie=w[H],ne=T[H];ie!==null&&ne!==void 0&&ne.update(ie,z,c||o)}ee&&ee(D,z),z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:z}),g=null}let se=new cd;se.setAnimationLoop(te),this.setAnimationLoop=function(D){ee=D},this.dispose=function(){}}},Cs=new hn,v1=new ot;function x1(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,yh(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,y,M,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),f(m,p)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&d(m,p,x)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,y,M):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Wt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Wt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let y=e.get(p),M=y.envMap,x=y.envMapRotation;M&&(m.envMap.value=M,Cs.copy(x),Cs.x*=-1,Cs.y*=-1,Cs.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Cs.y*=-1,Cs.z*=-1),m.envMapRotation.value.setFromMatrix4(v1.makeRotationFromEuler(Cs)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,y,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=M*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function f(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Wt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let y=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function y1(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,M){let x=M.program;n.uniformBlockBinding(y,x)}function c(y,M){let x=s[y.id];x===void 0&&(g(y),x=f(y),s[y.id]=x,y.addEventListener("dispose",m));let T=M.program;n.updateUBOMapping(y,T);let w=e.render.frame;r[y.id]!==w&&(u(y),r[y.id]=w)}function f(y){let M=h();y.__bindingPointIndex=M;let x=i.createBuffer(),T=y.__size,w=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,T,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,x),x}function h(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){let M=s[y.id],x=y.uniforms,T=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let w=0,A=x.length;w<A;w++){let E=Array.isArray(x[w])?x[w]:[x[w]];for(let S=0,b=E.length;S<b;S++){let P=E[S];if(d(P,w,S,T)===!0){let I=P.__offset,U=Array.isArray(P.value)?P.value:[P.value],N=0;for(let G=0;G<U.length;G++){let B=U[G],Z=v(B);typeof B=="number"||typeof B=="boolean"?(P.__data[0]=B,i.bufferSubData(i.UNIFORM_BUFFER,I+N,P.__data)):B.isMatrix3?(P.__data[0]=B.elements[0],P.__data[1]=B.elements[1],P.__data[2]=B.elements[2],P.__data[3]=0,P.__data[4]=B.elements[3],P.__data[5]=B.elements[4],P.__data[6]=B.elements[5],P.__data[7]=0,P.__data[8]=B.elements[6],P.__data[9]=B.elements[7],P.__data[10]=B.elements[8],P.__data[11]=0):(B.toArray(P.__data,N),N+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,I,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(y,M,x,T){let w=y.value,A=M+"_"+x;if(T[A]===void 0)return typeof w=="number"||typeof w=="boolean"?T[A]=w:T[A]=w.clone(),!0;{let E=T[A];if(typeof w=="number"||typeof w=="boolean"){if(E!==w)return T[A]=w,!0}else if(E.equals(w)===!1)return E.copy(w),!0}return!1}function g(y){let M=y.uniforms,x=0,T=16;for(let A=0,E=M.length;A<E;A++){let S=Array.isArray(M[A])?M[A]:[M[A]];for(let b=0,P=S.length;b<P;b++){let I=S[b],U=Array.isArray(I.value)?I.value:[I.value];for(let N=0,G=U.length;N<G;N++){let B=U[N],Z=v(B),V=x%T,q=V%Z.boundary,Y=V+q;x+=q,Y!==0&&T-Y<Z.storage&&(x+=T-Y),I.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=x,x+=Z.storage}}}let w=x%T;return w>0&&(x+=T-w),y.__size=x,y.__cache={},this}function v(y){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=48,M.storage=48):y.isMatrix4?(M.boundary=64,M.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),M}function m(y){let M=y.target;M.removeEventListener("dispose",m);let x=o.indexOf(M.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(let y in s)i.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Jc=class{constructor(e={}){let{canvas:t=Uf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),v=new Int32Array(4),m=null,p=null,y=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_i,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,T=!1;this._outputColorSpace=tn;let w=0,A=0,E=null,S=-1,b=null,P=new tt,I=new tt,U=null,N=new Be(0),G=0,B=t.width,Z=t.height,V=1,q=null,Y=null,J=new tt(0,0,B,Z),ae=new tt(0,0,B,Z),ee=!1,te=new gr,se=!1,D=!1,z=new ot,H=new F,ie=new tt,ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ce=!1;function Se(){return E===null?V:1}let L=n;function Pe(R,W){return t.getContext(R,W)}try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",be,!1),t.addEventListener("webglcontextrestored",Ae,!1),t.addEventListener("webglcontextcreationerror",fe,!1),L===null){let W="webgl2";if(L=Pe(W,R),L===null)throw Pe(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let xe,ue,le,Ne,ye,ge,Fe,Ie,C,_,k,Q,re,j,Te,de,Ce,Re,he,we,ke,Le,Me,We;function O(){xe=new Ov(L),xe.init(),Le=new p1(L,xe),ue=new Cv(L,xe,e,Le),le=new f1(L,xe),ue.reversedDepthBuffer&&u&&le.buffers.depth.setReversed(!0),Ne=new kv(L),ye=new $x,ge=new d1(L,xe,le,ye,ue,Le,Ne),Fe=new Lv(x),Ie=new Fv(x),C=new qm(L),Me=new Rv(L,C),_=new zv(L,C,Ne,Me),k=new Hv(L,_,C,Ne),he=new Vv(L,ue,ge),de=new Iv(ye),Q=new Qx(x,Fe,Ie,xe,ue,Me,de),re=new x1(x,ye),j=new t1,Te=new a1(xe),Re=new Ev(x,Fe,Ie,le,k,d,l),Ce=new h1(x,k,ue),We=new y1(L,Ne,ue,le),we=new Pv(L,xe,Ne),ke=new Bv(L,xe,Ne),Ne.programs=Q.programs,x.capabilities=ue,x.extensions=xe,x.properties=ye,x.renderLists=j,x.shadowMap=Ce,x.state=le,x.info=Ne}O();let me=new Fh(x,L);this.xr=me,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let R=xe.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=xe.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(R){R!==void 0&&(V=R,this.setSize(B,Z,!1))},this.getSize=function(R){return R.set(B,Z)},this.setSize=function(R,W,K=!0){if(me.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=R,Z=W,t.width=Math.floor(R*V),t.height=Math.floor(W*V),K===!0&&(t.style.width=R+"px",t.style.height=W+"px"),this.setViewport(0,0,R,W)},this.getDrawingBufferSize=function(R){return R.set(B*V,Z*V).floor()},this.setDrawingBufferSize=function(R,W,K){B=R,Z=W,V=K,t.width=Math.floor(R*K),t.height=Math.floor(W*K),this.setViewport(0,0,R,W)},this.getCurrentViewport=function(R){return R.copy(P)},this.getViewport=function(R){return R.copy(J)},this.setViewport=function(R,W,K,$){R.isVector4?J.set(R.x,R.y,R.z,R.w):J.set(R,W,K,$),le.viewport(P.copy(J).multiplyScalar(V).round())},this.getScissor=function(R){return R.copy(ae)},this.setScissor=function(R,W,K,$){R.isVector4?ae.set(R.x,R.y,R.z,R.w):ae.set(R,W,K,$),le.scissor(I.copy(ae).multiplyScalar(V).round())},this.getScissorTest=function(){return ee},this.setScissorTest=function(R){le.setScissorTest(ee=R)},this.setOpaqueSort=function(R){q=R},this.setTransparentSort=function(R){Y=R},this.getClearColor=function(R){return R.copy(Re.getClearColor())},this.setClearColor=function(){Re.setClearColor(...arguments)},this.getClearAlpha=function(){return Re.getClearAlpha()},this.setClearAlpha=function(){Re.setClearAlpha(...arguments)},this.clear=function(R=!0,W=!0,K=!0){let $=0;if(R){let X=!1;if(E!==null){let ve=E.texture.format;X=ve===pc||ve===dc||ve===fc}if(X){let ve=E.texture.type,Ee=ve===bn||ve===Yi||ve===Sr||ve===wr||ve===hc||ve===uc,Oe=Re.getClearColor(),Ue=Re.getClearAlpha(),Xe=Oe.r,qe=Oe.g,Ve=Oe.b;Ee?(g[0]=Xe,g[1]=qe,g[2]=Ve,g[3]=Ue,L.clearBufferuiv(L.COLOR,0,g)):(v[0]=Xe,v[1]=qe,v[2]=Ve,v[3]=Ue,L.clearBufferiv(L.COLOR,0,v))}else $|=L.COLOR_BUFFER_BIT}W&&($|=L.DEPTH_BUFFER_BIT),K&&($|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",be,!1),t.removeEventListener("webglcontextrestored",Ae,!1),t.removeEventListener("webglcontextcreationerror",fe,!1),Re.dispose(),j.dispose(),Te.dispose(),ye.dispose(),Fe.dispose(),Ie.dispose(),k.dispose(),Me.dispose(),We.dispose(),Q.dispose(),me.dispose(),me.removeEventListener("sessionstart",En),me.removeEventListener("sessionend",mu),cs.stop()};function be(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Ae(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let R=Ne.autoReset,W=Ce.enabled,K=Ce.autoUpdate,$=Ce.needsUpdate,X=Ce.type;O(),Ne.autoReset=R,Ce.enabled=W,Ce.autoUpdate=K,Ce.needsUpdate=$,Ce.type=X}function fe(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function oe(R){let W=R.target;W.removeEventListener("dispose",oe),De(W)}function De(R){ze(R),ye.remove(R)}function ze(R){let W=ye.get(R).programs;W!==void 0&&(W.forEach(function(K){Q.releaseProgram(K)}),R.isShaderMaterial&&Q.releaseShaderCache(R))}this.renderBufferDirect=function(R,W,K,$,X,ve){W===null&&(W=ne);let Ee=X.isMesh&&X.matrixWorld.determinant()<0,Oe=Vp(R,W,K,$,X);le.setMaterial($,Ee);let Ue=K.index,Xe=1;if($.wireframe===!0){if(Ue=_.getWireframeAttribute(K),Ue===void 0)return;Xe=2}let qe=K.drawRange,Ve=K.attributes.position,it=qe.start*Xe,gt=(qe.start+qe.count)*Xe;ve!==null&&(it=Math.max(it,ve.start*Xe),gt=Math.min(gt,(ve.start+ve.count)*Xe)),Ue!==null?(it=Math.max(it,0),gt=Math.min(gt,Ue.count)):Ve!=null&&(it=Math.max(it,0),gt=Math.min(gt,Ve.count));let Et=gt-it;if(Et<0||Et===1/0)return;Me.setup(X,$,Oe,K,Ue);let St,bt=we;if(Ue!==null&&(St=C.get(Ue),bt=ke,bt.setIndex(St)),X.isMesh)$.wireframe===!0?(le.setLineWidth($.wireframeLinewidth*Se()),bt.setMode(L.LINES)):bt.setMode(L.TRIANGLES);else if(X.isLine){let He=$.linewidth;He===void 0&&(He=1),le.setLineWidth(He*Se()),X.isLineSegments?bt.setMode(L.LINES):X.isLineLoop?bt.setMode(L.LINE_LOOP):bt.setMode(L.LINE_STRIP)}else X.isPoints?bt.setMode(L.POINTS):X.isSprite&&bt.setMode(L.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)fr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),bt.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(xe.get("WEBGL_multi_draw"))bt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let He=X._multiDrawStarts,Tt=X._multiDrawCounts,ht=X._multiDrawCount,mn=Ue?C.get(Ue).bytesPerElement:1,qs=ye.get($).currentProgram.getUniforms();for(let gn=0;gn<ht;gn++)qs.setValue(L,"_gl_DrawID",gn),bt.render(He[gn]/mn,Tt[gn])}else if(X.isInstancedMesh)bt.renderInstances(it,Et,X.count);else if(K.isInstancedBufferGeometry){let He=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Tt=Math.min(K.instanceCount,He);bt.renderInstances(it,Et,Tt)}else bt.render(it,Et)};function rt(R,W,K){R.transparent===!0&&R.side===mt&&R.forceSinglePass===!1?(R.side=Wt,R.needsUpdate=!0,ia(R,W,K),R.side=bi,R.needsUpdate=!0,ia(R,W,K),R.side=mt):ia(R,W,K)}this.compile=function(R,W,K=null){K===null&&(K=R),p=Te.get(K),p.init(W),M.push(p),K.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),R!==K&&R.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),p.setupLights();let $=new Set;return R.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let ve=X.material;if(ve)if(Array.isArray(ve))for(let Ee=0;Ee<ve.length;Ee++){let Oe=ve[Ee];rt(Oe,K,X),$.add(Oe)}else rt(ve,K,X),$.add(ve)}),p=M.pop(),$},this.compileAsync=function(R,W,K=null){let $=this.compile(R,W,K);return new Promise(X=>{function ve(){if($.forEach(function(Ee){ye.get(Ee).currentProgram.isReady()&&$.delete(Ee)}),$.size===0){X(R);return}setTimeout(ve,10)}xe.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let at=null;function An(R){at&&at(R)}function En(){cs.stop()}function mu(){cs.start()}let cs=new cd;cs.setAnimationLoop(An),typeof self<"u"&&cs.setContext(self),this.setAnimationLoop=function(R){at=R,me.setAnimationLoop(R),R===null?cs.stop():cs.start()},me.addEventListener("sessionstart",En),me.addEventListener("sessionend",mu),this.render=function(R,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),me.enabled===!0&&me.isPresenting===!0&&(me.cameraAutoUpdate===!0&&me.updateCamera(W),W=me.getCamera()),R.isScene===!0&&R.onBeforeRender(x,R,W,E),p=Te.get(R,M.length),p.init(W),M.push(p),z.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),te.setFromProjectionMatrix(z,zn,W.reversedDepth),D=this.localClippingEnabled,se=de.init(this.clippingPlanes,D),m=j.get(R,y.length),m.init(),y.push(m),me.enabled===!0&&me.isPresenting===!0){let ve=x.xr.getDepthSensingMesh();ve!==null&&Sl(ve,W,-1/0,x.sortObjects)}Sl(R,W,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(q,Y),ce=me.enabled===!1||me.isPresenting===!1||me.hasDepthSensing()===!1,ce&&Re.addToRenderList(m,R),this.info.render.frame++,se===!0&&de.beginShadows();let K=p.state.shadowsArray;Ce.render(K,R,W),se===!0&&de.endShadows(),this.info.autoReset===!0&&this.info.reset();let $=m.opaque,X=m.transmissive;if(p.setupLights(),W.isArrayCamera){let ve=W.cameras;if(X.length>0)for(let Ee=0,Oe=ve.length;Ee<Oe;Ee++){let Ue=ve[Ee];vu($,X,R,Ue)}ce&&Re.render(R);for(let Ee=0,Oe=ve.length;Ee<Oe;Ee++){let Ue=ve[Ee];gu(m,R,Ue,Ue.viewport)}}else X.length>0&&vu($,X,R,W),ce&&Re.render(R),gu(m,R,W);E!==null&&A===0&&(ge.updateMultisampleRenderTarget(E),ge.updateRenderTargetMipmap(E)),R.isScene===!0&&R.onAfterRender(x,R,W),Me.resetDefaultState(),S=-1,b=null,M.pop(),M.length>0?(p=M[M.length-1],se===!0&&de.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function Sl(R,W,K,$){if(R.visible===!1)return;if(R.layers.test(W.layers)){if(R.isGroup)K=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(W);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||te.intersectsSprite(R)){$&&ie.setFromMatrixPosition(R.matrixWorld).applyMatrix4(z);let Ee=k.update(R),Oe=R.material;Oe.visible&&m.push(R,Ee,Oe,K,ie.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||te.intersectsObject(R))){let Ee=k.update(R),Oe=R.material;if($&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),ie.copy(R.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),ie.copy(Ee.boundingSphere.center)),ie.applyMatrix4(R.matrixWorld).applyMatrix4(z)),Array.isArray(Oe)){let Ue=Ee.groups;for(let Xe=0,qe=Ue.length;Xe<qe;Xe++){let Ve=Ue[Xe],it=Oe[Ve.materialIndex];it&&it.visible&&m.push(R,Ee,it,K,ie.z,Ve)}}else Oe.visible&&m.push(R,Ee,Oe,K,ie.z,null)}}let ve=R.children;for(let Ee=0,Oe=ve.length;Ee<Oe;Ee++)Sl(ve[Ee],W,K,$)}function gu(R,W,K,$){let X=R.opaque,ve=R.transmissive,Ee=R.transparent;p.setupLightsView(K),se===!0&&de.setGlobalState(x.clippingPlanes,K),$&&le.viewport(P.copy($)),X.length>0&&na(X,W,K),ve.length>0&&na(ve,W,K),Ee.length>0&&na(Ee,W,K),le.buffers.depth.setTest(!0),le.buffers.depth.setMask(!0),le.buffers.color.setMask(!0),le.setPolygonOffset(!1)}function vu(R,W,K,$){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[$.id]===void 0&&(p.state.transmissionRenderTarget[$.id]=new ln(1,1,{generateMipmaps:!0,type:xe.has("EXT_color_buffer_half_float")||xe.has("EXT_color_buffer_float")?Ji:bn,minFilter:qi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ct.workingColorSpace}));let ve=p.state.transmissionRenderTarget[$.id],Ee=$.viewport||P;ve.setSize(Ee.z*x.transmissionResolutionScale,Ee.w*x.transmissionResolutionScale);let Oe=x.getRenderTarget(),Ue=x.getActiveCubeFace(),Xe=x.getActiveMipmapLevel();x.setRenderTarget(ve),x.getClearColor(N),G=x.getClearAlpha(),G<1&&x.setClearColor(16777215,.5),x.clear(),ce&&Re.render(K);let qe=x.toneMapping;x.toneMapping=_i;let Ve=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),p.setupLightsView($),se===!0&&de.setGlobalState(x.clippingPlanes,$),na(R,K,$),ge.updateMultisampleRenderTarget(ve),ge.updateRenderTargetMipmap(ve),xe.has("WEBGL_multisampled_render_to_texture")===!1){let it=!1;for(let gt=0,Et=W.length;gt<Et;gt++){let St=W[gt],bt=St.object,He=St.geometry,Tt=St.material,ht=St.group;if(Tt.side===mt&&bt.layers.test($.layers)){let mn=Tt.side;Tt.side=Wt,Tt.needsUpdate=!0,xu(bt,K,$,He,Tt,ht),Tt.side=mn,Tt.needsUpdate=!0,it=!0}}it===!0&&(ge.updateMultisampleRenderTarget(ve),ge.updateRenderTargetMipmap(ve))}x.setRenderTarget(Oe,Ue,Xe),x.setClearColor(N,G),Ve!==void 0&&($.viewport=Ve),x.toneMapping=qe}function na(R,W,K){let $=W.isScene===!0?W.overrideMaterial:null;for(let X=0,ve=R.length;X<ve;X++){let Ee=R[X],Oe=Ee.object,Ue=Ee.geometry,Xe=Ee.group,qe=Ee.material;qe.allowOverride===!0&&$!==null&&(qe=$),Oe.layers.test(K.layers)&&xu(Oe,W,K,Ue,qe,Xe)}}function xu(R,W,K,$,X,ve){R.onBeforeRender(x,W,K,$,X,ve),R.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),X.onBeforeRender(x,W,K,$,R,ve),X.transparent===!0&&X.side===mt&&X.forceSinglePass===!1?(X.side=Wt,X.needsUpdate=!0,x.renderBufferDirect(K,W,$,X,R,ve),X.side=bi,X.needsUpdate=!0,x.renderBufferDirect(K,W,$,X,R,ve),X.side=mt):x.renderBufferDirect(K,W,$,X,R,ve),R.onAfterRender(x,W,K,$,X,ve)}function ia(R,W,K){W.isScene!==!0&&(W=ne);let $=ye.get(R),X=p.state.lights,ve=p.state.shadowsArray,Ee=X.state.version,Oe=Q.getParameters(R,X.state,ve,W,K),Ue=Q.getProgramCacheKey(Oe),Xe=$.programs;$.environment=R.isMeshStandardMaterial?W.environment:null,$.fog=W.fog,$.envMap=(R.isMeshStandardMaterial?Ie:Fe).get(R.envMap||$.environment),$.envMapRotation=$.environment!==null&&R.envMap===null?W.environmentRotation:R.envMapRotation,Xe===void 0&&(R.addEventListener("dispose",oe),Xe=new Map,$.programs=Xe);let qe=Xe.get(Ue);if(qe!==void 0){if($.currentProgram===qe&&$.lightsStateVersion===Ee)return bu(R,Oe),qe}else Oe.uniforms=Q.getUniforms(R),R.onBeforeCompile(Oe,x),qe=Q.acquireProgram(Oe,Ue),Xe.set(Ue,qe),$.uniforms=Oe.uniforms;let Ve=$.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ve.clippingPlanes=de.uniform),bu(R,Oe),$.needsLights=Gp(R),$.lightsStateVersion=Ee,$.needsLights&&(Ve.ambientLightColor.value=X.state.ambient,Ve.lightProbe.value=X.state.probe,Ve.directionalLights.value=X.state.directional,Ve.directionalLightShadows.value=X.state.directionalShadow,Ve.spotLights.value=X.state.spot,Ve.spotLightShadows.value=X.state.spotShadow,Ve.rectAreaLights.value=X.state.rectArea,Ve.ltc_1.value=X.state.rectAreaLTC1,Ve.ltc_2.value=X.state.rectAreaLTC2,Ve.pointLights.value=X.state.point,Ve.pointLightShadows.value=X.state.pointShadow,Ve.hemisphereLights.value=X.state.hemi,Ve.directionalShadowMap.value=X.state.directionalShadowMap,Ve.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Ve.spotShadowMap.value=X.state.spotShadowMap,Ve.spotLightMatrix.value=X.state.spotLightMatrix,Ve.spotLightMap.value=X.state.spotLightMap,Ve.pointShadowMap.value=X.state.pointShadowMap,Ve.pointShadowMatrix.value=X.state.pointShadowMatrix),$.currentProgram=qe,$.uniformsList=null,qe}function yu(R){if(R.uniformsList===null){let W=R.currentProgram.getUniforms();R.uniformsList=Rr.seqWithValue(W.seq,R.uniforms)}return R.uniformsList}function bu(R,W){let K=ye.get(R);K.outputColorSpace=W.outputColorSpace,K.batching=W.batching,K.batchingColor=W.batchingColor,K.instancing=W.instancing,K.instancingColor=W.instancingColor,K.instancingMorph=W.instancingMorph,K.skinning=W.skinning,K.morphTargets=W.morphTargets,K.morphNormals=W.morphNormals,K.morphColors=W.morphColors,K.morphTargetsCount=W.morphTargetsCount,K.numClippingPlanes=W.numClippingPlanes,K.numIntersection=W.numClipIntersection,K.vertexAlphas=W.vertexAlphas,K.vertexTangents=W.vertexTangents,K.toneMapping=W.toneMapping}function Vp(R,W,K,$,X){W.isScene!==!0&&(W=ne),ge.resetTextureUnits();let ve=W.fog,Ee=$.isMeshStandardMaterial?W.environment:null,Oe=E===null?x.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:vs,Ue=($.isMeshStandardMaterial?Ie:Fe).get($.envMap||Ee),Xe=$.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,qe=!!K.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Ve=!!K.morphAttributes.position,it=!!K.morphAttributes.normal,gt=!!K.morphAttributes.color,Et=_i;$.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(Et=x.toneMapping);let St=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,bt=St!==void 0?St.length:0,He=ye.get($),Tt=p.state.lights;if(se===!0&&(D===!0||R!==b)){let $t=R===b&&$.id===S;de.setState($,R,$t)}let ht=!1;$.version===He.__version?(He.needsLights&&He.lightsStateVersion!==Tt.state.version||He.outputColorSpace!==Oe||X.isBatchedMesh&&He.batching===!1||!X.isBatchedMesh&&He.batching===!0||X.isBatchedMesh&&He.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&He.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&He.instancing===!1||!X.isInstancedMesh&&He.instancing===!0||X.isSkinnedMesh&&He.skinning===!1||!X.isSkinnedMesh&&He.skinning===!0||X.isInstancedMesh&&He.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&He.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&He.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&He.instancingMorph===!1&&X.morphTexture!==null||He.envMap!==Ue||$.fog===!0&&He.fog!==ve||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==de.numPlanes||He.numIntersection!==de.numIntersection)||He.vertexAlphas!==Xe||He.vertexTangents!==qe||He.morphTargets!==Ve||He.morphNormals!==it||He.morphColors!==gt||He.toneMapping!==Et||He.morphTargetsCount!==bt)&&(ht=!0):(ht=!0,He.__version=$.version);let mn=He.currentProgram;ht===!0&&(mn=ia($,W,X));let qs=!1,gn=!1,Jr=!1,At=mn.getUniforms(),Rn=He.uniforms;if(le.useProgram(mn.program)&&(qs=!0,gn=!0,Jr=!0),$.id!==S&&(S=$.id,gn=!0),qs||b!==R){le.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),At.setValue(L,"projectionMatrix",R.projectionMatrix),At.setValue(L,"viewMatrix",R.matrixWorldInverse);let an=At.map.cameraPosition;an!==void 0&&an.setValue(L,H.setFromMatrixPosition(R.matrixWorld)),ue.logarithmicDepthBuffer&&At.setValue(L,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&At.setValue(L,"isOrthographic",R.isOrthographicCamera===!0),b!==R&&(b=R,gn=!0,Jr=!0)}if(X.isSkinnedMesh){At.setOptional(L,X,"bindMatrix"),At.setOptional(L,X,"bindMatrixInverse");let $t=X.skeleton;$t&&($t.boneTexture===null&&$t.computeBoneTexture(),At.setValue(L,"boneTexture",$t.boneTexture,ge))}X.isBatchedMesh&&(At.setOptional(L,X,"batchingTexture"),At.setValue(L,"batchingTexture",X._matricesTexture,ge),At.setOptional(L,X,"batchingIdTexture"),At.setValue(L,"batchingIdTexture",X._indirectTexture,ge),At.setOptional(L,X,"batchingColorTexture"),X._colorsTexture!==null&&At.setValue(L,"batchingColorTexture",X._colorsTexture,ge));let Pn=K.morphAttributes;if((Pn.position!==void 0||Pn.normal!==void 0||Pn.color!==void 0)&&he.update(X,K,mn),(gn||He.receiveShadow!==X.receiveShadow)&&(He.receiveShadow=X.receiveShadow,At.setValue(L,"receiveShadow",X.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(Rn.envMap.value=Ue,Rn.flipEnvMap.value=Ue.isCubeTexture&&Ue.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&W.environment!==null&&(Rn.envMapIntensity.value=W.environmentIntensity),gn&&(At.setValue(L,"toneMappingExposure",x.toneMappingExposure),He.needsLights&&Hp(Rn,Jr),ve&&$.fog===!0&&re.refreshFogUniforms(Rn,ve),re.refreshMaterialUniforms(Rn,$,V,Z,p.state.transmissionRenderTarget[R.id]),Rr.upload(L,yu(He),Rn,ge)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Rr.upload(L,yu(He),Rn,ge),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&At.setValue(L,"center",X.center),At.setValue(L,"modelViewMatrix",X.modelViewMatrix),At.setValue(L,"normalMatrix",X.normalMatrix),At.setValue(L,"modelMatrix",X.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){let $t=$.uniformsGroups;for(let an=0,wl=$t.length;an<wl;an++){let ls=$t[an];We.update(ls,mn),We.bind(ls,mn)}}return mn}function Hp(R,W){R.ambientLightColor.needsUpdate=W,R.lightProbe.needsUpdate=W,R.directionalLights.needsUpdate=W,R.directionalLightShadows.needsUpdate=W,R.pointLights.needsUpdate=W,R.pointLightShadows.needsUpdate=W,R.spotLights.needsUpdate=W,R.spotLightShadows.needsUpdate=W,R.rectAreaLights.needsUpdate=W,R.hemisphereLights.needsUpdate=W}function Gp(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(R,W,K){let $=ye.get(R);$.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),ye.get(R.texture).__webglTexture=W,ye.get(R.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:K,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,W){let K=ye.get(R);K.__webglFramebuffer=W,K.__useDefaultFramebuffer=W===void 0};let Wp=L.createFramebuffer();this.setRenderTarget=function(R,W=0,K=0){E=R,w=W,A=K;let $=!0,X=null,ve=!1,Ee=!1;if(R){let Ue=ye.get(R);if(Ue.__useDefaultFramebuffer!==void 0)le.bindFramebuffer(L.FRAMEBUFFER,null),$=!1;else if(Ue.__webglFramebuffer===void 0)ge.setupRenderTarget(R);else if(Ue.__hasExternalTextures)ge.rebindTextures(R,ye.get(R.texture).__webglTexture,ye.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Ve=R.depthTexture;if(Ue.__boundDepthTexture!==Ve){if(Ve!==null&&ye.has(Ve)&&(R.width!==Ve.image.width||R.height!==Ve.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ge.setupDepthRenderbuffer(R)}}let Xe=R.texture;(Xe.isData3DTexture||Xe.isDataArrayTexture||Xe.isCompressedArrayTexture)&&(Ee=!0);let qe=ye.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(qe[W])?X=qe[W][K]:X=qe[W],ve=!0):R.samples>0&&ge.useMultisampledRTT(R)===!1?X=ye.get(R).__webglMultisampledFramebuffer:Array.isArray(qe)?X=qe[K]:X=qe,P.copy(R.viewport),I.copy(R.scissor),U=R.scissorTest}else P.copy(J).multiplyScalar(V).floor(),I.copy(ae).multiplyScalar(V).floor(),U=ee;if(K!==0&&(X=Wp),le.bindFramebuffer(L.FRAMEBUFFER,X)&&$&&le.drawBuffers(R,X),le.viewport(P),le.scissor(I),le.setScissorTest(U),ve){let Ue=ye.get(R.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+W,Ue.__webglTexture,K)}else if(Ee){let Ue=W;for(let Xe=0;Xe<R.textures.length;Xe++){let qe=ye.get(R.textures[Xe]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Xe,qe.__webglTexture,K,Ue)}}else if(R!==null&&K!==0){let Ue=ye.get(R.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ue.__webglTexture,K)}S=-1},this.readRenderTargetPixels=function(R,W,K,$,X,ve,Ee,Oe=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=ye.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ee!==void 0&&(Ue=Ue[Ee]),Ue){le.bindFramebuffer(L.FRAMEBUFFER,Ue);try{let Xe=R.textures[Oe],qe=Xe.format,Ve=Xe.type;if(!ue.textureFormatReadable(qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ue.textureTypeReadable(Ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=R.width-$&&K>=0&&K<=R.height-X&&(R.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Oe),L.readPixels(W,K,$,X,Le.convert(qe),Le.convert(Ve),ve))}finally{let Xe=E!==null?ye.get(E).__webglFramebuffer:null;le.bindFramebuffer(L.FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(R,W,K,$,X,ve,Ee,Oe=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=ye.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ee!==void 0&&(Ue=Ue[Ee]),Ue)if(W>=0&&W<=R.width-$&&K>=0&&K<=R.height-X){le.bindFramebuffer(L.FRAMEBUFFER,Ue);let Xe=R.textures[Oe],qe=Xe.format,Ve=Xe.type;if(!ue.textureFormatReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ue.textureTypeReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let it=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,it),L.bufferData(L.PIXEL_PACK_BUFFER,ve.byteLength,L.STREAM_READ),R.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Oe),L.readPixels(W,K,$,X,Le.convert(qe),Le.convert(Ve),0);let gt=E!==null?ye.get(E).__webglFramebuffer:null;le.bindFramebuffer(L.FRAMEBUFFER,gt);let Et=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Nf(L,Et,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,it),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ve),L.deleteBuffer(it),L.deleteSync(Et),ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,W=null,K=0){let $=Math.pow(2,-K),X=Math.floor(R.image.width*$),ve=Math.floor(R.image.height*$),Ee=W!==null?W.x:0,Oe=W!==null?W.y:0;ge.setTexture2D(R,0),L.copyTexSubImage2D(L.TEXTURE_2D,K,0,0,Ee,Oe,X,ve),le.unbindTexture()};let Xp=L.createFramebuffer(),qp=L.createFramebuffer();this.copyTextureToTexture=function(R,W,K=null,$=null,X=0,ve=null){ve===null&&(X!==0?(fr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ve=X,X=0):ve=0);let Ee,Oe,Ue,Xe,qe,Ve,it,gt,Et,St=R.isCompressedTexture?R.mipmaps[ve]:R.image;if(K!==null)Ee=K.max.x-K.min.x,Oe=K.max.y-K.min.y,Ue=K.isBox3?K.max.z-K.min.z:1,Xe=K.min.x,qe=K.min.y,Ve=K.isBox3?K.min.z:0;else{let Pn=Math.pow(2,-X);Ee=Math.floor(St.width*Pn),Oe=Math.floor(St.height*Pn),R.isDataArrayTexture?Ue=St.depth:R.isData3DTexture?Ue=Math.floor(St.depth*Pn):Ue=1,Xe=0,qe=0,Ve=0}$!==null?(it=$.x,gt=$.y,Et=$.z):(it=0,gt=0,Et=0);let bt=Le.convert(W.format),He=Le.convert(W.type),Tt;W.isData3DTexture?(ge.setTexture3D(W,0),Tt=L.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(ge.setTexture2DArray(W,0),Tt=L.TEXTURE_2D_ARRAY):(ge.setTexture2D(W,0),Tt=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,W.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,W.unpackAlignment);let ht=L.getParameter(L.UNPACK_ROW_LENGTH),mn=L.getParameter(L.UNPACK_IMAGE_HEIGHT),qs=L.getParameter(L.UNPACK_SKIP_PIXELS),gn=L.getParameter(L.UNPACK_SKIP_ROWS),Jr=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,St.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,St.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Xe),L.pixelStorei(L.UNPACK_SKIP_ROWS,qe),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Ve);let At=R.isDataArrayTexture||R.isData3DTexture,Rn=W.isDataArrayTexture||W.isData3DTexture;if(R.isDepthTexture){let Pn=ye.get(R),$t=ye.get(W),an=ye.get(Pn.__renderTarget),wl=ye.get($t.__renderTarget);le.bindFramebuffer(L.READ_FRAMEBUFFER,an.__webglFramebuffer),le.bindFramebuffer(L.DRAW_FRAMEBUFFER,wl.__webglFramebuffer);for(let ls=0;ls<Ue;ls++)At&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ye.get(R).__webglTexture,X,Ve+ls),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ye.get(W).__webglTexture,ve,Et+ls)),L.blitFramebuffer(Xe,qe,Ee,Oe,it,gt,Ee,Oe,L.DEPTH_BUFFER_BIT,L.NEAREST);le.bindFramebuffer(L.READ_FRAMEBUFFER,null),le.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(X!==0||R.isRenderTargetTexture||ye.has(R)){let Pn=ye.get(R),$t=ye.get(W);le.bindFramebuffer(L.READ_FRAMEBUFFER,Xp),le.bindFramebuffer(L.DRAW_FRAMEBUFFER,qp);for(let an=0;an<Ue;an++)At?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Pn.__webglTexture,X,Ve+an):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Pn.__webglTexture,X),Rn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,$t.__webglTexture,ve,Et+an):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,$t.__webglTexture,ve),X!==0?L.blitFramebuffer(Xe,qe,Ee,Oe,it,gt,Ee,Oe,L.COLOR_BUFFER_BIT,L.NEAREST):Rn?L.copyTexSubImage3D(Tt,ve,it,gt,Et+an,Xe,qe,Ee,Oe):L.copyTexSubImage2D(Tt,ve,it,gt,Xe,qe,Ee,Oe);le.bindFramebuffer(L.READ_FRAMEBUFFER,null),le.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Rn?R.isDataTexture||R.isData3DTexture?L.texSubImage3D(Tt,ve,it,gt,Et,Ee,Oe,Ue,bt,He,St.data):W.isCompressedArrayTexture?L.compressedTexSubImage3D(Tt,ve,it,gt,Et,Ee,Oe,Ue,bt,St.data):L.texSubImage3D(Tt,ve,it,gt,Et,Ee,Oe,Ue,bt,He,St):R.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,ve,it,gt,Ee,Oe,bt,He,St.data):R.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,ve,it,gt,St.width,St.height,bt,St.data):L.texSubImage2D(L.TEXTURE_2D,ve,it,gt,Ee,Oe,bt,He,St);L.pixelStorei(L.UNPACK_ROW_LENGTH,ht),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,mn),L.pixelStorei(L.UNPACK_SKIP_PIXELS,qs),L.pixelStorei(L.UNPACK_SKIP_ROWS,gn),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Jr),ve===0&&W.generateMipmaps&&L.generateMipmap(Tt),le.unbindTexture()},this.initRenderTarget=function(R){ye.get(R).__webglFramebuffer===void 0&&ge.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?ge.setTextureCube(R,0):R.isData3DTexture?ge.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?ge.setTexture2DArray(R,0):ge.setTexture2D(R,0),le.unbindTexture()},this.resetState=function(){w=0,A=0,E=null,le.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=ct._getUnpackColorSpace()}};var b1=`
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
`,M1=`
varying float strandHighlight; varying vec2 strawDensity;
#ifdef KESTREL_RIDER_DETAIL
varying vec4 vFinish;
varying vec2 vBundle;
// Fade the grooves to their average before they become subpixel.
float fibreLine(float phase,float footprint) {
  return sin(phase)*(1.-smoothstep(1.,3.1,footprint));
}
#endif
`,S1=`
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
`;function dd(i,e,t,n,s,r,o){i.onBeforeCompile=a=>{Object.assign(a.uniforms,{riderJoint:{value:e},riderGuide:{value:t},riderForces:{value:n},riderBroom:{value:s},riderRot:{value:r},riderRace:{value:o}}),a.vertexShader=b1+a.vertexShader.replace("#include <beginnormal_vertex>",`
        vec3 pRig=100.*vec3(-position.z,position.x,position.y);
        vec3 nRig=vec3(-normal.z,normal.x,normal.y);
        #ifdef KESTREL_RIDER_DETAIL
          finishRider(pRig,nRig);
        #endif
        moveRider(pRig,nRig);
        vec3 objectNormal=vec3(nRig.y,nRig.z,-nRig.x);
      `).replace("#include <begin_vertex>","vec3 transformed=.01*vec3(pRig.y,pRig.z,-pRig.x);"),a.fragmentShader=M1+a.fragmentShader.replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        roughnessFactor=mix(roughnessFactor,strandHighlight>1.5?.79:.54,min(1.,strandHighlight));
        roughnessFactor=mix(roughnessFactor,.93,strawDensity.y);
      `).replace("#include <opaque_fragment>",`
        #ifdef KESTREL_RIDER_DETAIL
          ${S1}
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
      `)}}var sn=(...i)=>new F(...i),et=(i,e,t)=>{let n=Math.max(0,Math.min(1,(t-i)/(e-i)));return n*n*(3-2*n)},No=(i,e,t)=>i+(e-i)*t,{abs:gd,max:zh,hypot:w1}=Math,jc=.967,Ai=sn(1,0,.066).normalize(),Cr=[-1,1].map(i=>{let e=i<0?sn(48.6,-6.2,9.35):sn(61.7,6.15,10.4),t=sn(35,22*i,17),n=e.clone().sub(t),s=n.length();n.normalize();let r=n.clone().cross(sn(0,0,i)).normalize(),o=Ai.clone().cross(n).normalize(),a=i>0?65.9:52.2,l=sn(a,0,5+.066*(a-57));return{side:i,rest:e,elbow:t,along:n,length:s,wide:r,plane:o,grip:l}});function _1(i,e,t){let{x:n,y:s,z:r}=i,o=n-34.56-.23*(r-54),a=t?(1-et(55.1,59.4,r))*(1-et(39.6,42.6,n))*(1-et(5.3,7.4,gd(s-.26))):e*(2-e),l=et(47.1,50.1,r)*(1-et(50.1,54.35,r))*et(-1.5,3.5,o);t||(i.z+=.8*et(23.9,26.5,n)*(1-et(26.5,30,n))*et(49.5,53,r));let c=(1-et(53.6,55.75,r))*(1-et(-4,-.35,o));return i.x+=a*(.215*o-1.18*l-.17*c),i.y+=a*(.19*(s-.26)-.26),i}function T1(i,{elbow:e,along:t,length:n}){let s=i.clone().sub(e),r=s.dot(t),o=r/n;s.addScaledVector(t,-r);let a=et(-2,4.6,r)*(.335-.265*et(.19,.98,o))*(1-et(.9,1,o));return i.addScaledVector(s,a).addScaledVector(t,(n-r)*(1-jc))}function pd(i,e,t){let n=a=>t(i.clone().addScaledVector(a,.01)).sub(t(i.clone().addScaledVector(a,-.01))),s=n(sn(1,0,0)),r=n(sn(0,1,0)),o=n(sn(0,0,1));e.copy(r.clone().cross(o).multiplyScalar(e.x).addScaledVector(o.clone().cross(s),e.y).addScaledVector(s.cross(r),e.z)).normalize(),t(i)}function A1(i,e,t){let{rest:n,side:s,along:r,wide:o,grip:a,plane:l}=t,c=i.clone().sub(n),f=c.clone().reflect(o),h=c.dot(r),u=i.x-a.x,d=i.z-5-.066*(i.x-57),g=w1(d,i.y),v=Math.atan2(-s*i.y,d),m=.7*et(.45,3.8,h)*et(-1.3,-.45,v)*(1-et(-.32,1.05,v)),p=c.clone().addScaledVector(sn(1,0,.066),-2*u-m),y=f.clone().lerp(p,et(.38,5.3,h)),M=et(.4,3,h)*(1-et(4,7,h));y.z+=.66*M*et(3,5,i.z-5),y.y+=s*1.05*M*et(2,4.6,i.z-5)*et(-2,1,u);let x=et(.42,1.35,-v)*et(.2,2.4,u),T=No(6.65+3.42*v,3.6+3.1*(-v-.8),x),w=1-et(4,8,T),A=T+.85*w*et(.2,1.8,u),E=u*(1+.34*et(.35,2.7,v))+w*(2.12-1.62*et(-.25,2.35,u))+x*(1.18+.53*et(.7,1.75,-v)),S=No(g-(s>0?3.77:3.48)-1.35*w,2.83-g-.47*w,x),b=o.clone().cross(r).multiplyScalar(s),P=r.clone().multiplyScalar(A).addScaledVector(o,E).addScaledVector(b,No(c.dot(b),S,et(.35,5.8,h))),I=f.clone().lerp(P,et(.5,4.4,h)),U=et(.4,2,h),N=i.clone().sub(a),G=N.dot(Ai),B=N.addScaledVector(Ai,-G),Z=zh(.01,B.length());B.multiplyScalar(1/Z);let V=et(.45,3.8,h),q=V*((s<0?1.78:1.945)+.25*(Z-2.69)+.75*zh(0,Z-2.97)-Z),Y=c.addScaledVector(B,q).addScaledVector(Ai,-.09*V*et(1,4,-s*i.y)*G).reflect(l);return{closed:y,open:I,fitted:Y,normal:e.clone().reflect(o),fittedN:e.clone().reflect(l),soften:[.5*U*(1-et(3.5,6.6,h)),.68*U*(1-et(3.5,8.5,A))],pad:.72*U*et(1.1,2.8,E)*et(1.2,3.45,A)*(1-et(5.1,7.55,A))}}function md(i,e,t){let n=i.map(()=>sn()),s=i.map(h=>h[t]),r=new Uint16Array(i.length),o=sn(),a=sn(),l=()=>{for(let h of n)h.set(0,0,0)};for(let h of e)r[h]++;function c(){l();for(let h=0;h<e.length;h+=3){let u=e[h],d=e[h+1],g=e[h+2];o.subVectors(s[d],s[u]).cross(a.subVectors(s[g],s[u])),n[u].add(o),n[d].add(o),n[g].add(o)}}let f=i.map((h,u)=>h.soften[+(t==="open")]/zh(1,r[u]));for(let h=0;h<22;h++){if(h===9&&t==="open"){c();for(let u=0;u<i.length;u++)s[u].addScaledVector(n[u].normalize(),i[u].pad)}l();for(let u=0;u<e.length;u+=3){let d=e[u],g=e[u+1],v=e[u+2];n[d].add(o.subVectors(s[g],s[d])),n[g].add(o.subVectors(s[v],s[g])),n[v].add(o.subVectors(s[d],s[v]))}for(let u=0;u<i.length;u++)s[u].addScaledVector(n[u],f[u])}c();for(let h=0;h<i.length;h++)i[h][t+"N"]=n[h].lengthSq()>1e-9?n[h].normalize():i[h].normal}function vd(i,e,t,n){let s=i.length/3,r=new Int32Array(s).fill(-1),o=[],a=new Uint8Array(s),l=0;for(;l<s&&(t[l*4]!==7||t[l*4+1]!==6);)l++;let c=l;for(;c>0&&t[c*4-4]===7&&t[c*4-3]===0;)c--;let f=(d,g,v,m)=>{d[g]=m*v.y,d[g+1]=m*v.z,d[g+2]=-m*v.x};for(let d=0;d<s;d++){let g=4*d,v=t[g],m=t[g+1],p=t[g+2]/32767,y=v===0&&m===3,M=v===7&&d>=c;if(!y&&!M)continue;let x=d*3,T=sn(-i[x+2],i[x],i[x+1]).multiplyScalar(100),w=sn(-e[x+2],e[x],e[x+1]);if(y||m===0){if(y&&(T.z>=59.4||T.x>=42.6||gd(T.y-.26)>=7.4))continue;pd(T,w,A=>_1(A,p,y))}else if(m>=4){let A=Cr[m%2];if(a[d]=1,m>=6&&p===1){r[d]=o.length,o.push({...A1(T,w,A),i:x,arm:A});continue}m<6&&(t[g+3]=-4096),pd(T,w,E=>T1(E,A))}else continue;f(i,x,T,.01),f(e,x,w,1)}let h=[];for(let d=0;d<n.length;d+=3){let g=n[d],v=n[d+1],m=n[d+2];a[g]&&(r[g]>=0&&r[v]>=0&&r[m]>=0&&h.push(r[g],r[v],r[m]),n[d+1]=m,n[d+2]=v)}md(o,h,"closed"),md(o,h,"open");let u=Cr.map(d=>{let g=o.filter(y=>y.arm===d),v=g[0].i,m=g.at(-1).i+3,p={};for(let y of["closed","open","fitted"]){let M=i.slice(v,m),x=e.slice(v,m);for(let T of g)f(M,T.i-v,T[y].add(d.rest),.01),f(x,T.i-v,T[y+"N"],1);p[y]={P:M,N:x}}return{start:v,end:m,data:p,last:-1}});return(d,g,v,m)=>{for(let p=0;p<2;p++){let y=u[p],{start:M,end:x,data:T}=y,w=(p?v>=.34:m>=.32)?2:p?g.y:g.x;if(y.last!==w){if(y.last=w,w===2||w===0){let A=w?T.fitted:T.closed;i.set(A.P,M),e.set(A.N,M)}else for(let A=M;A<x;A++)i[A]=No(T.closed.P[A-M],T.open.P[A-M],w),e[A]=No(T.closed.N[A-M],T.open.N[A-M],w);for(let A of[d.attributes.position,d.attributes.normal])A.addUpdateRange(M,x-M),A.needsUpdate=!0}}}}var Ge=(i=0,e=0,t=0)=>new F(i,e,t),ti=Math.PI/180,{abs:Ds,max:Lt,min:Zi,sin:dn,cos:Qc,sqrt:ji,exp:gS}=Math,vt=(i,e,t)=>Lt(e,Zi(t,i)),Ze=(i,e,t)=>{let n=vt((t-i)/(e-i),0,1);return n*n*(3-2*n)},Bh=Float32Array.from({length:256},(i,e)=>e<=10?e/3294.6:((e/255+.055)/1.055)**2.4);async function E1(){let i=await fetch("./rider/flight.bin?v=a5c9293b334e52");if(!i.ok)throw Error("Failed to load rider: "+i.status);let e=await i.arrayBuffer(),t=new Uint8Array(e)[0]===31?await new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer():e,[n,s,r,o]=new Uint32Array(t,0,4);if(n!==826431307||t.byteLength!==16+20*s+72*o+1458+4*r)throw Error("Invalid Kestrel flight mesh");let a=16;function l(P,I){let U=new P(t,a,I);return a+=U.byteLength,U}let c=l(Int16Array,s*3),f=l(Int8Array,s*3),h=l(Uint8Array,s*3),u=l(Int16Array,s*4),d=l(Int16Array,36*o),g=l(Uint16Array,729),v=new Float32Array(s*3),m=new Float32Array(s*3),p=new Float32Array(s*3),y=new Float32Array(3*g.length),M=[];for(let P=0;P<s;P++){let I=P*3;if(v[I]=c[I+1]/12800,v[I+1]=c[I+2]/12800,v[I+2]=-c[I]/12800,m[I]=f[I+1]/127,m[I+1]=f[I+2]/127,m[I+2]=-f[I]/127,p[I]=Bh[h[I]],p[I+1]=Bh[h[I+1]],p[I+2]=Bh[h[I+2]],u[4*P]===8&&M.push(I),u[4*P]===4&&u[4*P+2]===32767){let U=3*u[4*P+1];y[U]+=c[I+1]/128,y[U+1]+=c[I+2]/128,y[U+2]++}}let x=Float32Array.from(g,(P,I)=>{let U=3*I,N=Lt(1,y[U+2]),G=Math.hypot(y[U]/N,y[U+1]/N+6.7);return .65+2.65*Ze(9,20,G)}),T=new DataView(t,a),w=new Uint32Array(r),A=0;for(let P=0;P<r;P++)A+=T.getInt32(P*4,!0),w[P]=A;let E=vd(v,m,u,w),S=new st;S.setAttribute("position",new lt(v,3).setUsage(Sn)),S.setAttribute("normal",new lt(m,3).setUsage(Sn)),S.setAttribute("color",new lt(p,3)),S.setAttribute("riderBind",new lt(u,4)),S.setIndex(new lt(w,1)),S.boundingSphere=new Bn(Ge(),2.4);function b(P,I,U){let N=Ds(I)*(1-P),G=Ds(U)*(1-P),B=4*P*(1-P),Z=I<0?6:12,V=U>=0?18:24;for(let q=0;q<o;q++){let Y=M[q];for(let J=0;J<3;J++){let ae=(J+1)%3,ee=q*36+ae,te=Y+ae,se=ae===0?-1:1;v[Y+J]=se*.01*(c[te]/128+(P*d[ee]+N*d[ee+Z]+G*d[ee+V]+B*d[ee+30])/2048),m[Y+J]=se*(f[te]/127+(P*d[ee+3]+N*d[ee+3+Z]+G*d[ee+3+V]+B*d[ee+33])/2048)}}for(let q of[S.attributes.position,S.attributes.normal])q.clearUpdateRanges(),q.addUpdateRange(M[0],M[o-1]+3-M[0]),q.needsUpdate=!0}return{geom:S,flex:g,sweep:x,expression:b,fitHands:E}}var Oo=i=>Ge(i.y,i.z,-i.x),Fo=i=>Ge(-i.z,i.x,i.y);function Lr(i,e){i=i.clone().normalize();let t=Ge().crossVectors(i,e).normalize();return new It().setFromRotationMatrix(new ot().makeBasis(i,Ge().crossVectors(t,i),t))}var Kc=(i,e)=>Lr(i.clone().cross(e).normalize().cross(i),i.clone().cross(e)),xd=(i,e)=>Lr(i,e.clone().cross(i)),kh=(i,e)=>new It().setFromAxisAngle(i,e*ti),Ir=new It;function yd(i,e,t){i.position.copy(Oo(e)).multiplyScalar(.01),i.quaternion.set(-t.y,-t.z,t.x,t.w)}function R1(i,e,t,n,s,r,o,a,l){let{archery:c,tension:f,kick:h,archFrame:u}=e,{rest:d,along:g,grip:v,plane:m}=Cr[t>0?1:0],p=Ge(0,0,1).applyQuaternion(u),y=Ge(1,0,0).applyQuaternion(u);if(t<0){let I=u.clone().multiply(Kc(Ai,g).invert()),U=Ir.clone().slerp(I,Ze(.18,.7,i.bowDraw)),N=v.clone().sub(d);i.bowDraw>=.32&&N.reflect(m);let G=12.5+16*Lt(0,y.y),B=.4*f-.22*r-.27*o-11.5*Lt(0,y.z),Z=y.multiplyScalar(38+8*f-1.2*h).add(Ge(0,-G,B)).clampLength(0,s-.45).add(n),V=d.clone().lerp(Z,c).addScaledVector(Ge(1,-8,5),4*c*(1-c));return e.grip=V.clone().add(N.applyQuaternion(U)),yd(i.bowSocket,e.grip,u),{hand:V,e:U}}let M=Ge(0,1.8,5).applyQuaternion(u).add(e.grip),x=a(1,Ge(25,0,41)).x+19,T=vt((M.x-x)/y.x,27,29+17*f),w=M.addScaledVector(y,-T);i.nock.copy(Oo(w)).multiplyScalar(.01),i.nockLocal.set(.018,.05,T*.01);let A=Ge(-.05,-1,.04).addScaledVector(y,-.08*f).normalize(),E=kh(A,58).multiply(xd(A,p)).multiply(xd(g,Ai.clone().negate()).invert()),S=Ir.clone().slerp(E,c);l.y=c*(.05+.66*h);let b=w.sub(v.clone().sub(d).applyQuaternion(S)).addScaledVector(Ge(-4,3,1),h);return{hand:d.clone().lerp(b,c).addScaledVector(Ge(3,9,5),4*c*(1-c)).sub(n).clampLength(0,s-.7).add(n),e:S}}function P1(i,e,t,n,s){let{side:r,rest:o,along:a,wide:l}=e,{age:c,wrist:f,rotation:h}=i.dry,u=w=>Ze(.1,.166,w)*(1-Ze(.166,.232,w))+.66*Ze(.246,.294,w)*(1-Ze(.294,.363,w)),d=Ze(0,.132,c),g=u(c),v=u(c+.022),m=Ge(t.x+3,t.y+r*(35+4*v),vt(t.z-3,14,27)-8*v),p=f.clone().lerp(m,d).lerp(o,n);p.z+=20*n*(1-n);let y=Ge(.42,r*(.89-.28*g),.12-1.13*g).normalize(),M=kh(y,r*(19-43*g)).multiply(Lr(y,Ge(1,0,0))).multiply(Lr(a,l).invert()),x=h.clone().slerp(M,d).slerp(Ir,n);s[r>0?"y":"x"]=(.93-.12*g)*(1-Ze(.38,.5,c));let T=a.clone().multiplyScalar(16.65).applyQuaternion(x).add(p);return i.e.copy(Oo(T)).applyQuaternion(i.object.quaternion).multiplyScalar(.01).add(i.object.position),{hand:p,e:x}}function C1(i,e,t,n,s,r,o,a,l,c,f){let{quaternion:h,position:u}=i.object,d=h.clone().invert(),g=Ge(0,0,-1).applyQuaternion(h);g.y=0,g.normalize();let v=Ge(-g.z,0,g.x).multiplyScalar(t),m=v.clone().addScaledVector(g,-.32).normalize(),p=Oo(s).applyQuaternion(h),y=p.y+100*(u.y-e),M=vt((y+.6)/(a+16.65)+.055,.38,.965),x=m.clone().multiplyScalar(ji(1-M*M));x.y=-M;let T=vt(y+16.65*x.y+.6+.48*l,0,.887*a),w=p.addScaledVector(m,ji(Lt(0,a*a-T*T)));w.y-=T;let A=o.clone().lerp(Fo(w.applyQuaternion(d)),n).addScaledVector(Ge(-4,t*12,11),4*n*(1-n)).sub(s).clampLength(0,a).add(s),E=o.clone().sub(r).normalize(),S=Ge().crossVectors(E,Ge(0,0,t)).normalize(),b=Lr(Fo(x.applyQuaternion(d)),Fo(g.addScaledVector(v,.42).applyQuaternion(d))),P=new It().slerp(b.multiply(Lr(E,S).invert()),n),I=()=>i.e.copy(Oo(E.clone().multiplyScalar(16.65).applyQuaternion(P).add(A))).applyQuaternion(h).multiplyScalar(.01).add(u),U=(I().y-e)*100,N=i.rebound;if((N.side!==t||n<.65||U>7)&&(N.side=0),!N.side&&n>=.85&&U<=1?(N.side=t,N.age=0,N.height=1.8+5.2*Ze(30,118,f)):N.side&&(N.age+=c),N.side&&N.age<.255){let B=N.height*Ze(0,.065,N.age)*(1-Ze(.065,.255,N.age)),Z=Fo(Ge(0,1,0).applyQuaternion(d)),V=E.clone().applyQuaternion(P).cross(Z).normalize();P.premultiply(kh(V,1.25*B)),A.addScaledVector(Z,.72*B).sub(s).clampLength(0,a).add(s),I()}i.o=Ze(.78,.99,n)*(1-Ze(.01,.05,i.e.y-e));let G=i.dry;return(i.bowDraw||i.staffDraw)&&(i.o=0),i.o>.1&&(G.side=t,G.damp=.36),G.damp>0&&G.side===t&&(G.wrist.copy(A),G.rotation.copy(P)),{hand:A,e:P}}function I1(i,e,t){let n=Ge(2,10*i,8),s=Ge(25,18*i,-17),r=Ge(-21,18.7*i,-49),o=e(2,n),a=Ge(-81.5,i<0?-13:11.35,0),l=s.distanceTo(n),c=s.distanceTo(r),f=a.clone().sub(o),h=Zi(f.length(),l+c-.9);f.normalize(),a.copy(o).addScaledVector(f,h);let u=(l*l-c*c+h*h)/(2*h),d=o.clone().addScaledVector(f,u),g=ji(Lt(0,l*l-u*u)),v=Ge(0,i,0).addScaledVector(f,-i*f.y).normalize(),m=Ge().crossVectors(f,v).multiplyScalar(i),p=vt((14-i*d.y)/(i*v.y),.08*g,.82*g),y=d.addScaledVector(v,p).addScaledVector(m,ji(Lt(0,g*g-p*p)));t(i<0?8:9,n,s,o,y),t(i<0?10:11,s,r,y,a)}function L1(i,e,t,n,s,r,o,a,l,c,f){let h=(ge,Fe,Ie)=>new It().setFromEuler(new hn(-Ie*ti,-ge*ti,Fe*ti,"ZYX")),u=(ge,Fe,Ie,C)=>{e[ge].copy(Fe),i[ge].makeRotationFromQuaternion(Fe),i[ge].setPosition(C.clone().sub(Ie.clone().applyQuaternion(Fe)))},d=(ge,Fe,Ie,C,_)=>{let k=Ie.clone().sub(Fe).normalize(),Q=_.clone().sub(C).normalize();u(ge,new It().setFromUnitVectors(k,Q),Fe,C)},g=(ge,Fe)=>Fe.clone().applyMatrix4(i[ge]),{rider:v,race:m,skim:p,phase:y,release:M,eddy:x,brace:T,surge:w,climb:A,vertical:E,sideLoad:S,pitchRate:b,v:P,streamline:I}=f,U=n*n,{archery:N,tension:G,kick:B,cast:Z,carry:V,flow:q}=f,Y=y*(1.5-.5*y*y)*f.leanScale,J=p*Y,ae=m?Ze(8,36,o):0,ee=m?Ze(22,45,o):0,te=m?Lt(0,o-36)*.51:0,D=(((m?22:19)-9*Ze(31,56,Ds(a)))*n+3.2*T+3.2*S-2*A)*(1-p)+p*((y<0?41:36)*Y-.54*a+2*n),z=Ge(1,0,6),H=Ge(5,0,14),ie=Ge(34.56,0,53.99);u(2,h(0,-4*t,6.5*t),z,z.clone().add(Ge(1.45*U+w-3.5*ae+2.4*ee+2.5*I,6.1*t+6*J,-1.6*Ds(t)+.75*E-1.5*ae+.38*te)));let ne=12*n+4*T-2.3*r+10*J+N*(7+12*G);u(1,h(-o,ne,D),H,g(2,H).add(Ge(0,0,-.8*Qc(l*4.7)+.62*te)));let ce=m?-.12*b+.8*x:-.08*c,Se=-.24*o-3.5*ee-7.2*I+2*U+dn(l*1.46)+ce,L=vt(f.chin,0,Lt(0,10-Se)),Pe=28*s+4*n-4.3*r+1.6*dn(l*1.95),xe=.37*D-.33*a+4*(s-n),ue=h(Se+L,ne+vt(Pe-ne,-20,20),D+vt(xe-D,-14,14)),le=e[1].angleTo(ue)/ti;le>49&&ue.slerp(e[1],1-49/le);let Ne=1-.62*Ze(16,41,le),ye=ie.clone().add(Ge(-.3+.7*ee,0,.42+.32*ee+1.68*Ze(24,55,o+Se+L))).addScaledVector(Ge(-.64+.6*ee,0,-1.22+.26*ee),Ne);if(u(3,ue,ie,g(1,ye)),N){let ge=Fo((f.aim||Ge(0,0,-1)).clone().applyQuaternion(v.object.quaternion.clone().invert())),Fe=vt(Math.atan2(ge.z,Math.hypot(ge.x,ge.y))/ti,-21,18);f.archFrame=h(Fe-8*(1-G)+4*B,vt(Math.atan2(ge.y,ge.x)/ti,-24,24),-25+8*G-3*B)}for(let ge=0;ge<2;ge++){let Fe=ge?1:-1,Ie=Ge(25,15*Fe,41),{rest:C,elbow:_,along:k,plane:Q,grip:re}=Cr[ge],j=_.distanceTo(Ie),Te=_.distanceTo(C)*jc,de=g(1,Ie).add(Ge(-1.9*Fe*T,.8*n,-1.85*Fe*n-1.2*w)),Ce=f.active===Fe?M:0,Re=ge?V:0,he=C,we=Ir;if(N)({hand:he,e:we}=R1(v,f,Fe,de,j+Te,D,o,g,q));else if(Re){let ze=Ge(de.x+28.25+6*Z,Lt(43,49+.32*(de.y-15))+.5*Z,Lt(18,de.z-14.5)+20*Z+.65*x);he=C.clone().lerp(ze,Re).addScaledVector(Ge(-2,6,6),4*Re*(1-Re)).sub(de).clampLength(0,j+Te-.8).add(de)}else Ce&&({hand:he,e:we}=v.shakeSide?P1(v,Cr[ge],de,f.gripReturn,q):C1(v,P,Fe,Ce,de,_,C,j+Te-.36,x,f.dt,f.speed));let ke=de.clone().sub(he).clampLength(0,j+Te-.35).add(he),Le=he.clone().sub(ke),Me=Le.length();Le.normalize();let We=_.clone().lerp(g(1,_),.23).sub(ke);m&&We.add(Ge(-.4*U-14*Ce-8*ee*(1-Ce)-4*I,1.3*n+Fe*(.65*U+9*Ce-2*I),-.4*Fe*n)),Re&&We.lerp(Ge(-7,12,-26),Re),N&&We.lerp(ge?Ge(18-7*G,23,-5+8*G+5*B):Ge(-3,-16,-23+8*G),N);let O=We.addScaledVector(Le,-Le.dot(We)).normalize(),me=(Me*Me+j*j-Te*Te)/(2*Me),be=ke.clone().addScaledVector(Le,me).addScaledVector(O,ji(Lt(0,j*j-me*me))),Ae=_.clone().sub(C),fe=new It().setFromUnitVectors(Ae.clone().normalize(),be.sub(he).normalize()),oe=2*Math.acos(vt(fe.w,0,1))/ti;if(oe>14){let ze=oe-14,rt=14+10*ze/ji(100+ze*ze);fe.slerp(Ir,(1-rt/oe)*(1-Lt(Ce,.72*ae,N,Re)))}let De=Ae.multiplyScalar(jc).applyQuaternion(fe).add(he);if(Re&&!N){let ze=Ge(.17+.08*ee-.22*Z,.14+.02*Z,1).normalize(),rt=Kc(ze,he.clone().sub(De)).multiply(Kc(Ai,k).invert());we=Ir.clone().slerp(rt,Ze(.18,.78,v.staffDraw));let at=Ai.clone().applyQuaternion(we),An=re.clone().sub(C);v.staffDraw>=.34&&An.reflect(Q);let En=An.applyQuaternion(we).add(he);yd(v.staffSocket,En,Kc(at,Ge(0,1,0).cross(at)))}u(12+ge,we,C,he),d(4+ge,_,Ie,De,ke),u(6+ge,fe,C,he),I1(Fe,g,d)}}function D1(i,e){let n=new Float32Array(8136),s=new Float32Array(1017*3),r=new jn(n,2,1017,fn,Mn),o=new Float32Array(1017),a=new Float32Array(1017),l=new Float32Array(1017),c=7143,f=()=>((c=Math.imul(c,196314165)+907633515)>>>0)/4294967296;for(let u=0;u<1017;u++)n[8*u+3]=o[u]=f()*Math.PI*2,a[u]=.74+.82*f(),l[u]=.81+.4*f();function h(u,d,g,v,m,p,y,M,x,T,w){let A=Lt(1,Math.ceil(u*120)),E=u/A,S=.82*Ze(27,87,g)+.18*Ze(55,135,g),b=.68*d+.24*dn(.43*d),P=S*(.88*dn(b)+.12*dn(1.13*d+.65)),I=S*(.18*dn(b+.85)+.05*dn(1.27*d));for(let U=0;U<1017;U++){let N=o[U],G=d*a[U]+N,B=dn(G)+.45*dn(G*1.43+N),Z=Qc(.87*G)+.51*Qc(1.29*G-N),V,q,Y,J,ae;if(U<288){let D=(.14+.48*v)*y;V=-2.3*v-.36*T+.48*D*Z,q=2.1*p+.3*M+D*.66*B,Y=1.8*m+D*.75*Z,J=(31+5*v)*l[U],ae=.93}else{let D=U-288,z=i[D]/16384,H=D*2.39996323;n[U*8+3]=P*e[D],n[U*8+7]=I*e[D];let ie=y*v*(.07+.06*dn(5*H-.34*d));V=0,q=(.42*p+ie*B)*z*x,Y=(.19*m+.08*T+ie*Z)*z*x,J=37*l[U]/ji(z),ae=1.06}let ee=Zi(.92,E*J*1.85),te=E*J*J,se=1/(1+2*ae*J*E);for(let D=0;D<3;D++){let z=U*8+D,H=D===0?V:D===1?q:Y,ie=n[z],ne=n[z+4],ce=s[U*3+D];w&&(ie=ne=H,ce=0);for(let Se=0;Se<A;Se++)ie+=(H-ie)*ee,ce=(ce+(ie-ne)*te)*se,ne+=ce*E;n[z]=ie,n[z+4]=ne,s[U*3+D]=ce}U>=288&&(n[U*8+4]=.0082*(n[U*8+5]**2+n[U*8+6]**2))}r.needsUpdate=!0}return{texture:r,update:h}}async function bd(){let{geom:i,expression:e,flex:t,sweep:n,fitHands:s}=await E1(),r=Array.from({length:14},()=>new ot),o=r.map(()=>new It),a=D1(t,n),l=new tt,c=new tt,f=new tt,h=new wo({vertexColors:!0,side:mt,roughness:.65,metalness:.02});dd(h,r,a.texture,l,c,o,f);let u=h.clone();u.defines={...h.defines,KESTREL_RIDER_DETAIL:1},u.onBeforeCompile=h.onBeforeCompile;let d=new Qe(i,h);function g(b){d.material=b?u:h}d.name="Max \xB7 Chestnut";let v=new Ct;v.add(d);let m={object:v,update:S,setDetail:g,e:Ge(),o:0,fold:0,bowSocket:new Ct,staffSocket:new Ct,nock:Ge(),nockLocal:Ge(.018,.05,.27),bowDraw:0,staffDraw:0,shakeSide:0,shakeDrop:0,shakeTime:-1,rebound:{side:0},dry:{age:1,damp:0,side:0,wrist:Ge(),rotation:new It}};m.staffSocket.visible=m.bowSocket.visible=!1,v.add(m.bowSocket,m.staffSocket);let p=0,y=0,M=0,x=0,T=0,w=!1,A=new Float64Array(16);function E(b,P,I,U,N,G){if(G)return A[b]=P,A[b+8]=0,P;let B=Lt(1,Math.ceil(N*120)),Z=N/B;for(let V=0;V<B;V++)A[b+8]=(A[b+8]+(P-A[b])*I*I*Z)/(1+2*U*I*Z),A[b]+=A[b+8]*Z;return A[b]}function S(b,P){let I=Ds(P.speed||0),U=P.bank||0,N=vt(P.boost||0,0,1),G=P.pitch||0,B=!!P.race,Z=!w||b>.15||P.time!=null&&P.time<p-.1;b=vt(b,0,.1),p=P.time??p+b,y+=b*(13+Zi(I,115)*.13);let V=.6025*I*I,q=V/(V+990),Y=Ze(430,3600,V),J=.044+.956*Y,ae=Z?0:vt((I-M)/Lt(1e-4,b)*.013,-1,1),ee=Z||!B||b<=0?0:1/b,te=vt((G-T)*ee,-90,90),se=vt((U-x)*ee*.006,-1,1),D=vt(te*ti*I*.027,-1,1),z=B?vt((P._||0)*ti*I*.018,-1,1):0;T=G,x=U,M=I,w=!0;let H=vt(.67*(P._||0)/69+.33*U/56,-1,1),ie=H*(1.71-.71*Ds(H))*(.23+.77*Ze(1.5,34.5,I)),ne=E(0,ie,18.4,.85,b,Z),ce=E(1,1.19*ne-.21*ie,18.5,.76,b,Z),Se=E(2,.66*ce+.34*ie,14,.84,b,Z),L=E(3,.25*ne+.75*ie,8.8,.56,b,Z),Pe=Zi(1,1.32*V/(V+920)),xe=E(4,Pe,13.5,.57,b,Z),ue=vt(E(5,-H*q-.34*se,12,.49,b,Z),-1.3,1.3),le=Ze(45,149,I),Ne=Ze(.07,.97,N),ye=.82*Ze(.045,.43,N)+.18*Ne,ge=Ze(8,62,-G),Fe=B?Zi(1,.76*le+.34*Ne+.28*ge):0,Ie=m.dry;Z&&(Ie.age=1,Ie.damp=0,m.rebound.side=0,m.staffDraw=+(P.weapon==="staff"),m.bowDraw=+(P.weapon==="bow"));let C=(ze,rt)=>vt(ze+(rt?1:-1)*b*3.8,0,1);m.bowDraw=C(m.bowDraw,P.weapon==="bow"&&m.staffDraw<.18),m.staffDraw=C(m.staffDraw,P.weapon==="staff"&&m.bowDraw<.18);let _=Lt(m.bowDraw,m.staffDraw),k=Ze(0,.18,_),Q=Ze(.18,.88,m.bowDraw),re=Ze(.18,.88,m.staffDraw);for(let[ze,rt]of[[m.bowSocket,m.bowDraw],[m.staffSocket,m.staffDraw]])ze.visible=rt>.5,ze.scale.setScalar(Lt(.001,Ze(.5,.96,rt)));let j=B?Ze(.01,.99,P.D||0)*(1-k):0,Te=vt(P.skim||0,-1,1),de=j*Ze(.03,1,Ds(Te)),Ce=de?Math.sign(Te):0;_&&(Ie.damp=0,Ie.age=Lt(Ie.age,.5*k)),Ie.damp>0&&(Ce!==Ie.side||de<.9)&&(Ie.age=0,Ie.damp=0,m.rebound.side=0),Ie.age=Zi(1,Ie.age+b),Ie.damp=Lt(0,Ie.damp-b);let Re=Ze(.35,.5,Ie.age),he=Ze(.5,.66,Ie.age),we=1-Ze(0,.14,Ie.age)+he;m.shakeSide=Ie.age<.5?Ie.side:0,m.shakeTime=m.shakeSide?Ie.age:-1;let ke=ze=>Ie.age>=ze&&Ie.age-b<ze;m.shakeDrop=_||!m.shakeSide?0:ke(.154)?1:ke(.284)?2:0;let Le=m.shakeSide?1-Re:de*he,Me=m.shakeSide||(Le?Ce:0);Me||(m.rebound.side=0);let We=Ze(.025,.68,Le);f.set(Me<0?We:0,Me>0?We:0,Fe,m.bowDraw>=.32?2:m.staffDraw>=.34?-1:0);let O=E(7,(18*Ze(24,41,-G)+5*Ze(43,72,-G))*(.68+.32*Ze(36,112,I)),23,.86,b,Z),me=B?E(6,5.6*Pe+3.4*ae+1.9*D+6.5*le+32*ye+19*ge-7*(P.brake||0),16,.86,b,Z):E(6,8.1*xe+6.4*ae+6.5*N,14.5,.75,b,Z),be=.06+.94*ji(Zi(I/65,1.32)),Ae=be*(dn(.63*y)+.57*dn(1.06*y-.82)),fe=1.4+me+(B?4:5)*ce*ce+(B?1.2:1.3)*Ae+1.1*dn(3.6*p),oe=B?Ze(24,41,me)*ye*(.62+.38*le)*(1-j):0;m.fold=B?vt(fe*(1-j)+(34+7.5*ye+.7*Ae)*j,-2,46)+7.5*oe:vt(fe,-1,24),m.fold-=Q*Lt(0,m.fold-18),m.e.set(0,0,0),m.o=0,L1(r,o,ne,ce,Se,L,m.fold,U,p,G,{rider:m,race:B,skim:j,streamline:oe,phase:Te,release:Le,eddy:Ae,brace:B?vt(.085*A[9],-1,1):0,speed:I,dt:b,active:Me,gripReturn:Re,leanScale:we,chin:O,flow:f,archery:Q,carry:re,aim:P.aim,tension:Ze(0,1,P.pull||0),kick:vt(P.kick||0,0,1),cast:vt(P.cast||0,0,1),surge:B?ae:0,climb:se,vertical:D,sideLoad:z,pitchRate:te,v:P.v||0}),a.update(b,y,I,q,xe,ue,be,Ae,J,ae,Z),l.set(y,xe,ue,be),c.set(Ae,J,ae,q);let De=(p+2)%3.37;e(Ze(0,.074,De)*(1-Ze(.122,.255,De)),.55*Se+.08*dn(p*3.7),.09*Qc(p*2.1)),s(i,f,m.staffDraw,m.bowDraw)}return m}var kt,Md,U1=["","Sunward Isles","Needle Strait","Rose Ridge","The Plunge","Midnight Circuit","Steam Viaduct","Amber Sound","Daisy Vale","Lanternwood","Storm Crown","Highlands"];var $c=i=>U1[i]||"";function Sd(i){if(Md=i,kt=i.G,!kt||kt(17,0,0,0)!==2200)throw Error("The flight engine and courses need the same version.")}var Nt=(i,e)=>kt(0,i,e,0),Ei=(i,e)=>kt(1,i,e,0),Rt=(i,e,t)=>kt(2,i,-t,e),zo=i=>kt(9,9,i,0),wd=(i,e)=>kt(10,i,e,0);function el(i){return{x:0,y:kt(6,i,0,0),z:0,heading:kt(4,i,0,0),pitch:0,speed:kt(5,i,0,0)}}function N1(i){let e=kt(18,i,0,0);return Array.from({length:e},(t,n)=>{let s=(n+1)*2200/e;return{x:Nt(i,s),y:Ei(i,s),z:-s,radius:kt(3,i,n,0)}})}function _d(i){return Array.from({length:kt(7,i,0,0)},(e,t)=>[kt(8,i,t,0),kt(8,i,t,1),kt(8,i,t,2),kt(8,i,t,3)])}function Bo(i){let e=t=>kt(t,10,i,0);return{event:e(11),age:e(12),light:e(13),x:e(14),y:e(15),z:e(16)}}function Td(i,e=!1){return Md.F(i,+e),{course:i,journey:e,goal:e?{x:Nt(i,2200),y:Ei(i,2200),z:-2200}:null,gates:e?[]:N1(i),next:0,hits:0,penalty:0,elapsed:0,result:0,finished:!1,m:!1,banner:0,peak:0,time:0,boost:0,R:0,side:0,drop:0,tip:0,reach:0,T:1}}function Ad(i,e,t,n,s,r,o,a,l,c=!1){e.I(n,s,r,+o,+a,(l?1:0)|(c?2:0)|(i.journey?4:0),t.x,t.y,t.z);let f=e.H;return t.x=f(0),t.y=f(1),t.z=f(2),i.next=f(4),i.hits=f(5),i.penalty=f(6),i.elapsed=f(7),i.result=f(8),i.finished=!!f(9),i.m=!!f(10),i.banner=f(11),i.peak=f(12),i.time=f(13),i.boost=f(14),i.R=f(15),i.side=f(16),f(3)}function Ed(i,e,t,n,s,r=0,o=0,a=!1,l=!1){e.J(n,r,o,(a?1:0)|(l?2:0),s.aspect,t.x,t.y,t.z);let c=e.H;i.drop=c(17),i.tip=c(18),i.reach=c(19),i.T=c(20),s.position.set(c(21),c(22),c(23)),s.lookAt(c(24),c(25),c(26)),s.rotateZ(c(27)),s.fov=c(28)}var wn=Math.PI*2,Dr=(i,e,t)=>i+(e-i)*t,In=(i,e,t)=>(t=Math.min(1,Math.max(0,(t-i)/(e-i))),t*t*(3-2*t));function ni(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296}function Rd(){let e=new Uint8Array(262144),t=ni(428159),n=Float32Array.from({length:256*256},()=>t()),s=o=>o*o*(3-2*o);for(let o=0;o<256;o++)for(let a=0;a<256;a++){let l=o*256+a,c=l*4,f=0,h=0;for(let u=4,d=.48;u<=128;u*=2,d*=.54){let g=a*u/256,v=o*u/256,m=Math.floor(g),p=Math.floor(v),y=(m+1)%u,M=(p+1)%u,x=s(g-m),T=s(v-p),w=m+p*256,A=y+p*256,E=m+M*256,S=y+M*256;f+=d*Dr(Dr(n[w],n[A],x),Dr(n[E],n[S],x),T),h+=d*Dr(Dr(n[w+128],n[A+128],x),Dr(n[E+128],n[S+128],x),T)}e[c]=Math.min(255,f*255),e[c+1]=Math.min(255,h*255),e[c+2]=n[l]*255,e[c+3]=255}let r=new jn(e,256,256);return r.wrapS=r.wrapT=cr,r.generateMipmaps=!0,r.minFilter=ah,r.magFilter=nn,r.needsUpdate=!0,r}var F1=new F(0,1,0);function _n(i,e=i.root){let t=new Map,n=new Ot,s=new Be;function r(u,d){let g=u+":"+d,v=t.get(g);return v||t.set(g,v={type:u,glow:d,transforms:[],colors:[]}),v}function o(u,d,g,v,m,p,y,M,x=0,T=0,w=1){let A=r(u,x>0);n.position.set(d,g,-v),n.scale.set(m,p,y),typeof T=="number"?n.rotation.set(0,T,0):T.isQuaternion?n.quaternion.copy(T):n.rotation.set(...T),n.updateMatrix(),n.matrix.toArray(A.transforms,A.transforms.length),s.set(M).multiplyScalar((x||1)*w).toArray(A.colors,A.colors.length)}let a=new It,l=new F;function c(u,d,g,v,m,p,y,M,x=0,T=!1){l.set(v-u,m-d,g-p);let w=l.length();w<1e-4||(a.setFromUnitVectors(F1,l.normalize()),o(T?"taper":"rod",(u+v)/2,(d+m)/2,(g+p)/2,y,w,y,M,x,a))}function f(){for(let{type:u,glow:d,transforms:g,colors:v}of t.values()){let m=new go(i.shape(u),d?i.light:i.diffuse,v.length/3);m.instanceMatrix.array.set(g),m.instanceColor=new Kn(Float32Array.from(v),3),m.computeBoundingSphere(),e.add(m)}t.clear()}let h=u=>(...d)=>o(u,...d);return{box:h("box"),stone:h("stone"),ball:h("ball"),orb:h("orb"),tree:h("tree"),cyl:h("cyl"),beam:c,finish:f}}function Pd(i=!1){let e={};return t=>e[t]??(e[t]={box:()=>new Hi,stone:()=>new xr(1,i?1:0),ball:()=>new xr(1,i?2:1),orb:()=>new ys(1,16,10),tree:()=>new bo(1,1,6,1,!0),cyl:()=>new Qn(1,1,1,18),taper:()=>new Qn(.45,1,1,6,1,!0),rod:()=>new Qn(1,1,1,i?10:6,1,!0)}[t]())}function Ri(i,e,t,n,s,r){let o=new Qe(e,new Mt({uniforms:t,vertexShader:n,fragmentShader:s,...r}));return i.add(o),o}var ii=`
#include <colorspace_fragment>
}`,tl=`
vec3 skyline(vec3 ray,vec3 base,vec3 key){
  float glow=max(0.,dot(ray,key));
  return base*(1.-.24*smoothstep(.045,.32,-ray.y))
    +vec3(.26,.138,.091)*pow(glow,8.)+vec3(.23,.18,.15)*pow(glow,56.);
}
`,nl=`
uniform vec3 horizon;
uniform vec3 sun;
uniform float fog;
vec3 mist(vec3 c,vec3 view){
  float f=length(view)*fog;
  float glow=max(0., dot(normalize(view),sun));
  vec3 scatter=horizon+vec3(.26,.138,.091)*pow(glow,8.);
  return mix(c,scatter,1.-exp(-f*(.6+f*.62)));
}
`;function Ki(i,...e){let t=[i];for(let[n,s]of e){let r=Math.ceil((n-i)/s);for(let o=1;o<=r;o++)t.push(i+(n-i)*o/r);i=n}return t}var Vh=`
varying vec3 world,n;
void main(){
  world=position; n=normal;
  gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
}`,Cd=nl+tl+`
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
`,Id=Cd+`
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
`+ii;function O1(i,e,t){let n=t?512:256,s=t?512:1024,r=t?32:3,o=t?-6500:-400,a=new Uint8Array(n*s).fill(255);for(let c=0;c<e.length;c+=3){if(e[c+1]<0)continue;let f=Math.floor(e[c]/r+n*.5),h=Math.floor((-e[c+2]-o)/r);f>=0&&f<n&&h>=0&&h<s&&(a[h*n+f]=0)}for(let c of[1,-1]){let f=c*n;for(let h=c>0?0:s-1;h>=0&&h<s;h+=c){let u=h-c>=0&&h-c<s;for(let d=c>0?0:n-1;d>=0&&d<n;d+=c){let g=h*n+d,v=a[g];d-c>=0&&d-c<n&&(v=Math.min(v,a[g-c]+10)),u&&(v=Math.min(v,a[g-f]+10),d>0&&(v=Math.min(v,a[g-f-1]+14)),d<n-1&&(v=Math.min(v,a[g-f+1]+14))),a[g]=v}}}let l=new jn(a,n,s,Tr);return l.minFilter=l.magFilter=nn,l.needsUpdate=!0,i.free.push(()=>l.dispose()),{shoreMap:{value:l},shoreGrid:{value:new tt(1/(n*r),1/(s*r),o,r*25.5)}}}var Hh=i=>i.detail?{defines:{RELIEF:1}}:void 0;function Ld(i){let{id:e,root:t,uniforms:n}=i;if(e===5)return;let s=e===1||e===10,r=e===2||e===4||e===7,o=e===9,a=s?12e3:o?680:6e3,l=i.detail&&s,c=l?Ki(0,[3100,32],[6100,66],[a,175]):s?Ki(0,[2200,58],[a,180]):o?Ki(0,[45,2.1],[170,9],[a,80]):Ki(0,[26,r?1.31:2.1],[65,2.87],[152,5.7],[405,14],[1250,56],[a,143]),f=l?Ki(-a,[-3500,165],[-500,69],[4500,32],[7800,68],[a,138]):s?Ki(-a,[-500,170],[3200,51],[a,138]):Ki(-a,[-260,80],[-50,15],[e===4?1100:2400,r?1.64:2.8],...e===4?[[2370,2.4]]:[],[2650,7],[3160,22],[Math.max(3420,a),97]),h=c.slice(1).reverse().map(p=>-p).concat(c),u=new Float32Array(h.length*f.length*3),d=[],g=h.length;for(let p=0;p<f.length;p++){let y=f[p],M=Nt(e,y);for(let x=0;x<g;x++){let T=h[x],w=M+T,A=p*g+x,E=3*A,S=Rt(e,w,-y),b=S;if(e===6&&Math.abs(w)<=9&&(b=Rt(e,w<0?-9.1:9.1,-y)),(r||s)&&(b=S<.003?-.43:S),(e===7||e===2)&&b>5&&Math.abs(T)>23){let P=In(5,24,b)*In(23,40,Math.abs(T)),I=Math.sin(b*.175+w*.087)+.45*Math.sin(b*.87-y*.123),U=Math.sin(w*.487+y*.19)+.36*Math.sin(1.46*w-.27*y);u[E]=w+P*(.097*b*Math.sin(.043*y)+2.58*I+1.31*U),u[E+1]=b+P*(3.61*U+Math.sin(y*.23)*4.7),u[E+2]=-y+P*(3.24*Math.cos(b*.19+w*.07)+1.68*U)}else u[E]=w,u[E+1]=b,u[E+2]=-y;if(x&&p){let P=A-g-1,I=A-g,U=A-1;if((r||s)&&Math.max(b,u[3*P+1],u[3*I+1],u[3*U+1])<0)continue;d.push(P,I,U,U,I,A)}}}let v=new st;v.setAttribute("position",new lt(u,3)),v.setIndex(d),v.computeVertexNormals();let m=Hh(i);l&&Object.assign(m,{polygonOffset:!0,polygonOffsetFactor:0,polygonOffsetUnits:-4}),Ri(t,v,n,Vh,Id,m),(r||s)&&(i.shoals=O1(i,u,s)),r&&z1(i)}function z1(i){let{id:e,rand:t}=i,n=_n(i);for(let[a,l,c]of _d(e)){let f=Nt(e,a)+l;for(let h=0;h<26;h++){let u=wn*(h+t()*.65)/26,d=.46+t()*.89,g=.08+t()*.14;i.detail||n.stone(f+Math.cos(u)*c,.056,a+Math.sin(u)*c*1.75,d,g,d*1.62,12246247,.93,u)}for(let h=0;h<3;h++){let u=f+(t()-.5)*c,d=a+(t()-.5)*c*1.4,g=Rt(e,u,-d);g>2&&n.stone(u,g*.88,d,c*.35,g*.245,c*.34,6642026,0,t()*wn)}}let s=[],r=[];for(let a=0;a<76;a++){let l=t()*5100-550,c=(a%2?1:-1)*(339+t()*1630),f=37+143*t(),h=f*(.39+t()*.86),u=t()-.5,d=t()*.78,g=t()*wn;for(let v=-9;v<=9;v++)for(let m=-9;m<=9;m++){let p=s.length/3,y=m/9,M=v/9,x=Math.atan2(M,y),T=Math.hypot(y,M)+.12*Math.sin(5*x+g)+.077*Math.cos(9*x),w=In(1.03,.41,T+t()*.105),A=.61+.22*Math.sin(y*8+M*5+g)+.14*Math.cos(16*y+g)+.14*t(),E=w*h*(A+d*Math.exp(-21*((y-.27)**2+M*M)));s.push(c+y*f+u*E,E-4,-l-M*f*1.29),v>-9&&m>-9&&T<1.24&&r.push(p-20,p-19,p-1,p-1,p-19,p)}}let o=new st;if(o.setAttribute("position",new Ke(s,3)),o.setIndex(r),o.computeVertexNormals(),Ri(i.root,o,i.uniforms,Vh,Id,Hh(i)),e===4)for(let a=0;a<1750;a++){let l=130+t()*810,c=a%2?1:-1,f=c*(7+t()*76),h=Nt(4,l)+f,u=Rt(4,h,-l);if(u<1||u>Ei(4,l)+4&&Math.abs(f)<23)continue;let d=.35+t()**2*1.7;n.stone(h,u-.18,l,d,d*(.51+t()),d*1.55,t()<.35?7635513:8812133,0,t()*wn)}n.finish()}var Dd=`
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
`;function B1(){let i=Ki(0,[94,2],[186,4],[316,13],[1e3,90],[18e3,4e3]),e=i.slice(1).reverse().map(s=>-s).concat(i),t=e.length,n=new un(1,1,t-1,t-1);for(let s=0;s<t;s++)for(let r=0;r<t;r++)n.attributes.position.setXYZ(r+s*t,e[r],0,e[s]);return n}var k1=Dd+`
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
    }`;function Ud(i){let{id:e,root:t,uniforms:n,scene:s,renderer:r}=i,o=e===2||e===4||e===7,a=o?B1():new un(36e3,36e3).rotateX(-Math.PI/2),l=i.detail&&e!==1&&e!==10,c=new ln(l?640:448,l?360:252,{depthBuffer:!0}),f=new Ft,h=new F,u=new ot,d={...n,...i.shoals,mirror:{value:c.texture},reflectionMatrix:{value:u},useMirror:{value:0}},g=Ri(t,a,d,o?k1:Vh,Cd+Dd+`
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
  `+ii,Hh(i));g.renderOrder=1,g.frustumCulled=!1,i.free.push(()=>c.dispose()),!(e===1||e===10)&&(i.reflection=v=>{let m=v.position.y;if(d.useMirror.value=(1-In(37,89,m))*In(.02,.55,m),d.useMirror.value<.01)return;v.updateMatrixWorld(),f.position.copy(v.position),f.position.y=-m,v.getWorldDirection(h),h.y*=-1,f.up.set(0,1,0).applyQuaternion(v.quaternion),f.up.y*=-1,f.lookAt(h.add(f.position)),f.projectionMatrix.copy(v.projectionMatrix),f.projectionMatrixInverse.copy(v.projectionMatrixInverse),f.updateMatrixWorld(),u.multiplyMatrices(f.projectionMatrix,f.matrixWorldInverse);let p=r.getRenderTarget();g.visible=!1;try{r.setRenderTarget(c),r.clear(),r.render(s,f)}finally{r.setRenderTarget(p),g.visible=!0}})}function Nd(i){let{root:e,detail:t}=i,n=192,s=t?9:7,r=new bs({vertexColors:!0,side:mt}),o=new Ht({vertexColors:!0,side:mt}),a=new Map,l=[],c=(g,v)=>Rt(11,g,v),f=(g,v)=>.5+.26*Math.sin(g*.077+v*.065)+.17*Math.sin(g*.23-v*.28)+.13*Math.sin(v*.52);function h(g,v,m){let p=g*n,y=v*n,M=n/m,x=new Ct,T=[],w=[],A=[],E=m+1,S=ni(Math.imul(g,45473)^Math.imul(v,92317)^2601),b=new Be,P=new Be,I=new Be,U=new Be(.035,.105,.032),N=new Be(.38,.52,.086),G=new Be(.09,.105,.155),B=new Be(.35,.29,.3),Z=new Be(.84,.9,1);for(let Y=0;Y<=m;Y++)for(let J=0;J<=m;J++){let ae=J*M,ee=Y*M,te=p+ae,se=y+ee;T.push(ae,c(te,se),ee);let D=Y*E+J;Y&&J&&A.push(D-E-1,D-1,D,D,D-E,D-E-1)}let V=Y=>T[3*Y+1];for(let Y=0;Y<=m;Y++)for(let J=0;J<=m;J++){let ae=Y*E+J,ee=p+J*M,te=y+Y*M,se=V(ae),D=(V(ae+ +(J<m))-V(ae-+(J>0)))/(M*(J>0&&J<m?2:1)),z=(V(ae+E*+(Y<m))-V(ae-E*+(Y>0)))/(M*(Y>0&&Y<m?2:1)),H=1/Math.hypot(1,D,z),ie=.46+.18*Math.sin(.11*ee+.022*te)+.21*Math.cos(te*.06-ee*.018)+.16*S();P.copy(U).lerp(N,ie);let ne=In(.52,.94,f(ee,te))*.32;P.r+=ne,P.b+=ne*.66,I.copy(G).lerp(B,ie).lerp(Z,In(188,256,se+13*Math.sin(ee*.03+te*.04))*In(.6,.94,H)),b.copy(I).lerp(P,In(.75,.94,H)*(1-In(145,210,se))),w.push(b.r,b.g,b.b)}for(let Y of[J=>J,J=>m*E+J,J=>E*J,J=>E*J+m])for(let J=0;J<=m;J++){let ae=Y(J),ee=T.length/3;T.push(T[3*ae],V(ae)-M*1.8,T[3*ae+2]),w.push(w[3*ae],w[3*ae+1],w[3*ae+2]),J&&A.push(ae,Y(J-1),ee,ee,Y(J-1),ee-1)}function q(Y,J,ae,ee){let te=new st;te.setAttribute("position",new Ke(Y,3)),te.setAttribute("color",new Ke(J,3)),ae&&(te.setIndex(ae),te.computeVertexNormals()),x.add(new Qe(te,ee))}if(q(T,w,A,r),m===64){let Y=[],J=[];for(let ae=0;ae<(t?5500:2400);ae++){let ee=n*S(),te=n*S(),se=ee+p,D=te+y;if(f(se,D)<S())continue;let z=c(se,D);if(z>163||Math.abs(z-c(se+1,D))>.38)continue;let H=Math.sin(se*.036+D*.018)+S()*.56,ie=H<-.1?[.73,.42,1.16]:H<.88?[1.3,.37,.49]:[1.3,.9,.32],ne=.1+S()*.33,ce=z+ne*1.65;Y.push(ee-ne,z-.25,te,ee,ce,te,ee+ne,z-.25,te,ee-ne,ce-.06,te,ee+ne,ce-.06,te,ee,ce+ne,te+ne*.7),J.push(.03,.12,.02,.5,.65,.04,.04,.13,.04,...ie,...ie,1.55,1.37,.95)}Y.length&&q(Y,J,null,o)}return x.position.set(p,0,y),x.userData.n=m,x}function u(g){if(g){e.remove(g);for(let v of g.children)v.geometry.dispose()}}let d="";i.ticks.push(g=>{let v=Math.floor(g.x/n),m=Math.floor(g.z/n),p=v+","+m,y=!d;if(d!==p){d=p,l.length=0;let M=new Set;for(let x=v-s;x<=v+s;x++)for(let T=m-s;T<=m+s;T++){let w=Math.max(Math.abs(x-v),Math.abs(T-m)),A=x+","+T;if(Math.hypot(x-v,T-m)>s+.56)continue;let E=w<2?64:w<=3?16:w<=5?8:4;M.add(A),a.get(A)?.userData.n!==E&&l.push({k:A,i:x,j:T,n:E,r:w})}for(let[x,T]of a)M.has(x)||(u(T),a.delete(x));l.sort((x,T)=>T.r-x.r)}for(let M=y?l.length:3;M>0&&l.length;M--){let{k:x,i:T,j:w,n:A}=l.pop();u(a.get(x));let E=h(T,w,A);e.add(E),a.set(x,E)}})}var V1=[null,[10663151,6519759,4411026,16770518,16769489,0,.33,39e-6,2.68,1.09],[11653086,5282513,1394839,16773333,11982591,.37,.41,83e-5,2.82,.83],[15454682,7916024,2722251,16765358,16767936,-.55,.28,34e-5,2.72,1.08],[12376557,5678820,2776508,16772553,13492991,.32,.55,67e-5,2.69,.88],[2966116,1055543,330522,11654911,14019839,.54,.73,.00214,2.49,1.51],[11259367,4955858,1984132,16771532,12905983,-.42,.66,94e-5,2.07,1.34],[16764085,9213143,3027580,16762515,16759965,.14,.154,88e-5,3.33,1.14],[12442607,5420790,2319790,16773073,16769985,-.57,.51,36e-5,2.91,.89],[1463998,407420,1056854,9366271,12433151,-.21,.67,.0095,1.91,1.02],[3556961,1120563,264466,10603007,11777279,.39,.17,.00112,.78,1.56],[13230829,6732533,2319786,16770498,13819887,-.45,.49,29e-5,2.76,.97]];function Fd(i){let{root:e,scene:t,id:n,uniforms:s,rand:r}=i,o=i.meadowRun&&n===3,[a,l,c,f,h,u,d,g,v,m]=o?[10866663,4234970,1467558,16770508,14085375,-.55,.36,25e-5,2.63,1.04]:V1[n],p=new Mr(f,v),y=new F(u,d,-1).normalize(),M=new Mr(h,m);p.position.copy(y).multiplyScalar(90),M.position.set(29,38,45);let x=new Ao(n===9?12439551:15789311,n===7?9402300:8881061,n===10?1.04:n===9?1.24:1.83);if(e.add(p,M,x),t.fog=new mo(a,g),Object.assign(s,{horizon:{value:t.fog.color},mid:{value:new Be(l)},zenith:{value:new Be(c)},sun:{value:y},fog:{value:g},flash:{value:0},stormPoint:{value:new F}}),n===10){let A=new Be(a),E=new Be(8757185);i.ticks.push(()=>{let S=s.cloudAmount.value;s.fog.value=t.fog.density=58e-6+(g-58e-6)*S*S,t.fog.color.copy(E).lerp(A,S)})}let T=Ri(e,new ys(1,40,20),s,`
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
  ${tl}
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
  `+ii,{side:Wt,depthWrite:!1,defines:i.detail?{HIGH_SKY:1}:{}});if(T.frustumCulled=!1,T.renderOrder=7,n===10&&G1(i,p,M,v,m),n===5||n===9)return;if(n===1){H1(i);return}let w=[];for(let A=0;A<69;A++){let E=A*2.39996,S=2760+8200*r(),b=1660+3310*r(),P=(n===10?1730:n===7?190:680)+S*(.001+.234*r());w.push([Math.sin(E)*S,P+(o?870:0),1040+Math.cos(E)*S,b,b*(.234+r()*.37),(.69+.3*r())*(o?.32:1)])}if(n===10)for(let A=0;A<39;A++){let E=(A-2)*80,S=A%2?1:-1,b=Nt(n,E),P=Ei(n,E),I=43+r()*139;w.push([b+S*(I*.39+14),P-18-r()*36,E,I,I*.58,.95]),A%3===1&&w.push([b,P-48-r()*61,E,190,81,.8]);for(let U of[-1,1]){let N=228+r()*447;w.push([b+U*(N*.55+74+r()*271),P+(r()-.56)*245,E,N,N*(.32+.41*r()),.91])}}if(n===6)for(let A=0;A<69;A++)w.push([(r()-.5)*267,-28-r()*82,A*44,97+r()*167,47+r()*71,.84]);il(i,w)}function H1(i){let e=[],t=ni(701);function n(s,r,o,a,l,c=.94){e.push([r,o,s,a,l,c])}for(let s=0;s<22;s++){let r=s*2.4,o=5200+t()*5400,a=1400+t()*2100;n(1040+Math.cos(r)*o,Math.sin(r)*o,2e3+t()*300,a,a*(.05+.08*t()),.58)}n(2180,652,2270,1230,1168),n(2180,48,2164,950,674),n(2130,1090,2058,828,622),n(3040,-505,2267,1550,1264),n(3320,-1010,1913,1450,670),n(2730,-2650,2020,2260,1026),n(3890,2910,1940,1480,268,.76),n(4630,1670,1992,1910,252,.71);for(let s=690;s<2800;s+=80){let r=Nt(1,s),o=Ei(1,s),a=t()<.5?-1:1,l=43+t()*106;if(n(s,r+a*(.39*l+18),o-20-t()*38,l,l*.55),!(s<1250))for(let c of[-1,1]){let f=228+t()*366;n(s,r+c*(f*.55+150+t()*230),o+(t()-.42)*190,f,f*(.32+.35*t()),.88)}}n(551,-98,1982,144,98),n(422,-49,1979,118,96);for(let[s,r,o,a,l]of[[82,4,1908,48,12],[97,20,1912,46,14],[108,35,1919,22,8],[161,68,1925,68,16],[169,36,1921,62,20],[179,103,1928,56,18],[201,112,1936,48,12],[242,59,1933,54,16],[311,48,1937,64,12]])n(s,r,o,a,l),n(s-6,r+a*.19,o+l*.24,a*.66,l*.81,.64),n(s+7,r-a*.17,o+l*.14,a*.79,l*.84,.74);i.detail&&e.push([2250,1980,4280,2720,334,.65,3],[135,1900,5590,2560,432,.71,1],[-810,2180,2710,802,490,.91,2],[-304,2028,2480,646,296,.91,0],[476,2362,2060,520,636,.91,5],[816,2154,1910,564,425,.96,3],[127,2076,1780,502,328,.96,4],[-424,1915,1640,578,192,.84,2],[384,1909,1300,375,104,.88,1],[-231,1902,1164,269,76,.86,5],[148,1896,988,192,57,.87,3],[-103,1874,857,125,40,.78,4],[-131,1963,489,141,64,.93,3],[-31,1966,382,108,63,.88,1]),e.sort((s,r)=>r[2]-s[2]),il(i,e)}function il(i,e,t=i.root,n=!1){let s=[],r=[],o=[],a=[],l=[];for(let h=0;h<e.length;h++){let[u,d,g,v,m,p]=e[h],y=e[h][6]??Math.floor(i.rand()*6),M=h*4;for(let[x,T]of[[0,0],[1,0],[1,1],[0,1]])s.push(u,d,-g),r.push((x-.5)*v,(T-.5)*m),l.push(v,p,h),a.push((y%3+.014+.972*x)/3,((y<3?1:0)+.02+.96*T)/2);o.push(M,M+1,M+2,M+2,M+3,M)}let c=new st;for(let[h,u,d]of[["position",s,3],["local",r,2],["params",l,3],["uv",a,2]])c.setAttribute(h,new Ke(u,d));c.setIndex(o);let f=Ri(t,c,{...i.uniforms,steam:{value:n}},`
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
    `+ii,{transparent:!0,depthWrite:!1,side:mt,forceSinglePass:!0,defines:i.detail&&!n?{HIGH_CLOUDS:1}:{}});f.frustumCulled=!1,f.renderOrder=n?2:-3,n||i.ticks.push(()=>{f.visible=i.uniforms.cloudAmount.value>0})}function G1(i,e,t,n,s){let{root:r,uniforms:o}=i,a=ni(12347),l=[],c=[.58,3.54,7.28,10,14.17];for(let f of c){let v=function(m,p,y,M,x,T,w){let A=a()-.5;for(let E=0;E<x;E++){E%6===0&&(A=a()-.5);let S=m+(a()-.5)*10+A*8,b=p+M*(3+a()*6),P=y+(a()-.5)*8;g.beam(m,p,y,S,b,P,T*(1-.8*E/x),w?10530047:15788287,w?1.7:5),!w&&E%7===2&&v(S,b,P,M,12,.56,!0),m=S,p=b,y=P}},h=Bo(f+.03),u=new Ct;u.position.set(h.x,h.y,h.z),r.add(u),u.visible=!1;let d=new Ht({fog:!1,transparent:!0,depthWrite:!1,blending:Ts}),g=_n({...i,light:d},u);v(0,0,0,1,62,1.16,!1),v(0,0,0,-1,61,1.11,!1),g.finish(),l.push([u,d])}i.ticks.push((f,h)=>{let u=Bo(h),d=o.cloudAmount.value<1?0:Math.max(0,u.light||0);o.flash.value=d,u.event>=0&&o.stormPoint.value.set(u.x,u.y,u.z);for(let g=0;g<l.length;g++){let[v,m]=l[g];v.visible=u.event>=0&&u.event%5===g&&d>.014,m.opacity=Math.min(1,d*2.2)}e.intensity=n+4.2*d,t.intensity=s+2.2*d})}function Od(i){let{id:e,rand:t,root:n}=i,s=[],r=_n(i),o=e===3,a=[-.26,0,.06,-.16,0,.08,-.49,.57,-.21,.13,0,.29,.22,0,.27,.45,.51,.32,-.14,0,-.2,-.07,0,-.2,.07,.82,-.11,.31,0,-.18,.37,0,-.12,.53,.39,-.29,-.11,.35,.02,.06,.23,0,-.45,.49,.16],l=Array.from({length:a.length/3},(f,h)=>h+9),c=new Mt({uniforms:i.uniforms,side:mt,defines:i.detail?{FULL_MEADOW:1}:{},vertexShader:`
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
      `+ii});for(let f=-1;f<=37;f++){let h=i.meadowRun&&i.detail?11520:8650,u=new Float32Array(4*h),d=new Float32Array(3*h);for(let m=0;m<h;m++){let p=i.meadowRun?m<1350?35:m<5600?87:152:m<5400?18:m<7600?41:86,y=64*(f+t()),M=Nt(e,y)+(t()*2-1)*p,x=Rt(e,M,-y),T=Math.sin(y*.197+M*.108)+.6*Math.cos(y*.493-M*.415)+.39*Math.sin(y*.913+M*.27),w=t(),A=(.34+t()*.42)*(1+.135*T);u[m*4]=M,u[m*4+1]=x-.059,u[m*4+2]=-y,u[m*4+3]=i.meadowRun?1.35*A:A,d[m*3]=w,d[m*3+1]=t(),d[m*3+2]=t()<(i.meadowRun?.69:.43)+.233*T?t():0}let g=new _s;g.setAttribute("position",new Ke([-.071,0,0,.053,0,0,.012,1,0,.131,0,.08,.243,.82,-.03,-1,-1,2,1,-1,2,1,1,2,-1,1,2,...i.detail?a:[]],3)),g.setIndex([0,1,2,1,3,4,5,6,7,5,7,8,...i.detail?l:[]]),g.instanceCount=h,g.setAttribute("stem",new Kn(u,4)),g.setAttribute("variation",new Kn(d,3));let v=new Qe(g,c);v.frustumCulled=!1,s.push([v,f*64+32]),n.add(v)}i.ticks.push(f=>{for(let[h,u]of s){let d=Math.abs(f.z+u);h.visible=d<218,i.detail&&h.geometry.setDrawRange(0,d<116?12+l.length:12)}});for(let f=0;f<(o?126:238);f++){let h=-180+t()*2850,u=Nt(e,h)+(f%2?-1:1)*((i.meadowRun?112:35)+t()**2*363),d=Rt(e,u,-h),g=3+t()*10;if(!(o&&d<210)){r.beam(u,d-1,h,u+.1*g,d+.77*g,h,.055*g,4272677,0,!0);for(let v=0;v<6;v++){let m=g*(.16+t()*.147),p=wn*v/5,y=v===5?0:g*.23*Math.cos(p),M=u+.07*g+y,x=d+g*(v===5?.89:.63+t()*.17),T=h+g*.19*Math.sin(p);v%2===0&&r.beam(u+.05*g,d+.46*g,h,M,x,T,.024*g,4405546,0,!0),r.ball(M,x,T,m*1.21,m*.91,m,o?6578746:3434036,0,p,.57+1.02*t())}}}r.finish()}function zd(i){let{rand:e,root:t}=i,n=[],s=[],r=ni(41771),o=[],a=_n(i);for(let h of[-1,1])for(let u=-5;u<167;u++){let d=u*15.8+e()*4,g=Nt(9,d)+h*(zo(d)+5.6+e()*4);if(i.detail&&(u+5)%10===0){a.finish();let w=new Ct;t.add(w),o.push([w,d+79]),a=_n(i,w)}let v=Rt(9,g,-d),m=3.55+e()*1.71,p=29+e()*16,y=g,M=v-1.2,x=d;for(let w=0;w<4;w++){let A=g+Math.sin(w*2+u)*1.8+h*1.6,E=v+p*(w+1)*.25,S=d+(e()-.5)*3;a.beam(y,M,x,A,E,S,m*(1-w*.157),w%2?1057611:1320003),i.detail&&a.ball(A,E,S,m*(1-w*.157),m*.92,m*(1-w*.157),1192796),y=A,M=E,x=S}for(let w=0;w<4;w++){let A=e()*wn,E=g+Math.cos(A)*m,S=d+Math.sin(A)*m*2.8;a.beam(E,Rt(9,E,-S)-.46,S,g,v+9*e(),d,1.68,1190216,0,!0)}if(i.detail){for(let w=0;w<11;w++){let A=d+r()*16,E=Nt(9,A)+h*(zo(A)+.65+r()*4),S=Rt(9,E,-A),b=.5+r()*1.5,P=S+.55+r()*2.05;if(a.stone(E,S+.12,A,b,P-S,b*1.14,w%3?1522024:1399148,0,A,.52+r()),w%3===0)a.beam(E,S,A,g,v+4+r()*7,d,.76,1401978,0,!0);else{let I=.12+.28*r(),U=w%4?4773357:15688903;a.beam(E,P-.38,A,E,P+.19,A,.041,8042957,.45),a.ball(E,P+.18,A,I,.34*I,.82*I,U,1.2+r(),[0,A,.23*h])}}for(let w=0;w<36;w++){let A=d+r()*16,E=Nt(9,A)+h*(zo(A)-4+r()*4),S=Rt(9,E,-A),b=.24+.75*r();a.beam(E,S-.14,A,E-.35*h*r(),S+b,A+.31*r(),.066,w%7?1332324:3718340,w%7?0:.65,!0)}}let T=g-h*(9+e()*11);if(a.beam(g,v+p*.61,d,T,v+p*.88,d+6,1.93,1323354,0,!0),a.stone(T,v+p,d+6,10,6,9,1062788,0,e()*wn,.63+e()*.54),u%3===0)for(let w=0;w<12;w++){let A=d+e()*8,E=Nt(9,A)+h*(11.15+e()*2.6),S=v+6+e()*14;a.beam(E,v+p*.84,A,E+.31,S,A,.034,6288639,1.5),a.stone(E+.31,S,A,.115,.33,.13,5564671,3)}for(let w=0;w<4;w++){let A=d+e()*12,E=zo(A)+.75+e()*2.8,S=Nt(9,A)+h*E,b=Rt(9,S,-A)+1.32+e()*11.71,P=(w+u)%3?3725311:16665560,I=.36+e()*.71;a.stone(S,b,A,.27*I,.58*I,.28*I,13760767,3.11);for(let U=0;U<4;U++){let N=wn*U/4+u;a.stone(S+.29*I*Math.cos(N),b+.24*I,A+.29*I*Math.sin(N),.23*I,.93*I,.19*I,P,1.56,[.23,N,-.64])}}}for(let h=0;h<4400;h++){let u=e()*2540-140;n.push(Nt(9,u)+(e()-.5)*28,28+e()*18,-u),s.push(e()>.95?2.4:.43,.91,1.6)}let l=new st;l.setAttribute("position",new Ke(n,3)),l.setAttribute("color",new Ke(s,3));let c=new Si(l,new vr({size:.064,vertexColors:!0,transparent:!0,depthWrite:!1,opacity:.68,blending:Ts}));t.add(c);let f=new Ss(5430783,100,29);t.add(f),i.ticks.push((h,u)=>{for(let[d,g]of o)d.visible=Math.abs(h.z+g)<370;c.position.y=Math.sin(u*.73)*.51,f.position.set(h.x+Math.cos(u)*7,h.y+3,h.z-7),f.intensity=92+31*Math.sin(-h.z*.072)}),a.finish()}function Bd(i,e){let t=new Ct;return t.name=i.id===5?"Circuit rival":"Night train",i.root.add(t),i.ticks.push((n,s)=>t.position.set(e,0,-wd(i.id,s))),t}function kd(i){let{root:e,rand:t}=i,n=_n(i),s=new un(32,3552);s.rotateX(-Math.PI/2),s.translate(0,.021,-1344);let r=Bd(i,3),o={value:new F(3,.5,-5)};Ri(e,s,{...i.uniforms,lamp:o},`
    varying vec3 world;
    void main(){world=position;gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);}
  `,nl+`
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
  `+ii);let a=7374243,l=13364735;for(let d=-13;d<98;d++){let g=d*32;for(let v of[-1,1]){n.box(14*v,.68,g,1,1.4,32,4347771),n.box(13.45*v,1.1,g,.076,.139,32,3070207,1.71);for(let x=0;x<4;x++)n.box(14*v,2.88,g-16+8*x,.11,3.5,.12,a),n.box(14*v,1.82+.84*x,g,.088,.057,32,a);if(n.box(14*v,7.4,g,.21,14.8,.23,a),n.beam(14*v,14.42,g,10.54*v,14.21,g,.152,a),n.box(10.8*v,14,g,1.87,.37,2.16,5334141),n.box(10.8*v,13.82,g,1.68,.13,2.03,l,4.8),d%8===0){n.box(0,18.1,g,30,1.58,1.49,2176599),n.box(0,17.33,g,27,.19,.36,l,1.81);for(let x=-4;x<=4;x++)n.box(x*1.49,18,g-.79,.73,.27,.12,x===0?16733754:4515327,2.1)}if(v<0&&d%13<8||v>0&&d%17>10){n.box(v*25,7,g,17,3.9,31.75,2832722,0,[0,0,v*.46]),n.box(v*26,16,g,20,.55,31.9,2504529,0,[0,0,v*.093]),n.box(v*16,15.02,g,.23,.15,31.95,l,2.23),n.box(v*34,8,g,1,16,32,3555688);for(let x=0;x<58;x++){let T=t()*14;n.box(v*(17.71+T),5.9+.49*T,g+t()*31-15.5,.56,.87,.57,[11451355,2123972,15387003,9320266][x%4],.65)}}let p=t()*26+9,y=t()**2*63+14,M=v*(46+t()*110);n.box(M,y/2,g,p,y,26,1318966);for(let x=6;x<y;x+=4.2)t()<.21||(n.box(M-v*.5*p,x,g,.053,.42,22,7976921,.47),n.box(M,x,g-13.05,p*.68,.46,.1,11197951,.54))}}n.finish();let c=_n(i,r),f=16721422,h=1513254;c.box(0,.146,0,1.76,.112,4.18,h),c.orb(0,.47,-.28,.493,.397,1.78,f),c.orb(0,.392,1.63,.254,.194,1.14,f),c.box(0,.196,2.57,2.07,.129,.46,f),c.orb(0,.889,.24,.22,.239,.214,1456453),c.orb(0,.958,.34,.222,.083,.172,16765033),c.orb(0,.84,-.79,.27,.387,.7,f);for(let d of[-1,1]){c.orb(d*.56,.345,-.49,.317,.244,1.07,f),c.box(.76*d,.77,-2.14,.095,.558,.57,f),c.beam(d*.169,.396,-1.85,.25*d,.986,-2.12,.054,h),c.beam(.22*d,.705,-.11,.25*d,.958,.41,.028,h);for(let g of[-1.58,1.65])c.cyl(d*.894,.404,g,.4,.414,.4,1119003,0,[0,0,Math.PI*.5]),c.cyl(d*1.102,.404,g,.254,.021,.254,7567236,0,[0,0,Math.PI*.5]),c.cyl(d*1.123,.404,g,.193,.021,.193,1184795,0,[0,0,Math.PI*.5]),c.beam(0,.448,g+.46,d*.89,.407,g,.043,h)}c.box(0,.904,-2.139,1.725,.141,.47,h),c.box(0,1.048,-2.268,1.71,.064,.22,f),c.box(0,.391,-2.216,.277,.334,.119,16735496,4.3),c.finish();let u=new Ss(l,1120,29);e.add(u),i.ticks.push(d=>{o.value.copy(r.position),u.position.set(d.x<0?-10.8:10.8,14,Math.round(d.z/32)*32)})}function Vd(i){let{rand:e,root:t}=i,n=_n(i),s=3358806,r=7833758,o=8668725;for(let h=-5;h<=38;h++){let u=h*80;n.box(0,-.55,u+40,17.97,1.06,80,4212818);for(let d=0;d<80;d++)n.box(0,.002,u+d,13.42,.055,.614,6703927,0,0,.71+.48*e());for(let d of[-1,1]){for(let g of[-1,1])n.box(d*4+g*.86,.081,u+40,.142,.19,80,11251631);n.box(d*8.77,.98,u+40,.101,.117,80,r),n.box(d*8.77,.43,u+40,.085,.079,80,r),n.box(d*8.1,-2.2,u+40,.57,4.2,80,s);for(let g=0;g<20;g++)n.box(d*8.77,.51,u+g*4,.118,1.14,.123,s);n.box(d*6.72,-83,u,4.04,166,8.19,5398633);for(let g=0;g<4;g++){let v=u+g*20;n.beam(6.71*d,-2,v,6.71*d,-16,v+10,.35,o),n.beam(6.71*d,-16,v+10,6.71*d,-2,v+20,.35,o)}if(n.box(d*6.71,-16,u+40,.81,.58,80,s),h%2===0){n.box(d*8.02,2.84,u,.238,5.8,.25,s),n.box(d*8.02,5.49,u,.74,1.88,.61,s);for(let g=0;g<2;g++)n.ball(d*8.02,5.1+g*.8,u-.31,.241,.244,.18,g===0?16746264:3866274,2.4)}}}for(let h=0;h<4800;h++){let u=e()*3360-490,d=(h%2?1:-1)*(16+e()**1.27*410),g=Rt(6,d,-u),v=6+e()*26,m=[1197621,2381372,1663310,3233597][h%4];n.tree(d,g+v*.4-1,u,.252*v,v,.225*v,m,0,e()*wn,.54+e()*.67),n.tree(d,g+v*.75-1,u,.171*v,v*.67,.16*v,m,0,e()*wn,1.17)}n.finish();let a=Bd(i,-4),l=_n(i,a),c=1318439,f=12290627;l.box(0,1.34,-.47,2.79,.54,14.7,s),l.cyl(0,3,.48,1.137,9.27,1.137,c,0,[Math.PI*.5,0,0]);for(let h=0;h<6;h++)l.cyl(0,3,-3.94+h*1.72,1.172,.126,1.172,f,0,[Math.PI*.5,0,0]);l.cyl(0,4.33,4.45,.341,1.53,.341,c),l.cyl(0,5.02,4.45,.431,.167,.431,s),l.cyl(0,4.08,-1,.41,.73,.41,f),l.orb(0,4.4,-1,.407,.284,.407,f),l.box(0,2.87,-5.99,2.83,2.89,3.77,1652537),l.box(0,4.55,-5.99,3.09,.232,4.08,c),l.box(0,3.53,-7.91,2.16,.68,.11,16758385,1.65),l.box(0,1.17,6.76,2.893,.54,.277,o),l.orb(0,3,5.24,.329,.329,.176,16777124,3.2);for(let h of[-1,1]){l.beam(h*1.26,3.28,-4.08,h*1.26,3.28,5.12,.068,f);for(let u=0;u<6;u++)l.cyl(h*1.14,.911,-5.21+u*2.02,.881,.287,.881,c,0,[0,0,Math.PI*.5]),l.cyl(h*1.31,.911,-5.21+u*2.02,.586,.121,.586,o,0,[0,0,Math.PI*.5]);l.beam(h*1.39,.75,-5.5,h*1.39,.75,5.1,.09,r)}for(let h=0;h<9;h++){let u=-16.88-h*18.42;l.box(0,2.1,u,2.86,3.21,17.94,h===0?c:5122082),l.box(0,3.61,u,2.97,.533,18.05,s),l.box(0,3.91,u,1.84,.16,17.91,r);for(let d of[-1,1]){l.box(d*1.44,2.065,u,.09,.144,17.95,f);for(let g=0;g<9;g++)l.box(d*1.449,2.746,u-7.53+g*1.87,.041,.827,1.29,g%5?16758620:1581359,g%5?.81:0)}}l.finish(),il(i,Array.from({length:36},()=>[(e()-.5)*.55,5.24,4.5,6+e()*3.6,6.9,.7]),a,!0)}function Hd(i,e){let t=Rd(),n=new To().load("./world/clouds.png");n.colorSpace=tn;let s;function r(){if(!s)return;let c=new Set,f=new Set([s.diffuse,s.light]);s.root.traverse(h=>{h.isInstancedMesh&&h.dispose(),h.geometry&&c.add(h.geometry),h.material&&f.add(h.material)});for(let h of f)h.dispose();for(let h of c)h.dispose();for(let h of s.free)h();i.remove(s.root),i.fog=null,s=null}function o(c,f=!1,h=!1){let u=h&&(c===3||c===8);if(s?.id===c&&s.detail===f&&s.meadowRun===u)return;r();let d=new Ct;d.name="Kestrel race environment "+c,i.add(d),s={scene:i,renderer:e,root:d,id:c,detail:f,meadowRun:u,uniforms:{detail:{value:f},clock:{value:0},course:{value:c},grain:{value:t},cloudAtlas:{value:n},cloudAmount:{value:1}},shape:Pd(f),rand:ni(45507+c*3959),ticks:[],free:[],diffuse:new bs,light:new Ht},Fd(s),c===11?Nd(s):Ld(s),[1,2,4,7,10].includes(c)&&Ud(s),(c===3||c===8)&&Od(s),c===9&&zd(s),c===5&&kd(s),c===6&&Vd(s)}function a(c,f,h,u,d=1){if(s){s.uniforms.clock.value=u,s.uniforms.cloudAmount.value=d;for(let g of s.ticks)g(f,u,c)}}function l(){r(),t.dispose(),n.dispose()}return{select:o,update:a,reflect:c=>s?.reflection?.(c),dispose:l,ground:(c,f)=>Rt(s?.id||1,c,f),spawn:el,get U(){return s?.uniforms.sun.value}}}var W1=[[53,10,1911,9,7,3,.32,217],[83,28,1914,14,10,4,.79,137],[115,46,1923,7,8,3,.92,531],[162,58,1930,9,12,3,.84,644],[160,69,1930,14,16,4,.83,649],[176,66,1933,10,9,3,.9,518],[179,74,1931,8,11,2,.64,553],[179,84,1934,11,10,5,.7,251],[197,90,1938,7,9,4,.76,930],[247,90,1940,6,7,2,.63,745],[249,93,1940,5,6,2,.56,732],[242,75,1940,10,10,4,.91,945],[310,70,1943,9,10,3,.95,1371],[425,13,1951,25,11,5,.31,1782]],Fs=5.1,ri=Fs/11,Ur=48*ri,{sin:si,cos:kn,abs:Vn,max:Gh,min:Gd,imul:Us,floor:Ns}=Math,Pi=_t.smoothstep,rn=()=>new F;function Wd(i){let n=new _s;n.setAttribute("position",new Ke([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),n.setIndex([0,1,2,0,2,3]);let s=new Float32Array(14*2016),r=new Eo(s,14).setUsage(Sn);for(let[D,z,H]of[["centre",3,0],["lengthAxis",3,3],["widthAxis",3,6],["tint",4,9],["mist",1,13]])n.setAttribute(D,new Gi(r,z,H));let o=new Qe(n,new Mt({transparent:!0,depthWrite:!1,side:mt,forceSinglePass:!0,vertexShader:`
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
      }`}));o.frustumCulled=!1,o.visible=!1,o.renderOrder=-1,i.add(o);let a;function l(){return a=Us(a,196314165)+907633515|0,(a>>>9)/8388608}let c=rn();function f(){do c.set(l()*2-1,l()*2-1,l()*2-1);while(c.lengthSq()>1||c.lengthSq()<1e-4);return c.normalize()}let h=W1.slice();for(let D=0;D<32;D++){let z=615+50*D,H=Nt(1,z)+(D%2?1:-1)*(13+6*si(1.6*D));h.push([z,H,Ei(1,z)+4*kn(2.4*D)-4,19,9,4,.28,D*131+382])}let u=new ot,d=new Je,g=rn(),v=rn(),m=rn(),p=rn(),y=rn(),M=rn(),x=rn(),T=rn(),w=rn(),A=rn(),E=rn(),S=rn(),b=rn(),P=rn(),I,U,N,G,B,Z,V,q,Y=!1;o.onBeforeRender=(D,z,H)=>{n.instanceCount=H.matrixWorldInverse===I?V:0};function J(D,z,H){let ie=-H;if(ie<=1.1||ie>=Ur)return 0;let ne=Gh(Vn(D)/U,Vn(z)/N)/ie;return(1-Pi(ne,.96,1.08))*(1-Pi(ie,.79*Ur,.97*Ur))}function ae(D,z,H,ie,ne,ce=!1){g.copy(D).applyMatrix4(I);let Se=-g.z,L=ce&&D.z>-590,Pe=q?.51:L?2.15:ce?3.7:ne?1.85:1.1,xe=L?43:ce?98:Ur,ue=3*z+8;if(Se<Pe||Se>xe||Vn(g.x)>Se*U+ue||Vn(g.y)>Se*N+ue)return;let le=Z*ie*Pi(Se,Pe,Pe*2.2)*(1-Pi(Se,(ce?.48:.6)*xe,xe));if(le<.005||V>=2016)return;if(v.copy(D).addScaledVector(A,-G).applyMatrix4(u).sub(g),!ce){let ge=1/(30*G),Fe=v.x*ge,Ie=v.y*ge,C=v.z*ge;if(le*=.12+.88*Gh(J(g.x+Fe,g.y+Ie,g.z+C),J(g.x-Fe,g.y-Ie,g.z-C)),le<.005)return}if(v.multiplyScalar(H/G),m.copy(w).applyMatrix3(d).addScaledVector(v,.5),p.crossVectors(g,m).normalize(),y.crossVectors(p,g).normalize(),m.addScaledVector(y,z),p.multiplyScalar(z),g.addScaledVector(v,ce?.42:.26),-g.z-Vn(m.z)<(q?.32:1))return;let Ne=V++*14;g.toArray(s,Ne),m.toArray(s,Ne+3),p.toArray(s,Ne+6);let ye=ne?.94:1.34;s[Ne+9]=S.x*ye,s[Ne+10]=S.y*ye,s[Ne+11]=S.z*ye,s[Ne+12]=Gd(1,le),s[Ne+13]=+ne}function ee(){let D=si(.34*B),z=.34*kn(.34*B);for(let[H,ie,ne,ce,Se,L,Pe,xe]of h){g.set(ie,ne,-H).applyMatrix4(I);let ue=Math.hypot(ce,Se,L)+18,le=-g.z;if(!(le<-ue||le>(H<590?43:98)+ue||Vn(g.x)>le*U+2*ue||Vn(g.y)>le*N+2*ue)){a=xe;for(let Ne=0;Ne<15;Ne++){let ye=f(),ge=.19+.81*l(),Fe=l()*Math.PI*2+.79*B,Ie=si(Fe),C=.79*kn(Fe);x.set(ie+ye.y*Se*ge+1.1*Ie-2.1*D,ne+ye.z*L*ge+.63*Ie+.32*D,-H-ye.x*ce*ge-Ie-1.4*D),A.set(1.1*C-2.1*z,.63*C+.32*z,-C-1.4*z);let _=Gh(0,Gd(1,.6+.53*ye.z-.18*ye.y));S.set(.29+.71*_,.34+.48*_,.67+.13*_);let k=1.3+3.3*l(),Q=Pe*(.45+.55*l());E.set(-.55+1.25*l(),-.21+.42*l(),-1);for(let re=0;re<5;re++){let j=f(),Te=.54*k;T.set(x.x+j.y*Te,x.y+j.z*Te,x.z-j.x*Te);let de=re?k*(.065+.435*l()):k;w.copy(E).multiplyScalar((.34+.98*l())*k),ae(T,de,.023+.039*l(),Q*(re?.62:1),!0,!0)}}}}}function te(D){let z=E.set(-3.7,.36,-.8);D.getWorldDirection(M).multiplyScalar(.5*Ur).add(D.position).addScaledVector(z,-B);let H=Ns(-M.z/Fs),ie=Ns(M.x/Fs),ne=Ns(M.y/Fs);for(let ce=ne-6;ce<=ne+6;ce++)for(let Se=ie-6;Se<=ie+6;Se++)for(let L=H-6;L<=H+6;L++){M.set((Se+.5)*Fs,(ce+.5)*Fs,-(L+.5)*Fs).addScaledVector(z,B),g.copy(M).applyMatrix4(I);let Pe=-g.z;if(Pe<-13*ri||Pe>Ur+13*ri||Vn(g.x)>Pe*U+20*ri||Vn(g.y)>Pe*N+20*ri)continue;let xe=(Us(L,73856093)^Us(Se,19349663)^Us(ce,83492791))>>>0;if(a=xe^6174491,l()<.26)continue;let ue=f(),le=4.6*ri;x.set(M.x+le*ue.y,M.y+le*ue.z,M.z-le*ue.x);let Ne=(2*l()-1)*Math.PI,ye=.34+.66*l();b.set(2*kn(Ne),1.4*kn(Ne+.74),-1.3*si(Ne)).multiplyScalar(ri),f(),P.set(c.y,c.z,-c.x);let ge=2+Ns(8*l());for(let Fe=0;Fe<ge;Fe++){let Ie=Ne+1.9*B+.22*Fe,C=(.55+4.95*l())*ri;f(),T.set(x.x+C*c.y,x.y+C*c.z,x.z-C*c.x).addScaledVector(b,si(Ie)),A.copy(z).addScaledVector(b,1.9*kn(Ie));let _=(.016+.045*l())*ri,k=.013+.016*l(),Q=ye*(.2+.54*l()),re=l();if(S.set(.49+.51*re,.68+.25*re,.97-.09*re),w.copy(P).multiplyScalar(.035),ae(T,_,k,Q,!1),Fe<3&&xe%5<2){let j=(Fe?.46:1.26)*_*21,Te=ye*(Fe?.145:.21);w.set(.38*b.x,.3*b.y,-1.6*ri),T.lerp(x,.48),ae(T,j,k+.016,Te,!0),w.multiplyScalar(.6),ae(T.addScaledVector(P,.54*j),j*.34,k+.008,Te*.72,!0)}}}}function se(D,z,H){let ie=D.position,ne=2.65,ce=Ns(ie.x/ne),Se=Ns(ie.z/ne);for(let L=Se-8;L<=Se+8;L++)for(let Pe=ce-8;Pe<=ce+8;Pe++){a=Us(Pe,73856093)^Us(L,19349663)^Us(z,83492791);let xe=(Pe+l())*ne,ue=(L+l())*ne,le=xe-ie.x,Ne=ue-ie.z,ye=le*le+Ne*Ne;if(ye>400)continue;let ge=H?0:Rt(z,xe,ue);if(g.set(xe,ge,ue).applyMatrix4(I),g.z>1||Vn(g.x)>3-g.z*U||Vn(g.y)>3-g.z*N)continue;let Fe=(1-Pi(ye,56,320))*(.29+.71*l()),Ie=6.28*l()+B*(H?2.2:3.4),C=3+Ns(7*l());for(let _=0;_<C;_++){let k=Ie+.4*_,Q=l();if(H){let re=_===0&&Q>.7?.34:.036;T.set(xe+2.1*l()-1,.048+re*(.5+.5*si(k)),ue+.5*l()+.22*si(k)),A.set(0,1.1*re*kn(k),.484*kn(k)),S.set(.41+.49*Q,z===7?.45+.33*Q:.8,.96),w.set(.065*l(),.011,0),ae(T,.021+.032*l(),.003+.011*l(),Fe*(.2+.34*Q),!1)}else{let re=Q>.57;T.set(xe+1.5*l()-.75+.24*si(k),ge+.49+.33*l()+.16*kn(k)+(_===0?.5:0),ue+1.5*l()-.75),A.set(.816*kn(k),-.544*si(k),0),re?z===3?S.set(1,.13+.4*Q,.27+.35*Q):S.set(1,.84,Q>.68?.88:.04):S.set(.26,z===3?.31:.49,.043),w.set(.062*si(k),.048*kn(k),0),ae(T,(re?.053:.044)+.044*l(),.004+.011*l(),Fe*(re?.52:.54),!1)}}}}return{reset(){Y=!1,o.visible=!1},update(D,z,H,ie,ne){o.visible=!1;let ce=z.course,Se=ce===2||ce===4||ce===7;if(q=ce===11||z.journey&&(Se||ce===3||ce===8),!ne||!q&&ce!==1||ie<1e-5){Y=!1;return}D.updateMatrixWorld(),I=D.matrixWorldInverse;let L=D.position,Pe=q?1-Pi(L.y-(Se?0:Rt(ce,L.x,L.z)),4,13):Pi(L.y,950,1560);Z=Pi(H,39,98)*(.68+.32*Pi(H,98,163))*Pe,ce===1&&(Z*=z.cloudAmount??1),Y&&Z>.01&&(d.setFromMatrix4(I),U=1/D.projectionMatrix.elements[0],N=1/D.projectionMatrix.elements[5],B=z.time,G=ie,V=0,q?se(D,ce,Se):(ee(),te(D)),V&&(o.visible=!0,n.instanceCount=V,r.clearUpdateRanges(),r.addUpdateRange(0,V*14),r.needsUpdate=!0)),u.copy(I),Y=!0}}}function Xd(i){let n=_t.smoothstep,s=Array.from({length:160},()=>({})),r=new st,o=[];for(let v=0;v<159;v++)for(let m=0;m<2;m++){let p=v*3+m;o.push(p,p+1,p+3,p+3,p+1,p+4)}r.setIndex(o);let a=new lt(new Float32Array(1440),3).setUsage(Sn),l=new lt(new Float32Array(1920),4).setUsage(Sn);r.setAttribute("position",a),r.setAttribute("foam",l);let c=new Qe(r,qd());c.frustumCulled=!1,c.visible=!1,c.renderOrder=3,i.add(c);let f=0,h=0,u=-1;function d(){c.visible=!1,h=0,u=-1}function g(v,m,p,y){let M=m<.22?n(p,27,70)*(1-n(v.y,2.6,5.3)):0;if(M>0&&(u=y),u<0||y-u>.82)return d();let x=s[f];if(!h||y>x.time){let w=s[f=(f+1)%160];w.x=v.x,w.z=v.z,w.time=y,w.load=M,w.d=h?x.d+Math.hypot(w.x-x.x,w.z-x.z):0,h=Math.min(160,h+1)}let T=0;for(;T<h;T++){let w=(f+160-T)%160,A=s[w],E=y-A.time,S=T?s[(w+1)%160]:A,b=T+1<h?s[(w+160-1)%160]:A,P=S.x-b.x,I=S.z-b.z,U=s[f].d-A.d,N=(.34+.23*n(U,0,3)+1.26*E)/Math.max(.001,Math.hypot(P,I)),G=A.load*(1-n(E,.21,.82)),B=.04+.34*G*(1-n(E,0,.23));for(let Z=-1;Z<=1;Z++){let V=3*T+Z+1;a.setXYZ(V,A.x+Z*I*N,Z?.035:B,A.z-Z*P*N),l.setXYZW(V,Z,A.d,E,G)}if(E>.82){h=++T;break}}r.setDrawRange(0,(T-1)*12),a.needsUpdate=l.needsUpdate=!0,c.visible=T>1}return{reset:d,update:g}}function qd(){return new Mt({transparent:!0,depthWrite:!1,side:mt,forceSinglePass:!0,vertexShader:`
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
      }`})}function Yd(i){let n=_t.smoothstep,s=Array.from({length:320},()=>({})),r=new st,o=new st;function a(E,S,b,P){let I=new lt(new Float32Array(b*P),P).setUsage(Sn);return E.setAttribute(S,I),I}let l=a(r,"position",320*4,3),c=a(r,"foam",320*4,4),f=new Uint16Array(320*12),h=new lt(f,1).setUsage(Sn);r.setIndex(h);let u=new Qe(r,qd()),d={value:1},g=a(o,"position",344,3),v=a(o,"bead",344,2),m=new Si(o,new Mt({uniforms:{scale:d},transparent:!0,depthWrite:!1,vertexShader:`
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
      }`}));for(let E of[u,m])E.visible=E.frustumCulled=!1,E.renderOrder=4,i.add(E);let p=Array.from({length:22},()=>({t:-1})),y=0,M=0,x=0,T=0;function w(){if(M||T)for(let E of p)E.t=-1;M=x=T=0,u.visible=m.visible=!1}function A(E,S,b,P,I){let U=E.time,N=S.e,G=P*Math.PI/180,B=Math.cos(G),Z=Math.sin(G),V=S.o*n(b,23,64),q=V>.01?E.T<0?-1:1:0;for(;M&&U-s[(y+320+1-M)%320].t>.62;)M--;if(q&&(!M||U>s[y].t)){let ee=s[y],te=M?Math.hypot(ee.x-N.x,ee.z-N.z):0,se=q===x&&M&&te<40&&U-ee.t<.14,D=se?Math.max(1,Math.ceil(te/.65)):1;for(let z=1;z<=D;z++){let H=s[y=(y+1)%320],ie=z/D;H.x=se?ee.x+(N.x-ee.x)*ie:N.x,H.z=se?ee.z+(N.z-ee.z)*ie:N.z,H.t=se?ee.t+(U-ee.t)*ie:U,H.d=se?ee.d+te*ie:0,H.load=V,H.speed=b,H.rx=q*B,H.rz=q*Z,H.join=se,M=Math.min(M+1,320)}}x=q;let Y=S.shakeDrop;if(Y&&U!==T){T=U;let ee=Y===1?0:14,te=Y===1?14:22;for(let se=ee;se<te;se++){let D=p[se],z=S.shakeSide*(.95+3.6*Math.random());D.x=N.x,D.y=N.y,D.z=N.z,D.t=U,D.dx=B*z+Z*b,D.dz=Z*z-B*b,D.dy=-3.4+4.5*Math.random(),D.drag=3.5+Math.random()*5,D.size=(.0091+.015*Math.random())*(Y===1?1:.8)}}if(!M&&U-T>.18){u.visible=m.visible=!1;return}let J=0,ae=0;for(let ee=0;ee<M;ee++){let te=s[(y+320+1-M+ee)%320],se=U-te.t,D=1-se/.62,z=n(se*te.speed,0,1.45),H=te.load*D*D,ie=Math.sin(-te.z*2.1+te.x*1.3)+.48*Math.sin(-te.z*4.9-te.x*2.7);for(let ne=0;ne<2;ne++){let ce=ne?z*(.31+.04*ie)+se*(4.45+.019*te.speed):se*.84,Se=(ne?.026:.038)+z*(ne?.1:.075)*(1+.16*ie)+se*(ne?.94:.59),L=.048+z*D*(ne?.12+.038*ie:.03),Pe=H*(ne?.81*z:.93-.42*z)*(.9+.09*ie),xe=ee*4+ne*2;for(let ue=0;ue<2;ue++){let le=ue*2-1,Ne=ce+le*Se;l.setXYZ(xe+ue,te.x+te.rx*Ne,L+le*ne*z*D*.06,te.z+te.rz*Ne),c.setXYZW(xe+ue,le,te.d,se+.015,Pe)}ee&&te.join&&(f[J++]=xe-4,f[J++]=xe-3,f[J++]=xe,f[J++]=xe,f[J++]=xe-3,f[J++]=xe+1),ne&&Pe>.02&&(g.setXYZ(ae,te.x+te.rx*ce,L+z*D*(.13+.07*ie),te.z+te.rz*ce),v.setXY(ae++,.035+.017*ie,Pe))}}for(let ee of p){let te=U-ee.t;if(ee.t<0||te<0||te>=.17)continue;let se=(1-Math.exp(-ee.drag*te))/ee.drag,D=ee.y+ee.dy*se-4.9*te*te;D<.01||(g.setXYZ(ae,ee.x+se*ee.dx,D,ee.z+se*ee.dz),v.setXY(ae++,ee.size*(1+te*6),.94*(1-n(te,.052,.17))))}r.setDrawRange(0,J),o.setDrawRange(0,ae),d.value=I,u.visible=J>0,m.visible=ae>0,J&&(l.needsUpdate=c.needsUpdate=h.needsUpdate=!0),ae&&(g.needsUpdate=v.needsUpdate=!0)}return{reset:w,update:A}}function Jd(i){let e=new So(.84,1.62,192),t=e.attributes.uv;for(let s=0;s<t.count;s++)t.setXY(s,s%193/192,s<193?.84:1.62);let n=[1,.54,.31].map(s=>{let r=new Mt({side:mt,forceSinglePass:!0,transparent:!0,depthWrite:!1,uniforms:{opacity:{value:s},phase:{value:0},gain:{value:1},finish:{value:0}},vertexShader:`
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
        }`}),o=new Qe(e,r);return i.add(o),o});return(s,r)=>{let o=s.course;for(let a=0;a<n.length;a++){let l=n[a],c=s.next+a,f=s.gates[c];if(l.visible=r&&!!f&&!s.finished,!l.visible)continue;l.position.copy(f),l.scale.setScalar(f.radius);let h=l.material.uniforms;h.phase.value=s.time+c*.4,h.finish.value=+(c===s.gates.length-1),h.gain.value=1.65*(o===9?.26:o===5?.62:o===1||o===10?.94:.72)}}}var X1=()=>new F;function Zd(i,e,t){let n=Wd(i),s=Xd(i),r=Yd(i),o=Jd(i),a=new st,l={value:1},c=new Si(a,new Mt({uniforms:{scale:l},transparent:!0,depthWrite:!1,vertexShader:`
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
    }`}));c.frustumCulled=!1,c.renderOrder=10;let f=new Float32Array(e.a.buffer,e.M(0,0,0),1680*7),h=new mr(f,7).setUsage(Sn);a.setAttribute("position",new Gi(h,3,0)),a.setAttribute("style",new Gi(h,4,3)),i.add(c);let u=document.getElementById("trace"),d=Array.from({length:9},()=>u.appendChild(document.createElement("i"))),g=X1();return{reset(v,m){n.reset(),s.reset(),r.reset(),e.M(v.x,m,v.z),a.setDrawRange(0,0)},update(v,m,p,y,M,x,T,w,A,E){o(v,w&&!A),n.update(m,v,e.O(),x,w);let S=w&&(v.course===2||v.course===4||v.course===7);if(S&&v.journey?s.update(p,y,e.O(),v.time):s.reset(),S?r.update(v,T,e.O(),M,t.domElement.height*m.projectionMatrix.elements[5]):r.reset(),c.visible=w,w){let b=e.p(v.course,x,e.O(),M,p.x,y,p.z,p.y-y,T.o||0,T.e?.x||p.x,T.e?.z||p.z);a.setDrawRange(0,b),c.visible=!!b,b&&(h.clearUpdateRanges(),h.addUpdateRange(0,b*7),h.needsUpdate=!0,l.value=t.domElement.height*m.projectionMatrix.elements[5])}if(u.hidden=!E||!w||v.finished,!u.hidden){m.updateMatrixWorld();let b=Math.max(1,Math.ceil((-p.z+6)/16));for(let[P,I]of d.entries()){let U=e.w(v.course,(b+P)*2-1);if(I.hidden=!0,!U)continue;g.fromArray(new Float32Array(e.a.buffer,U,3));let N=p.z-g.z;N>123||N<6||(g.y+=2.8,g.project(m),!(Math.abs(g.z)>1||Math.abs(g.x)>.985||g.y<-.74)&&(I.hidden=!1,I.style.left=50+50*g.x+"%",I.style.top=Math.max(50-50*g.y,17+.069*N)+"%",I.style.opacity=1-_t.smoothstep(N,75,123)))}}}}}var q1=`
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
}`;function Wh(i=1,e=1,t=1){return new F(i,e,t)}function jd(i,e){let t=i.extensions.has("EXT_color_buffer_float"),n=Array.from({length:6},(m,p)=>new ln(1,1,{type:t?Ji:bn,depthBuffer:p===0,samples:p===0&&t&&matchMedia("(pointer:fine)").matches?2:0})),s={},r=m=>n[m].texture;for(let[m,p]of Object.entries({image:null,delta:new Ye,threshold:0,pearl:r(1),inner:r(2),middle:r(3),outer:r(4),edge:r(5),light:Wh(),fringe:Wh(),shadow:Wh(),mids:new tt,sunUV:new tt,detailed:!1,gain:1,contrast:1,saturation:1,exposure:1,vignette:0}))s[m]={value:p};let o=m=>new Mt({uniforms:s,vertexShader:q1,fragmentShader:m,depthTest:!1,depthWrite:!1}),a=o(Y1),l=o(J1),c=new xs,f=new ws(-1,1,1,-1,0,1),h=new Qe(new un(2,2),a);h.frustumCulled=!1,c.add(h);let u=new Ye,d=new tt,g=0,v;return(m,p,y,M,x,T,w,A)=>{if(!M){i.render(m,p);return}y!==g&&(g=y,v=new Float32Array(e.a.buffer,e.u(y),12));let E=v,S=y===10,b=y===9;i.getDrawingBufferSize(u);let P=u.x,I=u.y;for(let N of n)N.setSize(P,I),P=Math.max(1,P>>1),I=Math.max(1,I>>1);i.setRenderTarget(n[0]),i.render(m,p),h.material=a;let U=E[0]-(y===1?.25*_t.smoothstep(x,700,1750):0);s.exposure.value=2**(U*.64);for(let N=1;N<n.length;N++){let G=n[N-1];s.image.value=G.texture,s.threshold.value=N===1?E[1]/s.exposure.value:-1;let B=N===1?.65:1.52;s.delta.value.set(B/G.width,B/G.height),i.setRenderTarget(n[N]),i.render(c,f)}if(s.image.value=r(0),s.light.value.fromArray(E,9),S&&(s.light.value.x+=.19*T),s.fringe.value.set(...b?[.6,.91,1.44]:S?[.94,.79,1.26]:[1.11,.87,1.16]),s.shadow.value.set(...b?[.9,.96,1.35]:S?[1,1,1]:[.97,.946,1.126]).multiplyScalar(y===7?.84:.93),y===1&&s.shadow.value.set(.74,.98,1.29).multiplyScalar(.9),s.mids.value.fromArray(E,5),s.contrast.value=E[3],s.saturation.value=E[4],s.gain.value=(E[2]+(S?T*1.87:0))*(b?.21:y===5?.29:.195),s.detailed.value=w,w){let N=0;if(A&&!S&&!b&&y!==5&&(d.set(A.x,A.y,A.z,0).applyMatrix4(p.matrixWorldInverse).applyMatrix4(p.projectionMatrix),d.w>.1)){let G=.5+.5*d.x/d.w,B=.5+.5*d.y/d.w;N=(1-_t.smoothstep(Math.max(Math.abs(G-.5),Math.abs(B-.5)),.42,.56))*(y===7?.21:.135),s.sunUV.value.set(G,B,p.aspect,N)}N||s.sunUV.value.set(0,0,1,0),s.contrast.value*=b?1.02:1.045,s.gain.value*=b?1.46:y===7?1.18:1.08,y===7&&s.shadow.value.set(.91,.93,1.21).multiplyScalar(.84)}s.vignette.value=S?.32:b?.29:.235,h.material=l,i.setRenderTarget(null),i.render(c,f)}}var sl=i=>Math.min(1,Math.max(0,i)),xt,Nr,Xh=!0,qh=!1,Kd=[];function Qi(i,e){if(Xh=i,qh=e,i&&e&&!xt){if(!globalThis.AudioContext)return;xt=new AudioContext,Nr=xt.createGain(),Nr.gain.value=0,Nr.connect(xt.destination),["wind","rush","surf","field"].forEach(async(t,n)=>{try{let s=await(await fetch("./audio/"+t+".mp3")).arrayBuffer(),r=await xt.decodeAudioData(s),o=xt.createBufferSource(),a=xt.createGain();o.buffer=r,o.loop=!0,a.gain.value=0,o.connect(a).connect(Nr),o.start(),Kd[n]={source:o,gain:a}}catch{console.warn("Audio unavailable",t)}})}xt&&(i&&e&&xt.state==="suspended"&&xt.resume().catch(()=>{}),Nr.gain.setTargetAtTime(i&&e?.8:0,xt.currentTime,.065))}function Qd(i,e,t,n,s){if(!xt||!Xh||!qh)return;let r=sl(i/166),o=[.09+.84*r*r,.001+.58*sl((i-85)/95)+.42*n,[2,4,7].includes(s)?.61*sl(1-e/88):0,[3,4,6,8,9].includes(s)&&t>.01?.38*sl(1-(e-t)/62):.001],a=[.76+.58*r,.85+.35*r,.9+.17*r,1];Kd.forEach(({source:l,gain:c},f)=>{c.gain.setTargetAtTime(o[f],xt.currentTime,.09),l.playbackRate.setTargetAtTime(a[f],xt.currentTime,.08)})}var rl,ol;function Hn(i,e=1){if(i==="clear"&&ol&&xt&&(ol.gain.cancelScheduledValues(xt.currentTime),ol.gain.setTargetAtTime(0,xt.currentTime,.06)),!xt||!qh||!Xh)return;let t=xt.createGain(),n=xt.currentTime;if(t.connect(Nr),i==="storm"){if(ol=t,!rl){rl=xt.createBuffer(1,xt.sampleRate*4,xt.sampleRate);let o=rl.getChannelData(0),a=0;for(let l=0;l<o.length;l++)o[l]=a=(a+(Math.random()-.5)*.22)*.976}let s=xt.createBufferSource(),r=xt.createBiquadFilter();s.buffer=rl,s.playbackRate.value=.83+Math.random()*.22,r.type="lowpass",r.frequency.setValueAtTime(1700,n),r.frequency.exponentialRampToValueAtTime(95,n+.33),t.gain.setValueAtTime(.01,n),t.gain.linearRampToValueAtTime(1.45,n+.03),t.gain.exponentialRampToValueAtTime(.5,n+.28),t.gain.linearRampToValueAtTime(1.1,n+.55),t.gain.exponentialRampToValueAtTime(.002,n+3.8),s.connect(r).connect(t),s.start()}else if(["clear","nock","loose","star"].includes(i)){let s=i==="clear"?[392,493.88,587.33,783.99]:i==="star"?[1174.66,1568]:[i==="loose"?260-12*e:523.25*2**((e-1)/4)],r=i==="clear"?.86:i==="nock"?.17:.3;s.forEach((o,a)=>{let l=n+.067*a,c=xt.createOscillator(),f=xt.createGain();c.type=i==="loose"?"triangle":"sine",c.frequency.setValueAtTime(o,l),c.frequency.exponentialRampToValueAtTime(o*(i==="loose"?.35:1.005),l+r),f.gain.setValueAtTime(0,l),f.gain.linearRampToValueAtTime(.085,l+.009),f.gain.exponentialRampToValueAtTime(1e-4,l+r),c.connect(f).connect(t),c.start(l),c.stop(l+r+.02)})}else{let s=xt.createOscillator(),r=i==="pass";s.frequency.setValueAtTime(r?660:230,n),s.frequency.exponentialRampToValueAtTime(r?988:108,n+.125),t.gain.setValueAtTime(0,n),t.gain.linearRampToValueAtTime(.081,n+.019),t.gain.exponentialRampToValueAtTime(.001,n+.35),s.connect(t),s.start(),s.stop(n+.37)}}var $d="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";var{cos:np,sin:ip,PI:sp,abs:rp,max:Z1}=Math,yt=(i=0,e=0,t=0)=>new F(i,e,t),j1=yt(0,1,0),$i=yt(1),ko=yt(0,0,-1),op=[],Zh=(async()=>{let i=Uint8Array.from(atob($d),s=>s.charCodeAt(0)),e=await new Response(new Blob([i]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),t=new DataView(e),n=0;for(let s=0;s<5;s++){let r=t.getUint32(n,!0),o=t.getUint32(n+4,!0);n+=8;let a=new Float32Array(r*3),l=new Uint16Array(o);for(let u=0;u<3;u++)for(let d=0;d<r;d++,n+=2)a[d*3+u]=t.getInt16(n,!0)/32e3;let c=new Uint8Array(e,n,r*3);n+=r*3;let f=0;for(let u=0;u<o;u++,n+=2)l[u]=f=f+t.getUint16(n,!0)&65535;let h=new st;h.setAttribute("position",new lt(a,3)),h.setAttribute("color",new lt(c,3,!0)),h.setIndex(new lt(l,1)),op.push(h)}if(n!==e.byteLength)throw Error("Invalid staff mesh")})(),Yh=()=>new Ht({vertexColors:!0,side:mt,fog:!1});function ap(i){let e=op.map((t,n)=>{let s=new Qe(t,Yh());return n===4?s.material.color.setRGB(1.94,1.52,.13):s.material.color.setScalar(n===0?1.42:2.65),s.position.y=.091+(n?.7225:0),i.add(s),s});return{origin:t=>e[4].getWorldPosition(t),pose(t){e[1].rotation.z=-1.92*t,e[2].rotation.z=1.18*t,e[3].rotation.z=-.78*t,e[4].scale.setScalar(1+.39*t)}}}var Ci=[[0,.045,.12],[0,1.2,2.3],[1.55,3.7,4.1]],Vo=[[0,.01,.04],[0,.21,.48],[.04,1.4,3.2]],ep=[[.06,.015,.002],[.65,.27,.04],[3.8,1.98,.32]],Jh=[[0,.17,.31],[.04,1.21,2.35],[1.8,3.8,4.1]],tp=[[.003,.006,.02],[0,.023,.061],[.02,.078,.125]];function cp(){let i=[],e=[],t=[];function n(o,a,l,c,f=!0){let h=i.length/3;for(let u=0;u<8;u++){let d=sp*u/4,g=o.clone().addScaledVector(a,np(d)).addScaledVector(l,ip(d)).multiplyScalar(.01);i.push(g.x,g.y,g.z),e.push(...c[u&1?0:u&2?2:1]);let v=h+u,m=h+(u+1)%8;f&&t.push(v-8,v,m-8,m-8,v,m)}}function s(o,a,l,c,f,h){let u=a.clone().sub(o).normalize(),d=u.clone().cross(l).setLength(f),g=d.clone().cross(u).setLength(c),v=g.clone().multiplyScalar(.01),m=d.clone().multiplyScalar(.01);n(o,v,m,h,!1),n(o.clone().lerp(a,.24),g,d,h),n(a,v,m,h)}function r(){let o=new st;return o.setAttribute("position",new Ke(i,3)),o.setAttribute("color",new Ke(e,3)),o.setIndex(t),o}return{ring:n,shard:s,finish:r}}function jh(i=!1){let{ring:e,shard:t,finish:n}=cp();for(let[s,r,o]of[[77,.18,Vo],[74,i?1.06:.61,Ci],[13,i?1.06:.61,Ci],[10,1.1,Jh]])e(yt(0,0,s),yt(r),yt(0,r),o,s!==77);t(yt(0,0,16),yt(),$i,2.74,2.74,Ci);for(let s=0;s<3;s++){let r=s*2*sp/3,o=yt(ip(r),np(r));t(yt(0,0,7),yt(0,0,17).addScaledVector(o,4.85),o,1.49,.64,Ci),t(yt(0,0,57),yt(0,0,75).addScaledVector(o,3.2),o,1.46,.41,Vo)}return i&&t(yt(0,0,60),yt(0,0,123),$i,1.6,1.6,Jh),n()}function K1(){let{ring:i,shard:e,finish:t}=cp();i(yt(0,-5),yt(1.83),yt(0,0,-1.83),tp,!1),i(yt(0,5),yt(1.83),yt(0,0,-1.83),tp);for(let o of[-1,1]){let l=function(c,f,h,u,d,g,v,m=!1){let p=new Mo(c,f,h,u);for(let y=m?0:1;y<=v;y++){let M=y/v,x=_t.lerp(d,g,M);i(p.getPoint(M),$i.clone().cross(p.getTangent(M)).multiplyScalar(x),yt(.67*x),Ci,y>0)}},a=(c,f,h=0)=>yt(h,f*o,-c);l(a(0,5),a(0,9),a(4,10),a(4,17),1.86,4.2,7,!0),l(a(4,17),a(4,47),a(-13,61),a(-24.5,69),4.2,1.63,24),l(a(-24.5,69),a(-28,71.45),a(-27,75),a(-20,80),1.63,.04,9),e(a(1,12),a(18,9),$i,1.9,3.8,Ci),e(a(3,14),a(-6,31),$i,1.44,2.5,Vo),e(a(-20,65),a(-36,70),$i,1.46,2.1,Ci),e(a(-13,60),a(-13,70),$i,.88,1.4,Vo);for(let c of[-1,1])e(a(4,14),a(-1,28,6.2*c),ko,2.5,1.12,Ci),e(a(3,13),a(-2,22,7.8*c),ko,1.36,.65,Vo),e(a(-20,65),a(-29,77,3.8*c),ko,1.45,.86,Ci),e(a(3,13,2.22*c),a(3,23,2.29*c),ko,1.75,.92,ep);e(a(-.08,14),a(-1.6,30),$i,1.38,.95,Jh);for(let[c,f]of[[4.25,1.66],[4.6,2.28],[5.1,2.28],[5.45,1.66]])i(a(0,c),yt(0,0,-o*f),yt(f),ep,c!==4.25)}let n=t(),s=n.attributes.position,r=new Float32Array(3*s.count);for(let o=0;o<s.count;o++){let a=s.getY(o),l=Z1(0,(rp(a)-.09)/.6)**2;r[o*3+1]=-Math.sign(a)*.029*l,r[o*3+2]=.098*l}return n.morphTargetsRelative=!0,n.morphAttributes.position=[new lt(r,3)],n}function lp(i){let e=new Qe(K1(),Yh()),t=new Qn(.0026,.0026,1,5),n=new Ht({color:new Be(.36,1.85,2.1),fog:!1}),s=[new Qe(t,n),new Qe(t,n)],r=jh(),o=Yh(),a=Array.from({length:5},()=>new Qe(r,o));i.add(e,...s,...a);let l=yt(),c=yt(),f=yt();return function(u,d,g,v){let m=_t.smoothstep(u.z,.27,.51);e.morphTargetInfluences[0]=m,e.material.color.setRGB(1+d*.33+g*1.7,1+g*.3,1);for(let p=0;p<2;p++){let y=s[p];l.set(0,(p?1:-1)*(.69-.029*m),.245+.098*m),y.position.copy(l).lerp(u,.5),l.sub(u),y.scale.y=l.length(),y.quaternion.setFromUnitVectors(j1,l.normalize())}c.set(.018,.05,0).sub(u).normalize();for(let p=0;p<5;p++){let y=a[p];if(y.visible=p<v&&g<.22,!y.visible)continue;let M=[0,1,-1,2,-2][p];f.set(.093*M,.032*rp(M),0).add(c).normalize(),y.position.copy(u).addScaledVector(f,.77),y.quaternion.setFromUnitVectors(ko,f)}return a[0].getWorldPosition(l)}}var{sin:Fr,cos:Ho,PI:Go}=Math,Kh=2*Go,hp=[.15,.045,.009],al=[1.4,.32,.015],Or=[3.4,1.62,.11],es=[4.3,3.25,1.34],Qh=[.01,.38,.95],$h=[1.77,3.51,3.83];function cl(){let i=[],e=[],t=[];function n(c,f,h,u){let d=i.length/3;return i.push(c,f,h),e.push(...u),d}function s(c,f,h,u){t.push(c,f,h,c,h,u)}function r(c,f,h,u=0){return n(Ho(c)*f,Fr(c)*f,u,h)}function o(c,f,h,u,d,g=()=>!0){for(let v=0;v<c;v++){if(!g(v))continue;let m=Kh*v/c,p=Kh*(v+1)/c;s(r(m,f,u),r(m,h,d),r(p,h,d),r(p,f,u))}}function a(c,f,h,u,d,g){let v=f+.4*(h-f);s(r(c,f,g),n(Ho(c)*v+Fr(c)*u,Fr(c)*v-Ho(c)*u,0,d),r(c,h,d),n(Ho(c)*v-Fr(c)*u,Fr(c)*v+Ho(c)*u,0,g))}function l(){let c=new st;return c.setAttribute("position",new Ke(i,3)),c.setAttribute("color",new Ke(e,3)),c.setIndex(t),c}return{vertex:n,point:r,quad:s,ring:o,ray:a,finish:l,index:t}}function up(){let i=cl();i.ring(144,.985,1,es,Or,e=>e%36>0&&e%36<35),i.ring(144,.825,.831,es,Or,e=>e%18<12);for(let e=0;e<48;e++){let t=e*Kh/48;if(e%12===0)i.ray(t,.75,1.25,.054,es,Or);else{let n=1.02+.16*Fr(e*3.9)**2;i.ray(t,n,n+.082,.008,es,Or)}}return i.finish()}function fp(){let i=cl();i.ring(32,.668,.815,Or,hp);for(let t=0;t<4;t++)i.ray((t+.5)*Go/2,.61,.98,.078,es,al);let e=i.vertex(0,0,.29,es);for(let t=0;t<16;t++){let n=Go*t/8,s=t&1?.285:t&2?.515:.997,r=i.point(n,s*.76,t&1?al:Or,.105);i.point(n,s,hp,.055);let o=1+2*((t+1)%16);i.index.push(e,r,o),i.quad(r,r+1,o+1,o)}return i.finish()}function eu(i){let e=cl(),t=i?es:$h,n=i?al:Qh;e.ring(32,.557,.59,t,n);for(let s=0;s<12;s++){let r=Go*s/6;s%3===0?(e.ray(r,.36,1,.044,t,n),e.ray(r+.29,.73,.94,.04,es,al)):e.ray(r,.475,.81,.029,t,n)}return e.finish()}function dp(){let i=cl(),e=i.vertex(0,0,0,$h),t=i.vertex(0,0,1,[0,.02,.06]);for(let n=0;n<8;n++){let s=Go*n/4,r=i.point(s,1,n&1?Qh:$h,.08);i.point(s,.46,n&1?[0,.06,.22]:Qh,.46);let o=2+2*((n+1)%8);i.index.push(e,o,r,r,o,o+1,r,o+1,r+1,r+1,o+1,t)}return i.finish()}var{min:pp,max:ai,sin:ll,cos:mp,PI:Q1,sqrt:gp}=Math,{clamp:Wo,smoothstep:hl}=_t,oi=()=>new F,tu=new F(0,0,-1),fl=[],vp=[[0,0],[-1,0],[1,0],[0,-1],[0,1]],$1=[fl,fl,fl,vp.slice(0,3),[[-.77,-.58],[.77,-.58],[-.77,.58],[.77,.58]],vp],iu=i=>$1[i]||fl,xp=[[0,-28],[-27,9],[27,9],[-149,45],[146,-74]],nu=(i,e)=>Array.from({length:i},(t,n)=>e(n));function yp(i,e,t){let n=ai(0,1-t/e.reach);return i.copy(e.origin).addScaledVector(e.axis,t).addScaledVector(e.fan,t*n*n)}function zr(i,e=0){i.mesh.visible=!1,i.age=-e,i.size=0}function ul(i){i.tip.visible=i.tail.visible=!1}function bp(i,e){let t=lp(e.bowSocket),n=ap(e.staffSocket),s=new Ht({vertexColors:!0,side:mt,fog:!1});function r(q){let Y=new Qe(q,s);return Y.visible=!1,i.add(Y),Y}let o=fp(),a=jh(!0),l=dp(),c=eu(!1),f=eu(!0),h=nu(5,q=>({mesh:r(o),i:q,cycle:0,size:0,screen:new Ye,age:0})),u=nu(24,()=>({tip:r(a),tail:r(l),origin:oi(),axis:oi(),fan:oi()})),d=nu(12,()=>({mesh:r(c)})),g=r(up()),v=oi(),m=oi(),p=oi(),y=oi(),M=oi(),x=oi(),T=oi(),w=[],A=0,E=0,S=0,b=0;function P(){A=E=S=b=0,w.length=0,g.visible=!1;for(let q of h)zr(q),q.cycle=0;for(let q of u)ul(q);for(let q of d)q.mesh.visible=!1}function I(q,Y,J){let ae=Y.cast||0;if(e.staffSocket.visible&&n.pose(ae),ae>b&&Y.weapon==="staff"&&(n.origin(g.position),g.quaternion.copy(q.quaternion),g.visible=!0,g.userData.age=0,v.copy(tu).applyQuaternion(e.object.quaternion).multiplyScalar(Y.speed),v.addScaledVector(m,22),v.y+=3.3),b=ae,!g.visible)return;let ee=g.userData.age;if(ee>=.87){g.visible=!1;return}g.scale.setScalar(.16+ee*(3.35+ee*38.5)),g.rotateZ(.58*J),g.position.addScaledVector(v,J),g.userData.age+=J}function U(q,Y,J,ae,ee){return q.set(2*J/innerWidth-1,1-2*ae/innerHeight,0).unproject(Y).sub(Y.position).setLength(ee).add(Y.position)}function N(q,Y,J,ae){let ee=J.unit,te=Y.position;for(let se of h){if(se.ready=!1,J.weapon!=="bow"||!J.practice){se.size&&zr(se);continue}let{mesh:D,i:z}=se;if(se.age+=q,se.age<0)continue;if(!se.size){let L=se.cycle*2.4+z*1.24,Pe=(se.cycle?147*mp(L):xp[z][0])*ee,xe=(se.cycle?90*ll(L)-19:xp[z][1])*ee,ue=Wo(J.speed*5.4,415,745)+8*z;U(D.position,Y,innerWidth*.5+Pe,innerHeight*.5+xe,ue);for(let le=1;le<=14;le++){let Ne=le/14;M.lerpVectors(te,D.position,Ne),D.position.y+=ai(0,(ae.ground(M.x,M.z)+Ne*9.8-M.y)/Ne)}se.size=ue*.015,se.cycle++,se.age=0,D.visible=!0}y.subVectors(D.position,te);let H=y.length();if(H<49||H>1340||y.dot(m)<.54*H){zr(se,.23+.053*z);continue}if(p.copy(D.position).project(Y),Math.abs(p.x)>1.45||Math.abs(p.y)>1.5){zr(se,.23+.053*z);continue}let ie=pp(se.size,H*.032)*hl(se.age,0,.2)*hl(H,49,94);D.scale.setScalar(ai(.001,ie*(1+.055*ll(4*J.time+z)))),D.quaternion.copy(Y.quaternion),D.rotateZ(.15*ll(2*J.time+z)),se.screen.set((p.x+1)*.5,(1-p.y)*.5);let ne=(se.screen.x-J.cursor.x)*innerWidth,ce=(se.screen.y-J.cursor.y)*innerHeight,Se=ai(0,J.radius-15*ee)+ai(15*ee,ie*.5*Y.projectionMatrix.elements[5]*innerHeight/H);se.ready=se.age>.06&&ne*ne+ce*ce<=Se*Se}}function G(q,Y,J){let ae=Y.count,ee=ai(0,Y.radius-15*Y.unit),te=iu(ae);if(!(ae===2&&!Y.fire))for(let se=0;se<ae;se++){let D=te[se],z=Y.cursor.x*innerWidth,H=Y.cursor.y*innerHeight;D&&(z+=D[0]*ee,H+=D[1]*ee);let ie=null,ne=1/0;if(ae===2){if(se===1){let Se=2*Q1*Math.random(),L=Y.radius*gp(.44**2+Math.random()*(.94**2-.44**2));z+=L*mp(Se),H+=L*ll(Se)}}else for(let Se of h)if(Se.ready){let L=(Se.screen.x*innerWidth-z)**2+(Se.screen.y*innerHeight-H)**2;L<ne&&(ie=Se,ne=L)}if(ie?(w.push(ie.screen),ie.ready=!1,x.copy(ie.mesh.position)):Y.fire&&U(x,q,z,H,300),!Y.fire)continue;let ce=u[A++%u.length];ce.origin.copy(J),ce.tip.position.copy(J),ce.axis.subVectors(x,J),ce.reach=ai(.01,ce.axis.length()),ce.axis.normalize(),D?ce.fan.set(.185*D[0],-.16*D[1],0).applyQuaternion(q.quaternion):ce.fan.set(0,0,0),ce.age=ce.travel=0,ce.tip.visible=ce.tail.visible=!0}}function B(q,Y){let J=d[E++%d.length];J.mesh.position.copy(q),J.mesh.geometry=Y?f:c,J.age=0,J.hit=Y,J.mesh.visible=!0}function Z(q,Y,J,ae,ee){let te=Y*(205+359*hl(q.age,0,.145)),se=q.tip.position;yp(T,q,q.travel+te).sub(se);let D=T.length(),z=null;T.normalize();for(let Se of h)if(Se.size&&Se.age>=.06){y.subVectors(Se.mesh.position,se);let L=y.dot(T),Pe=pp(Se.size,Se.mesh.position.distanceTo(J.position)*.032),xe=Pe*Pe-(y.lengthSq()-L*L);if(xe<0||L<0)continue;let ue=ai(0,L-gp(xe));ue<=D&&(D=ue,z=Se)}let H=ai(1,Math.ceil(D/4.2));for(let Se=1;Se<=H;Se++){let L=D*Se/H;if(M.copy(se).addScaledVector(T,L),M.y>ee.ground(M.x,M.z))continue;let Pe=D*(Se-1)/H,xe=L;for(let ue=0;ue<6;ue++){let le=(Pe+xe)/2;M.copy(se).addScaledVector(T,le),M.y>ee.ground(M.x,M.z)?Pe=le:xe=le}B(M,!1),ul(q);return}if(se.addScaledVector(T,D),q.age+=Y,q.travel+=te,z){S++,ae.hit=1,B(z.mesh.position,!0),zr(z,.73+.085*z.i),ul(q);return}if(q.travel>=850){B(se,!1),ul(q);return}let ie=se.distanceTo(J.position),ne=Wo(ie*.0029,.016,1.19);q.tip.scale.setScalar(Wo(ie*.11,1,45)),q.tip.quaternion.setFromUnitVectors(tu,T);let ce=Wo(y.subVectors(e.object.position,q.origin).dot(q.axis)+1.05,0,q.travel*.85);yp(y,q,ai(ce,q.travel-28-.37*ie)),T.subVectors(se,y),q.tail.position.copy(se),q.tail.scale.set(ne,ne,T.length()),q.tail.quaternion.setFromUnitVectors(tu,T.normalize())}function V(q,Y,J,ae){w.length=0,J.locks=w,Y.getWorldDirection(m),I(Y,J,q);let ee=J.weapon==="bow";if(ee||e.bowSocket.visible){let te=t(e.nockLocal,J.pull,J.kick,J.count);N(q,Y,J,ae),ee&&G(Y,J,te)}else if(h.some(te=>te.size))for(let te of h)zr(te);if(q>0)for(let te of u)te.tip.visible&&Z(te,q,Y,J,ae);J.stars=S;for(let te of d)if(te.mesh.visible){te.age+=q;let se=te.age/(te.hit?.43:.28);if(se>=1){te.mesh.visible=!1;continue}let D=te.mesh.position.distanceTo(Y.position),z=Wo(D*(te.hit?.062:.029),.35,27)*(1-(1-se)**2)*(1-hl(se,.72,1));te.mesh.scale.setScalar(z),te.mesh.quaternion.copy(Y.quaternion),te.mesh.rotateZ(se*.79)}}return{reset:P,update:V}}var Xt=i=>document.getElementById(i),Mp=_t.clamp,Sp=()=>matchMedia("(pointer:coarse)").matches;function wp(i,e,t,n,s,r,o){let a=bp(i,e),l=Xt("sight"),c=Xt("equipment"),f=Xt("weaponInfo"),h=Xt("ring"),u=Xt("aimPoint"),d=Array.from({length:5},()=>l.appendChild(document.createElement("i"))),g=Array.from({length:5},()=>document.getElementById("targets").appendChild(document.createElement("i"))),v={x:.5,y:.5},m="",p=1,y=!1,M=!1,x=0,T=0,w=0,A=0,E=0,S=!1,b=!1,P=0,I=null,U="",N=0,G=new F;Object.assign(s,{cursor:{...v},aim:new F,stars:0,locks:[],hit:0});function B(){y=M=S=!1,I=null,p=1,w=0}function Z(){document.body.dataset.weapon=m;for(let H of["bow","staff"])Xt(H).setAttribute("aria-pressed",String(m===H));Xt("action").hidden=!m,Xt("addArrow").hidden=m!=="bow",Xt("action").textContent=m==="staff"?b?"Clear":"Cast":"Fire",Xt("action").disabled=m==="staff"&&b,f.hidden=!m}function V(){B(),m="",E=P=x=T=A=N=s.stars=s.hit=0,b=!1,Object.assign(s.cursor,v),a.reset(),Z()}function q(H){r()&&(B(),m=m===H?"":H,x=P=0,Object.assign(s.cursor,v),m&&Hn("nock"),Z())}function Y(){!r()||!m||(m==="staff"?b||(S=!0):(y=!1,M=!0))}function J(){m!=="bow"||!r()||M||p>=5||(y=!0,p++,Hn("nock",p))}function ae(){y?J():Y()}Xt("bow").onclick=()=>q("bow"),Xt("staff").onclick=()=>q("staff"),Xt("addArrow").onclick=J,Xt("action").onclick=Y;function ee(H){m!=="bow"||!r()||(s.cursor.x=H.clientX/innerWidth,s.cursor.y=H.clientY/innerHeight)}let te=Xt("view");te.addEventListener("mousedown",H=>{!r()||!m||H.sourceCapabilities?.firesTouchEvents||H.button!==0&&H.button!==2||(H.preventDefault(),ee(H),H.button===2&&m==="bow"?!M&&!y&&(y=!0,Hn("nock")):H.button===0&&ae())}),addEventListener("mouseup",H=>{H.button===2&&r()&&m==="bow"&&y&&Y()}),te.addEventListener("pointerdown",H=>{!r()||!m||H.pointerType==="mouse"||(H.preventDefault(),m==="bow"&&I===null&&(I=H.pointerId,te.setPointerCapture(I),ee(H)))}),te.addEventListener("pointermove",H=>{(H.pointerType==="mouse"||I===H.pointerId)&&ee(H)}),te.addEventListener("lostpointercapture",H=>{H.pointerId===I&&(I=null)});function se(H){H==="KeyX"&&q("bow"),H==="KeyE"&&q("staff"),H==="KeyF"&&ae()}function D(H,ie,ne,ce){let Se=m==="bow";c.hidden=!ie;let L=Math.max(.72,Math.min(1.6,innerWidth/1200,innerHeight/675)),Pe=(ge,Fe,Ie)=>ge+(Fe-ge)*(1-Math.exp(-Ie*H));P=Math.max(0,P-5.3*H),x=Math.max(0,x-H),E=Math.max(0,E-H/1.25),S&&e.staffDraw>=.99&&r()&&H>0&&(S=!1,E=1,b=!0,Hn("clear"),o("Clear Skies"),Z()),A=Pe(A,m?1:0,16),N=Pe(N,Se?1:0,14),T=Pe(T,Se&&(y||M&&p>1)?1:0,16),w=Pe(w,p>1?14+12*(p-1):0,31);let xe=M&&Se&&e.bowDraw>=.99&&x<=0&&H>0&&r();xe&&(M=!1,P=1,x=.21+.032*p,Hn("loose",p)),ie&&(G.set(1,0,0).applyQuaternion(t.quaternion),t.position.addScaledVector(G,-N*(t.aspect<.85?.57:.84)),t.fov*=1-.105*T),t.updateProjectionMatrix(),t.updateMatrixWorld();let ue=p>1?(15+w)*L:0,le=(ue+12)/innerWidth,Ne=(ue+14)/innerHeight,ye=(ue+26)/innerHeight;return s.cursor.x=Mp(s.cursor.x,le,1-le),s.cursor.y=Mp(s.cursor.y,Ne,1-ye),s.aim.set(s.cursor.x*2-1,1-s.cursor.y*2,.5).unproject(t).sub(t.position).normalize(),Object.assign(s,{weapon:m,count:p,fire:xe,pull:xe||y||M?1:.24*(1-P),kick:xe?0:P,cast:E,practice:ne,unit:L,radius:ue,hit:Math.max(0,s.hit-H*3.8),cloudAmount:b?_t.smoothstep(E,0,1):1}),l.hidden=!ie||!Se||!ce,Xt("targets").hidden=l.hidden,1-A}function z(H){if(a.update(H,t,s,n),s.hit===1&&H>0&&Hn("star"),s.fire&&(p=1,w=0),!l.hidden){let{unit:ce,cursor:Se,hit:L}=s,Pe=p>1?s.radius:0;l.style.left=100*Se.x+"%",l.style.top=100*Se.y+"%",l.style.setProperty("--u",ce),l.classList.toggle("hit",L>.1),u.hidden=p>2,u.classList.toggle("locked",p===1&&s.locks.length>0),h.hidden=p===1,h.style.width=h.style.height=2*Pe+"px";let xe=iu(p);for(let ue=0;ue<5;ue++){let le=xe[ue],Ne=s.locks[ue],ye=d[ue],ge=g[ue];ge.hidden=!Ne||p<3,ye.hidden=!le,le&&(ye.style.left=le[0]*(Pe-15*ce)+"px",ye.style.top=le[1]*(Pe-15*ce)+"px"),ge.hidden||(ge.style.left=100*Ne.x+"%",ge.style.top=100*Ne.y+"%")}}Xt("addArrow").disabled=p>=5;let ie=s.practice?"   \u2726 "+s.stars:"",ne=m==="bow"?p+" / 5"+ie+(Sp()?"":y?"    Click +1   \xB7   Release RMB to fire":"    Click to shoot   \xB7   Hold RMB for volley"):b?"Skies clear":Sp()?"Clear skies":"Click or F   \xB7   Clear skies";U!==ne&&(U=ne,f.textContent=ne)}return V(),{before:D,after:z,reset:V,cancel:B,key:se,get armed(){return!!m},get bow(){return m==="bow"}}}var pe=i=>document.getElementById(i),Dn,ru=7,Wn=pe("view"),Xn=pe("sheet"),on=new Set,Ml=Array.from({length:10},(i,e)=>$c(e+1)),as=pe("result"),dl=Math.PI/180,$o=_t.clamp,Xr=i=>$o(i,-1,1),Dt=new F,su=new F,Br=new xs,Yt=new Ft(52,1,.11,26e3),qt={race:!0,time:0,speed:0,pitch:0,bank:0,_:0,boost:0},je,Ap,uu,ns,ci,is,Pt,Vr,ut=!1,qn=!1,ou=!0,ft=7,Ep=0,Gn=0,hi=!1,ui=!1,pl=!1,ss=0,rs=0,Bs=0,qr=0,Hr=0,Gr=0,Ws=!1,gl=!1,ks=0,fi=!0,li=!1,au=0,Ii=0,vl=0,cu=0,Os=0,Hs=0,_p=0,qo=1,Xo=0,kr=0,fu="kestrel.graphics.v1",pn=!0;try{pn=localStorage.getItem(fu)!=="standard"}catch{}new URLSearchParams(location.search).get("graphics")==="standard"&&(pn=!1);var os=!1,Yo=!0,Jo=!1,Zo=!1,Vs=!1,jo=!1,lu=-1,Wr=!1,Gs=[{id:"open",name:"Open run",hint:"Reach the gold light by any route.",rule:"The gold light marks the finish. Bank left and right to carve, or hold a turn to circle back."},{id:"rings",name:"Time trial",hint:"Race through all ten rings.",rule:"Fly through all ten rings. Each miss adds three seconds."},{id:"free",name:"Free flight",hint:"Explore and shoot stars without a timer.",rule:"Explore without rings. Fly below four metres to build a low run."},{id:"endless",name:"Endless",hint:"Roam the Highlands in any direction.",rule:"Follow the mountain valleys as far as you like. No gates, timer or finish line."}],ey=new URLSearchParams(location.search).get("mode"),Jt=Gs.find(i=>i.id===ey)||Gs[0],xl=()=>Jt.id==="free"||Jt.id==="endless",Rp=()=>Gs[(Gs.indexOf(Jt)+1)%Gs.length],ml=Array.from({length:10},()=>pe("splits").appendChild(document.createElement("i"))),Yr=()=>ut&&!Xn.open&&!as.open,Ko=i=>String(i).padStart(2,"0");function yl(i){let e=Math.max(0,Math.round(100*i));return Ko(Math.floor(e/6e3))+":"+Ko(Math.floor(e/100)%60)+"."+Ko(e%100)}var Pp=()=>(je.journey?"kestrel.open.v1.":"kestrel.races.v1.")+ft+"."+ks;function Tp(){let i=!jo&&(!Ii||je.result<Ii);if(i){Ii=je.result;try{localStorage.setItem(Pp(),String(Ii))}catch{}}pe("resultCourse").textContent=Ml[ft-1]+"   /   "+(jo?"Demo run":je.journey?"Open run":"Finish"),pe("finish").textContent=yl(je.result),pe("detail").textContent=(je.journey?"Destination reached":je.hits+" of 10 rings   \xB7   +"+je.penalty+" s")+"   \xB7   "+Math.round(je.peak)+" km/h peak",pe("record").textContent=jo?"Demo times are excluded from your records.":i?"New personal best":"Best time  "+yl(Ii),Xs(),Qi(!li,!1),as.showModal()}function du(i=!1){as.close(),Tn(ft+Number(i)),Qi(!li,!0),Wn.focus()}pe("retry").onclick=()=>du();pe("another").onclick=()=>du(!0);pe("back").onclick=()=>{as.close(),Ip()};as.oncancel=i=>{i.preventDefault(),pe("back").click()};function Ln(i){clearTimeout(au),pe("toast").textContent=i,pe("toast").classList.add("visible"),au=setTimeout(()=>pe("toast").classList.remove("visible"),1850)}function Xs(){Dn?.cancel(),on.clear(),ss=rs=Hr=Gr=0,ui=gl=!1,pe("stick").firstElementChild.style.transform="";for(let i of["hover"])pe(i).classList.remove("down")}function bl(){if(!ns)return;let i=innerWidth,e=innerHeight;Yt.aspect=i/e;let t=matchMedia("(pointer:coarse)").matches,n=pn?t?235e4:33e5:175e4,s=pn?$o(devicePixelRatio||1,1.2,2.5):Math.min(devicePixelRatio||1,1.65),r=ns.capabilities.maxTextureSize/Math.max(i,e);ns.setPixelRatio(Math.min(s,Math.sqrt(n/(i*e)),r)*qo),ns.setSize(i,e,!1)}function Qo(){pe("hud").hidden=!ut||!fi,pe("timing").hidden=!ut||!fi||Jt.id!=="rings",pe("hudRoute").textContent=(ft===11?"Highlands":Ko(ft)+"  "+Ml[ft-1])+"  /  "+(ks?"Stock":"Tuned"),pe("assist").textContent=[Vs?"DEMO":"",Ws?"BOOST":"",os?"SHARP":"",xl()?Jt.name.toUpperCase():""].filter(Boolean).join("   "),pe("clock").textContent=yl(je.elapsed+je.penalty),pe("gateCount").textContent=je.hits+" / 10",pe("penalty").textContent="+"+je.penalty+" s",pe("speed").textContent=Math.round(Pt.O()*3.6),pe("alt").textContent=Math.max(0,Dt.y-Gn).toFixed(1)+" m AGL",pe("run").textContent=xl()?"Low run  "+Math.floor(vl)+" m":Ii?"Best  "+yl(Ii):Jt.name}function Li(){pe("profile").textContent="Flight \xB7 "+(ks?"Stock":"Tuned"),document.body.dataset.ui=fi?"full":"minimal",pe("readout").textContent="Interface \xB7 "+(fi?"Full":"Minimal");let i=fi?"Hide interface":"Show interface";pe("minimal").setAttribute("aria-label",i),pe("minimal").title=i+" (H)";let e="Graphics \xB7 "+(pn?"High":"Standard");pe("quality").textContent=pe("presetName").textContent=e,pe("preset").setAttribute("aria-label",e+", switch graphics quality"),pe("preset").disabled=pe("quality").disabled=!qn,pe("light").textContent="Afterglow \xB7 "+(Yo?"On":"Off"),pe("viewMode").textContent="View \xB7 "+(Jo?"Wide":"Close"),pe("mode").textContent=Jt.name;for(let t of document.querySelectorAll("[data-flight]"))t.setAttribute("aria-pressed",String(t.dataset.flight===Jt.id));pe("mode").title="Switch to "+Rp().name+" (G)",pe("objective").textContent=Jt.hint,pe("rule").textContent=Jt.rule;for(let[t,n]of[["boost",Ws],["sharp",os]])pe(t).classList.toggle("down",n),pe(t).setAttribute("aria-pressed",String(n));qn&&Qo()}function Tn(i){let e=Jt.id==="endless";!e&&i!==11&&(ru=(i+9)%10+1),ft=e?11:ru,pe("courseNo").textContent=e?"Endless flight":"Course "+Ko(ft)+"  /  10",pe("route").textContent=$c(ft);for(let n of["prev","next","dots"])pe(n).style.visibility=e?"hidden":"";for(let[n,s]of[...pe("dots").children].entries())s.setAttribute("aria-current",String(n+1===ft));if(!qn)return;Xs(),Dn.reset(),Vs=jo=Ws=os=!1,lu=-1,je=Td(ft,Jt.id==="open"),is.select(ft,pn,je.journey),pe("beacon").hidden=!0;let t=el(ft);Ep=t.heading,Dt.set(t.x,t.y,t.z),Gn=is.ground(Dt.x,Dt.z),uu.reset(Dt,Gn),Pt.L(t.speed,t.pitch,Dt.y,Dt.y-Gn),Bs=qr=ss=rs=vl=cu=0,hi=ui=!1,ou=!0,Hs=0;try{Ii=Number(localStorage.getItem(Pp()))||0}catch{Ii=0}for(let[n,s]of ml.entries())s.className=n===0?"now":"";pe("toast").classList.remove("visible"),Li()}function Cp(i=!1){!qn||ut||Xn.open||(Xs(),ut=!0,document.body.dataset.mode="playing",Tn(ft),Ws=i,Li(),Qi(!li,!0),Wn.focus({preventScroll:!0}))}function ea(i=!1){if(Xn.open)return ta();ut&&Qo(),Xs(),document.pointerLockElement&&document.exitPointerLock(),pe("sheetTitle").textContent=i?"Flight controls":"Paused",pe("subheading").textContent=ut?$c(ft):"Kestrel Races",pe("resume").textContent=ut?"Resume":"Back",pe("menu").hidden=!ut,pe("toast").classList.remove("visible"),Xn.showModal(),Qi(!li,!1)}function ta(){Xn.close(),Hs=0,Xs(),Qi(!li,ut),Wn.focus()}function Ip(){ut=!1,document.body.dataset.mode="home",ta(),Tn(ft)}function Lp(){qn&&(ks=1-ks,Pt.N(ks),Tn(ft),Ln(ks?"Stock flight":"Tuned flight"))}function Dp(i){Jt=i,Zo=!1,Tn(ru),ut&&Ln(Jt.name)}function Up(){Dp(Rp())}pe("allModes").onclick=()=>pe("modes").showModal();pe("closeModes").onclick=()=>pe("modes").close();for(let i of document.querySelectorAll("[data-flight]"))i.onclick=()=>{pe("modes").close(),Dp(Gs.find(e=>e.id===i.dataset.flight)),pe("fly").focus({preventScroll:!0})};function Np(){Yo=!Yo,Li(),Xn.open||Ln(Yo?"Afterglow on":"Afterglow off"),Wr=!0}function Fp(){Jo=!Jo,Li(),Xn.open||Ln(Jo?"Wide view":"Close view"),Wr=!0}function Op(){Ws=!Ws,Li()}function zp(){os=!os,Li(),Ln(os?"Sharp turns":"Standard turns")}pe("light").onclick=Np;pe("viewMode").onclick=Fp;pe("mode").onclick=Up;pe("boost").onclick=Op;pe("sharp").onclick=zp;function pu(){fi=!fi,clearTimeout(au),pe("toast").classList.remove("visible"),Li()}pe("minimal").onclick=i=>{pu(),i.detail&&pe("minimal").blur()};function ty(){if(!qn)return;pn=!pn;let i=new URL(location.href);if(i.searchParams.has("graphics")){i.searchParams.delete("graphics");try{history.replaceState(null,"",i)}catch{}}try{localStorage.setItem(fu,pn?"high":"standard")}catch{}qo=1,Xo=kr=Hs=0,bl(),is.select(ft,pn,je.journey),ci.setDetail(pn),Wr=!0,Li()}pe("quality").onclick=pe("preset").onclick=ty;for(let[i,e]of Ml.entries()){let t=document.createElement("button");t.ariaLabel=e,t.title=e+" ("+(i+1)%10+")",t.onclick=()=>Tn(i+1),pe("dots").append(t)}pe("fly").onclick=()=>Cp();pe("prev").onclick=()=>Tn(ft-1);pe("next").onclick=()=>Tn(ft+1);pe("guide").onclick=()=>ea(!0);pe("pause").onclick=()=>ea();pe("resume").onclick=ta;pe("menu").onclick=Ip;pe("profile").onclick=Lp;pe("readout").onclick=pu;pe("mute").onclick=()=>{li=!li,pe("mute").classList.toggle("muted",li),pe("mute").ariaLabel=li?"Enable sound":"Mute sound",Qi(!li,Yr())};document.fullscreenEnabled||(pe("screen").hidden=!0);pe("screen").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{Ln("Full screen unavailable")}};Xn.oncancel=i=>{i.preventDefault(),ta()};var ny=["KeyK","KeyV","KeyG","KeyQ","KeyL","KeyT","KeyW","KeyS","KeyA","KeyD","KeyB","KeyP","KeyR","KeyM","KeyC","KeyH","ShiftLeft","ShiftRight","AltLeft","ControlLeft","Space","Enter","ArrowLeft","ArrowRight","ArrowDown","ArrowUp","Escape","F1","F2"];addEventListener("keydown",i=>{let e=i.code;if(!(i.metaKey||i.ctrlKey&&e!=="ControlLeft"||i.altKey&&e!=="AltLeft")&&qn&&!pe("modes").open){if(as.open){e==="KeyR"&&(i.preventDefault(),du());return}if(e==="KeyK"&&!i.repeat)return i.preventDefault(),Np();if(Xn.open){(e==="KeyP"||e==="F1"||e==="Escape")&&(i.preventDefault(),i.repeat||ta());return}if(!(!ny.includes(e)&&!/^Digit[0-9]$/.test(e)&&!["KeyX","KeyE","KeyF"].includes(e))&&!((e==="Enter"||e==="Space")&&i.target.tagName==="BUTTON")&&(i.preventDefault(),!i.repeat)){if(e.startsWith("Digit"))return Jt.id==="endless"&&(Jt=Gs[2]),Tn(Number(e.slice(-1))||10);if(e==="F1")return ea(!0);if(e==="F2")return Lp();if(e==="KeyG")return Up();if(e==="KeyV")return Fp();if(!ut){(e==="Enter"||e==="Space"||e.startsWith("Shift"))&&Cp(e.startsWith("Shift")),(e==="ArrowLeft"||e==="ArrowRight")&&Tn(ft+(e==="ArrowLeft"?-1:1));return}switch(on.add(e),e){case"KeyX":case"KeyE":case"KeyF":Dn.key(e);break;case"Escape":case"KeyP":ea();break;case"KeyR":Tn(ft);break;case"KeyH":pu();break;case"ShiftLeft":case"ShiftRight":Op();break;case"KeyQ":zp();break;case"KeyL":Zo=!Zo,Ln(Zo?[2,3,7,8].includes(ft)?"Slalom guide":"Guide on courses 2, 3, 7 and 8":"Guide off");break;case"KeyT":Vs=!Vs,jo||=Vs,Ln(Vs?"Demo pilot":"Manual flight");break;case"KeyC":Dn.bow||(hi=!hi,Ln(hi?"Orbit camera":"Chase camera"));break;case"KeyM":Dn.bow||(pl=!pl,ss=rs=0,Ln(pl?"Mouse steering on":"Mouse steering off"));break}}}});addEventListener("keyup",i=>on.delete(i.code));addEventListener("blur",Xs);document.addEventListener("visibilitychange",()=>{document.hidden&&Yr()&&ea(),Hs=0});Wn.oncontextmenu=i=>i.preventDefault();Wn.onpointerdown=i=>{!Yr()||Dn.bow||Dn.armed&&i.button===0||(i.button===2||i.pointerType==="touch"||i.button===0)&&(ui=!0,Wn.setPointerCapture(i.pointerId))};Wn.onlostpointercapture=()=>{ui=!1};Wn.onpointermove=i=>{!Yr()||Dn.bow||(hi||ui?(Bs+=i.movementX*.36,qr=$o(qr-i.movementY*.36,-55,55)):pl&&(ss=Xr(ss+.02*i.movementX),rs=Xr(rs+.019*i.movementY)))};for(let i of["hover","stick"]){let t=function(n){if(i!=="stick"||!e.hasPointerCapture(n.pointerId))return;let s=e.getBoundingClientRect();Hr=Xr((n.clientX-s.left-s.width/2)/40),Gr=Xr((n.clientY-s.top-s.height/2)/40);let r=Math.max(1,Math.hypot(Hr,Gr));e.firstElementChild.style.transform="translate("+36*Hr/r+"px,"+36*Gr/r+"px)"},e=pe(i);e.onpointerdown=n=>{n.preventDefault(),e.setPointerCapture(n.pointerId),e.classList.add("down"),i==="hover"&&(gl=!0),t(n)},e.onpointermove=t,e.onlostpointercapture=()=>{e.classList.remove("down"),i==="hover"&&(gl=!1),i==="stick"&&(Hr=Gr=0,e.firstElementChild.style.transform="")}}function iy(i){Dn.bow&&(hi=ui=!1,ss=rs=Bs=qr=0);let e=Xr(Hr+ss+Number(on.has("KeyD")||on.has("ArrowRight"))-Number(on.has("KeyA")||on.has("ArrowLeft"))),t=Xr(Gr+rs+Number(on.has("KeyS")||on.has("Space")||on.has("ArrowDown"))-Number(on.has("KeyW")||on.has("ControlLeft")||on.has("ArrowUp")));ss*=Math.exp(-i*5),rs*=Math.exp(-i*5);let n=je.next;Gn=Ad(je,Pt,Dt,i,e,t,Ws,gl||on.has("KeyB")||on.has("AltLeft"),os,Vs),je.journey&&je.finished?(Hn("pass"),Qo(),Tp()):n!==je.next&&Jt.id==="rings"&&(ml[n].className=je.m?"hit":"miss",ml[je.next]&&(ml[je.next].className="now"),Hn(je.m?"pass":"miss"),je.m||Ln("Missed ring   +3 s"),je.finished&&(Qo(),Tp())),Dt.y-Gn<4&&Pt.O()>26?(vl+=Math.hypot(Pt.r(),Pt.s(),Pt.t()),cu=1.15):(cu-=i)<0&&(vl=0),!hi&&!ui&&(Bs=((Bs+540)%360+360)%360-180,Bs*=Math.exp(-6*i),qr*=Math.exp(-6*i)),(_p-=i)<=0&&(_p=.065,Qo(),Qd(Pt.O(),Dt.y,Gn,Pt.E(),ft))}var ts=pe("beacon"),zs=new F;function sy(i){if(!i){ts.hidden=!0;return}let e=Dt.distanceTo(je.goal),t=1-_t.smoothstep(e,180,425),n=je.time%5.6,s=_t.smoothstep(n,0,.4)*(1-_t.smoothstep(n,1.35,2.15)),r=Math.max(t,s);if(ts.hidden=r<.01,ts.hidden)return;Yt.updateMatrixWorld(),zs.copy(je.goal).applyMatrix4(Yt.matrixWorldInverse);let o=zs.z>=0;zs.z=Math.min(-.1,zs.z),zs.applyMatrix4(Yt.projectionMatrix);let a=zs.x,l=-zs.y;o&&(a=a<0?-1:1,l=0);let c=Math.max(Math.abs(a)/.9,Math.abs(l)/.62),f=c>1,h=f?Math.atan2(l*innerHeight,a*innerWidth):0;f&&(a/=c,l/=c),ts.classList.toggle("outside",f),ts.style.left=50+50*a+"%",ts.style.top=50+50*l+"%",ts.style.opacity=r*(.8+.2*t),ts.style.transform="translate(-50%,-50%) rotate("+h+"rad) scale("+(1+.42*t)+")"}function hu(i){Os+=i,Yr()&&iy(i);let e=Ep+Pt.x(),t=Yt.aspect<.8&&innerHeight>540,n=Yt.position;if(ut)Yt.view?.enabled&&Yt.clearViewOffset(),Ed(je,Pt,Dt,i,Yt,Bs,qr,hi||ui,Jo);else{let l=t,c=Yt.aspect;n.set(0,1.07+.04*Math.cos(Os*.5),l?Math.max(4.7,3.35/c):4.45),su.set(0,.58,0),n.add(Dt),su.add(Dt),Yt.lookAt(su),Yt.fov=l?54:Math.max(35,64/c),Yt.setViewOffset(innerWidth,innerHeight,-innerWidth*(l?.105:.195),l?innerHeight*.23:0,innerWidth,innerHeight)}let s=Dn.before(i,ut,xl()&&ut,fi);qt.course=ft,qt.sharp=os,qt.speed=ut?Pt.O():26,qt.pitch=ut?Pt.A():4,qt.time=Os,qt.v=Gn,qt.skim=ut?je.T:0,qt.D=ut?je.reach*s:0,qt.bank=ut?Pt.d():-9+3*Math.sin(.7*Os),qt._=ut?Pt.S():0,qt.boost=ut?Pt.C():0,ci.object.position.copy(Dt),ci.object.position.y+=ut?Pt.f()-je.drop*s:.35+.06*Math.sin(1.5*Os),ci.object.rotation.set(dl*(qt.pitch-je.tip*s),-dl*(e+(ut?0:57+5*Math.cos(.28*Os))),-dl*qt.bank*(1-.38*je.reach*s),"YXZ"),ci.update(ou?.2:i,qt),ou=!1,Dn.after(i);let r=ut?je.time:Os;je.cloudAmount=qt.cloudAmount,is.update(i,Dt,e,r,je.cloudAmount),uu.update(je,Yt,Dt,Gn,e,i,ci,ut,xl(),Zo&&!hi&&!ui&&fi&&ft!==11),sy(ut&&je.journey&&!je.finished&&fi&&!hi&&!ui);let o=ft===10&&je.cloudAmount===1&&!qt.cast?Bo(r):null;o&&ut&&o.event>=0&&o.event!==lu&&o.age>.25&&(lu=o.event,Hn("storm"));let a=Dt.y-Gn;Vr.visible=a<11,Vr.position.set(Dt.x,Gn+.052,Dt.z),Vr.material.opacity=.34*Math.max(0,1-a/11),Vr.rotation.y=-dl*e,is.reflect(Yt),Ap(Br,Yt,ft===11?8:ft,Yo,Dt.y,o?.light||0,pn,is.U)}function Bp(i){if(qn){if(!Xn.open&&!as.open&&!document.hidden){let e=Hs?(i-Hs)*.001:.0167;if(Hs=i,hu($o(e,.001,.08)),Wr=!1,e<.8&&e>0&&(Xo+=e,kr++,kr===50)){let t=$o(qo+(Xo/kr>.024?-.12:Xo/kr<.0175?.07:0),.58,1);t!==qo&&(qo=t,bl()),Xo=kr=0}}else Wr&&!document.hidden&&(hu(0),Wr=!1);requestAnimationFrame(Bp)}}function kp(i){qn=!1,pe("load").textContent="Unable to fly",pe("fly").disabled=!0,pe("problem").textContent=i,pe("problem").hidden=!1}async function ry(){let i=Number(new URLSearchParams(location.search).get("course"));Tn(Number.isInteger(i)&&i>=1&&i<=Ml.length?i:7);let e=Wn.getContext("webgl2",{antialias:!0,alpha:!1,powerPreference:"high-performance"});if(!e)throw Error("This device needs WebGL 2. Enable graphics acceleration or try another browser.");ns=new Jc({canvas:Wn,context:e,antialias:!0,alpha:!1}),bl(),addEventListener("resize",bl),Wn.addEventListener("webglcontextlost",a=>{a.preventDefault();let l=pn;if(l)try{localStorage.setItem(fu,"standard")}catch{}qn=!1,ut=!1,Xn.close(),as.close(),Xs(),document.body.dataset.mode="home",Qi(!1,!1),pe("preset").disabled=pe("quality").disabled=!0,kp(l?"Graphics interrupted. Reload to try Standard graphics.":"Graphics interrupted. Reload to fly again.")});let t=fetch("./flight.wasm?v=ce987437b2c7cc").then(async a=>{if(!a.ok)throw Error("Flight engine failed to load.");return WebAssembly.instantiate(await a.arrayBuffer(),{})}),n=await Promise.all([t,bd(),Zh]);Pt=n[0].instance.exports,ci=n[1],Br.add(ci.object),Sd(Pt),pe("load").textContent="Preparing course\u2026",ci.setDetail(pn),is=Hd(Br,ns),Dn=wp(Br,ci,Yt,is,qt,Yr,Ln),Ap=jd(ns,Pt),uu=Zd(Br,Pt,ns);let s=document.createElement("canvas");s.width=s.height=96;let r=s.getContext("2d"),o=r.createRadialGradient(48,48,0,48,48,48);o.addColorStop(0,"black"),o.addColorStop(1,"transparent"),r.fillStyle=o,r.fillRect(0,0,96,96),Vr=new Qe(new un(2.2,4.2).rotateX(-Math.PI/2),new Ht({map:new vo(s),transparent:!0,depthWrite:!1,color:789016})),Br.add(Vr),qn=!0,Tn(ft),Li(),hu(.016),pe("load").textContent="Take flight",pe("fly").disabled=!1,requestAnimationFrame(Bp)}ry().catch(i=>{console.error(i),kp(i.message||"Reload to try again.")});
