(()=>{var Bf=0,tu=1,kf=2;var ad=1,uh=2,Ti=3,Zi=0,hn=1,ct=2,qi=0,rr=1,Ms=2,nu=3,iu=4,Of=5,_s=100,Hf=101,Ff=102,zf=103,Vf=104,Gf=200,Wf=201,Xf=202,qf=203,Fc=204,zc=205,Yf=206,Zf=207,Kf=208,Jf=209,$f=210,Qf=211,jf=212,ep=213,tp=214,Vc=0,Gc=1,Wc=2,lr=3,Xc=4,qc=5,Yc=6,Zc=7,od=0,np=1,ip=2,Yi=0,sp=1,rp=2,ap=3,dh=4,op=5,cp=6,lp=7;var cd=300,hr=301,ur=302,Kc=303,Jc=304,Do=306,ei=1e3,hi=1001,$c=1002,En=1003,hp=1004;var ya=1005;var $n=1006,ac=1007;var vs=1008;var wi=1009,ld=1010,hd=1011,Kr=1012,fh=1013,Es=1014,ui=1015,sa=1016,ph=1017,mh=1018,dr=1020,ud=35902,dd=1021,fd=1022,jn=1023,pd=1024,md=1025,ar=1026,fr=1027,gh=1028,xh=1029,gd=1030,_h=1031;var yh=1033,Za=33776,Ka=33777,Ja=33778,$a=33779,Qc=35840,jc=35841,el=35842,tl=35843,nl=36196,il=37492,sl=37496,rl=37808,al=37809,ol=37810,cl=37811,ll=37812,hl=37813,ul=37814,dl=37815,fl=37816,pl=37817,ml=37818,gl=37819,xl=37820,_l=37821,Qa=36492,yl=36494,vl=36495,xd=36283,Ml=36284,El=36285,Tl=36286;var eo=2300,bl=2301,oc=2302,su=2400,ru=2401,au=2402;var up=3200,dp=3201;var _d=0,fp=1,Wi="",ln="srgb",Qi="srgb-linear",vh="display-p3",No="display-p3-linear",to="linear",Rt="srgb",no="rec709",io="p3";var Os=7680;var ou=519,pp=512,mp=513,gp=514,yd=515,xp=516,_p=517,yp=518,vp=519,Sl=35044,Uo=35048;var cu="300 es",Si=2e3,so=2001,Ki=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],lu=1234567,Gr=Math.PI/180,Jr=180/Math.PI;function di(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(on[i&255]+on[i>>8&255]+on[i>>16&255]+on[i>>24&255]+"-"+on[e&255]+on[e>>8&255]+"-"+on[e>>16&15|64]+on[e>>24&255]+"-"+on[t&63|128]+on[t>>8&255]+"-"+on[t>>16&255]+on[t>>24&255]+on[n&255]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]).toLowerCase()}function jt(i,e,t){return Math.max(e,Math.min(t,i))}function Mh(i,e){return(i%e+e)%e}function Mp(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Ep(i,e,t){return i!==e?(t-i)/(e-i):0}function Wr(i,e,t){return(1-t)*i+t*e}function Tp(i,e,t,n){return Wr(i,e,1-Math.exp(-t*n))}function bp(i,e=1){return e-Math.abs(Mh(i,e*2)-e)}function Sp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function wp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Ap(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Rp(i,e){return i+Math.random()*(e-i)}function Cp(i){return i*(.5-Math.random())}function Pp(i){i!==void 0&&(lu=i);let e=lu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Ip(i){return i*Gr}function Lp(i){return i*Jr}function Dp(i){return(i&i-1)===0&&i!==0}function Np(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Up(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Bp(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),u=a((e+n)/2),d=r((e-n)/2),h=a((e-n)/2),f=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*u,c*d,c*h,o*l);break;case"YZY":i.set(c*h,o*u,c*d,o*l);break;case"ZXZ":i.set(c*d,c*h,o*u,o*l);break;case"XZX":i.set(o*u,c*g,c*f,o*l);break;case"YXY":i.set(c*f,o*u,c*g,o*l);break;case"ZYZ":i.set(c*g,c*f,o*u,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Qn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Et(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Bo={DEG2RAD:Gr,RAD2DEG:Jr,generateUUID:di,clamp:jt,euclideanModulo:Mh,mapLinear:Mp,inverseLerp:Ep,lerp:Wr,damp:Tp,pingpong:bp,smoothstep:Sp,smootherstep:wp,randInt:Ap,randFloat:Rp,randFloatSpread:Cp,seededRandom:Pp,degToRad:Ip,radToDeg:Lp,isPowerOfTwo:Dp,ceilPowerOfTwo:Np,floorPowerOfTwo:Up,setQuaternionFromProperEuler:Bp,normalize:Et,denormalize:Qn},Ae=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(jt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ht=class i{constructor(e,t,n,s,r,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],u=n[4],d=n[7],h=n[2],f=n[5],g=n[8],x=s[0],p=s[3],m=s[6],v=s[1],_=s[4],E=s[7],A=s[2],w=s[5],C=s[8];return r[0]=a*x+o*v+c*A,r[3]=a*p+o*_+c*w,r[6]=a*m+o*E+c*C,r[1]=l*x+u*v+d*A,r[4]=l*p+u*_+d*w,r[7]=l*m+u*E+d*C,r[2]=h*x+f*v+g*A,r[5]=h*p+f*_+g*w,r[8]=h*m+f*E+g*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-n*r*u+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],d=u*a-o*l,h=o*c-u*r,f=l*r-a*c,g=t*d+n*h+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=d*x,e[1]=(s*l-u*n)*x,e[2]=(o*n-s*a)*x,e[3]=h*x,e[4]=(u*t-s*c)*x,e[5]=(s*r-o*t)*x,e[6]=f*x,e[7]=(n*c-l*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(cc.makeScale(e,t)),this}rotate(e){return this.premultiply(cc.makeRotation(-e)),this}translate(e,t){return this.premultiply(cc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},cc=new ht;function vd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ro(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function kp(){let i=ro("canvas");return i.style.display="block",i}var hu={};function ja(i){i in hu||(hu[i]=!0,console.warn(i))}function Op(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Hp(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Fp(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var uu=new ht().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),du=new ht().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Lr={[Qi]:{transfer:to,primaries:no,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i,fromReference:i=>i},[ln]:{transfer:Rt,primaries:no,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[No]:{transfer:to,primaries:io,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.applyMatrix3(du),fromReference:i=>i.applyMatrix3(uu)},[vh]:{transfer:Rt,primaries:io,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.convertSRGBToLinear().applyMatrix3(du),fromReference:i=>i.applyMatrix3(uu).convertLinearToSRGB()}},zp=new Set([Qi,No]),yt={enabled:!0,_workingColorSpace:Qi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!zp.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,e,t){if(this.enabled===!1||e===t||!e||!t)return i;let n=Lr[e].toReference,s=Lr[t].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,e){return this.convert(i,this._workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this._workingColorSpace)},getPrimaries:function(i){return Lr[i].primaries},getTransfer:function(i){return i===Wi?to:Lr[i].transfer},getLuminanceCoefficients:function(i,e=this._workingColorSpace){return i.fromArray(Lr[e].luminanceCoefficients)}};function or(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function lc(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Hs,wl=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Hs===void 0&&(Hs=ro("canvas")),Hs.width=e.width,Hs.height=e.height;let n=Hs.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Hs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ro("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=or(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(or(t[n]/255)*255):t[n]=or(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Vp=0,ao=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Vp++}),this.uuid=di(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(hc(s[a].image)):r.push(hc(s[a]))}else r=hc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function hc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?wl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Gp=0,Tn=class i extends Ki{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=hi,s=hi,r=$n,a=vs,o=jn,c=wi,l=i.DEFAULT_ANISOTROPY,u=Wi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Gp++}),this.uuid=di(),this.name="",this.source=new ao(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Ae(0,0),this.repeat=new Ae(1,1),this.center=new Ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ht,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==cd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ei:e.x=e.x-Math.floor(e.x);break;case hi:e.x=e.x<0?0:1;break;case $c:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ei:e.y=e.y-Math.floor(e.y);break;case hi:e.y=e.y<0?0:1;break;case $c:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Tn.DEFAULT_IMAGE=null;Tn.DEFAULT_MAPPING=cd;Tn.DEFAULT_ANISOTROPY=1;var Ot=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],u=c[4],d=c[8],h=c[1],f=c[5],g=c[9],x=c[2],p=c[6],m=c[10];if(Math.abs(u-h)<.01&&Math.abs(d-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+x)<.1&&Math.abs(g+p)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(l+1)/2,E=(f+1)/2,A=(m+1)/2,w=(u+h)/4,C=(d+x)/4,P=(g+p)/4;return _>E&&_>A?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=w/n,r=C/n):E>A?E<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),n=w/s,r=P/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=C/r,s=P/r),this.set(n,s,r,t),this}let v=Math.sqrt((p-g)*(p-g)+(d-x)*(d-x)+(h-u)*(h-u));return Math.abs(v)<.001&&(v=1),this.x=(p-g)/v,this.y=(d-x)/v,this.z=(h-u)/v,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Al=class extends Ki{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Ot(0,0,e,t),this.scissorTest=!1,this.viewport=new Ot(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$n,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Tn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new ao(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ai=class extends Al{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},oo=class extends Tn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=En,this.minFilter=En,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Rl=class extends Tn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=En,this.minFilter=En,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var fi=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],u=n[s+2],d=n[s+3],h=r[a+0],f=r[a+1],g=r[a+2],x=r[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d;return}if(o===1){e[t+0]=h,e[t+1]=f,e[t+2]=g,e[t+3]=x;return}if(d!==x||c!==h||l!==f||u!==g){let p=1-o,m=c*h+l*f+u*g+d*x,v=m>=0?1:-1,_=1-m*m;if(_>Number.EPSILON){let A=Math.sqrt(_),w=Math.atan2(A,m*v);p=Math.sin(p*w)/A,o=Math.sin(o*w)/A}let E=o*v;if(c=c*p+h*E,l=l*p+f*E,u=u*p+g*E,d=d*p+x*E,p===1-o){let A=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=A,l*=A,u*=A,d*=A}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],u=n[s+3],d=r[a],h=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+u*d+c*f-l*h,e[t+1]=c*g+u*h+l*d-o*f,e[t+2]=l*g+u*f+o*h-c*d,e[t+3]=u*g-o*d-c*h-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),u=o(s/2),d=o(r/2),h=c(n/2),f=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=h*u*d+l*f*g,this._y=l*f*d-h*u*g,this._z=l*u*g+h*f*d,this._w=l*u*d-h*f*g;break;case"YXZ":this._x=h*u*d+l*f*g,this._y=l*f*d-h*u*g,this._z=l*u*g-h*f*d,this._w=l*u*d+h*f*g;break;case"ZXY":this._x=h*u*d-l*f*g,this._y=l*f*d+h*u*g,this._z=l*u*g+h*f*d,this._w=l*u*d-h*f*g;break;case"ZYX":this._x=h*u*d-l*f*g,this._y=l*f*d+h*u*g,this._z=l*u*g-h*f*d,this._w=l*u*d+h*f*g;break;case"YZX":this._x=h*u*d+l*f*g,this._y=l*f*d+h*u*g,this._z=l*u*g-h*f*d,this._w=l*u*d-h*f*g;break;case"XZY":this._x=h*u*d-l*f*g,this._y=l*f*d-h*u*g,this._z=l*u*g+h*f*d,this._w=l*u*d+h*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],d=t[10],h=n+o+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(u-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+u)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(jt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+a*o+s*l-r*c,this._y=s*u+a*c+r*o-n*l,this._z=r*u+a*l+n*c-s*o,this._w=a*u-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let f=1-t;return this._w=f*a+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,o),d=Math.sin((1-t)*u)/l,h=Math.sin(t*u)/l;return this._w=a*d+this._w*h,this._x=n*d+this._x*h,this._y=s*d+this._y*h,this._z=r*d+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(fu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(fu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),u=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+c*l+a*d-o*u,this.y=n+c*u+o*l-r*d,this.z=s+c*d+r*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return uc.copy(this).projectOnVector(e),this.sub(uc)}reflect(e){return this.sub(uc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(jt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},uc=new k,fu=new fi,Ri=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Zn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Zn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Zn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Zn):Zn.fromBufferAttribute(r,a),Zn.applyMatrix4(e.matrixWorld),this.expandByPoint(Zn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),va.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),va.copy(n.boundingBox)),va.applyMatrix4(e.matrixWorld),this.union(va)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Zn),Zn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Dr),Ma.subVectors(this.max,Dr),Fs.subVectors(e.a,Dr),zs.subVectors(e.b,Dr),Vs.subVectors(e.c,Dr),Oi.subVectors(zs,Fs),Hi.subVectors(Vs,zs),us.subVectors(Fs,Vs);let t=[0,-Oi.z,Oi.y,0,-Hi.z,Hi.y,0,-us.z,us.y,Oi.z,0,-Oi.x,Hi.z,0,-Hi.x,us.z,0,-us.x,-Oi.y,Oi.x,0,-Hi.y,Hi.x,0,-us.y,us.x,0];return!dc(t,Fs,zs,Vs,Ma)||(t=[1,0,0,0,1,0,0,0,1],!dc(t,Fs,zs,Vs,Ma))?!1:(Ea.crossVectors(Oi,Hi),t=[Ea.x,Ea.y,Ea.z],dc(t,Fs,zs,Vs,Ma))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Zn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Zn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(_i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),_i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),_i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),_i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),_i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),_i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),_i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),_i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(_i),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},_i=[new k,new k,new k,new k,new k,new k,new k,new k],Zn=new k,va=new Ri,Fs=new k,zs=new k,Vs=new k,Oi=new k,Hi=new k,us=new k,Dr=new k,Ma=new k,Ea=new k,ds=new k;function dc(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ds.fromArray(i,r);let o=s.x*Math.abs(ds.x)+s.y*Math.abs(ds.y)+s.z*Math.abs(ds.z),c=e.dot(ds),l=t.dot(ds),u=n.dot(ds);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var Wp=new Ri,Nr=new k,fc=new k,Ts=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Wp.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Nr.subVectors(e,this.center);let t=Nr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Nr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(fc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Nr.copy(e.center).add(fc)),this.expandByPoint(Nr.copy(e.center).sub(fc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},yi=new k,pc=new k,Ta=new k,Fi=new k,mc=new k,ba=new k,gc=new k,Cl=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,yi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=yi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(yi.copy(this.origin).addScaledVector(this.direction,t),yi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){pc.copy(e).add(t).multiplyScalar(.5),Ta.copy(t).sub(e).normalize(),Fi.copy(this.origin).sub(pc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Ta),o=Fi.dot(this.direction),c=-Fi.dot(Ta),l=Fi.lengthSq(),u=Math.abs(1-a*a),d,h,f,g;if(u>0)if(d=a*c-o,h=a*o-c,g=r*u,d>=0)if(h>=-g)if(h<=g){let x=1/u;d*=x,h*=x,f=d*(d+a*h+2*o)+h*(a*d+h+2*c)+l}else h=r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*c)+l;else h=-r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*c)+l;else h<=-g?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+h*(h+2*c)+l):h<=g?(d=0,h=Math.min(Math.max(-r,-c),r),f=h*(h+2*c)+l):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+h*(h+2*c)+l);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(pc).addScaledVector(Ta,h),f}intersectSphere(e,t){yi.subVectors(e.center,this.origin);let n=yi.dot(this.direction),s=yi.dot(yi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return l>=0?(n=(e.min.x-h.x)*l,s=(e.max.x-h.x)*l):(n=(e.max.x-h.x)*l,s=(e.min.x-h.x)*l),u>=0?(r=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-h.z)*d,c=(e.max.z-h.z)*d):(o=(e.max.z-h.z)*d,c=(e.min.z-h.z)*d),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,yi)!==null}intersectTriangle(e,t,n,s,r){mc.subVectors(t,e),ba.subVectors(n,e),gc.crossVectors(mc,ba);let a=this.direction.dot(gc),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Fi.subVectors(this.origin,e);let c=o*this.direction.dot(ba.crossVectors(Fi,ba));if(c<0)return null;let l=o*this.direction.dot(mc.cross(Fi));if(l<0||c+l>a)return null;let u=-o*Fi.dot(gc);return u<0?null:this.at(u/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},vt=class i{constructor(e,t,n,s,r,a,o,c,l,u,d,h,f,g,x,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,u,d,h,f,g,x,p)}set(e,t,n,s,r,a,o,c,l,u,d,h,f,g,x,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=c,m[2]=l,m[6]=u,m[10]=d,m[14]=h,m[3]=f,m[7]=g,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Gs.setFromMatrixColumn(e,0).length(),r=1/Gs.setFromMatrixColumn(e,1).length(),a=1/Gs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let h=a*u,f=a*d,g=o*u,x=o*d;t[0]=c*u,t[4]=-c*d,t[8]=l,t[1]=f+g*l,t[5]=h-x*l,t[9]=-o*c,t[2]=x-h*l,t[6]=g+f*l,t[10]=a*c}else if(e.order==="YXZ"){let h=c*u,f=c*d,g=l*u,x=l*d;t[0]=h+x*o,t[4]=g*o-f,t[8]=a*l,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=f*o-g,t[6]=x+h*o,t[10]=a*c}else if(e.order==="ZXY"){let h=c*u,f=c*d,g=l*u,x=l*d;t[0]=h-x*o,t[4]=-a*d,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*u,t[9]=x-h*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let h=a*u,f=a*d,g=o*u,x=o*d;t[0]=c*u,t[4]=g*l-f,t[8]=h*l+x,t[1]=c*d,t[5]=x*l+h,t[9]=f*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let h=a*c,f=a*l,g=o*c,x=o*l;t[0]=c*u,t[4]=x-h*d,t[8]=g*d+f,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=f*d+g,t[10]=h-x*d}else if(e.order==="XZY"){let h=a*c,f=a*l,g=o*c,x=o*l;t[0]=c*u,t[4]=-d,t[8]=l*u,t[1]=h*d+x,t[5]=a*u,t[9]=f*d-g,t[2]=g*d-f,t[6]=o*u,t[10]=x*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Xp,e,qp)}lookAt(e,t,n){let s=this.elements;return Pn.subVectors(e,t),Pn.lengthSq()===0&&(Pn.z=1),Pn.normalize(),zi.crossVectors(n,Pn),zi.lengthSq()===0&&(Math.abs(n.z)===1?Pn.x+=1e-4:Pn.z+=1e-4,Pn.normalize(),zi.crossVectors(n,Pn)),zi.normalize(),Sa.crossVectors(Pn,zi),s[0]=zi.x,s[4]=Sa.x,s[8]=Pn.x,s[1]=zi.y,s[5]=Sa.y,s[9]=Pn.y,s[2]=zi.z,s[6]=Sa.z,s[10]=Pn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],u=n[1],d=n[5],h=n[9],f=n[13],g=n[2],x=n[6],p=n[10],m=n[14],v=n[3],_=n[7],E=n[11],A=n[15],w=s[0],C=s[4],P=s[8],W=s[12],y=s[1],M=s[5],U=s[9],N=s[13],G=s[2],j=s[6],B=s[10],ae=s[14],F=s[3],ye=s[7],_e=s[11],we=s[15];return r[0]=a*w+o*y+c*G+l*F,r[4]=a*C+o*M+c*j+l*ye,r[8]=a*P+o*U+c*B+l*_e,r[12]=a*W+o*N+c*ae+l*we,r[1]=u*w+d*y+h*G+f*F,r[5]=u*C+d*M+h*j+f*ye,r[9]=u*P+d*U+h*B+f*_e,r[13]=u*W+d*N+h*ae+f*we,r[2]=g*w+x*y+p*G+m*F,r[6]=g*C+x*M+p*j+m*ye,r[10]=g*P+x*U+p*B+m*_e,r[14]=g*W+x*N+p*ae+m*we,r[3]=v*w+_*y+E*G+A*F,r[7]=v*C+_*M+E*j+A*ye,r[11]=v*P+_*U+E*B+A*_e,r[15]=v*W+_*N+E*ae+A*we,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],d=e[6],h=e[10],f=e[14],g=e[3],x=e[7],p=e[11],m=e[15];return g*(+r*c*d-s*l*d-r*o*h+n*l*h+s*o*f-n*c*f)+x*(+t*c*f-t*l*h+r*a*h-s*a*f+s*l*u-r*c*u)+p*(+t*l*d-t*o*f-r*a*d+n*a*f+r*o*u-n*l*u)+m*(-s*o*u-t*c*d+t*o*h+s*a*d-n*a*h+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],d=e[9],h=e[10],f=e[11],g=e[12],x=e[13],p=e[14],m=e[15],v=d*p*l-x*h*l+x*c*f-o*p*f-d*c*m+o*h*m,_=g*h*l-u*p*l-g*c*f+a*p*f+u*c*m-a*h*m,E=u*x*l-g*d*l+g*o*f-a*x*f-u*o*m+a*d*m,A=g*d*c-u*x*c-g*o*h+a*x*h+u*o*p-a*d*p,w=t*v+n*_+s*E+r*A;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/w;return e[0]=v*C,e[1]=(x*h*r-d*p*r-x*s*f+n*p*f+d*s*m-n*h*m)*C,e[2]=(o*p*r-x*c*r+x*s*l-n*p*l-o*s*m+n*c*m)*C,e[3]=(d*c*r-o*h*r-d*s*l+n*h*l+o*s*f-n*c*f)*C,e[4]=_*C,e[5]=(u*p*r-g*h*r+g*s*f-t*p*f-u*s*m+t*h*m)*C,e[6]=(g*c*r-a*p*r-g*s*l+t*p*l+a*s*m-t*c*m)*C,e[7]=(a*h*r-u*c*r+u*s*l-t*h*l-a*s*f+t*c*f)*C,e[8]=E*C,e[9]=(g*d*r-u*x*r-g*n*f+t*x*f+u*n*m-t*d*m)*C,e[10]=(a*x*r-g*o*r+g*n*l-t*x*l-a*n*m+t*o*m)*C,e[11]=(u*o*r-a*d*r-u*n*l+t*d*l+a*n*f-t*o*f)*C,e[12]=A*C,e[13]=(u*x*s-g*d*s+g*n*h-t*x*h-u*n*p+t*d*p)*C,e[14]=(g*o*s-a*x*s-g*n*c+t*x*c+a*n*p-t*o*p)*C,e[15]=(a*d*s-u*o*s+u*n*c-t*d*c-a*n*h+t*o*h)*C,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,u=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,u*o+n,u*c-s*a,0,l*c-s*o,u*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,u=a+a,d=o+o,h=r*l,f=r*u,g=r*d,x=a*u,p=a*d,m=o*d,v=c*l,_=c*u,E=c*d,A=n.x,w=n.y,C=n.z;return s[0]=(1-(x+m))*A,s[1]=(f+E)*A,s[2]=(g-_)*A,s[3]=0,s[4]=(f-E)*w,s[5]=(1-(h+m))*w,s[6]=(p+v)*w,s[7]=0,s[8]=(g+_)*C,s[9]=(p-v)*C,s[10]=(1-(h+x))*C,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Gs.set(s[0],s[1],s[2]).length(),a=Gs.set(s[4],s[5],s[6]).length(),o=Gs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Kn.copy(this);let l=1/r,u=1/a,d=1/o;return Kn.elements[0]*=l,Kn.elements[1]*=l,Kn.elements[2]*=l,Kn.elements[4]*=u,Kn.elements[5]*=u,Kn.elements[6]*=u,Kn.elements[8]*=d,Kn.elements[9]*=d,Kn.elements[10]*=d,t.setFromRotationMatrix(Kn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=Si){let c=this.elements,l=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),h=(n+s)/(n-s),f,g;if(o===Si)f=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===so)f=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Si){let c=this.elements,l=1/(t-e),u=1/(n-s),d=1/(a-r),h=(t+e)*l,f=(n+s)*u,g,x;if(o===Si)g=(a+r)*d,x=-2*d;else if(o===so)g=r*d,x=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-h,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=x,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Gs=new k,Kn=new vt,Xp=new k(0,0,0),qp=new k(1,1,1),zi=new k,Sa=new k,Pn=new k,pu=new vt,mu=new fi,zn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],u=s[9],d=s[2],h=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-jt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-jt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(jt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return pu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(pu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return mu.setFromEuler(this),this.setFromQuaternion(mu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};zn.DEFAULT_ORDER="XYZ";var co=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Yp=0,gu=new k,Ws=new fi,vi=new vt,wa=new k,Ur=new k,Zp=new k,Kp=new fi,xu=new k(1,0,0),_u=new k(0,1,0),yu=new k(0,0,1),vu={type:"added"},Jp={type:"removed"},Xs={type:"childadded",child:null},xc={type:"childremoved",child:null},Ct=class i extends Ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Yp++}),this.uuid=di(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new k,t=new zn,n=new fi,s=new k(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new vt},normalMatrix:{value:new ht}}),this.matrix=new vt,this.matrixWorld=new vt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new co,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ws.setFromAxisAngle(e,t),this.quaternion.multiply(Ws),this}rotateOnWorldAxis(e,t){return Ws.setFromAxisAngle(e,t),this.quaternion.premultiply(Ws),this}rotateX(e){return this.rotateOnAxis(xu,e)}rotateY(e){return this.rotateOnAxis(_u,e)}rotateZ(e){return this.rotateOnAxis(yu,e)}translateOnAxis(e,t){return gu.copy(e).applyQuaternion(this.quaternion),this.position.add(gu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(xu,e)}translateY(e){return this.translateOnAxis(_u,e)}translateZ(e){return this.translateOnAxis(yu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(vi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?wa.copy(e):wa.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ur.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vi.lookAt(Ur,wa,this.up):vi.lookAt(wa,Ur,this.up),this.quaternion.setFromRotationMatrix(vi),s&&(vi.extractRotation(s.matrixWorld),Ws.setFromRotationMatrix(vi),this.quaternion.premultiply(Ws.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(vu),Xs.child=e,this.dispatchEvent(Xs),Xs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Jp),xc.child=e,this.dispatchEvent(xc),xc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),vi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),vi.multiply(e.parent.matrixWorld)),e.applyMatrix4(vi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(vu),Xs.child=e,this.dispatchEvent(Xs),Xs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,e,Zp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,Kp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),d=a(e.shapes),h=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Ct.DEFAULT_UP=new k(0,1,0);Ct.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ct.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Jn=new k,Mi=new k,_c=new k,Ei=new k,qs=new k,Ys=new k,Mu=new k,yc=new k,vc=new k,Mc=new k,Ec=new Ot,Tc=new Ot,bc=new Ot,Xi=class i{constructor(e=new k,t=new k,n=new k){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Jn.subVectors(e,t),s.cross(Jn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Jn.subVectors(s,t),Mi.subVectors(n,t),_c.subVectors(e,t);let a=Jn.dot(Jn),o=Jn.dot(Mi),c=Jn.dot(_c),l=Mi.dot(Mi),u=Mi.dot(_c),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;let h=1/d,f=(l*c-o*u)*h,g=(a*u-o*c)*h;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ei)===null?!1:Ei.x>=0&&Ei.y>=0&&Ei.x+Ei.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,Ei)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ei.x),c.addScaledVector(a,Ei.y),c.addScaledVector(o,Ei.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return Ec.setScalar(0),Tc.setScalar(0),bc.setScalar(0),Ec.fromBufferAttribute(e,t),Tc.fromBufferAttribute(e,n),bc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Ec,r.x),a.addScaledVector(Tc,r.y),a.addScaledVector(bc,r.z),a}static isFrontFacing(e,t,n,s){return Jn.subVectors(n,t),Mi.subVectors(e,t),Jn.cross(Mi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Jn.subVectors(this.c,this.b),Mi.subVectors(this.a,this.b),Jn.cross(Mi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;qs.subVectors(s,n),Ys.subVectors(r,n),yc.subVectors(e,n);let c=qs.dot(yc),l=Ys.dot(yc);if(c<=0&&l<=0)return t.copy(n);vc.subVectors(e,s);let u=qs.dot(vc),d=Ys.dot(vc);if(u>=0&&d<=u)return t.copy(s);let h=c*d-u*l;if(h<=0&&c>=0&&u<=0)return a=c/(c-u),t.copy(n).addScaledVector(qs,a);Mc.subVectors(e,r);let f=qs.dot(Mc),g=Ys.dot(Mc);if(g>=0&&f<=g)return t.copy(r);let x=f*l-c*g;if(x<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(Ys,o);let p=u*g-f*d;if(p<=0&&d-u>=0&&f-g>=0)return Mu.subVectors(r,s),o=(d-u)/(d-u+(f-g)),t.copy(s).addScaledVector(Mu,o);let m=1/(p+x+h);return a=x*m,o=h*m,t.copy(n).addScaledVector(qs,a).addScaledVector(Ys,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Md={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vi={h:0,s:0,l:0},Aa={h:0,s:0,l:0};function Sc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var $e=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ln){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,yt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=yt.workingColorSpace){return this.r=e,this.g=t,this.b=n,yt.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=yt.workingColorSpace){if(e=Mh(e,1),t=jt(t,0,1),n=jt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Sc(a,r,e+1/3),this.g=Sc(a,r,e),this.b=Sc(a,r,e-1/3)}return yt.toWorkingColorSpace(this,s),this}setStyle(e,t=ln){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ln){let n=Md[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=or(e.r),this.g=or(e.g),this.b=or(e.b),this}copyLinearToSRGB(e){return this.r=lc(e.r),this.g=lc(e.g),this.b=lc(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ln){return yt.fromWorkingColorSpace(cn.copy(this),e),Math.round(jt(cn.r*255,0,255))*65536+Math.round(jt(cn.g*255,0,255))*256+Math.round(jt(cn.b*255,0,255))}getHexString(e=ln){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=yt.workingColorSpace){yt.fromWorkingColorSpace(cn.copy(this),t);let n=cn.r,s=cn.g,r=cn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=u<=.5?d/(a+o):d/(2-a-o),a){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=yt.workingColorSpace){return yt.fromWorkingColorSpace(cn.copy(this),t),e.r=cn.r,e.g=cn.g,e.b=cn.b,e}getStyle(e=ln){yt.fromWorkingColorSpace(cn.copy(this),e);let t=cn.r,n=cn.g,s=cn.b;return e!==ln?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Vi),this.setHSL(Vi.h+e,Vi.s+t,Vi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Vi),e.getHSL(Aa);let n=Wr(Vi.h,Aa.h,t),s=Wr(Vi.s,Aa.s,t),r=Wr(Vi.l,Aa.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},cn=new $e;$e.NAMES=Md;var $p=0,Ji=class extends Ki{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$p++}),this.uuid=di(),this.name="",this.type="Material",this.blending=rr,this.side=Zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fc,this.blendDst=zc,this.blendEquation=_s,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $e(0,0,0),this.blendAlpha=0,this.depthFunc=lr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ou,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Os,this.stencilZFail=Os,this.stencilZPass=Os,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==rr&&(n.blending=this.blending),this.side!==Zi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Fc&&(n.blendSrc=this.blendSrc),this.blendDst!==zc&&(n.blendDst=this.blendDst),this.blendEquation!==_s&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==lr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ou&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Os&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Os&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Os&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},dt=class extends Ji{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.combine=od,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Vt=new k,Ra=new Ae,en=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Sl,this.updateRanges=[],this.gpuType=ui,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ra.fromBufferAttribute(this,t),Ra.applyMatrix3(e),this.setXY(t,Ra.x,Ra.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix3(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix4(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyNormalMatrix(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.transformDirection(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Qn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Et(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Qn(t,this.array)),t}setX(e,t){return this.normalized&&(t=Et(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Qn(t,this.array)),t}setY(e,t){return this.normalized&&(t=Et(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Qn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Et(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Qn(t,this.array)),t}setW(e,t){return this.normalized&&(t=Et(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Et(t,this.array),n=Et(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Et(t,this.array),n=Et(n,this.array),s=Et(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Et(t,this.array),n=Et(n,this.array),s=Et(s,this.array),r=Et(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Sl&&(e.usage=this.usage),e}};var lo=class extends en{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ho=class extends en{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ut=class extends en{constructor(e,t,n){super(new Float32Array(e),t,n)}},Qp=0,Fn=new vt,wc=new Ct,Zs=new k,In=new Ri,Br=new Ri,Qt=new k,Yt=class i extends Ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Qp++}),this.uuid=di(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(vd(e)?ho:lo)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ht().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Fn.makeRotationFromQuaternion(e),this.applyMatrix4(Fn),this}rotateX(e){return Fn.makeRotationX(e),this.applyMatrix4(Fn),this}rotateY(e){return Fn.makeRotationY(e),this.applyMatrix4(Fn),this}rotateZ(e){return Fn.makeRotationZ(e),this.applyMatrix4(Fn),this}translate(e,t,n){return Fn.makeTranslation(e,t,n),this.applyMatrix4(Fn),this}scale(e,t,n){return Fn.makeScale(e,t,n),this.applyMatrix4(Fn),this}lookAt(e){return wc.lookAt(e),wc.updateMatrix(),this.applyMatrix4(wc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zs).negate(),this.translate(Zs.x,Zs.y,Zs.z),this}setFromPoints(e){let t=[];for(let n=0,s=e.length;n<s;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new ut(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ri);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];In.setFromBufferAttribute(r),this.morphTargetsRelative?(Qt.addVectors(this.boundingBox.min,In.min),this.boundingBox.expandByPoint(Qt),Qt.addVectors(this.boundingBox.max,In.max),this.boundingBox.expandByPoint(Qt)):(this.boundingBox.expandByPoint(In.min),this.boundingBox.expandByPoint(In.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ts);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let n=this.boundingSphere.center;if(In.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Br.setFromBufferAttribute(o),this.morphTargetsRelative?(Qt.addVectors(In.min,Br.min),In.expandByPoint(Qt),Qt.addVectors(In.max,Br.max),In.expandByPoint(Qt)):(In.expandByPoint(Br.min),In.expandByPoint(Br.max))}In.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Qt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Qt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)Qt.fromBufferAttribute(o,l),c&&(Zs.fromBufferAttribute(e,l),Qt.add(Zs)),s=Math.max(s,n.distanceToSquared(Qt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new en(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let P=0;P<n.count;P++)o[P]=new k,c[P]=new k;let l=new k,u=new k,d=new k,h=new Ae,f=new Ae,g=new Ae,x=new k,p=new k;function m(P,W,y){l.fromBufferAttribute(n,P),u.fromBufferAttribute(n,W),d.fromBufferAttribute(n,y),h.fromBufferAttribute(r,P),f.fromBufferAttribute(r,W),g.fromBufferAttribute(r,y),u.sub(l),d.sub(l),f.sub(h),g.sub(h);let M=1/(f.x*g.y-g.x*f.y);isFinite(M)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(M),p.copy(d).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(M),o[P].add(x),o[W].add(x),o[y].add(x),c[P].add(p),c[W].add(p),c[y].add(p))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let P=0,W=v.length;P<W;++P){let y=v[P],M=y.start,U=y.count;for(let N=M,G=M+U;N<G;N+=3)m(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let _=new k,E=new k,A=new k,w=new k;function C(P){A.fromBufferAttribute(s,P),w.copy(A);let W=o[P];_.copy(W),_.sub(A.multiplyScalar(A.dot(W))).normalize(),E.crossVectors(w,W);let M=E.dot(c[P])<0?-1:1;a.setXYZW(P,_.x,_.y,_.z,M)}for(let P=0,W=v.length;P<W;++P){let y=v[P],M=y.start,U=y.count;for(let N=M,G=M+U;N<G;N+=3)C(e.getX(N+0)),C(e.getX(N+1)),C(e.getX(N+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new en(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let s=new k,r=new k,a=new k,o=new k,c=new k,l=new k,u=new k,d=new k;if(e)for(let h=0,f=e.count;h<f;h+=3){let g=e.getX(h+0),x=e.getX(h+1),p=e.getX(h+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,p),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,p),o.add(u),c.add(u),l.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let h=0,f=t.count;h<f;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Qt.fromBufferAttribute(e,t),Qt.normalize(),e.setXYZ(t,Qt.x,Qt.y,Qt.z)}toNonIndexed(){function e(o,c){let l=o.array,u=o.itemSize,d=o.normalized,h=new l.constructor(c.length*u),f=0,g=0;for(let x=0,p=c.length;x<p;x++){o.isInterleavedBufferAttribute?f=c[x]*o.data.stride+o.offset:f=c[x]*u;for(let m=0;m<u;m++)h[g++]=l[f++]}return new en(h,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let u=0,d=l.length;u<d;u++){let h=l[u],f=e(h,n);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let d=0,h=l.length;d<h;d++){let f=l[d];u.push(f.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],d=r[l];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,u=a.length;l<u;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Eu=new vt,fs=new Cl,Ca=new Ts,Tu=new k,Pa=new k,Ia=new k,La=new k,Ac=new k,Da=new k,bu=new k,Na=new k,I=class extends Ct{constructor(e=new Yt,t=new dt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Da.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=o[c],d=r[c];u!==0&&(Ac.fromBufferAttribute(d,e),a?Da.addScaledVector(Ac,u):Da.addScaledVector(Ac.sub(t),u))}t.add(Da)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ca.copy(n.boundingSphere),Ca.applyMatrix4(r),fs.copy(e.ray).recast(e.near),!(Ca.containsPoint(fs.origin)===!1&&(fs.intersectSphere(Ca,Tu)===null||fs.origin.distanceToSquared(Tu)>(e.far-e.near)**2))&&(Eu.copy(r).invert(),fs.copy(e.ray).applyMatrix4(Eu),!(n.boundingBox!==null&&fs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,fs)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=h.length;g<x;g++){let p=h[g],m=a[p.materialIndex],v=Math.max(p.start,f.start),_=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let E=v,A=_;E<A;E+=3){let w=o.getX(E),C=o.getX(E+1),P=o.getX(E+2);s=Ua(this,m,e,n,l,u,d,w,C,P),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let p=g,m=x;p<m;p+=3){let v=o.getX(p),_=o.getX(p+1),E=o.getX(p+2);s=Ua(this,a,e,n,l,u,d,v,_,E),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,x=h.length;g<x;g++){let p=h[g],m=a[p.materialIndex],v=Math.max(p.start,f.start),_=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let E=v,A=_;E<A;E+=3){let w=E,C=E+1,P=E+2;s=Ua(this,m,e,n,l,u,d,w,C,P),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let p=g,m=x;p<m;p+=3){let v=p,_=p+1,E=p+2;s=Ua(this,a,e,n,l,u,d,v,_,E),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function jp(i,e,t,n,s,r,a,o){let c;if(e.side===hn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===Zi,o),c===null)return null;Na.copy(o),Na.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Na);return l<t.near||l>t.far?null:{distance:l,point:Na.clone(),object:i}}function Ua(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,Pa),i.getVertexPosition(c,Ia),i.getVertexPosition(l,La);let u=jp(i,e,t,n,Pa,Ia,La,bu);if(u){let d=new k;Xi.getBarycoord(bu,Pa,Ia,La,d),s&&(u.uv=Xi.getInterpolatedAttribute(s,o,c,l,d,new Ae)),r&&(u.uv1=Xi.getInterpolatedAttribute(r,o,c,l,d,new Ae)),a&&(u.normal=Xi.getInterpolatedAttribute(a,o,c,l,d,new k),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:c,c:l,normal:new k,materialIndex:0};Xi.getNormal(Pa,Ia,La,h.normal),u.face=h,u.barycoord=d}return u}var nt=class i extends Yt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],u=[],d=[],h=0,f=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ut(l,3)),this.setAttribute("normal",new ut(u,3)),this.setAttribute("uv",new ut(d,2));function g(x,p,m,v,_,E,A,w,C,P,W){let y=E/C,M=A/P,U=E/2,N=A/2,G=w/2,j=C+1,B=P+1,ae=0,F=0,ye=new k;for(let _e=0;_e<B;_e++){let we=_e*M-N;for(let Be=0;Be<j;Be++){let Ye=Be*y-U;ye[x]=Ye*v,ye[p]=we*_,ye[m]=G,l.push(ye.x,ye.y,ye.z),ye[x]=0,ye[p]=0,ye[m]=w>0?1:-1,u.push(ye.x,ye.y,ye.z),d.push(Be/C),d.push(1-_e/P),ae+=1}}for(let _e=0;_e<P;_e++)for(let we=0;we<C;we++){let Be=h+we+j*_e,Ye=h+we+j*(_e+1),oe=h+(we+1)+j*(_e+1),ue=h+(we+1)+j*_e;c.push(Be,Ye,ue),c.push(Ye,oe,ue),F+=6}o.addGroup(f,F,W),f+=F,h+=ae}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function pr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function pn(i){let e={};for(let t=0;t<i.length;t++){let n=pr(i[t]);for(let s in n)e[s]=n[s]}return e}function e0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ed(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:yt.workingColorSpace}var t0={clone:pr,merge:pn},n0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,i0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ln=class extends Ji{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=n0,this.fragmentShader=i0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=pr(e.uniforms),this.uniformsGroups=e0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},uo=class extends Ct{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new vt,this.projectionMatrix=new vt,this.projectionMatrixInverse=new vt,this.coordinateSystem=Si}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Gi=new k,Su=new Ae,wu=new Ae,mn=class extends uo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Jr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Gr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Jr*2*Math.atan(Math.tan(Gr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Gi.x,Gi.y).multiplyScalar(-e/Gi.z),Gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Gi.x,Gi.y).multiplyScalar(-e/Gi.z)}getViewSize(e,t){return this.getViewBounds(e,Su,wu),t.subVectors(wu,Su)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Gr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ks=-90,Js=1,Pl=class extends Ct{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new mn(Ks,Js,e,t);s.layers=this.layers,this.add(s);let r=new mn(Ks,Js,e,t);r.layers=this.layers,this.add(r);let a=new mn(Ks,Js,e,t);a.layers=this.layers,this.add(a);let o=new mn(Ks,Js,e,t);o.layers=this.layers,this.add(o);let c=new mn(Ks,Js,e,t);c.layers=this.layers,this.add(c);let l=new mn(Ks,Js,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===Si)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===so)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(d,h,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},fo=class extends Tn{constructor(e,t,n,s,r,a,o,c,l,u){e=e!==void 0?e:[],t=t!==void 0?t:hr,super(e,t,n,s,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Il=class extends Ai{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new fo(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:$n}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new nt(5,5,5),r=new Ln({name:"CubemapFromEquirect",uniforms:pr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:hn,blending:qi});r.uniforms.tEquirect.value=t;let a=new I(s,r),o=t.minFilter;return t.minFilter===vs&&(t.minFilter=$n),new Pl(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Rc=new k,s0=new k,r0=new ht,bi=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Rc.subVectors(n,t).cross(s0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Rc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||r0.getNormalMatrix(e),s=this.coplanarPoint(Rc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ps=new Ts,Ba=new k,$r=class{constructor(e=new bi,t=new bi,n=new bi,s=new bi,r=new bi,a=new bi){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Si){let n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],u=s[5],d=s[6],h=s[7],f=s[8],g=s[9],x=s[10],p=s[11],m=s[12],v=s[13],_=s[14],E=s[15];if(n[0].setComponents(c-r,h-l,p-f,E-m).normalize(),n[1].setComponents(c+r,h+l,p+f,E+m).normalize(),n[2].setComponents(c+a,h+u,p+g,E+v).normalize(),n[3].setComponents(c-a,h-u,p-g,E-v).normalize(),n[4].setComponents(c-o,h-d,p-x,E-_).normalize(),t===Si)n[5].setComponents(c+o,h+d,p+x,E+_).normalize();else if(t===so)n[5].setComponents(o,d,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ps.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ps.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ps)}intersectsSprite(e){return ps.center.set(0,0,0),ps.radius=.7071067811865476,ps.applyMatrix4(e.matrixWorld),this.intersectsSphere(ps)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ba.x=s.normal.x>0?e.max.x:e.min.x,Ba.y=s.normal.y>0?e.max.y:e.min.y,Ba.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ba)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Td(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function a0(i){let e=new WeakMap;function t(o,c){let l=o.array,u=o.usage,d=l.byteLength,h=i.createBuffer();i.bindBuffer(c,h),i.bufferData(c,l,u),o.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,c,l){let u=c.array,d=c.updateRanges;if(i.bindBuffer(l,o),d.length===0)i.bufferSubData(l,0,u);else{d.sort((f,g)=>f.start-g.start);let h=0;for(let f=1;f<d.length;f++){let g=d[h],x=d[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++h,d[h]=x)}d.length=h+1;for(let f=0,g=d.length;f<g;f++){let x=d[f];i.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var st=class i extends Yt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,u=c+1,d=e/o,h=t/c,f=[],g=[],x=[],p=[];for(let m=0;m<u;m++){let v=m*h-a;for(let _=0;_<l;_++){let E=_*d-r;g.push(E,-v,0),x.push(0,0,1),p.push(_/o),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let v=0;v<o;v++){let _=v+l*m,E=v+l*(m+1),A=v+1+l*(m+1),w=v+1+l*m;f.push(_,E,w),f.push(E,A,w)}this.setIndex(f),this.setAttribute("position",new ut(g,3)),this.setAttribute("normal",new ut(x,3)),this.setAttribute("uv",new ut(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},o0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,c0=`#ifdef USE_ALPHAHASH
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
#endif`,l0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,h0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,u0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,d0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,f0=`#ifdef USE_AOMAP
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
#endif`,p0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,m0=`#ifdef USE_BATCHING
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
#endif`,g0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,x0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,y0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,v0=`#ifdef USE_IRIDESCENCE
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
#endif`,M0=`#ifdef USE_BUMPMAP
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
#endif`,E0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,T0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,b0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,S0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,w0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,A0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,R0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,C0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,P0=`#define PI 3.141592653589793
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
} // validated`,I0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,L0=`vec3 transformedNormal = objectNormal;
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
#endif`,D0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,N0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,U0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,B0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,k0="gl_FragColor = linearToOutputTexel( gl_FragColor );",O0=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,H0=`#ifdef USE_ENVMAP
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
#endif`,F0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,z0=`#ifdef USE_ENVMAP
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
#endif`,V0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,G0=`#ifdef USE_ENVMAP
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
#endif`,W0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,X0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,q0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Y0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Z0=`#ifdef USE_GRADIENTMAP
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
}`,K0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,J0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Q0=`uniform bool receiveShadow;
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
#endif`,j0=`#ifdef USE_ENVMAP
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
#endif`,em=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,tm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,nm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,im=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,sm=`PhysicalMaterial material;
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
#endif`,rm=`struct PhysicalMaterial {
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
}`,am=`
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
#endif`,om=`#if defined( RE_IndirectDiffuse )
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
#endif`,cm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,um=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,fm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,pm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,mm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,gm=`#if defined( USE_POINTS_UV )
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
#endif`,xm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_m=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ym=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,vm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Mm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Em=`#ifdef USE_MORPHTARGETS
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
#endif`,Tm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Sm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,wm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Am=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Cm=`#ifdef USE_NORMALMAP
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
#endif`,Pm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Im=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Lm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Dm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Nm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Um=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Bm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,km=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Om=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Hm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Fm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,zm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Vm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Xm=`float getShadowMask() {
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
}`,qm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ym=`#ifdef USE_SKINNING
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
#endif`,Zm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Km=`#ifdef USE_SKINNING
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
#endif`,Jm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$m=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Qm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,jm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,eg=`#ifdef USE_TRANSMISSION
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
#endif`,tg=`#ifdef USE_TRANSMISSION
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
#endif`,ng=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ig=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ag=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,og=`uniform sampler2D t2D;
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
}`,cg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,hg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ug=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dg=`#include <common>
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
}`,fg=`#if DEPTH_PACKING == 3200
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
}`,pg=`#define DISTANCE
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
}`,mg=`#define DISTANCE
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
}`,gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,xg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_g=`uniform float scale;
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
}`,yg=`uniform vec3 diffuse;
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
}`,vg=`#include <common>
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
}`,Mg=`uniform vec3 diffuse;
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
}`,Tg=`#define LAMBERT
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
}`,bg=`#define MATCAP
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
}`,Sg=`#define MATCAP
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
}`,wg=`#define NORMAL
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
}`,Ag=`#define NORMAL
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
}`,Rg=`#define PHONG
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
}`,Cg=`#define PHONG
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
}`,Pg=`#define STANDARD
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
}`,Ig=`#define STANDARD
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
}`,Lg=`#define TOON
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
}`,Dg=`#define TOON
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
}`,Ng=`uniform float size;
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
}`,Ug=`uniform vec3 diffuse;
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
}`,kg=`uniform vec3 color;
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
}`,Og=`uniform float rotation;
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
}`,Hg=`uniform vec3 diffuse;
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
}`,lt={alphahash_fragment:o0,alphahash_pars_fragment:c0,alphamap_fragment:l0,alphamap_pars_fragment:h0,alphatest_fragment:u0,alphatest_pars_fragment:d0,aomap_fragment:f0,aomap_pars_fragment:p0,batching_pars_vertex:m0,batching_vertex:g0,begin_vertex:x0,beginnormal_vertex:_0,bsdfs:y0,iridescence_fragment:v0,bumpmap_pars_fragment:M0,clipping_planes_fragment:E0,clipping_planes_pars_fragment:T0,clipping_planes_pars_vertex:b0,clipping_planes_vertex:S0,color_fragment:w0,color_pars_fragment:A0,color_pars_vertex:R0,color_vertex:C0,common:P0,cube_uv_reflection_fragment:I0,defaultnormal_vertex:L0,displacementmap_pars_vertex:D0,displacementmap_vertex:N0,emissivemap_fragment:U0,emissivemap_pars_fragment:B0,colorspace_fragment:k0,colorspace_pars_fragment:O0,envmap_fragment:H0,envmap_common_pars_fragment:F0,envmap_pars_fragment:z0,envmap_pars_vertex:V0,envmap_physical_pars_fragment:j0,envmap_vertex:G0,fog_vertex:W0,fog_pars_vertex:X0,fog_fragment:q0,fog_pars_fragment:Y0,gradientmap_pars_fragment:Z0,lightmap_pars_fragment:K0,lights_lambert_fragment:J0,lights_lambert_pars_fragment:$0,lights_pars_begin:Q0,lights_toon_fragment:em,lights_toon_pars_fragment:tm,lights_phong_fragment:nm,lights_phong_pars_fragment:im,lights_physical_fragment:sm,lights_physical_pars_fragment:rm,lights_fragment_begin:am,lights_fragment_maps:om,lights_fragment_end:cm,logdepthbuf_fragment:lm,logdepthbuf_pars_fragment:hm,logdepthbuf_pars_vertex:um,logdepthbuf_vertex:dm,map_fragment:fm,map_pars_fragment:pm,map_particle_fragment:mm,map_particle_pars_fragment:gm,metalnessmap_fragment:xm,metalnessmap_pars_fragment:_m,morphinstance_vertex:ym,morphcolor_vertex:vm,morphnormal_vertex:Mm,morphtarget_pars_vertex:Em,morphtarget_vertex:Tm,normal_fragment_begin:bm,normal_fragment_maps:Sm,normal_pars_fragment:wm,normal_pars_vertex:Am,normal_vertex:Rm,normalmap_pars_fragment:Cm,clearcoat_normal_fragment_begin:Pm,clearcoat_normal_fragment_maps:Im,clearcoat_pars_fragment:Lm,iridescence_pars_fragment:Dm,opaque_fragment:Nm,packing:Um,premultiplied_alpha_fragment:Bm,project_vertex:km,dithering_fragment:Om,dithering_pars_fragment:Hm,roughnessmap_fragment:Fm,roughnessmap_pars_fragment:zm,shadowmap_pars_fragment:Vm,shadowmap_pars_vertex:Gm,shadowmap_vertex:Wm,shadowmask_pars_fragment:Xm,skinbase_vertex:qm,skinning_pars_vertex:Ym,skinning_vertex:Zm,skinnormal_vertex:Km,specularmap_fragment:Jm,specularmap_pars_fragment:$m,tonemapping_fragment:Qm,tonemapping_pars_fragment:jm,transmission_fragment:eg,transmission_pars_fragment:tg,uv_pars_fragment:ng,uv_pars_vertex:ig,uv_vertex:sg,worldpos_vertex:rg,background_vert:ag,background_frag:og,backgroundCube_vert:cg,backgroundCube_frag:lg,cube_vert:hg,cube_frag:ug,depth_vert:dg,depth_frag:fg,distanceRGBA_vert:pg,distanceRGBA_frag:mg,equirect_vert:gg,equirect_frag:xg,linedashed_vert:_g,linedashed_frag:yg,meshbasic_vert:vg,meshbasic_frag:Mg,meshlambert_vert:Eg,meshlambert_frag:Tg,meshmatcap_vert:bg,meshmatcap_frag:Sg,meshnormal_vert:wg,meshnormal_frag:Ag,meshphong_vert:Rg,meshphong_frag:Cg,meshphysical_vert:Pg,meshphysical_frag:Ig,meshtoon_vert:Lg,meshtoon_frag:Dg,points_vert:Ng,points_frag:Ug,shadow_vert:Bg,shadow_frag:kg,sprite_vert:Og,sprite_frag:Hg},Ce={common:{diffuse:{value:new $e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ht}},envmap:{envMap:{value:null},envMapRotation:{value:new ht},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ht},normalScale:{value:new Ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $e(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new $e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0},uvTransform:{value:new ht}},sprite:{diffuse:{value:new $e(16777215)},opacity:{value:1},center:{value:new Ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}}},li={basic:{uniforms:pn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.fog]),vertexShader:lt.meshbasic_vert,fragmentShader:lt.meshbasic_frag},lambert:{uniforms:pn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new $e(0)}}]),vertexShader:lt.meshlambert_vert,fragmentShader:lt.meshlambert_frag},phong:{uniforms:pn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new $e(0)},specular:{value:new $e(1118481)},shininess:{value:30}}]),vertexShader:lt.meshphong_vert,fragmentShader:lt.meshphong_frag},standard:{uniforms:pn([Ce.common,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.roughnessmap,Ce.metalnessmap,Ce.fog,Ce.lights,{emissive:{value:new $e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag},toon:{uniforms:pn([Ce.common,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.gradientmap,Ce.fog,Ce.lights,{emissive:{value:new $e(0)}}]),vertexShader:lt.meshtoon_vert,fragmentShader:lt.meshtoon_frag},matcap:{uniforms:pn([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,{matcap:{value:null}}]),vertexShader:lt.meshmatcap_vert,fragmentShader:lt.meshmatcap_frag},points:{uniforms:pn([Ce.points,Ce.fog]),vertexShader:lt.points_vert,fragmentShader:lt.points_frag},dashed:{uniforms:pn([Ce.common,Ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:lt.linedashed_vert,fragmentShader:lt.linedashed_frag},depth:{uniforms:pn([Ce.common,Ce.displacementmap]),vertexShader:lt.depth_vert,fragmentShader:lt.depth_frag},normal:{uniforms:pn([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,{opacity:{value:1}}]),vertexShader:lt.meshnormal_vert,fragmentShader:lt.meshnormal_frag},sprite:{uniforms:pn([Ce.sprite,Ce.fog]),vertexShader:lt.sprite_vert,fragmentShader:lt.sprite_frag},background:{uniforms:{uvTransform:{value:new ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:lt.background_vert,fragmentShader:lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ht}},vertexShader:lt.backgroundCube_vert,fragmentShader:lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:lt.cube_vert,fragmentShader:lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:lt.equirect_vert,fragmentShader:lt.equirect_frag},distanceRGBA:{uniforms:pn([Ce.common,Ce.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:lt.distanceRGBA_vert,fragmentShader:lt.distanceRGBA_frag},shadow:{uniforms:pn([Ce.lights,Ce.fog,{color:{value:new $e(0)},opacity:{value:1}}]),vertexShader:lt.shadow_vert,fragmentShader:lt.shadow_frag}};li.physical={uniforms:pn([li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ht},clearcoatNormalScale:{value:new Ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ht},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ht},sheen:{value:0},sheenColor:{value:new $e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ht},transmissionSamplerSize:{value:new Ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ht},attenuationDistance:{value:0},attenuationColor:{value:new $e(0)},specularColor:{value:new $e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ht},anisotropyVector:{value:new Ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ht}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag};var ka={r:0,b:0,g:0},ms=new zn,Fg=new vt;function zg(i,e,t,n,s,r,a){let o=new $e(0),c=r===!0?0:1,l,u,d=null,h=0,f=null;function g(v){let _=v.isScene===!0?v.background:null;return _&&_.isTexture&&(_=(v.backgroundBlurriness>0?t:e).get(_)),_}function x(v){let _=!1,E=g(v);E===null?m(o,c):E&&E.isColor&&(m(E,1),_=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(v,_){let E=g(_);E&&(E.isCubeTexture||E.mapping===Do)?(u===void 0&&(u=new I(new nt(1,1,1),new Ln({name:"BackgroundCubeMaterial",uniforms:pr(li.backgroundCube.uniforms),vertexShader:li.backgroundCube.vertexShader,fragmentShader:li.backgroundCube.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(A,w,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),ms.copy(_.backgroundRotation),ms.x*=-1,ms.y*=-1,ms.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(ms.y*=-1,ms.z*=-1),u.material.uniforms.envMap.value=E,u.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Fg.makeRotationFromEuler(ms)),u.material.toneMapped=yt.getTransfer(E.colorSpace)!==Rt,(d!==E||h!==E.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,d=E,h=E.version,f=i.toneMapping),u.layers.enableAll(),v.unshift(u,u.geometry,u.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new I(new st(2,2),new Ln({name:"BackgroundMaterial",uniforms:pr(li.background.uniforms),vertexShader:li.background.vertexShader,fragmentShader:li.background.fragmentShader,side:Zi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=yt.getTransfer(E.colorSpace)!==Rt,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(d!==E||h!==E.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,d=E,h=E.version,f=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,_){v.getRGB(ka,Ed(i)),n.buffers.color.setClear(ka.r,ka.g,ka.b,_,a)}return{getClearColor:function(){return o},setClearColor:function(v,_=1){o.set(v),c=_,m(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,m(o,c)},render:x,addToRenderList:p}}function Vg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(y,M,U,N,G){let j=!1,B=d(N,U,M);r!==B&&(r=B,l(r.object)),j=f(y,N,U,G),j&&g(y,N,U,G),G!==null&&e.update(G,i.ELEMENT_ARRAY_BUFFER),(j||a)&&(a=!1,E(y,M,U,N),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function c(){return i.createVertexArray()}function l(y){return i.bindVertexArray(y)}function u(y){return i.deleteVertexArray(y)}function d(y,M,U){let N=U.wireframe===!0,G=n[y.id];G===void 0&&(G={},n[y.id]=G);let j=G[M.id];j===void 0&&(j={},G[M.id]=j);let B=j[N];return B===void 0&&(B=h(c()),j[N]=B),B}function h(y){let M=[],U=[],N=[];for(let G=0;G<t;G++)M[G]=0,U[G]=0,N[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:M,enabledAttributes:U,attributeDivisors:N,object:y,attributes:{},index:null}}function f(y,M,U,N){let G=r.attributes,j=M.attributes,B=0,ae=U.getAttributes();for(let F in ae)if(ae[F].location>=0){let _e=G[F],we=j[F];if(we===void 0&&(F==="instanceMatrix"&&y.instanceMatrix&&(we=y.instanceMatrix),F==="instanceColor"&&y.instanceColor&&(we=y.instanceColor)),_e===void 0||_e.attribute!==we||we&&_e.data!==we.data)return!0;B++}return r.attributesNum!==B||r.index!==N}function g(y,M,U,N){let G={},j=M.attributes,B=0,ae=U.getAttributes();for(let F in ae)if(ae[F].location>=0){let _e=j[F];_e===void 0&&(F==="instanceMatrix"&&y.instanceMatrix&&(_e=y.instanceMatrix),F==="instanceColor"&&y.instanceColor&&(_e=y.instanceColor));let we={};we.attribute=_e,_e&&_e.data&&(we.data=_e.data),G[F]=we,B++}r.attributes=G,r.attributesNum=B,r.index=N}function x(){let y=r.newAttributes;for(let M=0,U=y.length;M<U;M++)y[M]=0}function p(y){m(y,0)}function m(y,M){let U=r.newAttributes,N=r.enabledAttributes,G=r.attributeDivisors;U[y]=1,N[y]===0&&(i.enableVertexAttribArray(y),N[y]=1),G[y]!==M&&(i.vertexAttribDivisor(y,M),G[y]=M)}function v(){let y=r.newAttributes,M=r.enabledAttributes;for(let U=0,N=M.length;U<N;U++)M[U]!==y[U]&&(i.disableVertexAttribArray(U),M[U]=0)}function _(y,M,U,N,G,j,B){B===!0?i.vertexAttribIPointer(y,M,U,G,j):i.vertexAttribPointer(y,M,U,N,G,j)}function E(y,M,U,N){x();let G=N.attributes,j=U.getAttributes(),B=M.defaultAttributeValues;for(let ae in j){let F=j[ae];if(F.location>=0){let ye=G[ae];if(ye===void 0&&(ae==="instanceMatrix"&&y.instanceMatrix&&(ye=y.instanceMatrix),ae==="instanceColor"&&y.instanceColor&&(ye=y.instanceColor)),ye!==void 0){let _e=ye.normalized,we=ye.itemSize,Be=e.get(ye);if(Be===void 0)continue;let Ye=Be.buffer,oe=Be.type,ue=Be.bytesPerElement,ve=oe===i.INT||oe===i.UNSIGNED_INT||ye.gpuType===fh;if(ye.isInterleavedBufferAttribute){let me=ye.data,Te=me.stride,Se=ye.offset;if(me.isInstancedInterleavedBuffer){for(let ke=0;ke<F.locationSize;ke++)m(F.location+ke,me.meshPerAttribute);y.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let ke=0;ke<F.locationSize;ke++)p(F.location+ke);i.bindBuffer(i.ARRAY_BUFFER,Ye);for(let ke=0;ke<F.locationSize;ke++)_(F.location+ke,we/F.locationSize,oe,_e,Te*ue,(Se+we/F.locationSize*ke)*ue,ve)}else{if(ye.isInstancedBufferAttribute){for(let me=0;me<F.locationSize;me++)m(F.location+me,ye.meshPerAttribute);y.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ye.meshPerAttribute*ye.count)}else for(let me=0;me<F.locationSize;me++)p(F.location+me);i.bindBuffer(i.ARRAY_BUFFER,Ye);for(let me=0;me<F.locationSize;me++)_(F.location+me,we/F.locationSize,oe,_e,we*ue,we/F.locationSize*me*ue,ve)}}else if(B!==void 0){let _e=B[ae];if(_e!==void 0)switch(_e.length){case 2:i.vertexAttrib2fv(F.location,_e);break;case 3:i.vertexAttrib3fv(F.location,_e);break;case 4:i.vertexAttrib4fv(F.location,_e);break;default:i.vertexAttrib1fv(F.location,_e)}}}}v()}function A(){P();for(let y in n){let M=n[y];for(let U in M){let N=M[U];for(let G in N)u(N[G].object),delete N[G];delete M[U]}delete n[y]}}function w(y){if(n[y.id]===void 0)return;let M=n[y.id];for(let U in M){let N=M[U];for(let G in N)u(N[G].object),delete N[G];delete M[U]}delete n[y.id]}function C(y){for(let M in n){let U=n[M];if(U[y.id]===void 0)continue;let N=U[y.id];for(let G in N)u(N[G].object),delete N[G];delete U[y.id]}}function P(){W(),a=!0,r!==s&&(r=s,l(r.object))}function W(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:W,dispose:A,releaseStatesOfGeometry:w,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:p,disableUnusedAttributes:v}}function Gg(i,e,t){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),t.update(u,n,1)}function a(l,u,d){d!==0&&(i.drawArraysInstanced(n,l,u,d),t.update(u,n,d))}function o(l,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,d);let f=0;for(let g=0;g<d;g++)f+=u[g];t.update(f,n,1)}function c(l,u,d,h){if(d===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)a(l[g],u[g],h[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,u,0,h,0,d);let g=0;for(let x=0;x<d;x++)g+=u[x];for(let x=0;x<h.length;x++)t.update(g,n,h[x])}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Wg(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(C){return!(C!==jn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){let P=C===sa&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==wi&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==ui&&!P)}function c(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let d=t.logarithmicDepthBuffer===!0,h=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control");if(h===!0){let C=e.get("EXT_clip_control");C.clipControlEXT(C.LOWER_LEFT_EXT,C.ZERO_TO_ONE_EXT)}let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:h,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:v,maxVaryings:_,maxFragmentUniforms:E,vertexTextures:A,maxSamples:w}}function Xg(i){let e=this,t=null,n=0,s=!1,r=!1,a=new bi,o=new ht,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||n!==0||s;return s=h,n=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,f){let g=d.clippingPlanes,x=d.clipIntersection,p=d.clipShadows,m=i.get(d);if(!s||g===null||g.length===0||r&&!p)r?u(null):l();else{let v=r?0:n,_=v*4,E=m.clippingState||null;c.value=E,E=u(g,h,_,f);for(let A=0;A!==_;++A)E[A]=t[A];m.clippingState=E,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,h,f,g){let x=d!==null?d.length:0,p=null;if(x!==0){if(p=c.value,g!==!0||p===null){let m=f+x*4,v=h.matrixWorldInverse;o.getNormalMatrix(v),(p===null||p.length<m)&&(p=new Float32Array(m));for(let _=0,E=f;_!==x;++_,E+=4)a.copy(d[_]).applyMatrix4(v,o),a.normal.toArray(p,E),p[E+3]=a.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}function qg(i){let e=new WeakMap;function t(a,o){return o===Kc?a.mapping=hr:o===Jc&&(a.mapping=ur),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Kc||o===Jc)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new Il(c.height);return l.fromEquirectangularTexture(i,a),e.set(a,l),a.addEventListener("dispose",s),t(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var po=class extends uo{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ir=4,Au=[.125,.215,.35,.446,.526,.582],ys=20,Cc=new po,Ru=new $e,Pc=null,Ic=0,Lc=0,Dc=!1,xs=(1+Math.sqrt(5))/2,$s=1/xs,Cu=[new k(-xs,$s,0),new k(xs,$s,0),new k(-$s,0,xs),new k($s,0,xs),new k(0,xs,-$s),new k(0,xs,$s),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],mo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Pc=this._renderer.getRenderTarget(),Ic=this._renderer.getActiveCubeFace(),Lc=this._renderer.getActiveMipmapLevel(),Dc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Lu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Iu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Pc,Ic,Lc),this._renderer.xr.enabled=Dc,e.scissorTest=!1,Oa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===hr||e.mapping===ur?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Pc=this._renderer.getRenderTarget(),Ic=this._renderer.getActiveCubeFace(),Lc=this._renderer.getActiveMipmapLevel(),Dc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:$n,minFilter:$n,generateMipmaps:!1,type:sa,format:jn,colorSpace:Qi,depthBuffer:!1},s=Pu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Pu(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Yg(r)),this._blurMaterial=Zg(r,e,t)}return s}_compileMaterial(e){let t=new I(this._lodPlanes[0],e);this._renderer.compile(t,Cc)}_sceneToCubeUV(e,t,n,s){let o=new mn(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,h=u.toneMapping;u.getClearColor(Ru),u.toneMapping=Yi,u.autoClear=!1;let f=new dt({name:"PMREM.Background",side:hn,depthWrite:!1,depthTest:!1}),g=new I(new nt,f),x=!1,p=e.background;p?p.isColor&&(f.color.copy(p),e.background=null,x=!0):(f.color.copy(Ru),x=!0);for(let m=0;m<6;m++){let v=m%3;v===0?(o.up.set(0,c[m],0),o.lookAt(l[m],0,0)):v===1?(o.up.set(0,0,c[m]),o.lookAt(0,l[m],0)):(o.up.set(0,c[m],0),o.lookAt(0,0,l[m]));let _=this._cubeSize;Oa(s,v*_,m>2?_:0,_,_),u.setRenderTarget(s),x&&u.render(g,o),u.render(e,o)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=h,u.autoClear=d,e.background=p}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===hr||e.mapping===ur;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Lu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Iu());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new I(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;Oa(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,Cc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Cu[(s-r-1)%Cu.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,d=new I(this._lodPlanes[s],l),h=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*ys-1),x=r/g,p=isFinite(r)?1+Math.floor(u*x):ys;p>ys&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${ys}`);let m=[],v=0;for(let C=0;C<ys;++C){let P=C/x,W=Math.exp(-P*P/2);m.push(W),C===0?v+=W:C<p&&(v+=2*W)}for(let C=0;C<m.length;C++)m[C]=m[C]/v;h.envMap.value=e.texture,h.samples.value=p,h.weights.value=m,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);let{_lodMax:_}=this;h.dTheta.value=g,h.mipInt.value=_-n;let E=this._sizeLods[s],A=3*E*(s>_-ir?s-_+ir:0),w=4*(this._cubeSize-E);Oa(t,A,w,3*E,2*E),c.setRenderTarget(t),c.render(d,Cc)}};function Yg(i){let e=[],t=[],n=[],s=i,r=i-ir+1+Au.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let c=1/o;a>i-ir?c=Au[a-i+ir-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),u=-l,d=1+l,h=[u,u,d,u,d,d,u,u,d,d,u,d],f=6,g=6,x=3,p=2,m=1,v=new Float32Array(x*g*f),_=new Float32Array(p*g*f),E=new Float32Array(m*g*f);for(let w=0;w<f;w++){let C=w%3*2/3-1,P=w>2?0:-1,W=[C,P,0,C+2/3,P,0,C+2/3,P+1,0,C,P,0,C+2/3,P+1,0,C,P+1,0];v.set(W,x*g*w),_.set(h,p*g*w);let y=[w,w,w,w,w,w];E.set(y,m*g*w)}let A=new Yt;A.setAttribute("position",new en(v,x)),A.setAttribute("uv",new en(_,p)),A.setAttribute("faceIndex",new en(E,m)),e.push(A),s>ir&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Pu(i,e,t){let n=new Ai(i,e,t);return n.texture.mapping=Do,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Oa(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Zg(i,e,t){let n=new Float32Array(ys),s=new k(0,1,0);return new Ln({name:"SphericalGaussianBlur",defines:{n:ys,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Eh(),fragmentShader:`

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
		`,blending:qi,depthTest:!1,depthWrite:!1})}function Iu(){return new Ln({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Eh(),fragmentShader:`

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
		`,blending:qi,depthTest:!1,depthWrite:!1})}function Lu(){return new Ln({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Eh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:qi,depthTest:!1,depthWrite:!1})}function Eh(){return`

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
	`}function Kg(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===Kc||c===Jc,u=c===hr||c===ur;if(l||u){let d=e.get(o),h=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==h)return t===null&&(t=new mo(i)),d=l?t.fromEquirectangular(o,d):t.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),d.texture;if(d!==void 0)return d.texture;{let f=o.image;return l&&f&&f.height>0||u&&f&&s(f)?(t===null&&(t=new mo(i)),d=l?t.fromEquirectangular(o):t.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let c=0,l=6;for(let u=0;u<l;u++)o[u]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Jg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ja("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function $g(i,e,t,n){let s={},r=new WeakMap;function a(d){let h=d.target;h.index!==null&&e.remove(h.index);for(let g in h.attributes)e.remove(h.attributes[g]);for(let g in h.morphAttributes){let x=h.morphAttributes[g];for(let p=0,m=x.length;p<m;p++)e.remove(x[p])}h.removeEventListener("dispose",a),delete s[h.id];let f=r.get(h);f&&(e.remove(f),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function o(d,h){return s[h.id]===!0||(h.addEventListener("dispose",a),s[h.id]=!0,t.memory.geometries++),h}function c(d){let h=d.attributes;for(let g in h)e.update(h[g],i.ARRAY_BUFFER);let f=d.morphAttributes;for(let g in f){let x=f[g];for(let p=0,m=x.length;p<m;p++)e.update(x[p],i.ARRAY_BUFFER)}}function l(d){let h=[],f=d.index,g=d.attributes.position,x=0;if(f!==null){let v=f.array;x=f.version;for(let _=0,E=v.length;_<E;_+=3){let A=v[_+0],w=v[_+1],C=v[_+2];h.push(A,w,w,C,C,A)}}else if(g!==void 0){let v=g.array;x=g.version;for(let _=0,E=v.length/3-1;_<E;_+=3){let A=_+0,w=_+1,C=_+2;h.push(A,w,w,C,C,A)}}else return;let p=new(vd(h)?ho:lo)(h,1);p.version=x;let m=r.get(d);m&&e.remove(m),r.set(d,p)}function u(d){let h=r.get(d);if(h){let f=d.index;f!==null&&h.version<f.version&&l(d)}else l(d);return r.get(d)}return{get:o,update:c,getWireframeAttribute:u}}function Qg(i,e,t){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function c(h,f){i.drawElements(n,f,r,h*a),t.update(f,n,1)}function l(h,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,h*a,g),t.update(f,n,g))}function u(h,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,h,0,g);let p=0;for(let m=0;m<g;m++)p+=f[m];t.update(p,n,1)}function d(h,f,g,x){if(g===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<h.length;m++)l(h[m]/a,f[m],x[m]);else{p.multiDrawElementsInstancedWEBGL(n,f,0,r,h,0,x,0,g);let m=0;for(let v=0;v<g;v++)m+=f[v];for(let v=0;v<x.length;v++)t.update(m,n,x[v])}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function jg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function ex(i,e,t){let n=new WeakMap,s=new Ot;function r(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,h=n.get(o);if(h===void 0||h.count!==d){let W=function(){C.dispose(),n.delete(o),o.removeEventListener("dispose",W)};h!==void 0&&h.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],_=0;f===!0&&(_=1),g===!0&&(_=2),x===!0&&(_=3);let E=o.attributes.position.count*_,A=1;E>e.maxTextureSize&&(A=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);let w=new Float32Array(E*A*4*d),C=new oo(w,E,A,d);C.type=ui,C.needsUpdate=!0;let P=_*4;for(let y=0;y<d;y++){let M=p[y],U=m[y],N=v[y],G=E*A*4*y;for(let j=0;j<M.count;j++){let B=j*P;f===!0&&(s.fromBufferAttribute(M,j),w[G+B+0]=s.x,w[G+B+1]=s.y,w[G+B+2]=s.z,w[G+B+3]=0),g===!0&&(s.fromBufferAttribute(U,j),w[G+B+4]=s.x,w[G+B+5]=s.y,w[G+B+6]=s.z,w[G+B+7]=0),x===!0&&(s.fromBufferAttribute(N,j),w[G+B+8]=s.x,w[G+B+9]=s.y,w[G+B+10]=s.z,w[G+B+11]=N.itemSize===4?s.w:1)}}h={count:d,texture:C,size:new Ae(E,A)},n.set(o,h),o.addEventListener("dispose",W)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let g=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function tx(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,d=e.get(c,u);if(s.get(d)!==l&&(e.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let h=c.skeleton;s.get(h)!==l&&(h.update(),s.set(h,l))}return d}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}var go=class extends Tn{constructor(e,t,n,s,r,a,o,c,l,u=ar){if(u!==ar&&u!==fr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===ar&&(n=Es),n===void 0&&u===fr&&(n=dr),super(null,s,r,a,o,c,u,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:En,this.minFilter=c!==void 0?c:En,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},bd=new Tn,Du=new go(1,1),Sd=new oo,wd=new Rl,Ad=new fo,Nu=[],Uu=[],Bu=new Float32Array(16),ku=new Float32Array(9),Ou=new Float32Array(4);function _r(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Nu[s];if(r===void 0&&(r=new Float32Array(s),Nu[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Zt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Kt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ko(i,e){let t=Uu[e];t===void 0&&(t=new Int32Array(e),Uu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function nx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function ix(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;i.uniform2fv(this.addr,e),Kt(t,e)}}function sx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Zt(t,e))return;i.uniform3fv(this.addr,e),Kt(t,e)}}function rx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;i.uniform4fv(this.addr,e),Kt(t,e)}}function ax(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Kt(t,e)}else{if(Zt(t,n))return;Ou.set(n),i.uniformMatrix2fv(this.addr,!1,Ou),Kt(t,n)}}function ox(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Kt(t,e)}else{if(Zt(t,n))return;ku.set(n),i.uniformMatrix3fv(this.addr,!1,ku),Kt(t,n)}}function cx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Kt(t,e)}else{if(Zt(t,n))return;Bu.set(n),i.uniformMatrix4fv(this.addr,!1,Bu),Kt(t,n)}}function lx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function hx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;i.uniform2iv(this.addr,e),Kt(t,e)}}function ux(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;i.uniform3iv(this.addr,e),Kt(t,e)}}function dx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;i.uniform4iv(this.addr,e),Kt(t,e)}}function fx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function px(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;i.uniform2uiv(this.addr,e),Kt(t,e)}}function mx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;i.uniform3uiv(this.addr,e),Kt(t,e)}}function gx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;i.uniform4uiv(this.addr,e),Kt(t,e)}}function xx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Du.compareFunction=yd,r=Du):r=bd,t.setTexture2D(e||r,s)}function _x(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||wd,s)}function yx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Ad,s)}function vx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Sd,s)}function Mx(i){switch(i){case 5126:return nx;case 35664:return ix;case 35665:return sx;case 35666:return rx;case 35674:return ax;case 35675:return ox;case 35676:return cx;case 5124:case 35670:return lx;case 35667:case 35671:return hx;case 35668:case 35672:return ux;case 35669:case 35673:return dx;case 5125:return fx;case 36294:return px;case 36295:return mx;case 36296:return gx;case 35678:case 36198:case 36298:case 36306:case 35682:return xx;case 35679:case 36299:case 36307:return _x;case 35680:case 36300:case 36308:case 36293:return yx;case 36289:case 36303:case 36311:case 36292:return vx}}function Ex(i,e){i.uniform1fv(this.addr,e)}function Tx(i,e){let t=_r(e,this.size,2);i.uniform2fv(this.addr,t)}function bx(i,e){let t=_r(e,this.size,3);i.uniform3fv(this.addr,t)}function Sx(i,e){let t=_r(e,this.size,4);i.uniform4fv(this.addr,t)}function wx(i,e){let t=_r(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Ax(i,e){let t=_r(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Rx(i,e){let t=_r(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Cx(i,e){i.uniform1iv(this.addr,e)}function Px(i,e){i.uniform2iv(this.addr,e)}function Ix(i,e){i.uniform3iv(this.addr,e)}function Lx(i,e){i.uniform4iv(this.addr,e)}function Dx(i,e){i.uniform1uiv(this.addr,e)}function Nx(i,e){i.uniform2uiv(this.addr,e)}function Ux(i,e){i.uniform3uiv(this.addr,e)}function Bx(i,e){i.uniform4uiv(this.addr,e)}function kx(i,e,t){let n=this.cache,s=e.length,r=ko(t,s);Zt(n,r)||(i.uniform1iv(this.addr,r),Kt(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||bd,r[a])}function Ox(i,e,t){let n=this.cache,s=e.length,r=ko(t,s);Zt(n,r)||(i.uniform1iv(this.addr,r),Kt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||wd,r[a])}function Hx(i,e,t){let n=this.cache,s=e.length,r=ko(t,s);Zt(n,r)||(i.uniform1iv(this.addr,r),Kt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Ad,r[a])}function Fx(i,e,t){let n=this.cache,s=e.length,r=ko(t,s);Zt(n,r)||(i.uniform1iv(this.addr,r),Kt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Sd,r[a])}function zx(i){switch(i){case 5126:return Ex;case 35664:return Tx;case 35665:return bx;case 35666:return Sx;case 35674:return wx;case 35675:return Ax;case 35676:return Rx;case 5124:case 35670:return Cx;case 35667:case 35671:return Px;case 35668:case 35672:return Ix;case 35669:case 35673:return Lx;case 5125:return Dx;case 36294:return Nx;case 36295:return Ux;case 36296:return Bx;case 35678:case 36198:case 36298:case 36306:case 35682:return kx;case 35679:case 36299:case 36307:return Ox;case 35680:case 36300:case 36308:case 36293:return Hx;case 36289:case 36303:case 36311:case 36292:return Fx}}var Ll=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Mx(t.type)}},Dl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=zx(t.type)}},Nl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Nc=/(\w+)(\])?(\[|\.)?/g;function Hu(i,e){i.seq.push(e),i.map[e.id]=e}function Vx(i,e,t){let n=i.name,s=n.length;for(Nc.lastIndex=0;;){let r=Nc.exec(n),a=Nc.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Hu(t,l===void 0?new Ll(o,i,e):new Dl(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new Nl(o),Hu(t,d)),t=d}}}var cr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);Vx(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Fu(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Gx=37297,Wx=0;function Xx(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}function qx(i){let e=yt.getPrimaries(yt.workingColorSpace),t=yt.getPrimaries(i),n;switch(e===t?n="":e===io&&t===no?n="LinearDisplayP3ToLinearSRGB":e===no&&t===io&&(n="LinearSRGBToLinearDisplayP3"),i){case Qi:case No:return[n,"LinearTransferOETF"];case ln:case vh:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function zu(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Xx(i.getShaderSource(e),a)}else return s}function Yx(i,e){let t=qx(e);return`vec4 ${i}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function Zx(i,e){let t;switch(e){case sp:t="Linear";break;case rp:t="Reinhard";break;case ap:t="Cineon";break;case dh:t="ACESFilmic";break;case cp:t="AgX";break;case lp:t="Neutral";break;case op:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ha=new k;function Kx(){yt.getLuminanceCoefficients(Ha);let i=Ha.x.toFixed(4),e=Ha.y.toFixed(4),t=Ha.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Jx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Vr).join(`
`)}function $x(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Qx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Vr(i){return i!==""}function Vu(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Gu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var jx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ul(i){return i.replace(jx,t_)}var e_=new Map;function t_(i,e){let t=lt[e];if(t===void 0){let n=e_.get(e);if(n!==void 0)t=lt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Ul(t)}var n_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wu(i){return i.replace(n_,i_)}function i_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Xu(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function s_(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ad?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===uh?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ti&&(e="SHADOWMAP_TYPE_VSM"),e}function r_(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case hr:case ur:e="ENVMAP_TYPE_CUBE";break;case Do:e="ENVMAP_TYPE_CUBE_UV";break}return e}function a_(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ur:e="ENVMAP_MODE_REFRACTION";break}return e}function o_(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case od:e="ENVMAP_BLENDING_MULTIPLY";break;case np:e="ENVMAP_BLENDING_MIX";break;case ip:e="ENVMAP_BLENDING_ADD";break}return e}function c_(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function l_(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=s_(t),l=r_(t),u=a_(t),d=o_(t),h=c_(t),f=Jx(t),g=$x(r),x=s.createProgram(),p,m,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Vr).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Vr).join(`
`),m.length>0&&(m+=`
`)):(p=[Xu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Vr).join(`
`),m=[Xu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Yi?"#define TONE_MAPPING":"",t.toneMapping!==Yi?lt.tonemapping_pars_fragment:"",t.toneMapping!==Yi?Zx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",lt.colorspace_pars_fragment,Yx("linearToOutputTexel",t.outputColorSpace),Kx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Vr).join(`
`)),a=Ul(a),a=Vu(a,t),a=Gu(a,t),o=Ul(o),o=Vu(o,t),o=Gu(o,t),a=Wu(a),o=Wu(o),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",t.glslVersion===cu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===cu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=v+p+a,E=v+m+o,A=Fu(s,s.VERTEX_SHADER,_),w=Fu(s,s.FRAGMENT_SHADER,E);s.attachShader(x,A),s.attachShader(x,w),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function C(M){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(x).trim(),N=s.getShaderInfoLog(A).trim(),G=s.getShaderInfoLog(w).trim(),j=!0,B=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(j=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,A,w);else{let ae=zu(s,A,"vertex"),F=zu(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+M.name+`
Material Type: `+M.type+`

Program Info Log: `+U+`
`+ae+`
`+F)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(N===""||G==="")&&(B=!1);B&&(M.diagnostics={runnable:j,programLog:U,vertexShader:{log:N,prefix:p},fragmentShader:{log:G,prefix:m}})}s.deleteShader(A),s.deleteShader(w),P=new cr(s,x),W=Qx(s,x)}let P;this.getUniforms=function(){return P===void 0&&C(this),P};let W;this.getAttributes=function(){return W===void 0&&C(this),W};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(x,Gx)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Wx++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=A,this.fragmentShader=w,this}var h_=0,Bl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new kl(e),t.set(e,n)),n}},kl=class{constructor(e){this.id=h_++,this.code=e,this.usedTimes=0}};function u_(i,e,t,n,s,r,a){let o=new co,c=new Bl,l=new Set,u=[],d=s.logarithmicDepthBuffer,h=s.reverseDepthBuffer,f=s.vertexTextures,g=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(y){return l.add(y),y===0?"uv":`uv${y}`}function m(y,M,U,N,G){let j=N.fog,B=G.geometry,ae=y.isMeshStandardMaterial?N.environment:null,F=(y.isMeshStandardMaterial?t:e).get(y.envMap||ae),ye=F&&F.mapping===Do?F.image.height:null,_e=x[y.type];y.precision!==null&&(g=s.getMaxPrecision(y.precision),g!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",g,"instead."));let we=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,Be=we!==void 0?we.length:0,Ye=0;B.morphAttributes.position!==void 0&&(Ye=1),B.morphAttributes.normal!==void 0&&(Ye=2),B.morphAttributes.color!==void 0&&(Ye=3);let oe,ue,ve,me;if(_e){let Ve=li[_e];oe=Ve.vertexShader,ue=Ve.fragmentShader}else oe=y.vertexShader,ue=y.fragmentShader,c.update(y),ve=c.getVertexShaderID(y),me=c.getFragmentShaderID(y);let Te=i.getRenderTarget(),Se=G.isInstancedMesh===!0,ke=G.isBatchedMesh===!0,Ze=!!y.map,Qe=!!y.matcap,V=!!F,Ht=!!y.aoMap,at=!!y.lightMap,it=!!y.bumpMap,ze=!!y.normalMap,mt=!!y.displacementMap,Ke=!!y.emissiveMap,L=!!y.metalnessMap,b=!!y.roughnessMap,ee=y.anisotropy>0,de=y.clearcoat>0,ge=y.dispersion>0,le=y.iridescence>0,Le=y.sheen>0,te=y.transmission>0,fe=ee&&!!y.anisotropyMap,Me=de&&!!y.clearcoatMap,pe=de&&!!y.clearcoatNormalMap,T=de&&!!y.clearcoatRoughnessMap,X=le&&!!y.iridescenceMap,Y=le&&!!y.iridescenceThicknessMap,z=Le&&!!y.sheenColorMap,re=Le&&!!y.sheenRoughnessMap,he=!!y.specularMap,Re=!!y.specularColorMap,H=!!y.specularIntensityMap,K=te&&!!y.transmissionMap,O=te&&!!y.thicknessMap,q=!!y.gradientMap,$=!!y.alphaMap,se=y.alphaTest>0,be=!!y.alphaHash,We=!!y.extensions,De=Yi;y.toneMapped&&(Te===null||Te.isXRRenderTarget===!0)&&(De=i.toneMapping);let Ne={shaderID:_e,shaderType:y.type,shaderName:y.name,vertexShader:oe,fragmentShader:ue,defines:y.defines,customVertexShaderID:ve,customFragmentShaderID:me,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:g,batching:ke,batchingColor:ke&&G._colorsTexture!==null,instancing:Se,instancingColor:Se&&G.instanceColor!==null,instancingMorph:Se&&G.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Te===null?i.outputColorSpace:Te.isXRRenderTarget===!0?Te.texture.colorSpace:Qi,alphaToCoverage:!!y.alphaToCoverage,map:Ze,matcap:Qe,envMap:V,envMapMode:V&&F.mapping,envMapCubeUVHeight:ye,aoMap:Ht,lightMap:at,bumpMap:it,normalMap:ze,displacementMap:f&&mt,emissiveMap:Ke,normalMapObjectSpace:ze&&y.normalMapType===fp,normalMapTangentSpace:ze&&y.normalMapType===_d,metalnessMap:L,roughnessMap:b,anisotropy:ee,anisotropyMap:fe,clearcoat:de,clearcoatMap:Me,clearcoatNormalMap:pe,clearcoatRoughnessMap:T,dispersion:ge,iridescence:le,iridescenceMap:X,iridescenceThicknessMap:Y,sheen:Le,sheenColorMap:z,sheenRoughnessMap:re,specularMap:he,specularColorMap:Re,specularIntensityMap:H,transmission:te,transmissionMap:K,thicknessMap:O,gradientMap:q,opaque:y.transparent===!1&&y.blending===rr&&y.alphaToCoverage===!1,alphaMap:$,alphaTest:se,alphaHash:be,combine:y.combine,mapUv:Ze&&p(y.map.channel),aoMapUv:Ht&&p(y.aoMap.channel),lightMapUv:at&&p(y.lightMap.channel),bumpMapUv:it&&p(y.bumpMap.channel),normalMapUv:ze&&p(y.normalMap.channel),displacementMapUv:mt&&p(y.displacementMap.channel),emissiveMapUv:Ke&&p(y.emissiveMap.channel),metalnessMapUv:L&&p(y.metalnessMap.channel),roughnessMapUv:b&&p(y.roughnessMap.channel),anisotropyMapUv:fe&&p(y.anisotropyMap.channel),clearcoatMapUv:Me&&p(y.clearcoatMap.channel),clearcoatNormalMapUv:pe&&p(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:T&&p(y.clearcoatRoughnessMap.channel),iridescenceMapUv:X&&p(y.iridescenceMap.channel),iridescenceThicknessMapUv:Y&&p(y.iridescenceThicknessMap.channel),sheenColorMapUv:z&&p(y.sheenColorMap.channel),sheenRoughnessMapUv:re&&p(y.sheenRoughnessMap.channel),specularMapUv:he&&p(y.specularMap.channel),specularColorMapUv:Re&&p(y.specularColorMap.channel),specularIntensityMapUv:H&&p(y.specularIntensityMap.channel),transmissionMapUv:K&&p(y.transmissionMap.channel),thicknessMapUv:O&&p(y.thicknessMap.channel),alphaMapUv:$&&p(y.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(ze||ee),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!B.attributes.uv&&(Ze||$),fog:!!j,useFog:y.fog===!0,fogExp2:!!j&&j.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:h,skinning:G.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:Be,morphTextureStride:Ye,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:De,decodeVideoTexture:Ze&&y.map.isVideoTexture===!0&&yt.getTransfer(y.map.colorSpace)===Rt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===ct,flipSided:y.side===hn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:We&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(We&&y.extensions.multiDraw===!0||ke)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Ne.vertexUv1s=l.has(1),Ne.vertexUv2s=l.has(2),Ne.vertexUv3s=l.has(3),l.clear(),Ne}function v(y){let M=[];if(y.shaderID?M.push(y.shaderID):(M.push(y.customVertexShaderID),M.push(y.customFragmentShaderID)),y.defines!==void 0)for(let U in y.defines)M.push(U),M.push(y.defines[U]);return y.isRawShaderMaterial===!1&&(_(M,y),E(M,y),M.push(i.outputColorSpace)),M.push(y.customProgramCacheKey),M.join()}function _(y,M){y.push(M.precision),y.push(M.outputColorSpace),y.push(M.envMapMode),y.push(M.envMapCubeUVHeight),y.push(M.mapUv),y.push(M.alphaMapUv),y.push(M.lightMapUv),y.push(M.aoMapUv),y.push(M.bumpMapUv),y.push(M.normalMapUv),y.push(M.displacementMapUv),y.push(M.emissiveMapUv),y.push(M.metalnessMapUv),y.push(M.roughnessMapUv),y.push(M.anisotropyMapUv),y.push(M.clearcoatMapUv),y.push(M.clearcoatNormalMapUv),y.push(M.clearcoatRoughnessMapUv),y.push(M.iridescenceMapUv),y.push(M.iridescenceThicknessMapUv),y.push(M.sheenColorMapUv),y.push(M.sheenRoughnessMapUv),y.push(M.specularMapUv),y.push(M.specularColorMapUv),y.push(M.specularIntensityMapUv),y.push(M.transmissionMapUv),y.push(M.thicknessMapUv),y.push(M.combine),y.push(M.fogExp2),y.push(M.sizeAttenuation),y.push(M.morphTargetsCount),y.push(M.morphAttributeCount),y.push(M.numDirLights),y.push(M.numPointLights),y.push(M.numSpotLights),y.push(M.numSpotLightMaps),y.push(M.numHemiLights),y.push(M.numRectAreaLights),y.push(M.numDirLightShadows),y.push(M.numPointLightShadows),y.push(M.numSpotLightShadows),y.push(M.numSpotLightShadowsWithMaps),y.push(M.numLightProbes),y.push(M.shadowMapType),y.push(M.toneMapping),y.push(M.numClippingPlanes),y.push(M.numClipIntersection),y.push(M.depthPacking)}function E(y,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),y.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.alphaToCoverage&&o.enable(20),y.push(o.mask)}function A(y){let M=x[y.type],U;if(M){let N=li[M];U=t0.clone(N.uniforms)}else U=y.uniforms;return U}function w(y,M){let U;for(let N=0,G=u.length;N<G;N++){let j=u[N];if(j.cacheKey===M){U=j,++U.usedTimes;break}}return U===void 0&&(U=new l_(i,M,y,r),u.push(U)),U}function C(y){if(--y.usedTimes===0){let M=u.indexOf(y);u[M]=u[u.length-1],u.pop(),y.destroy()}}function P(y){c.remove(y)}function W(){c.dispose()}return{getParameters:m,getProgramCacheKey:v,getUniforms:A,acquireProgram:w,releaseProgram:C,releaseShaderCache:P,programs:u,dispose:W}}function d_(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function f_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function qu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Yu(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d,h,f,g,x,p){let m=i[e];return m===void 0?(m={id:d.id,object:d,geometry:h,material:f,groupOrder:g,renderOrder:d.renderOrder,z:x,group:p},i[e]=m):(m.id=d.id,m.object=d,m.geometry=h,m.material=f,m.groupOrder=g,m.renderOrder=d.renderOrder,m.z=x,m.group=p),e++,m}function o(d,h,f,g,x,p){let m=a(d,h,f,g,x,p);f.transmission>0?n.push(m):f.transparent===!0?s.push(m):t.push(m)}function c(d,h,f,g,x,p){let m=a(d,h,f,g,x,p);f.transmission>0?n.unshift(m):f.transparent===!0?s.unshift(m):t.unshift(m)}function l(d,h){t.length>1&&t.sort(d||f_),n.length>1&&n.sort(h||qu),s.length>1&&s.sort(h||qu)}function u(){for(let d=e,h=i.length;d<h;d++){let f=i[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:u,sort:l}}function p_(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Yu,i.set(n,[a])):s>=r.length?(a=new Yu,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function m_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new k,color:new $e};break;case"SpotLight":t={position:new k,direction:new k,color:new $e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new $e,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new $e,groundColor:new $e};break;case"RectAreaLight":t={color:new $e,position:new k,halfWidth:new k,halfHeight:new k};break}return i[e.id]=t,t}}}function g_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var x_=0;function __(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function y_(i){let e=new m_,t=g_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new k);let s=new k,r=new vt,a=new vt;function o(l){let u=0,d=0,h=0;for(let W=0;W<9;W++)n.probe[W].set(0,0,0);let f=0,g=0,x=0,p=0,m=0,v=0,_=0,E=0,A=0,w=0,C=0;l.sort(__);for(let W=0,y=l.length;W<y;W++){let M=l[W],U=M.color,N=M.intensity,G=M.distance,j=M.shadow&&M.shadow.map?M.shadow.map.texture:null;if(M.isAmbientLight)u+=U.r*N,d+=U.g*N,h+=U.b*N;else if(M.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(M.sh.coefficients[B],N);C++}else if(M.isDirectionalLight){let B=e.get(M);if(B.color.copy(M.color).multiplyScalar(M.intensity),M.castShadow){let ae=M.shadow,F=t.get(M);F.shadowIntensity=ae.intensity,F.shadowBias=ae.bias,F.shadowNormalBias=ae.normalBias,F.shadowRadius=ae.radius,F.shadowMapSize=ae.mapSize,n.directionalShadow[f]=F,n.directionalShadowMap[f]=j,n.directionalShadowMatrix[f]=M.shadow.matrix,v++}n.directional[f]=B,f++}else if(M.isSpotLight){let B=e.get(M);B.position.setFromMatrixPosition(M.matrixWorld),B.color.copy(U).multiplyScalar(N),B.distance=G,B.coneCos=Math.cos(M.angle),B.penumbraCos=Math.cos(M.angle*(1-M.penumbra)),B.decay=M.decay,n.spot[x]=B;let ae=M.shadow;if(M.map&&(n.spotLightMap[A]=M.map,A++,ae.updateMatrices(M),M.castShadow&&w++),n.spotLightMatrix[x]=ae.matrix,M.castShadow){let F=t.get(M);F.shadowIntensity=ae.intensity,F.shadowBias=ae.bias,F.shadowNormalBias=ae.normalBias,F.shadowRadius=ae.radius,F.shadowMapSize=ae.mapSize,n.spotShadow[x]=F,n.spotShadowMap[x]=j,E++}x++}else if(M.isRectAreaLight){let B=e.get(M);B.color.copy(U).multiplyScalar(N),B.halfWidth.set(M.width*.5,0,0),B.halfHeight.set(0,M.height*.5,0),n.rectArea[p]=B,p++}else if(M.isPointLight){let B=e.get(M);if(B.color.copy(M.color).multiplyScalar(M.intensity),B.distance=M.distance,B.decay=M.decay,M.castShadow){let ae=M.shadow,F=t.get(M);F.shadowIntensity=ae.intensity,F.shadowBias=ae.bias,F.shadowNormalBias=ae.normalBias,F.shadowRadius=ae.radius,F.shadowMapSize=ae.mapSize,F.shadowCameraNear=ae.camera.near,F.shadowCameraFar=ae.camera.far,n.pointShadow[g]=F,n.pointShadowMap[g]=j,n.pointShadowMatrix[g]=M.shadow.matrix,_++}n.point[g]=B,g++}else if(M.isHemisphereLight){let B=e.get(M);B.skyColor.copy(M.color).multiplyScalar(N),B.groundColor.copy(M.groundColor).multiplyScalar(N),n.hemi[m]=B,m++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ce.LTC_FLOAT_1,n.rectAreaLTC2=Ce.LTC_FLOAT_2):(n.rectAreaLTC1=Ce.LTC_HALF_1,n.rectAreaLTC2=Ce.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;let P=n.hash;(P.directionalLength!==f||P.pointLength!==g||P.spotLength!==x||P.rectAreaLength!==p||P.hemiLength!==m||P.numDirectionalShadows!==v||P.numPointShadows!==_||P.numSpotShadows!==E||P.numSpotMaps!==A||P.numLightProbes!==C)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=E,n.spotShadowMap.length=E,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=E+A-w,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=C,P.directionalLength=f,P.pointLength=g,P.spotLength=x,P.rectAreaLength=p,P.hemiLength=m,P.numDirectionalShadows=v,P.numPointShadows=_,P.numSpotShadows=E,P.numSpotMaps=A,P.numLightProbes=C,n.version=x_++)}function c(l,u){let d=0,h=0,f=0,g=0,x=0,p=u.matrixWorldInverse;for(let m=0,v=l.length;m<v;m++){let _=l[m];if(_.isDirectionalLight){let E=n.directional[d];E.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),d++}else if(_.isSpotLight){let E=n.spot[f];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(p),E.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),f++}else if(_.isRectAreaLight){let E=n.rectArea[g];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(p),a.identity(),r.copy(_.matrixWorld),r.premultiply(p),a.extractRotation(r),E.halfWidth.set(_.width*.5,0,0),E.halfHeight.set(0,_.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),g++}else if(_.isPointLight){let E=n.point[h];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(p),h++}else if(_.isHemisphereLight){let E=n.hemi[x];E.direction.setFromMatrixPosition(_.matrixWorld),E.direction.transformDirection(p),x++}}}return{setup:o,setupView:c,state:n}}function Zu(i){let e=new y_(i),t=[],n=[];function s(u){l.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function a(u){n.push(u)}function o(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function v_(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Zu(i),e.set(s,[o])):r>=a.length?(o=new Zu(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Ol=class extends Ji{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=up,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Hl=class extends Ji{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},M_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,E_=`uniform sampler2D shadow_pass;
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
}`;function T_(i,e,t){let n=new $r,s=new Ae,r=new Ae,a=new Ot,o=new Ol({depthPacking:dp}),c=new Hl,l={},u=t.maxTextureSize,d={[Zi]:hn,[hn]:Zi,[ct]:ct},h=new Ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ae},radius:{value:4}},vertexShader:M_,fragmentShader:E_}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let g=new Yt;g.setAttribute("position",new en(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new I(g,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ad;let m=this.type;this.render=function(w,C,P){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;let W=i.getRenderTarget(),y=i.getActiveCubeFace(),M=i.getActiveMipmapLevel(),U=i.state;U.setBlending(qi),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let N=m!==Ti&&this.type===Ti,G=m===Ti&&this.type!==Ti;for(let j=0,B=w.length;j<B;j++){let ae=w[j],F=ae.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",ae,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let ye=F.getFrameExtents();if(s.multiply(ye),r.copy(F.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ye.x),s.x=r.x*ye.x,F.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ye.y),s.y=r.y*ye.y,F.mapSize.y=r.y)),F.map===null||N===!0||G===!0){let we=this.type!==Ti?{minFilter:En,magFilter:En}:{};F.map!==null&&F.map.dispose(),F.map=new Ai(s.x,s.y,we),F.map.texture.name=ae.name+".shadowMap",F.camera.updateProjectionMatrix()}i.setRenderTarget(F.map),i.clear();let _e=F.getViewportCount();for(let we=0;we<_e;we++){let Be=F.getViewport(we);a.set(r.x*Be.x,r.y*Be.y,r.x*Be.z,r.y*Be.w),U.viewport(a),F.updateMatrices(ae,we),n=F.getFrustum(),E(C,P,F.camera,ae,this.type)}F.isPointLightShadow!==!0&&this.type===Ti&&v(F,P),F.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(W,y,M)};function v(w,C){let P=e.update(x);h.defines.VSM_SAMPLES!==w.blurSamples&&(h.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Ai(s.x,s.y)),h.uniforms.shadow_pass.value=w.map.texture,h.uniforms.resolution.value=w.mapSize,h.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(C,null,P,h,x,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(C,null,P,f,x,null)}function _(w,C,P,W){let y=null,M=P.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(M!==void 0)y=M;else if(y=P.isPointLight===!0?c:o,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let U=y.uuid,N=C.uuid,G=l[U];G===void 0&&(G={},l[U]=G);let j=G[N];j===void 0&&(j=y.clone(),G[N]=j,C.addEventListener("dispose",A)),y=j}if(y.visible=C.visible,y.wireframe=C.wireframe,W===Ti?y.side=C.shadowSide!==null?C.shadowSide:C.side:y.side=C.shadowSide!==null?C.shadowSide:d[C.side],y.alphaMap=C.alphaMap,y.alphaTest=C.alphaTest,y.map=C.map,y.clipShadows=C.clipShadows,y.clippingPlanes=C.clippingPlanes,y.clipIntersection=C.clipIntersection,y.displacementMap=C.displacementMap,y.displacementScale=C.displacementScale,y.displacementBias=C.displacementBias,y.wireframeLinewidth=C.wireframeLinewidth,y.linewidth=C.linewidth,P.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let U=i.properties.get(y);U.light=P}return y}function E(w,C,P,W,y){if(w.visible===!1)return;if(w.layers.test(C.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&y===Ti)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,w.matrixWorld);let N=e.update(w),G=w.material;if(Array.isArray(G)){let j=N.groups;for(let B=0,ae=j.length;B<ae;B++){let F=j[B],ye=G[F.materialIndex];if(ye&&ye.visible){let _e=_(w,ye,W,y);w.onBeforeShadow(i,w,C,P,N,_e,F),i.renderBufferDirect(P,null,N,_e,w,F),w.onAfterShadow(i,w,C,P,N,_e,F)}}}else if(G.visible){let j=_(w,G,W,y);w.onBeforeShadow(i,w,C,P,N,j,null),i.renderBufferDirect(P,null,N,j,w,null),w.onAfterShadow(i,w,C,P,N,j,null)}}let U=w.children;for(let N=0,G=U.length;N<G;N++)E(U[N],C,P,W,y)}function A(w){w.target.removeEventListener("dispose",A);for(let P in l){let W=l[P],y=w.target.uuid;y in W&&(W[y].dispose(),delete W[y])}}}var b_={[Vc]:Gc,[Wc]:Yc,[Xc]:Zc,[lr]:qc,[Gc]:Vc,[Yc]:Wc,[Zc]:Xc,[qc]:lr};function S_(i){function e(){let H=!1,K=new Ot,O=null,q=new Ot(0,0,0,0);return{setMask:function($){O!==$&&!H&&(i.colorMask($,$,$,$),O=$)},setLocked:function($){H=$},setClear:function($,se,be,We,De){De===!0&&($*=We,se*=We,be*=We),K.set($,se,be,We),q.equals(K)===!1&&(i.clearColor($,se,be,We),q.copy(K))},reset:function(){H=!1,O=null,q.set(-1,0,0,0)}}}function t(){let H=!1,K=!1,O=null,q=null,$=null;return{setReversed:function(se){K=se},setTest:function(se){se?ve(i.DEPTH_TEST):me(i.DEPTH_TEST)},setMask:function(se){O!==se&&!H&&(i.depthMask(se),O=se)},setFunc:function(se){if(K&&(se=b_[se]),q!==se){switch(se){case Vc:i.depthFunc(i.NEVER);break;case Gc:i.depthFunc(i.ALWAYS);break;case Wc:i.depthFunc(i.LESS);break;case lr:i.depthFunc(i.LEQUAL);break;case Xc:i.depthFunc(i.EQUAL);break;case qc:i.depthFunc(i.GEQUAL);break;case Yc:i.depthFunc(i.GREATER);break;case Zc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}q=se}},setLocked:function(se){H=se},setClear:function(se){$!==se&&(i.clearDepth(se),$=se)},reset:function(){H=!1,O=null,q=null,$=null}}}function n(){let H=!1,K=null,O=null,q=null,$=null,se=null,be=null,We=null,De=null;return{setTest:function(Ne){H||(Ne?ve(i.STENCIL_TEST):me(i.STENCIL_TEST))},setMask:function(Ne){K!==Ne&&!H&&(i.stencilMask(Ne),K=Ne)},setFunc:function(Ne,Ve,Je){(O!==Ne||q!==Ve||$!==Je)&&(i.stencilFunc(Ne,Ve,Je),O=Ne,q=Ve,$=Je)},setOp:function(Ne,Ve,Je){(se!==Ne||be!==Ve||We!==Je)&&(i.stencilOp(Ne,Ve,Je),se=Ne,be=Ve,We=Je)},setLocked:function(Ne){H=Ne},setClear:function(Ne){De!==Ne&&(i.clearStencil(Ne),De=Ne)},reset:function(){H=!1,K=null,O=null,q=null,$=null,se=null,be=null,We=null,De=null}}}let s=new e,r=new t,a=new n,o=new WeakMap,c=new WeakMap,l={},u={},d=new WeakMap,h=[],f=null,g=!1,x=null,p=null,m=null,v=null,_=null,E=null,A=null,w=new $e(0,0,0),C=0,P=!1,W=null,y=null,M=null,U=null,N=null,G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,B=0,ae=i.getParameter(i.VERSION);ae.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(ae)[1]),j=B>=1):ae.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(ae)[1]),j=B>=2);let F=null,ye={},_e=i.getParameter(i.SCISSOR_BOX),we=i.getParameter(i.VIEWPORT),Be=new Ot().fromArray(_e),Ye=new Ot().fromArray(we);function oe(H,K,O,q){let $=new Uint8Array(4),se=i.createTexture();i.bindTexture(H,se),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let be=0;be<O;be++)H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?i.texImage3D(K,0,i.RGBA,1,1,q,0,i.RGBA,i.UNSIGNED_BYTE,$):i.texImage2D(K+be,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,$);return se}let ue={};ue[i.TEXTURE_2D]=oe(i.TEXTURE_2D,i.TEXTURE_2D,1),ue[i.TEXTURE_CUBE_MAP]=oe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ue[i.TEXTURE_2D_ARRAY]=oe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ue[i.TEXTURE_3D]=oe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),a.setClear(0),ve(i.DEPTH_TEST),r.setFunc(lr),at(!1),it(tu),ve(i.CULL_FACE),V(qi);function ve(H){l[H]!==!0&&(i.enable(H),l[H]=!0)}function me(H){l[H]!==!1&&(i.disable(H),l[H]=!1)}function Te(H,K){return u[H]!==K?(i.bindFramebuffer(H,K),u[H]=K,H===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=K),H===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=K),!0):!1}function Se(H,K){let O=h,q=!1;if(H){O=d.get(K),O===void 0&&(O=[],d.set(K,O));let $=H.textures;if(O.length!==$.length||O[0]!==i.COLOR_ATTACHMENT0){for(let se=0,be=$.length;se<be;se++)O[se]=i.COLOR_ATTACHMENT0+se;O.length=$.length,q=!0}}else O[0]!==i.BACK&&(O[0]=i.BACK,q=!0);q&&i.drawBuffers(O)}function ke(H){return f!==H?(i.useProgram(H),f=H,!0):!1}let Ze={[_s]:i.FUNC_ADD,[Hf]:i.FUNC_SUBTRACT,[Ff]:i.FUNC_REVERSE_SUBTRACT};Ze[zf]=i.MIN,Ze[Vf]=i.MAX;let Qe={[Gf]:i.ZERO,[Wf]:i.ONE,[Xf]:i.SRC_COLOR,[Fc]:i.SRC_ALPHA,[$f]:i.SRC_ALPHA_SATURATE,[Kf]:i.DST_COLOR,[Yf]:i.DST_ALPHA,[qf]:i.ONE_MINUS_SRC_COLOR,[zc]:i.ONE_MINUS_SRC_ALPHA,[Jf]:i.ONE_MINUS_DST_COLOR,[Zf]:i.ONE_MINUS_DST_ALPHA,[Qf]:i.CONSTANT_COLOR,[jf]:i.ONE_MINUS_CONSTANT_COLOR,[ep]:i.CONSTANT_ALPHA,[tp]:i.ONE_MINUS_CONSTANT_ALPHA};function V(H,K,O,q,$,se,be,We,De,Ne){if(H===qi){g===!0&&(me(i.BLEND),g=!1);return}if(g===!1&&(ve(i.BLEND),g=!0),H!==Of){if(H!==x||Ne!==P){if((p!==_s||_!==_s)&&(i.blendEquation(i.FUNC_ADD),p=_s,_=_s),Ne)switch(H){case rr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ms:i.blendFunc(i.ONE,i.ONE);break;case nu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case iu:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case rr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ms:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case nu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case iu:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}m=null,v=null,E=null,A=null,w.set(0,0,0),C=0,x=H,P=Ne}return}$=$||K,se=se||O,be=be||q,(K!==p||$!==_)&&(i.blendEquationSeparate(Ze[K],Ze[$]),p=K,_=$),(O!==m||q!==v||se!==E||be!==A)&&(i.blendFuncSeparate(Qe[O],Qe[q],Qe[se],Qe[be]),m=O,v=q,E=se,A=be),(We.equals(w)===!1||De!==C)&&(i.blendColor(We.r,We.g,We.b,De),w.copy(We),C=De),x=H,P=!1}function Ht(H,K){H.side===ct?me(i.CULL_FACE):ve(i.CULL_FACE);let O=H.side===hn;K&&(O=!O),at(O),H.blending===rr&&H.transparent===!1?V(qi):V(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),r.setFunc(H.depthFunc),r.setTest(H.depthTest),r.setMask(H.depthWrite),s.setMask(H.colorWrite);let q=H.stencilWrite;a.setTest(q),q&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),mt(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?ve(i.SAMPLE_ALPHA_TO_COVERAGE):me(i.SAMPLE_ALPHA_TO_COVERAGE)}function at(H){W!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),W=H)}function it(H){H!==Bf?(ve(i.CULL_FACE),H!==y&&(H===tu?i.cullFace(i.BACK):H===kf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):me(i.CULL_FACE),y=H}function ze(H){H!==M&&(j&&i.lineWidth(H),M=H)}function mt(H,K,O){H?(ve(i.POLYGON_OFFSET_FILL),(U!==K||N!==O)&&(i.polygonOffset(K,O),U=K,N=O)):me(i.POLYGON_OFFSET_FILL)}function Ke(H){H?ve(i.SCISSOR_TEST):me(i.SCISSOR_TEST)}function L(H){H===void 0&&(H=i.TEXTURE0+G-1),F!==H&&(i.activeTexture(H),F=H)}function b(H,K,O){O===void 0&&(F===null?O=i.TEXTURE0+G-1:O=F);let q=ye[O];q===void 0&&(q={type:void 0,texture:void 0},ye[O]=q),(q.type!==H||q.texture!==K)&&(F!==O&&(i.activeTexture(O),F=O),i.bindTexture(H,K||ue[H]),q.type=H,q.texture=K)}function ee(){let H=ye[F];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function de(){try{i.compressedTexImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ge(){try{i.compressedTexImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function le(){try{i.texSubImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Le(){try{i.texSubImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function te(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function fe(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Me(){try{i.texStorage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function pe(){try{i.texStorage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function T(){try{i.texImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function X(){try{i.texImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Y(H){Be.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),Be.copy(H))}function z(H){Ye.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),Ye.copy(H))}function re(H,K){let O=c.get(K);O===void 0&&(O=new WeakMap,c.set(K,O));let q=O.get(H);q===void 0&&(q=i.getUniformBlockIndex(K,H.name),O.set(H,q))}function he(H,K){let q=c.get(K).get(H);o.get(K)!==q&&(i.uniformBlockBinding(K,q,H.__bindingPointIndex),o.set(K,q))}function Re(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),l={},F=null,ye={},u={},d=new WeakMap,h=[],f=null,g=!1,x=null,p=null,m=null,v=null,_=null,E=null,A=null,w=new $e(0,0,0),C=0,P=!1,W=null,y=null,M=null,U=null,N=null,Be.set(0,0,i.canvas.width,i.canvas.height),Ye.set(0,0,i.canvas.width,i.canvas.height),s.reset(),r.reset(),a.reset()}return{buffers:{color:s,depth:r,stencil:a},enable:ve,disable:me,bindFramebuffer:Te,drawBuffers:Se,useProgram:ke,setBlending:V,setMaterial:Ht,setFlipSided:at,setCullFace:it,setLineWidth:ze,setPolygonOffset:mt,setScissorTest:Ke,activeTexture:L,bindTexture:b,unbindTexture:ee,compressedTexImage2D:de,compressedTexImage3D:ge,texImage2D:T,texImage3D:X,updateUBOMapping:re,uniformBlockBinding:he,texStorage2D:Me,texStorage3D:pe,texSubImage2D:le,texSubImage3D:Le,compressedTexSubImage2D:te,compressedTexSubImage3D:fe,scissor:Y,viewport:z,reset:Re}}function Ku(i,e,t,n){let s=w_(n);switch(t){case dd:return i*e;case pd:return i*e;case md:return i*e*2;case gh:return i*e/s.components*s.byteLength;case xh:return i*e/s.components*s.byteLength;case gd:return i*e*2/s.components*s.byteLength;case _h:return i*e*2/s.components*s.byteLength;case fd:return i*e*3/s.components*s.byteLength;case jn:return i*e*4/s.components*s.byteLength;case yh:return i*e*4/s.components*s.byteLength;case Za:case Ka:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ja:case $a:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case jc:case tl:return Math.max(i,16)*Math.max(e,8)/4;case Qc:case el:return Math.max(i,8)*Math.max(e,8)/2;case nl:case il:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case sl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case rl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case al:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ol:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case cl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ll:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case hl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ul:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case dl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case fl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case pl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ml:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case gl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case xl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case _l:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Qa:case yl:case vl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case xd:case Ml:return Math.ceil(i/4)*Math.ceil(e/4)*8;case El:case Tl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function w_(i){switch(i){case wi:case ld:return{byteLength:1,components:1};case Kr:case hd:case sa:return{byteLength:2,components:1};case ph:case mh:return{byteLength:2,components:4};case Es:case fh:case ui:return{byteLength:4,components:1};case ud:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function A_(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ae,u=new WeakMap,d,h=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,b){return f?new OffscreenCanvas(L,b):ro("canvas")}function x(L,b,ee){let de=1,ge=Ke(L);if((ge.width>ee||ge.height>ee)&&(de=ee/Math.max(ge.width,ge.height)),de<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let le=Math.floor(de*ge.width),Le=Math.floor(de*ge.height);d===void 0&&(d=g(le,Le));let te=b?g(le,Le):d;return te.width=le,te.height=Le,te.getContext("2d").drawImage(L,0,0,le,Le),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ge.width+"x"+ge.height+") to ("+le+"x"+Le+")."),te}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ge.width+"x"+ge.height+")."),L;return L}function p(L){return L.generateMipmaps&&L.minFilter!==En&&L.minFilter!==$n}function m(L){i.generateMipmap(L)}function v(L,b,ee,de,ge=!1){if(L!==null){if(i[L]!==void 0)return i[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let le=b;if(b===i.RED&&(ee===i.FLOAT&&(le=i.R32F),ee===i.HALF_FLOAT&&(le=i.R16F),ee===i.UNSIGNED_BYTE&&(le=i.R8)),b===i.RED_INTEGER&&(ee===i.UNSIGNED_BYTE&&(le=i.R8UI),ee===i.UNSIGNED_SHORT&&(le=i.R16UI),ee===i.UNSIGNED_INT&&(le=i.R32UI),ee===i.BYTE&&(le=i.R8I),ee===i.SHORT&&(le=i.R16I),ee===i.INT&&(le=i.R32I)),b===i.RG&&(ee===i.FLOAT&&(le=i.RG32F),ee===i.HALF_FLOAT&&(le=i.RG16F),ee===i.UNSIGNED_BYTE&&(le=i.RG8)),b===i.RG_INTEGER&&(ee===i.UNSIGNED_BYTE&&(le=i.RG8UI),ee===i.UNSIGNED_SHORT&&(le=i.RG16UI),ee===i.UNSIGNED_INT&&(le=i.RG32UI),ee===i.BYTE&&(le=i.RG8I),ee===i.SHORT&&(le=i.RG16I),ee===i.INT&&(le=i.RG32I)),b===i.RGB_INTEGER&&(ee===i.UNSIGNED_BYTE&&(le=i.RGB8UI),ee===i.UNSIGNED_SHORT&&(le=i.RGB16UI),ee===i.UNSIGNED_INT&&(le=i.RGB32UI),ee===i.BYTE&&(le=i.RGB8I),ee===i.SHORT&&(le=i.RGB16I),ee===i.INT&&(le=i.RGB32I)),b===i.RGBA_INTEGER&&(ee===i.UNSIGNED_BYTE&&(le=i.RGBA8UI),ee===i.UNSIGNED_SHORT&&(le=i.RGBA16UI),ee===i.UNSIGNED_INT&&(le=i.RGBA32UI),ee===i.BYTE&&(le=i.RGBA8I),ee===i.SHORT&&(le=i.RGBA16I),ee===i.INT&&(le=i.RGBA32I)),b===i.RGB&&ee===i.UNSIGNED_INT_5_9_9_9_REV&&(le=i.RGB9_E5),b===i.RGBA){let Le=ge?to:yt.getTransfer(de);ee===i.FLOAT&&(le=i.RGBA32F),ee===i.HALF_FLOAT&&(le=i.RGBA16F),ee===i.UNSIGNED_BYTE&&(le=Le===Rt?i.SRGB8_ALPHA8:i.RGBA8),ee===i.UNSIGNED_SHORT_4_4_4_4&&(le=i.RGBA4),ee===i.UNSIGNED_SHORT_5_5_5_1&&(le=i.RGB5_A1)}return(le===i.R16F||le===i.R32F||le===i.RG16F||le===i.RG32F||le===i.RGBA16F||le===i.RGBA32F)&&e.get("EXT_color_buffer_float"),le}function _(L,b){let ee;return L?b===null||b===Es||b===dr?ee=i.DEPTH24_STENCIL8:b===ui?ee=i.DEPTH32F_STENCIL8:b===Kr&&(ee=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Es||b===dr?ee=i.DEPTH_COMPONENT24:b===ui?ee=i.DEPTH_COMPONENT32F:b===Kr&&(ee=i.DEPTH_COMPONENT16),ee}function E(L,b){return p(L)===!0||L.isFramebufferTexture&&L.minFilter!==En&&L.minFilter!==$n?Math.log2(Math.max(b.width,b.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?b.mipmaps.length:1}function A(L){let b=L.target;b.removeEventListener("dispose",A),C(b),b.isVideoTexture&&u.delete(b)}function w(L){let b=L.target;b.removeEventListener("dispose",w),W(b)}function C(L){let b=n.get(L);if(b.__webglInit===void 0)return;let ee=L.source,de=h.get(ee);if(de){let ge=de[b.__cacheKey];ge.usedTimes--,ge.usedTimes===0&&P(L),Object.keys(de).length===0&&h.delete(ee)}n.remove(L)}function P(L){let b=n.get(L);i.deleteTexture(b.__webglTexture);let ee=L.source,de=h.get(ee);delete de[b.__cacheKey],a.memory.textures--}function W(L){let b=n.get(L);if(L.depthTexture&&L.depthTexture.dispose(),L.isWebGLCubeRenderTarget)for(let de=0;de<6;de++){if(Array.isArray(b.__webglFramebuffer[de]))for(let ge=0;ge<b.__webglFramebuffer[de].length;ge++)i.deleteFramebuffer(b.__webglFramebuffer[de][ge]);else i.deleteFramebuffer(b.__webglFramebuffer[de]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[de])}else{if(Array.isArray(b.__webglFramebuffer))for(let de=0;de<b.__webglFramebuffer.length;de++)i.deleteFramebuffer(b.__webglFramebuffer[de]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let de=0;de<b.__webglColorRenderbuffer.length;de++)b.__webglColorRenderbuffer[de]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[de]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let ee=L.textures;for(let de=0,ge=ee.length;de<ge;de++){let le=n.get(ee[de]);le.__webglTexture&&(i.deleteTexture(le.__webglTexture),a.memory.textures--),n.remove(ee[de])}n.remove(L)}let y=0;function M(){y=0}function U(){let L=y;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),y+=1,L}function N(L){let b=[];return b.push(L.wrapS),b.push(L.wrapT),b.push(L.wrapR||0),b.push(L.magFilter),b.push(L.minFilter),b.push(L.anisotropy),b.push(L.internalFormat),b.push(L.format),b.push(L.type),b.push(L.generateMipmaps),b.push(L.premultiplyAlpha),b.push(L.flipY),b.push(L.unpackAlignment),b.push(L.colorSpace),b.join()}function G(L,b){let ee=n.get(L);if(L.isVideoTexture&&ze(L),L.isRenderTargetTexture===!1&&L.version>0&&ee.__version!==L.version){let de=L.image;if(de===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(de.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Ye(ee,L,b);return}}t.bindTexture(i.TEXTURE_2D,ee.__webglTexture,i.TEXTURE0+b)}function j(L,b){let ee=n.get(L);if(L.version>0&&ee.__version!==L.version){Ye(ee,L,b);return}t.bindTexture(i.TEXTURE_2D_ARRAY,ee.__webglTexture,i.TEXTURE0+b)}function B(L,b){let ee=n.get(L);if(L.version>0&&ee.__version!==L.version){Ye(ee,L,b);return}t.bindTexture(i.TEXTURE_3D,ee.__webglTexture,i.TEXTURE0+b)}function ae(L,b){let ee=n.get(L);if(L.version>0&&ee.__version!==L.version){oe(ee,L,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture,i.TEXTURE0+b)}let F={[ei]:i.REPEAT,[hi]:i.CLAMP_TO_EDGE,[$c]:i.MIRRORED_REPEAT},ye={[En]:i.NEAREST,[hp]:i.NEAREST_MIPMAP_NEAREST,[ya]:i.NEAREST_MIPMAP_LINEAR,[$n]:i.LINEAR,[ac]:i.LINEAR_MIPMAP_NEAREST,[vs]:i.LINEAR_MIPMAP_LINEAR},_e={[pp]:i.NEVER,[vp]:i.ALWAYS,[mp]:i.LESS,[yd]:i.LEQUAL,[gp]:i.EQUAL,[yp]:i.GEQUAL,[xp]:i.GREATER,[_p]:i.NOTEQUAL};function we(L,b){if(b.type===ui&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===$n||b.magFilter===ac||b.magFilter===ya||b.magFilter===vs||b.minFilter===$n||b.minFilter===ac||b.minFilter===ya||b.minFilter===vs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,F[b.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,F[b.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,F[b.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,ye[b.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,ye[b.minFilter]),b.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,_e[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===En||b.minFilter!==ya&&b.minFilter!==vs||b.type===ui&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let ee=e.get("EXT_texture_filter_anisotropic");i.texParameterf(L,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Be(L,b){let ee=!1;L.__webglInit===void 0&&(L.__webglInit=!0,b.addEventListener("dispose",A));let de=b.source,ge=h.get(de);ge===void 0&&(ge={},h.set(de,ge));let le=N(b);if(le!==L.__cacheKey){ge[le]===void 0&&(ge[le]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,ee=!0),ge[le].usedTimes++;let Le=ge[L.__cacheKey];Le!==void 0&&(ge[L.__cacheKey].usedTimes--,Le.usedTimes===0&&P(b)),L.__cacheKey=le,L.__webglTexture=ge[le].texture}return ee}function Ye(L,b,ee){let de=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(de=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(de=i.TEXTURE_3D);let ge=Be(L,b),le=b.source;t.bindTexture(de,L.__webglTexture,i.TEXTURE0+ee);let Le=n.get(le);if(le.version!==Le.__version||ge===!0){t.activeTexture(i.TEXTURE0+ee);let te=yt.getPrimaries(yt.workingColorSpace),fe=b.colorSpace===Wi?null:yt.getPrimaries(b.colorSpace),Me=b.colorSpace===Wi||te===fe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me);let pe=x(b.image,!1,s.maxTextureSize);pe=mt(b,pe);let T=r.convert(b.format,b.colorSpace),X=r.convert(b.type),Y=v(b.internalFormat,T,X,b.colorSpace,b.isVideoTexture);we(de,b);let z,re=b.mipmaps,he=b.isVideoTexture!==!0,Re=Le.__version===void 0||ge===!0,H=le.dataReady,K=E(b,pe);if(b.isDepthTexture)Y=_(b.format===fr,b.type),Re&&(he?t.texStorage2D(i.TEXTURE_2D,1,Y,pe.width,pe.height):t.texImage2D(i.TEXTURE_2D,0,Y,pe.width,pe.height,0,T,X,null));else if(b.isDataTexture)if(re.length>0){he&&Re&&t.texStorage2D(i.TEXTURE_2D,K,Y,re[0].width,re[0].height);for(let O=0,q=re.length;O<q;O++)z=re[O],he?H&&t.texSubImage2D(i.TEXTURE_2D,O,0,0,z.width,z.height,T,X,z.data):t.texImage2D(i.TEXTURE_2D,O,Y,z.width,z.height,0,T,X,z.data);b.generateMipmaps=!1}else he?(Re&&t.texStorage2D(i.TEXTURE_2D,K,Y,pe.width,pe.height),H&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,pe.width,pe.height,T,X,pe.data)):t.texImage2D(i.TEXTURE_2D,0,Y,pe.width,pe.height,0,T,X,pe.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){he&&Re&&t.texStorage3D(i.TEXTURE_2D_ARRAY,K,Y,re[0].width,re[0].height,pe.depth);for(let O=0,q=re.length;O<q;O++)if(z=re[O],b.format!==jn)if(T!==null)if(he){if(H)if(b.layerUpdates.size>0){let $=Ku(z.width,z.height,b.format,b.type);for(let se of b.layerUpdates){let be=z.data.subarray(se*$/z.data.BYTES_PER_ELEMENT,(se+1)*$/z.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,O,0,0,se,z.width,z.height,1,T,be,0,0)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,O,0,0,0,z.width,z.height,pe.depth,T,z.data,0,0)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,O,Y,z.width,z.height,pe.depth,0,z.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else he?H&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,O,0,0,0,z.width,z.height,pe.depth,T,X,z.data):t.texImage3D(i.TEXTURE_2D_ARRAY,O,Y,z.width,z.height,pe.depth,0,T,X,z.data)}else{he&&Re&&t.texStorage2D(i.TEXTURE_2D,K,Y,re[0].width,re[0].height);for(let O=0,q=re.length;O<q;O++)z=re[O],b.format!==jn?T!==null?he?H&&t.compressedTexSubImage2D(i.TEXTURE_2D,O,0,0,z.width,z.height,T,z.data):t.compressedTexImage2D(i.TEXTURE_2D,O,Y,z.width,z.height,0,z.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):he?H&&t.texSubImage2D(i.TEXTURE_2D,O,0,0,z.width,z.height,T,X,z.data):t.texImage2D(i.TEXTURE_2D,O,Y,z.width,z.height,0,T,X,z.data)}else if(b.isDataArrayTexture)if(he){if(Re&&t.texStorage3D(i.TEXTURE_2D_ARRAY,K,Y,pe.width,pe.height,pe.depth),H)if(b.layerUpdates.size>0){let O=Ku(pe.width,pe.height,b.format,b.type);for(let q of b.layerUpdates){let $=pe.data.subarray(q*O/pe.data.BYTES_PER_ELEMENT,(q+1)*O/pe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,q,pe.width,pe.height,1,T,X,$)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,pe.width,pe.height,pe.depth,T,X,pe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Y,pe.width,pe.height,pe.depth,0,T,X,pe.data);else if(b.isData3DTexture)he?(Re&&t.texStorage3D(i.TEXTURE_3D,K,Y,pe.width,pe.height,pe.depth),H&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,pe.width,pe.height,pe.depth,T,X,pe.data)):t.texImage3D(i.TEXTURE_3D,0,Y,pe.width,pe.height,pe.depth,0,T,X,pe.data);else if(b.isFramebufferTexture){if(Re)if(he)t.texStorage2D(i.TEXTURE_2D,K,Y,pe.width,pe.height);else{let O=pe.width,q=pe.height;for(let $=0;$<K;$++)t.texImage2D(i.TEXTURE_2D,$,Y,O,q,0,T,X,null),O>>=1,q>>=1}}else if(re.length>0){if(he&&Re){let O=Ke(re[0]);t.texStorage2D(i.TEXTURE_2D,K,Y,O.width,O.height)}for(let O=0,q=re.length;O<q;O++)z=re[O],he?H&&t.texSubImage2D(i.TEXTURE_2D,O,0,0,T,X,z):t.texImage2D(i.TEXTURE_2D,O,Y,T,X,z);b.generateMipmaps=!1}else if(he){if(Re){let O=Ke(pe);t.texStorage2D(i.TEXTURE_2D,K,Y,O.width,O.height)}H&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,T,X,pe)}else t.texImage2D(i.TEXTURE_2D,0,Y,T,X,pe);p(b)&&m(de),Le.__version=le.version,b.onUpdate&&b.onUpdate(b)}L.__version=b.version}function oe(L,b,ee){if(b.image.length!==6)return;let de=Be(L,b),ge=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+ee);let le=n.get(ge);if(ge.version!==le.__version||de===!0){t.activeTexture(i.TEXTURE0+ee);let Le=yt.getPrimaries(yt.workingColorSpace),te=b.colorSpace===Wi?null:yt.getPrimaries(b.colorSpace),fe=b.colorSpace===Wi||Le===te?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe);let Me=b.isCompressedTexture||b.image[0].isCompressedTexture,pe=b.image[0]&&b.image[0].isDataTexture,T=[];for(let q=0;q<6;q++)!Me&&!pe?T[q]=x(b.image[q],!0,s.maxCubemapSize):T[q]=pe?b.image[q].image:b.image[q],T[q]=mt(b,T[q]);let X=T[0],Y=r.convert(b.format,b.colorSpace),z=r.convert(b.type),re=v(b.internalFormat,Y,z,b.colorSpace),he=b.isVideoTexture!==!0,Re=le.__version===void 0||de===!0,H=ge.dataReady,K=E(b,X);we(i.TEXTURE_CUBE_MAP,b);let O;if(Me){he&&Re&&t.texStorage2D(i.TEXTURE_CUBE_MAP,K,re,X.width,X.height);for(let q=0;q<6;q++){O=T[q].mipmaps;for(let $=0;$<O.length;$++){let se=O[$];b.format!==jn?Y!==null?he?H&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,$,0,0,se.width,se.height,Y,se.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,$,re,se.width,se.height,0,se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):he?H&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,$,0,0,se.width,se.height,Y,z,se.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,$,re,se.width,se.height,0,Y,z,se.data)}}}else{if(O=b.mipmaps,he&&Re){O.length>0&&K++;let q=Ke(T[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,K,re,q.width,q.height)}for(let q=0;q<6;q++)if(pe){he?H&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,0,0,T[q].width,T[q].height,Y,z,T[q].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,re,T[q].width,T[q].height,0,Y,z,T[q].data);for(let $=0;$<O.length;$++){let be=O[$].image[q].image;he?H&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,$+1,0,0,be.width,be.height,Y,z,be.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,$+1,re,be.width,be.height,0,Y,z,be.data)}}else{he?H&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,0,0,Y,z,T[q]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,re,Y,z,T[q]);for(let $=0;$<O.length;$++){let se=O[$];he?H&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,$+1,0,0,Y,z,se.image[q]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,$+1,re,Y,z,se.image[q])}}}p(b)&&m(i.TEXTURE_CUBE_MAP),le.__version=ge.version,b.onUpdate&&b.onUpdate(b)}L.__version=b.version}function ue(L,b,ee,de,ge,le){let Le=r.convert(ee.format,ee.colorSpace),te=r.convert(ee.type),fe=v(ee.internalFormat,Le,te,ee.colorSpace);if(!n.get(b).__hasExternalTextures){let pe=Math.max(1,b.width>>le),T=Math.max(1,b.height>>le);ge===i.TEXTURE_3D||ge===i.TEXTURE_2D_ARRAY?t.texImage3D(ge,le,fe,pe,T,b.depth,0,Le,te,null):t.texImage2D(ge,le,fe,pe,T,0,Le,te,null)}t.bindFramebuffer(i.FRAMEBUFFER,L),it(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,de,ge,n.get(ee).__webglTexture,0,at(b)):(ge===i.TEXTURE_2D||ge>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ge<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,de,ge,n.get(ee).__webglTexture,le),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ve(L,b,ee){if(i.bindRenderbuffer(i.RENDERBUFFER,L),b.depthBuffer){let de=b.depthTexture,ge=de&&de.isDepthTexture?de.type:null,le=_(b.stencilBuffer,ge),Le=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,te=at(b);it(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,te,le,b.width,b.height):ee?i.renderbufferStorageMultisample(i.RENDERBUFFER,te,le,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,le,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Le,i.RENDERBUFFER,L)}else{let de=b.textures;for(let ge=0;ge<de.length;ge++){let le=de[ge],Le=r.convert(le.format,le.colorSpace),te=r.convert(le.type),fe=v(le.internalFormat,Le,te,le.colorSpace),Me=at(b);ee&&it(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Me,fe,b.width,b.height):it(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Me,fe,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,fe,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function me(L,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,L),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(b.depthTexture).__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),G(b.depthTexture,0);let de=n.get(b.depthTexture).__webglTexture,ge=at(b);if(b.depthTexture.format===ar)it(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,de,0,ge):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,de,0);else if(b.depthTexture.format===fr)it(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,de,0,ge):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,de,0);else throw new Error("Unknown depthTexture format")}function Te(L){let b=n.get(L),ee=L.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==L.depthTexture){let de=L.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),de){let ge=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,de.removeEventListener("dispose",ge)};de.addEventListener("dispose",ge),b.__depthDisposeCallback=ge}b.__boundDepthTexture=de}if(L.depthTexture&&!b.__autoAllocateDepthBuffer){if(ee)throw new Error("target.depthTexture not supported in Cube render targets");me(b.__webglFramebuffer,L)}else if(ee){b.__webglDepthbuffer=[];for(let de=0;de<6;de++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[de]),b.__webglDepthbuffer[de]===void 0)b.__webglDepthbuffer[de]=i.createRenderbuffer(),ve(b.__webglDepthbuffer[de],L,!1);else{let ge=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=b.__webglDepthbuffer[de];i.bindRenderbuffer(i.RENDERBUFFER,le),i.framebufferRenderbuffer(i.FRAMEBUFFER,ge,i.RENDERBUFFER,le)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),ve(b.__webglDepthbuffer,L,!1);else{let de=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ge),i.framebufferRenderbuffer(i.FRAMEBUFFER,de,i.RENDERBUFFER,ge)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Se(L,b,ee){let de=n.get(L);b!==void 0&&ue(de.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ee!==void 0&&Te(L)}function ke(L){let b=L.texture,ee=n.get(L),de=n.get(b);L.addEventListener("dispose",w);let ge=L.textures,le=L.isWebGLCubeRenderTarget===!0,Le=ge.length>1;if(Le||(de.__webglTexture===void 0&&(de.__webglTexture=i.createTexture()),de.__version=b.version,a.memory.textures++),le){ee.__webglFramebuffer=[];for(let te=0;te<6;te++)if(b.mipmaps&&b.mipmaps.length>0){ee.__webglFramebuffer[te]=[];for(let fe=0;fe<b.mipmaps.length;fe++)ee.__webglFramebuffer[te][fe]=i.createFramebuffer()}else ee.__webglFramebuffer[te]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){ee.__webglFramebuffer=[];for(let te=0;te<b.mipmaps.length;te++)ee.__webglFramebuffer[te]=i.createFramebuffer()}else ee.__webglFramebuffer=i.createFramebuffer();if(Le)for(let te=0,fe=ge.length;te<fe;te++){let Me=n.get(ge[te]);Me.__webglTexture===void 0&&(Me.__webglTexture=i.createTexture(),a.memory.textures++)}if(L.samples>0&&it(L)===!1){ee.__webglMultisampledFramebuffer=i.createFramebuffer(),ee.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,ee.__webglMultisampledFramebuffer);for(let te=0;te<ge.length;te++){let fe=ge[te];ee.__webglColorRenderbuffer[te]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ee.__webglColorRenderbuffer[te]);let Me=r.convert(fe.format,fe.colorSpace),pe=r.convert(fe.type),T=v(fe.internalFormat,Me,pe,fe.colorSpace,L.isXRRenderTarget===!0),X=at(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,X,T,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+te,i.RENDERBUFFER,ee.__webglColorRenderbuffer[te])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(ee.__webglDepthRenderbuffer=i.createRenderbuffer(),ve(ee.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(le){t.bindTexture(i.TEXTURE_CUBE_MAP,de.__webglTexture),we(i.TEXTURE_CUBE_MAP,b);for(let te=0;te<6;te++)if(b.mipmaps&&b.mipmaps.length>0)for(let fe=0;fe<b.mipmaps.length;fe++)ue(ee.__webglFramebuffer[te][fe],L,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+te,fe);else ue(ee.__webglFramebuffer[te],L,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0);p(b)&&m(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Le){for(let te=0,fe=ge.length;te<fe;te++){let Me=ge[te],pe=n.get(Me);t.bindTexture(i.TEXTURE_2D,pe.__webglTexture),we(i.TEXTURE_2D,Me),ue(ee.__webglFramebuffer,L,Me,i.COLOR_ATTACHMENT0+te,i.TEXTURE_2D,0),p(Me)&&m(i.TEXTURE_2D)}t.unbindTexture()}else{let te=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(te=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(te,de.__webglTexture),we(te,b),b.mipmaps&&b.mipmaps.length>0)for(let fe=0;fe<b.mipmaps.length;fe++)ue(ee.__webglFramebuffer[fe],L,b,i.COLOR_ATTACHMENT0,te,fe);else ue(ee.__webglFramebuffer,L,b,i.COLOR_ATTACHMENT0,te,0);p(b)&&m(te),t.unbindTexture()}L.depthBuffer&&Te(L)}function Ze(L){let b=L.textures;for(let ee=0,de=b.length;ee<de;ee++){let ge=b[ee];if(p(ge)){let le=L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,Le=n.get(ge).__webglTexture;t.bindTexture(le,Le),m(le),t.unbindTexture()}}}let Qe=[],V=[];function Ht(L){if(L.samples>0){if(it(L)===!1){let b=L.textures,ee=L.width,de=L.height,ge=i.COLOR_BUFFER_BIT,le=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Le=n.get(L),te=b.length>1;if(te)for(let fe=0;fe<b.length;fe++)t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Le.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let fe=0;fe<b.length;fe++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ge|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ge|=i.STENCIL_BUFFER_BIT)),te){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Le.__webglColorRenderbuffer[fe]);let Me=n.get(b[fe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Me,0)}i.blitFramebuffer(0,0,ee,de,0,0,ee,de,ge,i.NEAREST),c===!0&&(Qe.length=0,V.length=0,Qe.push(i.COLOR_ATTACHMENT0+fe),L.depthBuffer&&L.resolveDepthBuffer===!1&&(Qe.push(le),V.push(le),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,V)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Qe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),te)for(let fe=0;fe<b.length;fe++){t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,Le.__webglColorRenderbuffer[fe]);let Me=n.get(b[fe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,Me,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){let b=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function at(L){return Math.min(s.maxSamples,L.samples)}function it(L){let b=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function ze(L){let b=a.render.frame;u.get(L)!==b&&(u.set(L,b),L.update())}function mt(L,b){let ee=L.colorSpace,de=L.format,ge=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||ee!==Qi&&ee!==Wi&&(yt.getTransfer(ee)===Rt?(de!==jn||ge!==wi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ee)),b}function Ke(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=U,this.resetTextureUnits=M,this.setTexture2D=G,this.setTexture2DArray=j,this.setTexture3D=B,this.setTextureCube=ae,this.rebindTextures=Se,this.setupRenderTarget=ke,this.updateRenderTargetMipmap=Ze,this.updateMultisampleRenderTarget=Ht,this.setupDepthRenderbuffer=Te,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=it}function R_(i,e){function t(n,s=Wi){let r,a=yt.getTransfer(s);if(n===wi)return i.UNSIGNED_BYTE;if(n===ph)return i.UNSIGNED_SHORT_4_4_4_4;if(n===mh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ud)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ld)return i.BYTE;if(n===hd)return i.SHORT;if(n===Kr)return i.UNSIGNED_SHORT;if(n===fh)return i.INT;if(n===Es)return i.UNSIGNED_INT;if(n===ui)return i.FLOAT;if(n===sa)return i.HALF_FLOAT;if(n===dd)return i.ALPHA;if(n===fd)return i.RGB;if(n===jn)return i.RGBA;if(n===pd)return i.LUMINANCE;if(n===md)return i.LUMINANCE_ALPHA;if(n===ar)return i.DEPTH_COMPONENT;if(n===fr)return i.DEPTH_STENCIL;if(n===gh)return i.RED;if(n===xh)return i.RED_INTEGER;if(n===gd)return i.RG;if(n===_h)return i.RG_INTEGER;if(n===yh)return i.RGBA_INTEGER;if(n===Za||n===Ka||n===Ja||n===$a)if(a===Rt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Za)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===$a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Za)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ka)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ja)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===$a)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Qc||n===jc||n===el||n===tl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Qc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===jc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===el)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===tl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===nl||n===il||n===sl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===nl||n===il)return a===Rt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===sl)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===rl||n===al||n===ol||n===cl||n===ll||n===hl||n===ul||n===dl||n===fl||n===pl||n===ml||n===gl||n===xl||n===_l)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===rl)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===al)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ol)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===cl)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ll)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===hl)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ul)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===dl)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===fl)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===pl)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ml)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===gl)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===xl)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===_l)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Qa||n===yl||n===vl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Qa)return a===Rt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===yl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===vl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===xd||n===Ml||n===El||n===Tl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Qa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ml)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===El)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Tl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===dr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Fl=class extends mn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},qe=class extends Ct{constructor(){super(),this.isGroup=!0,this.type="Group"}},C_={type:"move"},Xr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let x of e.hand.values()){let p=t.getJointPose(x,n),m=this._getHandJoint(l,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,g=.005;l.inputState.pinching&&h>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(C_)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new qe;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},P_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,I_=`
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

}`,zl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new Tn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ln({vertexShader:P_,fragmentShader:I_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new I(new st(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Vl=class extends Ki{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,d=null,h=null,f=null,g=null,x=new zl,p=t.getContextAttributes(),m=null,v=null,_=[],E=[],A=new Ae,w=null,C=new mn;C.layers.enable(1),C.viewport=new Ot;let P=new mn;P.layers.enable(2),P.viewport=new Ot;let W=[C,P],y=new Fl;y.layers.enable(1),y.layers.enable(2);let M=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(oe){let ue=_[oe];return ue===void 0&&(ue=new Xr,_[oe]=ue),ue.getTargetRaySpace()},this.getControllerGrip=function(oe){let ue=_[oe];return ue===void 0&&(ue=new Xr,_[oe]=ue),ue.getGripSpace()},this.getHand=function(oe){let ue=_[oe];return ue===void 0&&(ue=new Xr,_[oe]=ue),ue.getHandSpace()};function N(oe){let ue=E.indexOf(oe.inputSource);if(ue===-1)return;let ve=_[ue];ve!==void 0&&(ve.update(oe.inputSource,oe.frame,l||a),ve.dispatchEvent({type:oe.type,data:oe.inputSource}))}function G(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",j);for(let oe=0;oe<_.length;oe++){let ue=E[oe];ue!==null&&(E[oe]=null,_[oe].disconnect(ue))}M=null,U=null,x.reset(),e.setRenderTarget(m),f=null,h=null,d=null,s=null,v=null,Ye.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(oe){r=oe,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(oe){o=oe,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(oe){l=oe},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(oe){if(s=oe,s!==null){if(m=e.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",G),s.addEventListener("inputsourceschange",j),p.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(A),s.renderState.layers===void 0){let ue={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ue),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new Ai(f.framebufferWidth,f.framebufferHeight,{format:jn,type:wi,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}else{let ue=null,ve=null,me=null;p.depth&&(me=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ue=p.stencil?fr:ar,ve=p.stencil?dr:Es);let Te={colorFormat:t.RGBA8,depthFormat:me,scaleFactor:r};d=new XRWebGLBinding(s,t),h=d.createProjectionLayer(Te),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),v=new Ai(h.textureWidth,h.textureHeight,{format:jn,type:wi,depthTexture:new go(h.textureWidth,h.textureHeight,ve,void 0,void 0,void 0,void 0,void 0,void 0,ue),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Ye.setContext(s),Ye.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function j(oe){for(let ue=0;ue<oe.removed.length;ue++){let ve=oe.removed[ue],me=E.indexOf(ve);me>=0&&(E[me]=null,_[me].disconnect(ve))}for(let ue=0;ue<oe.added.length;ue++){let ve=oe.added[ue],me=E.indexOf(ve);if(me===-1){for(let Se=0;Se<_.length;Se++)if(Se>=E.length){E.push(ve),me=Se;break}else if(E[Se]===null){E[Se]=ve,me=Se;break}if(me===-1)break}let Te=_[me];Te&&Te.connect(ve)}}let B=new k,ae=new k;function F(oe,ue,ve){B.setFromMatrixPosition(ue.matrixWorld),ae.setFromMatrixPosition(ve.matrixWorld);let me=B.distanceTo(ae),Te=ue.projectionMatrix.elements,Se=ve.projectionMatrix.elements,ke=Te[14]/(Te[10]-1),Ze=Te[14]/(Te[10]+1),Qe=(Te[9]+1)/Te[5],V=(Te[9]-1)/Te[5],Ht=(Te[8]-1)/Te[0],at=(Se[8]+1)/Se[0],it=ke*Ht,ze=ke*at,mt=me/(-Ht+at),Ke=mt*-Ht;if(ue.matrixWorld.decompose(oe.position,oe.quaternion,oe.scale),oe.translateX(Ke),oe.translateZ(mt),oe.matrixWorld.compose(oe.position,oe.quaternion,oe.scale),oe.matrixWorldInverse.copy(oe.matrixWorld).invert(),Te[10]===-1)oe.projectionMatrix.copy(ue.projectionMatrix),oe.projectionMatrixInverse.copy(ue.projectionMatrixInverse);else{let L=ke+mt,b=Ze+mt,ee=it-Ke,de=ze+(me-Ke),ge=Qe*Ze/b*L,le=V*Ze/b*L;oe.projectionMatrix.makePerspective(ee,de,ge,le,L,b),oe.projectionMatrixInverse.copy(oe.projectionMatrix).invert()}}function ye(oe,ue){ue===null?oe.matrixWorld.copy(oe.matrix):oe.matrixWorld.multiplyMatrices(ue.matrixWorld,oe.matrix),oe.matrixWorldInverse.copy(oe.matrixWorld).invert()}this.updateCamera=function(oe){if(s===null)return;let ue=oe.near,ve=oe.far;x.texture!==null&&(x.depthNear>0&&(ue=x.depthNear),x.depthFar>0&&(ve=x.depthFar)),y.near=P.near=C.near=ue,y.far=P.far=C.far=ve,(M!==y.near||U!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),M=y.near,U=y.far);let me=oe.parent,Te=y.cameras;ye(y,me);for(let Se=0;Se<Te.length;Se++)ye(Te[Se],me);Te.length===2?F(y,C,P):y.projectionMatrix.copy(C.projectionMatrix),_e(oe,y,me)};function _e(oe,ue,ve){ve===null?oe.matrix.copy(ue.matrixWorld):(oe.matrix.copy(ve.matrixWorld),oe.matrix.invert(),oe.matrix.multiply(ue.matrixWorld)),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.updateMatrixWorld(!0),oe.projectionMatrix.copy(ue.projectionMatrix),oe.projectionMatrixInverse.copy(ue.projectionMatrixInverse),oe.isPerspectiveCamera&&(oe.fov=Jr*2*Math.atan(1/oe.projectionMatrix.elements[5]),oe.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(h===null&&f===null))return c},this.setFoveation=function(oe){c=oe,h!==null&&(h.fixedFoveation=oe),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=oe)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(y)};let we=null;function Be(oe,ue){if(u=ue.getViewerPose(l||a),g=ue,u!==null){let ve=u.views;f!==null&&(e.setRenderTargetFramebuffer(v,f.framebuffer),e.setRenderTarget(v));let me=!1;ve.length!==y.cameras.length&&(y.cameras.length=0,me=!0);for(let Se=0;Se<ve.length;Se++){let ke=ve[Se],Ze=null;if(f!==null)Ze=f.getViewport(ke);else{let V=d.getViewSubImage(h,ke);Ze=V.viewport,Se===0&&(e.setRenderTargetTextures(v,V.colorTexture,h.ignoreDepthValues?void 0:V.depthStencilTexture),e.setRenderTarget(v))}let Qe=W[Se];Qe===void 0&&(Qe=new mn,Qe.layers.enable(Se),Qe.viewport=new Ot,W[Se]=Qe),Qe.matrix.fromArray(ke.transform.matrix),Qe.matrix.decompose(Qe.position,Qe.quaternion,Qe.scale),Qe.projectionMatrix.fromArray(ke.projectionMatrix),Qe.projectionMatrixInverse.copy(Qe.projectionMatrix).invert(),Qe.viewport.set(Ze.x,Ze.y,Ze.width,Ze.height),Se===0&&(y.matrix.copy(Qe.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),me===!0&&y.cameras.push(Qe)}let Te=s.enabledFeatures;if(Te&&Te.includes("depth-sensing")){let Se=d.getDepthInformation(ve[0]);Se&&Se.isValid&&Se.texture&&x.init(e,Se,s.renderState)}}for(let ve=0;ve<_.length;ve++){let me=E[ve],Te=_[ve];me!==null&&Te!==void 0&&Te.update(me,ue,l||a)}we&&we(oe,ue),ue.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ue}),g=null}let Ye=new Td;Ye.setAnimationLoop(Be),this.setAnimationLoop=function(oe){we=oe},this.dispose=function(){}}},gs=new zn,L_=new vt;function D_(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Ed(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,v,_,E){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),d(p,m)):m.isMeshPhongMaterial?(r(p,m),u(p,m)):m.isMeshStandardMaterial?(r(p,m),h(p,m),m.isMeshPhysicalMaterial&&f(p,m,E)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),x(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?c(p,m,v,_):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===hn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===hn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let v=e.get(m),_=v.envMap,E=v.envMapRotation;_&&(p.envMap.value=_,gs.copy(E),gs.x*=-1,gs.y*=-1,gs.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(gs.y*=-1,gs.z*=-1),p.envMapRotation.value.setFromMatrix4(L_.makeRotationFromEuler(gs)),p.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,v,_){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*v,p.scale.value=_*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function d(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function h(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,v){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===hn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){let v=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function N_(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,_){let E=_.program;n.uniformBlockBinding(v,E)}function l(v,_){let E=s[v.id];E===void 0&&(g(v),E=u(v),s[v.id]=E,v.addEventListener("dispose",p));let A=_.program;n.updateUBOMapping(v,A);let w=e.render.frame;r[v.id]!==w&&(h(v),r[v.id]=w)}function u(v){let _=d();v.__bindingPointIndex=_;let E=i.createBuffer(),A=v.__size,w=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,A,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,E),E}function d(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(v){let _=s[v.id],E=v.uniforms,A=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let w=0,C=E.length;w<C;w++){let P=Array.isArray(E[w])?E[w]:[E[w]];for(let W=0,y=P.length;W<y;W++){let M=P[W];if(f(M,w,W,A)===!0){let U=M.__offset,N=Array.isArray(M.value)?M.value:[M.value],G=0;for(let j=0;j<N.length;j++){let B=N[j],ae=x(B);typeof B=="number"||typeof B=="boolean"?(M.__data[0]=B,i.bufferSubData(i.UNIFORM_BUFFER,U+G,M.__data)):B.isMatrix3?(M.__data[0]=B.elements[0],M.__data[1]=B.elements[1],M.__data[2]=B.elements[2],M.__data[3]=0,M.__data[4]=B.elements[3],M.__data[5]=B.elements[4],M.__data[6]=B.elements[5],M.__data[7]=0,M.__data[8]=B.elements[6],M.__data[9]=B.elements[7],M.__data[10]=B.elements[8],M.__data[11]=0):(B.toArray(M.__data,G),G+=ae.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,U,M.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(v,_,E,A){let w=v.value,C=_+"_"+E;if(A[C]===void 0)return typeof w=="number"||typeof w=="boolean"?A[C]=w:A[C]=w.clone(),!0;{let P=A[C];if(typeof w=="number"||typeof w=="boolean"){if(P!==w)return A[C]=w,!0}else if(P.equals(w)===!1)return P.copy(w),!0}return!1}function g(v){let _=v.uniforms,E=0,A=16;for(let C=0,P=_.length;C<P;C++){let W=Array.isArray(_[C])?_[C]:[_[C]];for(let y=0,M=W.length;y<M;y++){let U=W[y],N=Array.isArray(U.value)?U.value:[U.value];for(let G=0,j=N.length;G<j;G++){let B=N[G],ae=x(B),F=E%A,ye=F%ae.boundary,_e=F+ye;E+=ye,_e!==0&&A-_e<ae.storage&&(E+=A-_e),U.__data=new Float32Array(ae.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=E,E+=ae.storage}}}let w=E%A;return w>0&&(E+=A-w),v.__size=E,v.__cache={},this}function x(v){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=48,_.storage=48):v.isMatrix4?(_.boundary=64,_.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),_}function p(v){let _=v.target;_.removeEventListener("dispose",p);let E=a.indexOf(_.__bindingPointIndex);a.splice(E,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function m(){for(let v in s)i.deleteBuffer(s[v]);a=[],s={},r={}}return{bind:c,update:l,dispose:m}}var xo=class{constructor(e={}){let{canvas:t=kp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1}=e;this.isWebGLRenderer=!0;let h;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=n.getContextAttributes().alpha}else h=a;let f=new Uint32Array(4),g=new Int32Array(4),x=null,p=null,m=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ln,this.toneMapping=Yi,this.toneMappingExposure=1;let _=this,E=!1,A=0,w=0,C=null,P=-1,W=null,y=new Ot,M=new Ot,U=null,N=new $e(0),G=0,j=t.width,B=t.height,ae=1,F=null,ye=null,_e=new Ot(0,0,j,B),we=new Ot(0,0,j,B),Be=!1,Ye=new $r,oe=!1,ue=!1,ve=new vt,me=new vt,Te=new k,Se=new Ot,ke={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ze=!1;function Qe(){return C===null?ae:1}let V=n;function Ht(S,Z){return t.getContext(S,Z)}try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r169"),t.addEventListener("webglcontextlost",q,!1),t.addEventListener("webglcontextrestored",$,!1),t.addEventListener("webglcontextcreationerror",se,!1),V===null){let Z="webgl2";if(V=Ht(Z,S),V===null)throw Ht(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let at,it,ze,mt,Ke,L,b,ee,de,ge,le,Le,te,fe,Me,pe,T,X,Y,z,re,he,Re,H;function K(){at=new Jg(V),at.init(),he=new R_(V,at),it=new Wg(V,at,e,he),ze=new S_(V),it.reverseDepthBuffer&&ze.buffers.depth.setReversed(!0),mt=new jg(V),Ke=new d_,L=new A_(V,at,ze,Ke,it,he,mt),b=new qg(_),ee=new Kg(_),de=new a0(V),Re=new Vg(V,de),ge=new $g(V,de,mt,Re),le=new tx(V,ge,de,mt),Y=new ex(V,it,L),pe=new Xg(Ke),Le=new u_(_,b,ee,at,it,Re,pe),te=new D_(_,Ke),fe=new p_,Me=new v_(at),X=new zg(_,b,ee,ze,le,h,c),T=new T_(_,le,it),H=new N_(V,mt,it,ze),z=new Gg(V,at,mt),re=new Qg(V,at,mt),mt.programs=Le.programs,_.capabilities=it,_.extensions=at,_.properties=Ke,_.renderLists=fe,_.shadowMap=T,_.state=ze,_.info=mt}K();let O=new Vl(_,V);this.xr=O,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let S=at.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=at.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return ae},this.setPixelRatio=function(S){S!==void 0&&(ae=S,this.setSize(j,B,!1))},this.getSize=function(S){return S.set(j,B)},this.setSize=function(S,Z,ie=!0){if(O.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}j=S,B=Z,t.width=Math.floor(S*ae),t.height=Math.floor(Z*ae),ie===!0&&(t.style.width=S+"px",t.style.height=Z+"px"),this.setViewport(0,0,S,Z)},this.getDrawingBufferSize=function(S){return S.set(j*ae,B*ae).floor()},this.setDrawingBufferSize=function(S,Z,ie){j=S,B=Z,ae=ie,t.width=Math.floor(S*ie),t.height=Math.floor(Z*ie),this.setViewport(0,0,S,Z)},this.getCurrentViewport=function(S){return S.copy(y)},this.getViewport=function(S){return S.copy(_e)},this.setViewport=function(S,Z,ie,ne){S.isVector4?_e.set(S.x,S.y,S.z,S.w):_e.set(S,Z,ie,ne),ze.viewport(y.copy(_e).multiplyScalar(ae).round())},this.getScissor=function(S){return S.copy(we)},this.setScissor=function(S,Z,ie,ne){S.isVector4?we.set(S.x,S.y,S.z,S.w):we.set(S,Z,ie,ne),ze.scissor(M.copy(we).multiplyScalar(ae).round())},this.getScissorTest=function(){return Be},this.setScissorTest=function(S){ze.setScissorTest(Be=S)},this.setOpaqueSort=function(S){F=S},this.setTransparentSort=function(S){ye=S},this.getClearColor=function(S){return S.copy(X.getClearColor())},this.setClearColor=function(){X.setClearColor.apply(X,arguments)},this.getClearAlpha=function(){return X.getClearAlpha()},this.setClearAlpha=function(){X.setClearAlpha.apply(X,arguments)},this.clear=function(S=!0,Z=!0,ie=!0){let ne=0;if(S){let J=!1;if(C!==null){let Ee=C.texture.format;J=Ee===yh||Ee===_h||Ee===xh}if(J){let Ee=C.texture.type,Pe=Ee===wi||Ee===Es||Ee===Kr||Ee===dr||Ee===ph||Ee===mh,Oe=X.getClearColor(),Fe=X.getClearAlpha(),je=Oe.r,tt=Oe.g,Ge=Oe.b;Pe?(f[0]=je,f[1]=tt,f[2]=Ge,f[3]=Fe,V.clearBufferuiv(V.COLOR,0,f)):(g[0]=je,g[1]=tt,g[2]=Ge,g[3]=Fe,V.clearBufferiv(V.COLOR,0,g))}else ne|=V.COLOR_BUFFER_BIT}Z&&(ne|=V.DEPTH_BUFFER_BIT,V.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),ie&&(ne|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V.clear(ne)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",q,!1),t.removeEventListener("webglcontextrestored",$,!1),t.removeEventListener("webglcontextcreationerror",se,!1),fe.dispose(),Me.dispose(),Ke.dispose(),b.dispose(),ee.dispose(),le.dispose(),Re.dispose(),H.dispose(),Le.dispose(),O.dispose(),O.removeEventListener("sessionstart",Ut),O.removeEventListener("sessionend",dn),Xt.stop()};function q(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function $(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let S=mt.autoReset,Z=T.enabled,ie=T.autoUpdate,ne=T.needsUpdate,J=T.type;K(),mt.autoReset=S,T.enabled=Z,T.autoUpdate=ie,T.needsUpdate=ne,T.type=J}function se(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function be(S){let Z=S.target;Z.removeEventListener("dispose",be),We(Z)}function We(S){De(S),Ke.remove(S)}function De(S){let Z=Ke.get(S).programs;Z!==void 0&&(Z.forEach(function(ie){Le.releaseProgram(ie)}),S.isShaderMaterial&&Le.releaseShaderCache(S))}this.renderBufferDirect=function(S,Z,ie,ne,J,Ee){Z===null&&(Z=ke);let Pe=J.isMesh&&J.matrixWorld.determinant()<0,Oe=hs(S,Z,ie,ne,J);ze.setMaterial(ne,Pe);let Fe=ie.index,je=1;if(ne.wireframe===!0){if(Fe=ge.getWireframeAttribute(ie),Fe===void 0)return;je=2}let tt=ie.drawRange,Ge=ie.attributes.position,Mt=tt.start*je,At=(tt.start+tt.count)*je;Ee!==null&&(Mt=Math.max(Mt,Ee.start*je),At=Math.min(At,(Ee.start+Ee.count)*je)),Fe!==null?(Mt=Math.max(Mt,0),At=Math.min(At,Fe.count)):Ge!=null&&(Mt=Math.max(Mt,0),At=Math.min(At,Ge.count));let kt=At-Mt;if(kt<0||kt===1/0)return;Re.setup(J,ne,Oe,ie,Fe);let Rn,xt=z;if(Fe!==null&&(Rn=de.get(Fe),xt=re,xt.setIndex(Rn)),J.isMesh)ne.wireframe===!0?(ze.setLineWidth(ne.wireframeLinewidth*Qe()),xt.setMode(V.LINES)):xt.setMode(V.TRIANGLES);else if(J.isLine){let Xe=ne.linewidth;Xe===void 0&&(Xe=1),ze.setLineWidth(Xe*Qe()),J.isLineSegments?xt.setMode(V.LINES):J.isLineLoop?xt.setMode(V.LINE_LOOP):xt.setMode(V.LINE_STRIP)}else J.isPoints?xt.setMode(V.POINTS):J.isSprite&&xt.setMode(V.TRIANGLES);if(J.isBatchedMesh)if(J._multiDrawInstances!==null)xt.renderMultiDrawInstances(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount,J._multiDrawInstances);else if(at.get("WEBGL_multi_draw"))xt.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let Xe=J._multiDrawStarts,rn=J._multiDrawCounts,_t=J._multiDrawCount,Yn=Fe?de.get(Fe).bytesPerElement:1,ks=Ke.get(ne).currentProgram.getUniforms();for(let Cn=0;Cn<_t;Cn++)ks.setValue(V,"_gl_DrawID",Cn),xt.render(Xe[Cn]/Yn,rn[Cn])}else if(J.isInstancedMesh)xt.renderInstances(Mt,kt,J.count);else if(ie.isInstancedBufferGeometry){let Xe=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,rn=Math.min(ie.instanceCount,Xe);xt.renderInstances(Mt,kt,rn)}else xt.render(Mt,kt)};function Ne(S,Z,ie){S.transparent===!0&&S.side===ct&&S.forceSinglePass===!1?(S.side=hn,S.needsUpdate=!0,xi(S,Z,ie),S.side=Zi,S.needsUpdate=!0,xi(S,Z,ie),S.side=ct):xi(S,Z,ie)}this.compile=function(S,Z,ie=null){ie===null&&(ie=S),p=Me.get(ie),p.init(Z),v.push(p),ie.traverseVisible(function(J){J.isLight&&J.layers.test(Z.layers)&&(p.pushLight(J),J.castShadow&&p.pushShadow(J))}),S!==ie&&S.traverseVisible(function(J){J.isLight&&J.layers.test(Z.layers)&&(p.pushLight(J),J.castShadow&&p.pushShadow(J))}),p.setupLights();let ne=new Set;return S.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let Ee=J.material;if(Ee)if(Array.isArray(Ee))for(let Pe=0;Pe<Ee.length;Pe++){let Oe=Ee[Pe];Ne(Oe,ie,J),ne.add(Oe)}else Ne(Ee,ie,J),ne.add(Ee)}),v.pop(),p=null,ne},this.compileAsync=function(S,Z,ie=null){let ne=this.compile(S,Z,ie);return new Promise(J=>{function Ee(){if(ne.forEach(function(Pe){Ke.get(Pe).currentProgram.isReady()&&ne.delete(Pe)}),ne.size===0){J(S);return}setTimeout(Ee,10)}at.get("KHR_parallel_shader_compile")!==null?Ee():setTimeout(Ee,10)})};let Ve=null;function Je(S){Ve&&Ve(S)}function Ut(){Xt.stop()}function dn(){Xt.start()}let Xt=new Td;Xt.setAnimationLoop(Je),typeof self<"u"&&Xt.setContext(self),this.setAnimationLoop=function(S){Ve=S,O.setAnimationLoop(S),S===null?Xt.stop():Xt.start()},O.addEventListener("sessionstart",Ut),O.addEventListener("sessionend",dn),this.render=function(S,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),O.enabled===!0&&O.isPresenting===!0&&(O.cameraAutoUpdate===!0&&O.updateCamera(Z),Z=O.getCamera()),S.isScene===!0&&S.onBeforeRender(_,S,Z,C),p=Me.get(S,v.length),p.init(Z),v.push(p),me.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),Ye.setFromProjectionMatrix(me),ue=this.localClippingEnabled,oe=pe.init(this.clippingPlanes,ue),x=fe.get(S,m.length),x.init(),m.push(x),O.enabled===!0&&O.isPresenting===!0){let Ee=_.xr.getDepthSensingMesh();Ee!==null&&Mn(Ee,Z,-1/0,_.sortObjects)}Mn(S,Z,0,_.sortObjects),x.finish(),_.sortObjects===!0&&x.sort(F,ye),Ze=O.enabled===!1||O.isPresenting===!1||O.hasDepthSensing()===!1,Ze&&X.addToRenderList(x,S),this.info.render.frame++,oe===!0&&pe.beginShadows();let ie=p.state.shadowsArray;T.render(ie,S,Z),oe===!0&&pe.endShadows(),this.info.autoReset===!0&&this.info.reset();let ne=x.opaque,J=x.transmissive;if(p.setupLights(),Z.isArrayCamera){let Ee=Z.cameras;if(J.length>0)for(let Pe=0,Oe=Ee.length;Pe<Oe;Pe++){let Fe=Ee[Pe];sn(ne,J,S,Fe)}Ze&&X.render(S);for(let Pe=0,Oe=Ee.length;Pe<Oe;Pe++){let Fe=Ee[Pe];Bi(x,S,Fe,Fe.viewport)}}else J.length>0&&sn(ne,J,S,Z),Ze&&X.render(S),Bi(x,S,Z);C!==null&&(L.updateMultisampleRenderTarget(C),L.updateRenderTargetMipmap(C)),S.isScene===!0&&S.onAfterRender(_,S,Z),Re.resetDefaultState(),P=-1,W=null,v.pop(),v.length>0?(p=v[v.length-1],oe===!0&&pe.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,m.pop(),m.length>0?x=m[m.length-1]:x=null};function Mn(S,Z,ie,ne){if(S.visible===!1)return;if(S.layers.test(Z.layers)){if(S.isGroup)ie=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(Z);else if(S.isLight)p.pushLight(S),S.castShadow&&p.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||Ye.intersectsSprite(S)){ne&&Se.setFromMatrixPosition(S.matrixWorld).applyMatrix4(me);let Pe=le.update(S),Oe=S.material;Oe.visible&&x.push(S,Pe,Oe,ie,Se.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||Ye.intersectsObject(S))){let Pe=le.update(S),Oe=S.material;if(ne&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Se.copy(S.boundingSphere.center)):(Pe.boundingSphere===null&&Pe.computeBoundingSphere(),Se.copy(Pe.boundingSphere.center)),Se.applyMatrix4(S.matrixWorld).applyMatrix4(me)),Array.isArray(Oe)){let Fe=Pe.groups;for(let je=0,tt=Fe.length;je<tt;je++){let Ge=Fe[je],Mt=Oe[Ge.materialIndex];Mt&&Mt.visible&&x.push(S,Pe,Mt,ie,Se.z,Ge)}}else Oe.visible&&x.push(S,Pe,Oe,ie,Se.z,null)}}let Ee=S.children;for(let Pe=0,Oe=Ee.length;Pe<Oe;Pe++)Mn(Ee[Pe],Z,ie,ne)}function Bi(S,Z,ie,ne){let J=S.opaque,Ee=S.transmissive,Pe=S.transparent;p.setupLightsView(ie),oe===!0&&pe.setGlobalState(_.clippingPlanes,ie),ne&&ze.viewport(y.copy(ne)),J.length>0&&An(J,Z,ie),Ee.length>0&&An(Ee,Z,ie),Pe.length>0&&An(Pe,Z,ie),ze.buffers.depth.setTest(!0),ze.buffers.depth.setMask(!0),ze.buffers.color.setMask(!0),ze.setPolygonOffset(!1)}function sn(S,Z,ie,ne){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ne.id]===void 0&&(p.state.transmissionRenderTarget[ne.id]=new Ai(1,1,{generateMipmaps:!0,type:at.has("EXT_color_buffer_half_float")||at.has("EXT_color_buffer_float")?sa:wi,minFilter:vs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:yt.workingColorSpace}));let Ee=p.state.transmissionRenderTarget[ne.id],Pe=ne.viewport||y;Ee.setSize(Pe.z,Pe.w);let Oe=_.getRenderTarget();_.setRenderTarget(Ee),_.getClearColor(N),G=_.getClearAlpha(),G<1&&_.setClearColor(16777215,.5),_.clear(),Ze&&X.render(ie);let Fe=_.toneMapping;_.toneMapping=Yi;let je=ne.viewport;if(ne.viewport!==void 0&&(ne.viewport=void 0),p.setupLightsView(ne),oe===!0&&pe.setGlobalState(_.clippingPlanes,ne),An(S,ie,ne),L.updateMultisampleRenderTarget(Ee),L.updateRenderTargetMipmap(Ee),at.has("WEBGL_multisampled_render_to_texture")===!1){let tt=!1;for(let Ge=0,Mt=Z.length;Ge<Mt;Ge++){let At=Z[Ge],kt=At.object,Rn=At.geometry,xt=At.material,Xe=At.group;if(xt.side===ct&&kt.layers.test(ne.layers)){let rn=xt.side;xt.side=hn,xt.needsUpdate=!0,oi(kt,ie,ne,Rn,xt,Xe),xt.side=rn,xt.needsUpdate=!0,tt=!0}}tt===!0&&(L.updateMultisampleRenderTarget(Ee),L.updateRenderTargetMipmap(Ee))}_.setRenderTarget(Oe),_.setClearColor(N,G),je!==void 0&&(ne.viewport=je),_.toneMapping=Fe}function An(S,Z,ie){let ne=Z.isScene===!0?Z.overrideMaterial:null;for(let J=0,Ee=S.length;J<Ee;J++){let Pe=S[J],Oe=Pe.object,Fe=Pe.geometry,je=ne===null?Pe.material:ne,tt=Pe.group;Oe.layers.test(ie.layers)&&oi(Oe,Z,ie,Fe,je,tt)}}function oi(S,Z,ie,ne,J,Ee){S.onBeforeRender(_,Z,ie,ne,J,Ee),S.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),J.onBeforeRender(_,Z,ie,ne,S,Ee),J.transparent===!0&&J.side===ct&&J.forceSinglePass===!1?(J.side=hn,J.needsUpdate=!0,_.renderBufferDirect(ie,Z,ne,J,S,Ee),J.side=Zi,J.needsUpdate=!0,_.renderBufferDirect(ie,Z,ne,J,S,Ee),J.side=ct):_.renderBufferDirect(ie,Z,ne,J,S,Ee),S.onAfterRender(_,Z,ie,ne,J,Ee)}function xi(S,Z,ie){Z.isScene!==!0&&(Z=ke);let ne=Ke.get(S),J=p.state.lights,Ee=p.state.shadowsArray,Pe=J.state.version,Oe=Le.getParameters(S,J.state,Ee,Z,ie),Fe=Le.getProgramCacheKey(Oe),je=ne.programs;ne.environment=S.isMeshStandardMaterial?Z.environment:null,ne.fog=Z.fog,ne.envMap=(S.isMeshStandardMaterial?ee:b).get(S.envMap||ne.environment),ne.envMapRotation=ne.environment!==null&&S.envMap===null?Z.environmentRotation:S.envMapRotation,je===void 0&&(S.addEventListener("dispose",be),je=new Map,ne.programs=je);let tt=je.get(Fe);if(tt!==void 0){if(ne.currentProgram===tt&&ne.lightsStateVersion===Pe)return ci(S,Oe),tt}else Oe.uniforms=Le.getUniforms(S),S.onBeforeCompile(Oe,_),tt=Le.acquireProgram(Oe,Fe),je.set(Fe,tt),ne.uniforms=Oe.uniforms;let Ge=ne.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Ge.clippingPlanes=pe.uniform),ci(S,Oe),ne.needsLights=Bt(S),ne.lightsStateVersion=Pe,ne.needsLights&&(Ge.ambientLightColor.value=J.state.ambient,Ge.lightProbe.value=J.state.probe,Ge.directionalLights.value=J.state.directional,Ge.directionalLightShadows.value=J.state.directionalShadow,Ge.spotLights.value=J.state.spot,Ge.spotLightShadows.value=J.state.spotShadow,Ge.rectAreaLights.value=J.state.rectArea,Ge.ltc_1.value=J.state.rectAreaLTC1,Ge.ltc_2.value=J.state.rectAreaLTC2,Ge.pointLights.value=J.state.point,Ge.pointLightShadows.value=J.state.pointShadow,Ge.hemisphereLights.value=J.state.hemi,Ge.directionalShadowMap.value=J.state.directionalShadowMap,Ge.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Ge.spotShadowMap.value=J.state.spotShadowMap,Ge.spotLightMatrix.value=J.state.spotLightMatrix,Ge.spotLightMap.value=J.state.spotLightMap,Ge.pointShadowMap.value=J.state.pointShadowMap,Ge.pointShadowMatrix.value=J.state.pointShadowMatrix),ne.currentProgram=tt,ne.uniformsList=null,tt}function _a(S){if(S.uniformsList===null){let Z=S.currentProgram.getUniforms();S.uniformsList=cr.seqWithValue(Z.seq,S.uniforms)}return S.uniformsList}function ci(S,Z){let ie=Ke.get(S);ie.outputColorSpace=Z.outputColorSpace,ie.batching=Z.batching,ie.batchingColor=Z.batchingColor,ie.instancing=Z.instancing,ie.instancingColor=Z.instancingColor,ie.instancingMorph=Z.instancingMorph,ie.skinning=Z.skinning,ie.morphTargets=Z.morphTargets,ie.morphNormals=Z.morphNormals,ie.morphColors=Z.morphColors,ie.morphTargetsCount=Z.morphTargetsCount,ie.numClippingPlanes=Z.numClippingPlanes,ie.numIntersection=Z.numClipIntersection,ie.vertexAlphas=Z.vertexAlphas,ie.vertexTangents=Z.vertexTangents,ie.toneMapping=Z.toneMapping}function hs(S,Z,ie,ne,J){Z.isScene!==!0&&(Z=ke),L.resetTextureUnits();let Ee=Z.fog,Pe=ne.isMeshStandardMaterial?Z.environment:null,Oe=C===null?_.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Qi,Fe=(ne.isMeshStandardMaterial?ee:b).get(ne.envMap||Pe),je=ne.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,tt=!!ie.attributes.tangent&&(!!ne.normalMap||ne.anisotropy>0),Ge=!!ie.morphAttributes.position,Mt=!!ie.morphAttributes.normal,At=!!ie.morphAttributes.color,kt=Yi;ne.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(kt=_.toneMapping);let Rn=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,xt=Rn!==void 0?Rn.length:0,Xe=Ke.get(ne),rn=p.state.lights;if(oe===!0&&(ue===!0||S!==W)){let Hn=S===W&&ne.id===P;pe.setState(ne,S,Hn)}let _t=!1;ne.version===Xe.__version?(Xe.needsLights&&Xe.lightsStateVersion!==rn.state.version||Xe.outputColorSpace!==Oe||J.isBatchedMesh&&Xe.batching===!1||!J.isBatchedMesh&&Xe.batching===!0||J.isBatchedMesh&&Xe.batchingColor===!0&&J.colorTexture===null||J.isBatchedMesh&&Xe.batchingColor===!1&&J.colorTexture!==null||J.isInstancedMesh&&Xe.instancing===!1||!J.isInstancedMesh&&Xe.instancing===!0||J.isSkinnedMesh&&Xe.skinning===!1||!J.isSkinnedMesh&&Xe.skinning===!0||J.isInstancedMesh&&Xe.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Xe.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Xe.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Xe.instancingMorph===!1&&J.morphTexture!==null||Xe.envMap!==Fe||ne.fog===!0&&Xe.fog!==Ee||Xe.numClippingPlanes!==void 0&&(Xe.numClippingPlanes!==pe.numPlanes||Xe.numIntersection!==pe.numIntersection)||Xe.vertexAlphas!==je||Xe.vertexTangents!==tt||Xe.morphTargets!==Ge||Xe.morphNormals!==Mt||Xe.morphColors!==At||Xe.toneMapping!==kt||Xe.morphTargetsCount!==xt)&&(_t=!0):(_t=!0,Xe.__version=ne.version);let Yn=Xe.currentProgram;_t===!0&&(Yn=xi(ne,Z,J));let ks=!1,Cn=!1,ic=!1,Ft=Yn.getUniforms(),ki=Xe.uniforms;if(ze.useProgram(Yn.program)&&(ks=!0,Cn=!0,ic=!0),ne.id!==P&&(P=ne.id,Cn=!0),ks||W!==S){it.reverseDepthBuffer?(ve.copy(S.projectionMatrix),Hp(ve),Fp(ve),Ft.setValue(V,"projectionMatrix",ve)):Ft.setValue(V,"projectionMatrix",S.projectionMatrix),Ft.setValue(V,"viewMatrix",S.matrixWorldInverse);let Hn=Ft.map.cameraPosition;Hn!==void 0&&Hn.setValue(V,Te.setFromMatrixPosition(S.matrixWorld)),it.logarithmicDepthBuffer&&Ft.setValue(V,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(ne.isMeshPhongMaterial||ne.isMeshToonMaterial||ne.isMeshLambertMaterial||ne.isMeshBasicMaterial||ne.isMeshStandardMaterial||ne.isShaderMaterial)&&Ft.setValue(V,"isOrthographic",S.isOrthographicCamera===!0),W!==S&&(W=S,Cn=!0,ic=!0)}if(J.isSkinnedMesh){Ft.setOptional(V,J,"bindMatrix"),Ft.setOptional(V,J,"bindMatrixInverse");let Hn=J.skeleton;Hn&&(Hn.boneTexture===null&&Hn.computeBoneTexture(),Ft.setValue(V,"boneTexture",Hn.boneTexture,L))}J.isBatchedMesh&&(Ft.setOptional(V,J,"batchingTexture"),Ft.setValue(V,"batchingTexture",J._matricesTexture,L),Ft.setOptional(V,J,"batchingIdTexture"),Ft.setValue(V,"batchingIdTexture",J._indirectTexture,L),Ft.setOptional(V,J,"batchingColorTexture"),J._colorsTexture!==null&&Ft.setValue(V,"batchingColorTexture",J._colorsTexture,L));let sc=ie.morphAttributes;if((sc.position!==void 0||sc.normal!==void 0||sc.color!==void 0)&&Y.update(J,ie,Yn),(Cn||Xe.receiveShadow!==J.receiveShadow)&&(Xe.receiveShadow=J.receiveShadow,Ft.setValue(V,"receiveShadow",J.receiveShadow)),ne.isMeshGouraudMaterial&&ne.envMap!==null&&(ki.envMap.value=Fe,ki.flipEnvMap.value=Fe.isCubeTexture&&Fe.isRenderTargetTexture===!1?-1:1),ne.isMeshStandardMaterial&&ne.envMap===null&&Z.environment!==null&&(ki.envMapIntensity.value=Z.environmentIntensity),Cn&&(Ft.setValue(V,"toneMappingExposure",_.toneMappingExposure),Xe.needsLights&&qt(ki,ic),Ee&&ne.fog===!0&&te.refreshFogUniforms(ki,Ee),te.refreshMaterialUniforms(ki,ne,ae,B,p.state.transmissionRenderTarget[S.id]),cr.upload(V,_a(Xe),ki,L)),ne.isShaderMaterial&&ne.uniformsNeedUpdate===!0&&(cr.upload(V,_a(Xe),ki,L),ne.uniformsNeedUpdate=!1),ne.isSpriteMaterial&&Ft.setValue(V,"center",J.center),Ft.setValue(V,"modelViewMatrix",J.modelViewMatrix),Ft.setValue(V,"normalMatrix",J.normalMatrix),Ft.setValue(V,"modelMatrix",J.matrixWorld),ne.isShaderMaterial||ne.isRawShaderMaterial){let Hn=ne.uniformsGroups;for(let rc=0,Uf=Hn.length;rc<Uf;rc++){let eu=Hn[rc];H.update(eu,Yn),H.bind(eu,Yn)}}return Yn}function qt(S,Z){S.ambientLightColor.needsUpdate=Z,S.lightProbe.needsUpdate=Z,S.directionalLights.needsUpdate=Z,S.directionalLightShadows.needsUpdate=Z,S.pointLights.needsUpdate=Z,S.pointLightShadows.needsUpdate=Z,S.spotLights.needsUpdate=Z,S.spotLightShadows.needsUpdate=Z,S.rectAreaLights.needsUpdate=Z,S.hemisphereLights.needsUpdate=Z}function Bt(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(S,Z,ie){Ke.get(S.texture).__webglTexture=Z,Ke.get(S.depthTexture).__webglTexture=ie;let ne=Ke.get(S);ne.__hasExternalTextures=!0,ne.__autoAllocateDepthBuffer=ie===void 0,ne.__autoAllocateDepthBuffer||at.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ne.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,Z){let ie=Ke.get(S);ie.__webglFramebuffer=Z,ie.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(S,Z=0,ie=0){C=S,A=Z,w=ie;let ne=!0,J=null,Ee=!1,Pe=!1;if(S){let Fe=Ke.get(S);if(Fe.__useDefaultFramebuffer!==void 0)ze.bindFramebuffer(V.FRAMEBUFFER,null),ne=!1;else if(Fe.__webglFramebuffer===void 0)L.setupRenderTarget(S);else if(Fe.__hasExternalTextures)L.rebindTextures(S,Ke.get(S.texture).__webglTexture,Ke.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Ge=S.depthTexture;if(Fe.__boundDepthTexture!==Ge){if(Ge!==null&&Ke.has(Ge)&&(S.width!==Ge.image.width||S.height!==Ge.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(S)}}let je=S.texture;(je.isData3DTexture||je.isDataArrayTexture||je.isCompressedArrayTexture)&&(Pe=!0);let tt=Ke.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(tt[Z])?J=tt[Z][ie]:J=tt[Z],Ee=!0):S.samples>0&&L.useMultisampledRTT(S)===!1?J=Ke.get(S).__webglMultisampledFramebuffer:Array.isArray(tt)?J=tt[ie]:J=tt,y.copy(S.viewport),M.copy(S.scissor),U=S.scissorTest}else y.copy(_e).multiplyScalar(ae).floor(),M.copy(we).multiplyScalar(ae).floor(),U=Be;if(ze.bindFramebuffer(V.FRAMEBUFFER,J)&&ne&&ze.drawBuffers(S,J),ze.viewport(y),ze.scissor(M),ze.setScissorTest(U),Ee){let Fe=Ke.get(S.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Fe.__webglTexture,ie)}else if(Pe){let Fe=Ke.get(S.texture),je=Z||0;V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,Fe.__webglTexture,ie||0,je)}P=-1},this.readRenderTargetPixels=function(S,Z,ie,ne,J,Ee,Pe){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=Ke.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Pe!==void 0&&(Oe=Oe[Pe]),Oe){ze.bindFramebuffer(V.FRAMEBUFFER,Oe);try{let Fe=S.texture,je=Fe.format,tt=Fe.type;if(!it.textureFormatReadable(je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!it.textureTypeReadable(tt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=S.width-ne&&ie>=0&&ie<=S.height-J&&V.readPixels(Z,ie,ne,J,he.convert(je),he.convert(tt),Ee)}finally{let Fe=C!==null?Ke.get(C).__webglFramebuffer:null;ze.bindFramebuffer(V.FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(S,Z,ie,ne,J,Ee,Pe){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=Ke.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Pe!==void 0&&(Oe=Oe[Pe]),Oe){let Fe=S.texture,je=Fe.format,tt=Fe.type;if(!it.textureFormatReadable(je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!it.textureTypeReadable(tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Z>=0&&Z<=S.width-ne&&ie>=0&&ie<=S.height-J){ze.bindFramebuffer(V.FRAMEBUFFER,Oe);let Ge=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,Ge),V.bufferData(V.PIXEL_PACK_BUFFER,Ee.byteLength,V.STREAM_READ),V.readPixels(Z,ie,ne,J,he.convert(je),he.convert(tt),0);let Mt=C!==null?Ke.get(C).__webglFramebuffer:null;ze.bindFramebuffer(V.FRAMEBUFFER,Mt);let At=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await Op(V,At,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,Ge),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,Ee),V.deleteBuffer(Ge),V.deleteSync(At),Ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,Z=null,ie=0){S.isTexture!==!0&&(ja("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Z=arguments[0]||null,S=arguments[1]);let ne=Math.pow(2,-ie),J=Math.floor(S.image.width*ne),Ee=Math.floor(S.image.height*ne),Pe=Z!==null?Z.x:0,Oe=Z!==null?Z.y:0;L.setTexture2D(S,0),V.copyTexSubImage2D(V.TEXTURE_2D,ie,0,0,Pe,Oe,J,Ee),ze.unbindTexture()},this.copyTextureToTexture=function(S,Z,ie=null,ne=null,J=0){S.isTexture!==!0&&(ja("WebGLRenderer: copyTextureToTexture function signature has changed."),ne=arguments[0]||null,S=arguments[1],Z=arguments[2],J=arguments[3]||0,ie=null);let Ee,Pe,Oe,Fe,je,tt;ie!==null?(Ee=ie.max.x-ie.min.x,Pe=ie.max.y-ie.min.y,Oe=ie.min.x,Fe=ie.min.y):(Ee=S.image.width,Pe=S.image.height,Oe=0,Fe=0),ne!==null?(je=ne.x,tt=ne.y):(je=0,tt=0);let Ge=he.convert(Z.format),Mt=he.convert(Z.type);L.setTexture2D(Z,0),V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,Z.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,Z.unpackAlignment);let At=V.getParameter(V.UNPACK_ROW_LENGTH),kt=V.getParameter(V.UNPACK_IMAGE_HEIGHT),Rn=V.getParameter(V.UNPACK_SKIP_PIXELS),xt=V.getParameter(V.UNPACK_SKIP_ROWS),Xe=V.getParameter(V.UNPACK_SKIP_IMAGES),rn=S.isCompressedTexture?S.mipmaps[J]:S.image;V.pixelStorei(V.UNPACK_ROW_LENGTH,rn.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,rn.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,Oe),V.pixelStorei(V.UNPACK_SKIP_ROWS,Fe),S.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,J,je,tt,Ee,Pe,Ge,Mt,rn.data):S.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,J,je,tt,rn.width,rn.height,Ge,rn.data):V.texSubImage2D(V.TEXTURE_2D,J,je,tt,Ee,Pe,Ge,Mt,rn),V.pixelStorei(V.UNPACK_ROW_LENGTH,At),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,kt),V.pixelStorei(V.UNPACK_SKIP_PIXELS,Rn),V.pixelStorei(V.UNPACK_SKIP_ROWS,xt),V.pixelStorei(V.UNPACK_SKIP_IMAGES,Xe),J===0&&Z.generateMipmaps&&V.generateMipmap(V.TEXTURE_2D),ze.unbindTexture()},this.copyTextureToTexture3D=function(S,Z,ie=null,ne=null,J=0){S.isTexture!==!0&&(ja("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ie=arguments[0]||null,ne=arguments[1]||null,S=arguments[2],Z=arguments[3],J=arguments[4]||0);let Ee,Pe,Oe,Fe,je,tt,Ge,Mt,At,kt=S.isCompressedTexture?S.mipmaps[J]:S.image;ie!==null?(Ee=ie.max.x-ie.min.x,Pe=ie.max.y-ie.min.y,Oe=ie.max.z-ie.min.z,Fe=ie.min.x,je=ie.min.y,tt=ie.min.z):(Ee=kt.width,Pe=kt.height,Oe=kt.depth,Fe=0,je=0,tt=0),ne!==null?(Ge=ne.x,Mt=ne.y,At=ne.z):(Ge=0,Mt=0,At=0);let Rn=he.convert(Z.format),xt=he.convert(Z.type),Xe;if(Z.isData3DTexture)L.setTexture3D(Z,0),Xe=V.TEXTURE_3D;else if(Z.isDataArrayTexture||Z.isCompressedArrayTexture)L.setTexture2DArray(Z,0),Xe=V.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,Z.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,Z.unpackAlignment);let rn=V.getParameter(V.UNPACK_ROW_LENGTH),_t=V.getParameter(V.UNPACK_IMAGE_HEIGHT),Yn=V.getParameter(V.UNPACK_SKIP_PIXELS),ks=V.getParameter(V.UNPACK_SKIP_ROWS),Cn=V.getParameter(V.UNPACK_SKIP_IMAGES);V.pixelStorei(V.UNPACK_ROW_LENGTH,kt.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,kt.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,Fe),V.pixelStorei(V.UNPACK_SKIP_ROWS,je),V.pixelStorei(V.UNPACK_SKIP_IMAGES,tt),S.isDataTexture||S.isData3DTexture?V.texSubImage3D(Xe,J,Ge,Mt,At,Ee,Pe,Oe,Rn,xt,kt.data):Z.isCompressedArrayTexture?V.compressedTexSubImage3D(Xe,J,Ge,Mt,At,Ee,Pe,Oe,Rn,kt.data):V.texSubImage3D(Xe,J,Ge,Mt,At,Ee,Pe,Oe,Rn,xt,kt),V.pixelStorei(V.UNPACK_ROW_LENGTH,rn),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,_t),V.pixelStorei(V.UNPACK_SKIP_PIXELS,Yn),V.pixelStorei(V.UNPACK_SKIP_ROWS,ks),V.pixelStorei(V.UNPACK_SKIP_IMAGES,Cn),J===0&&Z.generateMipmaps&&V.generateMipmap(Xe),ze.unbindTexture()},this.initRenderTarget=function(S){Ke.get(S).__webglFramebuffer===void 0&&L.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?L.setTextureCube(S,0):S.isData3DTexture?L.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?L.setTexture2DArray(S,0):L.setTexture2D(S,0),ze.unbindTexture()},this.resetState=function(){A=0,w=0,C=null,ze.reset(),Re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===vh?"display-p3":"srgb",t.unpackColorSpace=yt.workingColorSpace===No?"display-p3":"srgb"}};var _o=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new $e(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},yo=class extends Ct{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zn,this.environmentIntensity=1,this.environmentRotation=new zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Gl=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Sl,this.updateRanges=[],this.version=0,this.uuid=di()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=di()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=di()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},fn=new k,vo=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix4(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyNormalMatrix(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.transformDirection(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Qn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Et(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Et(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Et(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Et(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Et(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Qn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Qn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Qn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Qn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Et(t,this.array),n=Et(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Et(t,this.array),n=Et(n,this.array),s=Et(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Et(t,this.array),n=Et(n,this.array),s=Et(s,this.array),r=Et(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new en(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},$i=class extends Ji{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new $e(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Qs,kr=new k,js=new k,er=new k,tr=new Ae,Or=new Ae,Rd=new vt,Fa=new k,Hr=new k,za=new k,Ju=new Ae,Uc=new Ae,$u=new Ae,Ci=class extends Ct{constructor(e=new $i){if(super(),this.isSprite=!0,this.type="Sprite",Qs===void 0){Qs=new Yt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Gl(t,5);Qs.setIndex([0,1,2,0,2,3]),Qs.setAttribute("position",new vo(n,3,0,!1)),Qs.setAttribute("uv",new vo(n,2,3,!1))}this.geometry=Qs,this.material=e,this.center=new Ae(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),js.setFromMatrixScale(this.matrixWorld),Rd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),er.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&js.multiplyScalar(-er.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Va(Fa.set(-.5,-.5,0),er,a,js,s,r),Va(Hr.set(.5,-.5,0),er,a,js,s,r),Va(za.set(.5,.5,0),er,a,js,s,r),Ju.set(0,0),Uc.set(1,0),$u.set(1,1);let o=e.ray.intersectTriangle(Fa,Hr,za,!1,kr);if(o===null&&(Va(Hr.set(-.5,.5,0),er,a,js,s,r),Uc.set(0,1),o=e.ray.intersectTriangle(Fa,za,Hr,!1,kr),o===null))return;let c=e.ray.origin.distanceTo(kr);c<e.near||c>e.far||t.push({distance:c,point:kr.clone(),uv:Xi.getInterpolation(kr,Fa,Hr,za,Ju,Uc,$u,new Ae),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Va(i,e,t,n,s,r){tr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Or.x=r*tr.x-s*tr.y,Or.y=s*tr.x+r*tr.y):Or.copy(tr),i.copy(e),i.x+=Or.x,i.y+=Or.y,i.applyMatrix4(Rd)}var Wl=class extends Tn{constructor(e=null,t=1,n=1,s,r,a,o,c,l=En,u=En,d,h){super(null,a,o,c,l,u,s,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Mo=class extends en{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},nr=new vt,Qu=new vt,Ga=[],ju=new Ri,U_=new vt,Fr=new I,zr=new Ts,bn=class extends I{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Mo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,U_)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ri),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,nr),ju.copy(e.boundingBox).applyMatrix4(nr),this.boundingBox.union(ju)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ts),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,nr),zr.copy(e.boundingSphere).applyMatrix4(nr),this.boundingSphere.union(zr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Fr.geometry=this.geometry,Fr.material=this.material,Fr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zr.copy(this.boundingSphere),zr.applyMatrix4(n),e.ray.intersectsSphere(zr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,nr),Qu.multiplyMatrices(n,nr),Fr.matrixWorld=Qu,Fr.raycast(e,Ga);for(let a=0,o=Ga.length;a<o;a++){let c=Ga[a];c.instanceId=r,c.object=this,t.push(c)}Ga.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Mo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Wl(new Float32Array(s*this.count),s,this.count,gh,ui));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var mr=class extends Tn{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Vn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let u=n[s],h=n[s+1]-u,f=(a-u)/h;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new Ae:new k);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new k,s=[],r=[],a=[],o=new k,c=new vt;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new k)}r[0]=new k,a[0]=new k;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),d=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),h<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(jt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(jt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Qr=class extends Vn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new Ae){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=c-this.aX,f=l-this.aY;c=h*u-f*d+this.aX,l=h*d+f*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Xl=class extends Qr{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Th(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,u,d){let h=(a-r)/l-(o-r)/(l+u)+(o-a)/u,f=(o-a)/u-(c-a)/(u+d)+(c-o)/d;h*=u,f*=u,s(a,o,h,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Wa=new k,Bc=new Th,kc=new Th,Oc=new Th,pi=class extends Vn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new k){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,u;this.closed||o>0?l=s[(o-1)%r]:(Wa.subVectors(s[0],s[1]).add(s[0]),l=Wa);let d=s[o%r],h=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(Wa.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Wa),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(h),f),p=Math.pow(h.distanceToSquared(u),f);x<1e-4&&(x=1),g<1e-4&&(g=x),p<1e-4&&(p=x),Bc.initNonuniformCatmullRom(l.x,d.x,h.x,u.x,g,x,p),kc.initNonuniformCatmullRom(l.y,d.y,h.y,u.y,g,x,p),Oc.initNonuniformCatmullRom(l.z,d.z,h.z,u.z,g,x,p)}else this.curveType==="catmullrom"&&(Bc.initCatmullRom(l.x,d.x,h.x,u.x,this.tension),kc.initCatmullRom(l.y,d.y,h.y,u.y,this.tension),Oc.initCatmullRom(l.z,d.z,h.z,u.z,this.tension));return n.set(Bc.calc(c),kc.calc(c),Oc.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new k().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function ed(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,c=i*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*i+t}function B_(i,e){let t=1-i;return t*t*e}function k_(i,e){return 2*(1-i)*i*e}function O_(i,e){return i*i*e}function qr(i,e,t,n){return B_(i,e)+k_(i,t)+O_(i,n)}function H_(i,e){let t=1-i;return t*t*t*e}function F_(i,e){let t=1-i;return 3*t*t*i*e}function z_(i,e){return 3*(1-i)*i*i*e}function V_(i,e){return i*i*i*e}function Yr(i,e,t,n,s){return H_(i,e)+F_(i,t)+z_(i,n)+V_(i,s)}var Eo=class extends Vn{constructor(e=new Ae,t=new Ae,n=new Ae,s=new Ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ae){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Yr(e,s.x,r.x,a.x,o.x),Yr(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ql=class extends Vn{constructor(e=new k,t=new k,n=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new k){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Yr(e,s.x,r.x,a.x,o.x),Yr(e,s.y,r.y,a.y,o.y),Yr(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},To=class extends Vn{constructor(e=new Ae,t=new Ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ae){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Yl=class extends Vn{constructor(e=new k,t=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new k){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new k){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bo=class extends Vn{constructor(e=new Ae,t=new Ae,n=new Ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ae){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(qr(e,s.x,r.x,a.x),qr(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},gr=class extends Vn{constructor(e=new k,t=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new k){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(qr(e,s.x,r.x,a.x),qr(e,s.y,r.y,a.y),qr(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},So=class extends Vn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ae){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],u=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(ed(o,c.x,l.x,u.x,d.x),ed(o,c.y,l.y,u.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Ae().fromArray(s))}return this}},Zl=Object.freeze({__proto__:null,ArcCurve:Xl,CatmullRomCurve3:pi,CubicBezierCurve:Eo,CubicBezierCurve3:ql,EllipseCurve:Qr,LineCurve:To,LineCurve3:Yl,QuadraticBezierCurve:bo,QuadraticBezierCurve3:gr,SplineCurve:So}),Kl=class extends Vn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Zl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Zl[s.type]().fromJSON(s))}return this}},jr=class extends Kl{constructor(e){super(),this.type="Path",this.currentPoint=new Ae,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new To(this.currentPoint.clone(),new Ae(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new bo(this.currentPoint.clone(),new Ae(e,t),new Ae(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new Eo(this.currentPoint.clone(),new Ae(e,t),new Ae(n,s),new Ae(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new So(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,s,r,a,o,c),this}absellipse(e,t,n,s,r,a,o,c){let l=new Qr(e,t,n,s,r,a,o,c);if(this.curves.length>0){let d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Jl=class i extends Yt{constructor(e=[new Ae(0,-.5),new Ae(.5,0),new Ae(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=jt(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],u=1/t,d=new k,h=new Ae,f=new k,g=new k,x=new k,p=0,m=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:p=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,f.x=m*1,f.y=-p,f.z=m*0,x.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:c.push(x.x,x.y,x.z);break;default:p=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,f.x=m*1,f.y=-p,f.z=m*0,g.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),c.push(f.x,f.y,f.z),x.copy(g)}for(let v=0;v<=t;v++){let _=n+v*u*s,E=Math.sin(_),A=Math.cos(_);for(let w=0;w<=e.length-1;w++){d.x=e[w].x*E,d.y=e[w].y,d.z=e[w].x*A,a.push(d.x,d.y,d.z),h.x=v/t,h.y=w/(e.length-1),o.push(h.x,h.y);let C=c[3*w+0]*E,P=c[3*w+1],W=c[3*w+0]*A;l.push(C,P,W)}}for(let v=0;v<t;v++)for(let _=0;_<e.length-1;_++){let E=_+v*e.length,A=E,w=E+e.length,C=E+e.length+1,P=E+1;r.push(A,w,P),r.push(C,P,w)}this.setIndex(r),this.setAttribute("position",new ut(a,3)),this.setAttribute("uv",new ut(o,2)),this.setAttribute("normal",new ut(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},mi=class i extends Jl{constructor(e=1,t=1,n=4,s=8){let r=new jr;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:s}}static fromJSON(e){return new i(e.radius,e.length,e.capSegments,e.radialSegments)}},Sn=class i extends Yt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new k,u=new Ae;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let d=0,h=3;d<=t;d++,h+=3){let f=n+d/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),u.x=(a[h]/e+1)/2,u.y=(a[h+1]/e+1)/2,c.push(u.x,u.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new ut(a,3)),this.setAttribute("normal",new ut(o,3)),this.setAttribute("uv",new ut(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},He=class i extends Yt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],h=[],f=[],g=0,x=[],p=n/2,m=0;v(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(u),this.setAttribute("position",new ut(d,3)),this.setAttribute("normal",new ut(h,3)),this.setAttribute("uv",new ut(f,2));function v(){let E=new k,A=new k,w=0,C=(t-e)/n;for(let P=0;P<=r;P++){let W=[],y=P/r,M=y*(t-e)+e;for(let U=0;U<=s;U++){let N=U/s,G=N*c+o,j=Math.sin(G),B=Math.cos(G);A.x=M*j,A.y=-y*n+p,A.z=M*B,d.push(A.x,A.y,A.z),E.set(j,C,B).normalize(),h.push(E.x,E.y,E.z),f.push(N,1-y),W.push(g++)}x.push(W)}for(let P=0;P<s;P++)for(let W=0;W<r;W++){let y=x[W][P],M=x[W+1][P],U=x[W+1][P+1],N=x[W][P+1];e>0&&(u.push(y,M,N),w+=3),t>0&&(u.push(M,U,N),w+=3)}l.addGroup(m,w,0),m+=w}function _(E){let A=g,w=new Ae,C=new k,P=0,W=E===!0?e:t,y=E===!0?1:-1;for(let U=1;U<=s;U++)d.push(0,p*y,0),h.push(0,y,0),f.push(.5,.5),g++;let M=g;for(let U=0;U<=s;U++){let G=U/s*c+o,j=Math.cos(G),B=Math.sin(G);C.x=W*B,C.y=p*y,C.z=W*j,d.push(C.x,C.y,C.z),h.push(0,y,0),w.x=j*.5+.5,w.y=B*.5*y+.5,f.push(w.x,w.y),g++}for(let U=0;U<s;U++){let N=A+U,G=M+U;E===!0?u.push(G,G+1,N):u.push(G+1,G,N),P+=3}l.addGroup(m,P,E===!0?1:2),m+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},zt=class i extends He{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},wo=class i extends Yt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),l(n),u(),this.setAttribute("position",new ut(r,3)),this.setAttribute("normal",new ut(r.slice(),3)),this.setAttribute("uv",new ut(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let _=new k,E=new k,A=new k;for(let w=0;w<t.length;w+=3)f(t[w+0],_),f(t[w+1],E),f(t[w+2],A),c(_,E,A,v)}function c(v,_,E,A){let w=A+1,C=[];for(let P=0;P<=w;P++){C[P]=[];let W=v.clone().lerp(E,P/w),y=_.clone().lerp(E,P/w),M=w-P;for(let U=0;U<=M;U++)U===0&&P===w?C[P][U]=W:C[P][U]=W.clone().lerp(y,U/M)}for(let P=0;P<w;P++)for(let W=0;W<2*(w-P)-1;W++){let y=Math.floor(W/2);W%2===0?(h(C[P][y+1]),h(C[P+1][y]),h(C[P][y])):(h(C[P][y+1]),h(C[P+1][y+1]),h(C[P+1][y]))}}function l(v){let _=new k;for(let E=0;E<r.length;E+=3)_.x=r[E+0],_.y=r[E+1],_.z=r[E+2],_.normalize().multiplyScalar(v),r[E+0]=_.x,r[E+1]=_.y,r[E+2]=_.z}function u(){let v=new k;for(let _=0;_<r.length;_+=3){v.x=r[_+0],v.y=r[_+1],v.z=r[_+2];let E=p(v)/2/Math.PI+.5,A=m(v)/Math.PI+.5;a.push(E,1-A)}g(),d()}function d(){for(let v=0;v<a.length;v+=6){let _=a[v+0],E=a[v+2],A=a[v+4],w=Math.max(_,E,A),C=Math.min(_,E,A);w>.9&&C<.1&&(_<.2&&(a[v+0]+=1),E<.2&&(a[v+2]+=1),A<.2&&(a[v+4]+=1))}}function h(v){r.push(v.x,v.y,v.z)}function f(v,_){let E=v*3;_.x=e[E+0],_.y=e[E+1],_.z=e[E+2]}function g(){let v=new k,_=new k,E=new k,A=new k,w=new Ae,C=new Ae,P=new Ae;for(let W=0,y=0;W<r.length;W+=9,y+=6){v.set(r[W+0],r[W+1],r[W+2]),_.set(r[W+3],r[W+4],r[W+5]),E.set(r[W+6],r[W+7],r[W+8]),w.set(a[y+0],a[y+1]),C.set(a[y+2],a[y+3]),P.set(a[y+4],a[y+5]),A.copy(v).add(_).add(E).divideScalar(3);let M=p(A);x(w,y+0,v,M),x(C,y+2,_,M),x(P,y+4,E,M)}}function x(v,_,E,A){A<0&&v.x===1&&(a[_]=v.x-1),E.x===0&&E.z===0&&(a[_]=A/2/Math.PI+.5)}function p(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},Ao=class i extends wo{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Dn=class extends jr{constructor(e){super(e),this.uuid=di(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new jr().fromJSON(s))}return this}},G_={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Cd(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l,u,d,h,f;if(n&&(r=Z_(i,e,r,t)),i.length>80*t){o=l=i[0],c=u=i[1];for(let g=t;g<s;g+=t)d=i[g],h=i[g+1],d<o&&(o=d),h<c&&(c=h),d>l&&(l=d),h>u&&(u=h);f=Math.max(l-o,u-c),f=f!==0?32767/f:0}return ea(r,a,t,o,c,f,0),a}};function Cd(i,e,t,n,s){let r,a;if(s===ry(i,e,t,n)>0)for(r=e;r<t;r+=n)a=td(r,i[r],i[r+1],a);else for(r=t-n;r>=e;r-=n)a=td(r,i[r],i[r+1],a);return a&&Oo(a,a.next)&&(na(a),a=a.next),a}function bs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Oo(t,t.next)||Nt(t.prev,t,t.next)===0)){if(na(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ea(i,e,t,n,s,r,a){if(!i)return;!a&&r&&j_(i,n,s,r);let o=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?X_(i,n,s,r):W_(i)){e.push(c.i/t|0),e.push(i.i/t|0),e.push(l.i/t|0),na(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=q_(bs(i),e,t),ea(i,e,t,n,s,r,2)):a===2&&Y_(i,e,t,n,s,r):ea(bs(i),e,t,n,s,r,1);break}}}function W_(i){let e=i.prev,t=i,n=i.next;if(Nt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,c=t.y,l=n.y,u=s<r?s<a?s:a:r<a?r:a,d=o<c?o<l?o:l:c<l?c:l,h=s>r?s>a?s:a:r>a?r:a,f=o>c?o>l?o:l:c>l?c:l,g=n.next;for(;g!==e;){if(g.x>=u&&g.x<=h&&g.y>=d&&g.y<=f&&sr(s,o,r,c,a,l,g.x,g.y)&&Nt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function X_(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Nt(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,u=s.y,d=r.y,h=a.y,f=o<c?o<l?o:l:c<l?c:l,g=u<d?u<h?u:h:d<h?d:h,x=o>c?o>l?o:l:c>l?c:l,p=u>d?u>h?u:h:d>h?d:h,m=$l(f,g,e,t,n),v=$l(x,p,e,t,n),_=i.prevZ,E=i.nextZ;for(;_&&_.z>=m&&E&&E.z<=v;){if(_.x>=f&&_.x<=x&&_.y>=g&&_.y<=p&&_!==s&&_!==a&&sr(o,u,c,d,l,h,_.x,_.y)&&Nt(_.prev,_,_.next)>=0||(_=_.prevZ,E.x>=f&&E.x<=x&&E.y>=g&&E.y<=p&&E!==s&&E!==a&&sr(o,u,c,d,l,h,E.x,E.y)&&Nt(E.prev,E,E.next)>=0))return!1;E=E.nextZ}for(;_&&_.z>=m;){if(_.x>=f&&_.x<=x&&_.y>=g&&_.y<=p&&_!==s&&_!==a&&sr(o,u,c,d,l,h,_.x,_.y)&&Nt(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;E&&E.z<=v;){if(E.x>=f&&E.x<=x&&E.y>=g&&E.y<=p&&E!==s&&E!==a&&sr(o,u,c,d,l,h,E.x,E.y)&&Nt(E.prev,E,E.next)>=0)return!1;E=E.nextZ}return!0}function q_(i,e,t){let n=i;do{let s=n.prev,r=n.next.next;!Oo(s,r)&&Pd(s,n,n.next,r)&&ta(s,r)&&ta(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),na(n),na(n.next),n=i=r),n=n.next}while(n!==i);return bs(n)}function Y_(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&ny(a,o)){let c=Id(a,o);a=bs(a,a.next),c=bs(c,c.next),ea(a,e,t,n,s,r,0),ea(c,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Z_(i,e,t,n){let s=[],r,a,o,c,l;for(r=0,a=e.length;r<a;r++)o=e[r]*n,c=r<a-1?e[r+1]*n:i.length,l=Cd(i,o,c,n,!1),l===l.next&&(l.steiner=!0),s.push(ty(l));for(s.sort(K_),r=0;r<s.length;r++)t=J_(s[r],t);return t}function K_(i,e){return i.x-e.x}function J_(i,e){let t=$_(i,e);if(!t)return e;let n=Id(t,i);return bs(n,n.next),bs(t,t.next)}function $_(i,e){let t=e,n=-1/0,s,r=i.x,a=i.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let h=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=r&&h>n&&(n=h,s=t.x<t.next.x?t:t.next,h===r))return s}t=t.next}while(t!==e);if(!s)return null;let o=s,c=s.x,l=s.y,u=1/0,d;t=s;do r>=t.x&&t.x>=c&&r!==t.x&&sr(a<l?r:n,a,c,l,a<l?n:r,a,t.x,t.y)&&(d=Math.abs(a-t.y)/(r-t.x),ta(t,i)&&(d<u||d===u&&(t.x>s.x||t.x===s.x&&Q_(s,t)))&&(s=t,u=d)),t=t.next;while(t!==o);return s}function Q_(i,e){return Nt(i.prev,i,e.prev)<0&&Nt(e.next,i,i.next)<0}function j_(i,e,t,n){let s=i;do s.z===0&&(s.z=$l(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,ey(s)}function ey(i){let e,t,n,s,r,a,o,c,l=1;do{for(t=i,i=null,r=null,a=0;t;){for(a++,n=t,o=0,e=0;e<l&&(o++,n=n.nextZ,!!n);e++);for(c=l;o>0||c>0&&n;)o!==0&&(c===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,o--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,l*=2}while(a>1);return i}function $l(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function ty(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function sr(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function ny(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!iy(i,e)&&(ta(i,e)&&ta(e,i)&&sy(i,e)&&(Nt(i.prev,i,e.prev)||Nt(i,e.prev,e))||Oo(i,e)&&Nt(i.prev,i,i.next)>0&&Nt(e.prev,e,e.next)>0)}function Nt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Oo(i,e){return i.x===e.x&&i.y===e.y}function Pd(i,e,t,n){let s=qa(Nt(i,e,t)),r=qa(Nt(i,e,n)),a=qa(Nt(t,n,i)),o=qa(Nt(t,n,e));return!!(s!==r&&a!==o||s===0&&Xa(i,t,e)||r===0&&Xa(i,n,e)||a===0&&Xa(t,i,n)||o===0&&Xa(t,e,n))}function Xa(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function qa(i){return i>0?1:i<0?-1:0}function iy(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Pd(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function ta(i,e){return Nt(i.prev,i,i.next)<0?Nt(i,e,i.next)>=0&&Nt(i,i.prev,e)>=0:Nt(i,e,i.prev)<0||Nt(i,i.next,e)<0}function sy(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Id(i,e){let t=new Ql(i.i,i.x,i.y),n=new Ql(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function td(i,e,t,n){let s=new Ql(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function na(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ql(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function ry(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Zr=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];nd(e),id(n,e);let a=e.length;t.forEach(nd);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,id(n,t[c]);let o=G_.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function nd(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function id(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Ro=class i extends wo{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Co=class i extends Yt{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],c=[],l=[],u=[],d=e,h=(t-e)/s,f=new k,g=new Ae;for(let x=0;x<=s;x++){for(let p=0;p<=n;p++){let m=r+p/n*a;f.x=d*Math.cos(m),f.y=d*Math.sin(m),c.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,u.push(g.x,g.y)}d+=h}for(let x=0;x<s;x++){let p=x*(n+1);for(let m=0;m<n;m++){let v=m+p,_=v,E=v+n+1,A=v+n+2,w=v+1;o.push(_,E,w),o.push(E,A,w)}}this.setIndex(o),this.setAttribute("position",new ut(c,3)),this.setAttribute("normal",new ut(l,3)),this.setAttribute("uv",new ut(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Gn=class i extends Yt{constructor(e=new Dn([new Ae(0,.5),new Ae(-.5,-.5),new Ae(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let u=0;u<e.length;u++)l(e[u]),this.addGroup(o,c,u),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new ut(s,3)),this.setAttribute("normal",new ut(r,3)),this.setAttribute("uv",new ut(a,2));function l(u){let d=s.length/3,h=u.extractPoints(t),f=h.shape,g=h.holes;Zr.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,m=g.length;p<m;p++){let v=g[p];Zr.isClockWise(v)===!0&&(g[p]=v.reverse())}let x=Zr.triangulateShape(f,g);for(let p=0,m=g.length;p<m;p++){let v=g[p];f=f.concat(v)}for(let p=0,m=f.length;p<m;p++){let v=f[p];s.push(v.x,v.y,0),r.push(0,0,1),a.push(v.x,v.y)}for(let p=0,m=x.length;p<m;p++){let v=x[p],_=v[0]+d,E=v[1]+d,A=v[2]+d;n.push(_,E,A),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return ay(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};function ay(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var Ie=class i extends Yt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,u=[],d=new k,h=new k,f=[],g=[],x=[],p=[];for(let m=0;m<=n;m++){let v=[],_=m/n,E=0;m===0&&a===0?E=.5/t:m===n&&c===Math.PI&&(E=-.5/t);for(let A=0;A<=t;A++){let w=A/t;d.x=-e*Math.cos(s+w*r)*Math.sin(a+_*o),d.y=e*Math.cos(a+_*o),d.z=e*Math.sin(s+w*r)*Math.sin(a+_*o),g.push(d.x,d.y,d.z),h.copy(d).normalize(),x.push(h.x,h.y,h.z),p.push(w+E,1-_),v.push(l++)}u.push(v)}for(let m=0;m<n;m++)for(let v=0;v<t;v++){let _=u[m][v+1],E=u[m][v],A=u[m+1][v],w=u[m+1][v+1];(m!==0||a>0)&&f.push(_,E,w),(m!==n-1||c<Math.PI)&&f.push(E,A,w)}this.setIndex(f),this.setAttribute("position",new ut(g,3)),this.setAttribute("normal",new ut(x,3)),this.setAttribute("uv",new ut(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Tt=class i extends Yt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],c=[],l=[],u=new k,d=new k,h=new k;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){let x=g/s*r,p=f/n*Math.PI*2;d.x=(e+t*Math.cos(p))*Math.cos(x),d.y=(e+t*Math.cos(p))*Math.sin(x),d.z=t*Math.sin(p),o.push(d.x,d.y,d.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),h.subVectors(d,u).normalize(),c.push(h.x,h.y,h.z),l.push(g/s),l.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){let x=(s+1)*f+g-1,p=(s+1)*(f-1)+g-1,m=(s+1)*(f-1)+g,v=(s+1)*f+g;a.push(x,p,v),a.push(p,m,v)}this.setIndex(a),this.setAttribute("position",new ut(o,3)),this.setAttribute("normal",new ut(c,3)),this.setAttribute("uv",new ut(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var gi=class i extends Yt{constructor(e=new gr(new k(-1,-1,0),new k(-1,1,0),new k(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new k,c=new k,l=new Ae,u=new k,d=[],h=[],f=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new ut(d,3)),this.setAttribute("normal",new ut(h,3)),this.setAttribute("uv",new ut(f,2));function x(){for(let _=0;_<t;_++)p(_);p(r===!1?t:0),v(),m()}function p(_){u=e.getPointAt(_/t,u);let E=a.normals[_],A=a.binormals[_];for(let w=0;w<=s;w++){let C=w/s*Math.PI*2,P=Math.sin(C),W=-Math.cos(C);c.x=W*E.x+P*A.x,c.y=W*E.y+P*A.y,c.z=W*E.z+P*A.z,c.normalize(),h.push(c.x,c.y,c.z),o.x=u.x+n*c.x,o.y=u.y+n*c.y,o.z=u.z+n*c.z,d.push(o.x,o.y,o.z)}}function m(){for(let _=1;_<=t;_++)for(let E=1;E<=s;E++){let A=(s+1)*(_-1)+(E-1),w=(s+1)*_+(E-1),C=(s+1)*_+E,P=(s+1)*(_-1)+E;g.push(A,w,P),g.push(w,C,P)}}function v(){for(let _=0;_<=t;_++)for(let E=0;E<=s;E++)l.x=_/t,l.y=E/s,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Zl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var bt=class extends Ji{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new $e(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_d,this.normalScale=new Ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function Ya(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function oy(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var xr=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},jl=class extends xr{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:su,endingEnd:su}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ru:r=e,o=2*t-n;break;case au:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case ru:a=e,c=2*n-t;break;case au:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),x=g*g,p=x*g,m=-h*p+2*h*x-h*g,v=(1+h)*p+(-1.5-2*h)*x+(-.5+h)*g+1,_=(-1-f)*p+(1.5+f)*x+.5*g,E=f*p-f*x;for(let A=0;A!==o;++A)r[A]=m*a[u+A]+v*a[l+A]+_*a[c+A]+E*a[d+A];return r}},eh=class extends xr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=(n-t)/(s-t),d=1-u;for(let h=0;h!==o;++h)r[h]=a[l+h]*d+a[c+h]*u;return r}},th=class extends xr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ti=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ya(t,this.TimeBufferType),this.values=Ya(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ya(e.times,Array),values:Ya(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new th(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new eh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new jl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case eo:t=this.InterpolantFactoryMethodDiscrete;break;case bl:t=this.InterpolantFactoryMethodLinear;break;case oc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return eo;case this.InterpolantFactoryMethodLinear:return bl;case this.InterpolantFactoryMethodSmooth:return oc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&oy(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===oc,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],u=e[o+1];if(l!==u&&(o!==1||l!==e[0]))if(s)c=!0;else{let d=o*n,h=d-n,f=d+n;for(let g=0;g!==n;++g){let x=t[d+g];if(x!==t[h+g]||x!==t[f+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let d=o*n,h=a*n;for(let f=0;f!==n;++f)t[h+f]=t[d+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};ti.prototype.TimeBufferType=Float32Array;ti.prototype.ValueBufferType=Float32Array;ti.prototype.DefaultInterpolation=bl;var Ss=class extends ti{constructor(e,t,n){super(e,t,n)}};Ss.prototype.ValueTypeName="bool";Ss.prototype.ValueBufferType=Array;Ss.prototype.DefaultInterpolation=eo;Ss.prototype.InterpolantFactoryMethodLinear=void 0;Ss.prototype.InterpolantFactoryMethodSmooth=void 0;var nh=class extends ti{};nh.prototype.ValueTypeName="color";var ih=class extends ti{};ih.prototype.ValueTypeName="number";var sh=class extends xr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let u=l+o;l!==u;l+=4)fi.slerpFlat(r,0,a,l-o,a,l,c);return r}},Po=class extends ti{InterpolantFactoryMethodLinear(e){return new sh(this.times,this.values,this.getValueSize(),e)}};Po.prototype.ValueTypeName="quaternion";Po.prototype.InterpolantFactoryMethodSmooth=void 0;var ws=class extends ti{constructor(e,t,n){super(e,t,n)}};ws.prototype.ValueTypeName="string";ws.prototype.ValueBufferType=Array;ws.prototype.DefaultInterpolation=eo;ws.prototype.InterpolantFactoryMethodLinear=void 0;ws.prototype.InterpolantFactoryMethodSmooth=void 0;var rh=class extends ti{};rh.prototype.ValueTypeName="vector";var ah=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return l.push(u,d),this},this.removeHandler=function(u){let d=l.indexOf(u);return d!==-1&&l.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=l.length;d<h;d+=2){let f=l[d],g=l[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null}}},cy=new ah,oh=class{constructor(e){this.manager=e!==void 0?e:cy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};oh.DEFAULT_MATERIAL_NAME="__DEFAULT";var Io=class extends Ct{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new $e(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Lo=class extends Io{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $e(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Hc=new vt,sd=new k,rd=new k,ch=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ae(512,512),this.map=null,this.mapPass=null,this.matrix=new vt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $r,this._frameExtents=new Ae(1,1),this._viewportCount=1,this._viewports=[new Ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;sd.setFromMatrixPosition(e.matrixWorld),t.position.copy(sd),rd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(rd),t.updateMatrixWorld(),Hc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Hc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Hc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var lh=class extends ch{constructor(){super(new po(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ia=class extends Io{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.target=new Ct,this.shadow=new lh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var bh="\\[\\]\\.:\\/",ly=new RegExp("["+bh+"]","g"),Sh="[^"+bh+"]",hy="[^"+bh.replace("\\.","")+"]",uy=/((?:WC+[\/:])*)/.source.replace("WC",Sh),dy=/(WCOD+)?/.source.replace("WCOD",hy),fy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Sh),py=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Sh),my=new RegExp("^"+uy+dy+fy+py+"$"),gy=["material","materials","bones","map"],hh=class{constructor(e,t,n){let s=n||It.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},It=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ly,"")}static parseTrackName(e){let t=my.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);gy.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};It.Composite=hh;It.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};It.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};It.prototype.GetterByBindingType=[It.prototype._getValue_direct,It.prototype._getValue_array,It.prototype._getValue_arrayElement,It.prototype._getValue_toArray];It.prototype.SetterByBindingTypeAndVersioning=[[It.prototype._setValue_direct,It.prototype._setValue_direct_setNeedsUpdate,It.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[It.prototype._setValue_array,It.prototype._setValue_array_setNeedsUpdate,It.prototype._setValue_array_setMatrixWorldNeedsUpdate],[It.prototype._setValue_arrayElement,It.prototype._setValue_arrayElement_setNeedsUpdate,It.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[It.prototype._setValue_fromArray,It.prototype._setValue_fromArray_setNeedsUpdate,It.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var q1=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"169"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="169");function Ld(i){let e=i>>>0;return function(){e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Pt(i,e,t,n={}){let s=document.createElement("canvas");s.width=i,s.height=e;let r=s.getContext("2d");t(r,i,e);let a=new mr(s);return a.colorSpace=ln,a.anisotropy=n.anisotropy??8,n.repeat&&(a.wrapS=ei,a.wrapT=ei),n.wrapS&&(a.wrapS=n.wrapS),n.wrapT&&(a.wrapT=n.wrapT),a}function Gt(i,e,t,n=ei,s=ei){let r=i.clone();return r.wrapS=n,r.wrapT=s,r.repeat.set(e,t),r.needsUpdate=!0,r}function ce(i,e={}){return new bt({color:i,roughness:.82,metalness:.02,...e})}function Jt(i,e={}){return new dt({color:i,toneMapped:!1,...e})}function St(i,e,t,n,s,r=0,a=!0){let o=new st(i,e);o.rotateX(-Math.PI/2);let c=new I(o,t);return c.position.set(n,r,s),c.receiveShadow=a,c}function xe(i,e,t,n,s,r,a,o,c={}){let l=new I(new nt(e,t,n),s);return l.position.set(r,a,o),c.ry&&(l.rotation.y=c.ry),c.rx&&(l.rotation.x=c.rx),c.rz&&(l.rotation.z=c.rz),l.castShadow=c.cast!==!1,l.receiveShadow=c.receive!==!1,i.add(l),l}function Pi(i,e,t,n,s,r=8){let a=new k().subVectors(t,e),o=a.length(),c=new I(new He(n,n,o,r),s);return c.position.copy(e).addScaledVector(a,.5),c.quaternion.setFromUnitVectors(new k(0,1,0),a.normalize()),c.castShadow=!0,i.add(c),c}function wn(i,e={}){let{w:t=1024,h:n=192,bg:s="#1e2935",fg:r="#fff0cc",accent:a="#ffca58",font:o="900 110px Impact, Arial Black, sans-serif",sub:c="",subColor:l="#ffffff",border:u=10,transparent:d=!1,size:h=null,glow:f=!0}=e;return Pt(t,n,g=>{d||(g.fillStyle=s,g.beginPath(),g.roundRect(u,u,t-u*2,n-u*2,24),g.fill(),g.strokeStyle=a,g.lineWidth=u,g.beginPath(),g.roundRect(u,u,t-u*2,n-u*2,24),g.stroke()),g.textAlign="center",g.textBaseline="middle";let x=h||Math.floor(n*(c?.48:.58));g.font=o.replace(/\d+px/,x+"px"),f&&(g.shadowColor=a,g.shadowBlur=18),g.fillStyle=r,g.fillText(i,t/2,n*(c?.44:.52),t-70),g.shadowBlur=0,c&&(g.font="700 "+Math.floor(x*.34)+"px Arial, sans-serif",g.fillStyle=l,g.fillText(c,t/2,n*.78,t-70))})}function Dd(i,e={}){let{bg:t="#1c2833",fg:n="#fff0d0",accent:s="#ffca58"}=e,r=Array.from(i.replace(/\s+/g,"").toUpperCase()).slice(0,12);return Pt(144,512,(a,o,c)=>{a.clearRect(0,0,o,c),a.fillStyle=t,a.beginPath(),a.roundRect(5,5,o-10,c-10,18),a.fill(),a.strokeStyle=s,a.lineWidth=8,a.shadowColor=s,a.shadowBlur=18,a.beginPath(),a.roundRect(11,11,o-22,c-22,14),a.stroke();for(let h=0;h<5;h++){let f=28+h*(c-56)/4;a.fillStyle=s,a.beginPath(),a.arc(o/2,f,7,0,Math.PI*2),a.fill()}a.shadowBlur=12,a.shadowColor=n,a.fillStyle=n,a.textAlign="center",a.textBaseline="middle";let l=Math.min(62,Math.floor(438/Math.max(r.length,1)*.88));a.font="900 "+l+"px Impact, Arial Black, sans-serif";let u=34,d=c-68;r.forEach((h,f)=>{let g=u+(f+.5)*d/r.length;a.fillText(h,o/2,g+2)})})}function Nd(i=4.2,e=.95){let t=new st(e,i,3,9),n=t.attributes.position,s=[],r=new $e(3112524),a=new $e(7520101),o=new $e;for(let c=0;c<n.count;c++){let l=Bo.clamp(n.getY(c)/i+.5,0,1),u=Math.sin(Math.PI*Math.pow(l,.72))*1+.03;n.setX(c,n.getX(c)*u),n.setZ(c,l*i),n.setY(c,-Math.pow(l,2.1)*i*.5+Math.sin(l*Math.PI)*.34),o.copy(r).lerp(a,Math.pow(l,1.3)),s.push(o.r,o.g,o.b)}return t.setAttribute("color",new ut(s,3)),t.computeVertexNormals(),t}var Ii=Math.PI*2;function Ud(i,e,t,n=-.7){let s=new qe,r=ce(2912120,{metalness:.5,roughness:.4}),a=ce(2503484,{metalness:.4,roughness:.45}),o=new I(new He(.09,.16,1.1,10),r);o.position.y=.55,s.add(o);let c=new I(new He(.07,.07,.45,8),a);c.position.y=1.22,s.add(c);let l=new I(new He(.14,.2,.82,12),ce(15774522,{metalness:.55,roughness:.32}));l.rotation.x=1.08,l.position.set(0,1.52,.18),s.add(l);let u=new I(new Sn(.125,12),Jt(10808565));u.position.set(0,1.81,.36),u.rotation.x=-.48,s.add(u),s.position.set(e,.06,t),s.rotation.y=n,i.add(s)}function xy(i){let{group:e,addCollider:t,addUpdate:n,rng:s}=i,r=i.WORLD.pier,a=i.textures.wood,o=ce(16777215,{map:Gt(a,38,5),roughness:.88}),c=xe(e,r.x1-r.x0,.24,r.half*2,o,(r.x0+r.x1)/2,r.deckY-.12,r.z,{cast:!1});c.receiveShadow=!0;let l=ce(16050899,{roughness:.76}),u=ce(2198414,{roughness:.58,metalness:.18}),d=ce(16740248,{roughness:.55}),h=ce(16314851,{roughness:.55,metalness:.22});for(let te of[-1,1])xe(e,r.x1-26,.18,.3,l,(r.x1+26)/2,.13,r.z+te*(r.half-.16));let f=new nt(.1,1.05,.1),g=ce(16446436,{roughness:.6}),x=[];for(let te=30;te<=r.x1-1;te+=4.5)x.push([te,r.z-r.half+.28],[te,r.z+r.half-.28]);let p=new bn(f,g,x.length),m=new Ct;x.forEach((te,fe)=>{m.position.set(te[0],.62,te[1]),m.rotation.set(0,0,0),m.scale.set(1,1,1),m.updateMatrix(),p.setMatrixAt(fe,m.matrix)}),p.castShadow=!0,e.add(p);for(let te of[-1,1])xe(e,r.x1-30,.09,.11,h,(r.x1+30)/2,1.16,r.z+te*(r.half-.28)),xe(e,r.x1-30,.055,.06,h,(r.x1+30)/2,.68,r.z+te*(r.half-.28)),t(30,r.x1-1.2,r.z+te*(r.half-.28)-.1,r.z+te*(r.half-.28)+.1,1.2);let v=new He(.34,.4,2.8,8),_=ce(6243893,{roughness:.92}),E=[];for(let te=33;te<=r.x1;te+=11.5)E.push([te,r.z-r.half+.7],[te,r.z+r.half-.7]);let A=new bn(v,_,E.length);E.forEach((te,fe)=>{m.position.set(te[0],-1.15,te[1]),m.scale.set(1,1,1),m.updateMatrix(),A.setMatrixAt(fe,m.matrix)}),A.castShadow=!1,e.add(A);let w=28.5;for(let te of[-1,1]){let fe=r.z+te*(r.half+.45),Me=new I(new He(.42,.5,7.9,12),l);Me.position.set(w,3.98,fe),Me.castShadow=!0,e.add(Me);let pe=new I(new Ie(.52,12,10),d);pe.position.set(w,8.08,fe),e.add(pe);let T=new I(new He(.68,.78,.55,12),u);T.position.set(w,.3,fe),e.add(T)}xe(e,.9,.95,(r.half+.45)*2+.9,u,w,7.75,r.z,{cast:!0});let C=wn("PIER 9",{w:1280,h:256,bg:"#176c76",fg:"#fff4cf",accent:"#ffd25a",sub:"MARIGOLD BEACH  \u2022  EST. 1962",font:"900 140px Impact, Arial Black, sans-serif",border:10}),P=new dt({map:C,toneMapped:!1}),W=new I(new st(13.5,2.7),P);W.position.set(w-.47,7.86,r.z),W.rotation.y=-Math.PI/2,e.add(W);let y=W.clone();y.position.x=w+.47,y.rotation.y=Math.PI/2,e.add(y);let M=new Ie(.1,8,6),U=Jt(16768906);for(let te=0;te<16;te++){let fe=new I(M,U);fe.position.set(w-.5,8.28,r.z-r.half-.2+te*((r.half*2+.4)/15)),e.add(fe)}let N=140,G=20,j=r.z,B=14.2,ae=ce(16248799,{roughness:.48,metalness:.25});for(let te of[-3.4,3.4]){let fe=j+te;for(let Me of[-1,1])Pi(e,new k(N+Me*8.3,.06,fe),new k(N,G,fe),.24,ae,8),Pi(e,new k(N+Me*5.9,8.2,fe),new k(N+Me*2.2,16.8,fe),.13,d,6);Pi(e,new k(N-8.3,.15,fe),new k(N+8.3,.15,fe),.16,u,8)}let F=new I(new He(.42,.42,8.3,14),u);F.rotation.x=Math.PI/2,F.position.set(N,G,j),e.add(F);for(let te of[-8.3,8.3])for(let fe of[-3.4,3.4])t(N+te-.45,N+te+.45,j+fe-.45,j+fe+.45,.3);let ye=new qe;ye.position.set(N,G,j),ye.userData.dynamic=!0,e.add(ye);let _e=ce(16774626,{roughness:.36,metalness:.3}),we=new I(new Tt(B,.25,8,72),_e);ye.add(we);let Be=new I(new Tt(B*.74,.14,7,56),ce(16740252,{roughness:.4,metalness:.2}));ye.add(Be);let Ye=new I(new He(1.25,1.25,.8,18),_e);Ye.rotation.x=Math.PI/2,ye.add(Ye);let oe=new I(new Sn(.8,18),Jt(16767079));oe.position.z=-.43,oe.rotation.y=Math.PI,ye.add(oe);for(let te=0;te<16;te++){let fe=te/16*Ii,Me=new I(new nt(.09,B-.3,.09),ae);Me.position.set(-Math.sin(fe)*(B-.3)/2,Math.cos(fe)*(B-.3)/2,0),Me.rotation.z=fe,ye.add(Me)}let ue=new Ie(.16,8,6),ve=new dt({toneMapped:!1}),me=new bn(ue,ve,48),Te=[16769690,16743849,8319973,16769690,16753757,16769690],Se=new $e;for(let te=0;te<48;te++){let fe=te/48*Ii,Me=te%2===0?B+.05:B*.74;m.position.set(Math.cos(fe)*Me,Math.sin(fe)*Me,-.3),m.rotation.set(0,0,0),m.scale.setScalar(te%2===0?1:.72),m.updateMatrix(),me.setMatrixAt(te,m.matrix),me.setColorAt(te,Se.setHex(Te[te%Te.length]))}me.instanceColor.needsUpdate=!0,ye.add(me);let ke=[],Ze=[16739209,16765788,3590590,16750675,10452712,5947369,16773331];for(let te=0;te<12;te++){let fe=te/12*Ii,Me=new qe;Me.userData.dynamic=!0;let pe=ce(Ze[te%Ze.length],{roughness:.55}),T=new I(new nt(1.45,.95,1.55),pe);T.position.y=.08,T.castShadow=!0,Me.add(T);let X=new I(new Ie(.82,12,8),_e);X.scale.set(1.05,.45,1),X.position.y=.65,Me.add(X);let Y=new I(new nt(1.55,.12,1.65),u);Y.position.y=-.42,Me.add(Y);for(let re=-1;re<=1;re++){let he=new I(new nt(.34,.38,.04),ce(1653835,{roughness:.2,metalness:.4}));he.position.set(re*.45,.16,-.79),Me.add(he)}let z=new I(new He(.035,.035,1.1,6),ae);z.position.y=1.18,Me.add(z),Me.position.set(N+Math.cos(fe)*B,G+Math.sin(fe)*B-1.8,j),e.add(Me),ke.push({g:Me,a:fe})}for(let te of[-1,1])xe(e,.32,5.4,.32,u,111,2.76,r.z+te*6.6);xe(e,.42,.42,13.8,u,111,5.45,r.z);let Qe=wn("FERRIS & FRIENDS",{w:1024,h:160,bg:"#fff2d3",fg:"#1e7579",accent:"#ff6f96",sub:"RIDE THE SUNSET  \u2022  TICKETS $1",font:"900 86px Impact, Arial Black, sans-serif",border:8}),V=new I(new st(8.8,1.38),new dt({map:Qe,toneMapped:!1}));V.position.set(110.75,5.55,r.z),V.rotation.y=-Math.PI/2,e.add(V);let Ht=[[84,3.3],[96,7.5],[108,13],[117,17],[126,10],[136,5.2],[146,12.5],[156,19.5],[166,16],[176,10],[187,5.5]],at=new pi(Ht.map(te=>new k(te[0],te[1],r.z+23)),!1,"catmullrom",.4),it=Jt(16742045),ze=new I(new gi(at,110,.2,6,!1),it);e.add(ze);let mt=new I(new gi(at,110,.07,5,!1),Jt(16768889));mt.position.y=.3,e.add(mt);let Ke=ce(16771015,{roughness:.65});for(let te of Ht){let fe=at.getPoint(te[0]===96?.1:Bo.clamp((te[0]-84)/103,.02,.98));Pi(e,new k(te[0],.05,r.z+23),new k(te[0],Math.max(1.5,te[1]-.25),r.z+23),.09,Ke,6)}function L(te,fe,Me,pe,T,X,Y,z){let re=new qe;re.position.set(te,.06,fe),e.add(re);let he=ce(Y,{roughness:.75}),Re=ce(z,{roughness:.68});xe(re,6,3.05,4,he,0,1.525,0),xe(re,6.4,.22,4.4,l,0,3.15,0),xe(re,5.4,1.1,.34,Re,0,.55,Me*1.9),xe(re,6.6,.14,.8,Re,0,3.42,Me*2.15,{rx:-Me*.24});let H=ce(1457227,{roughness:.18,metalness:.4}),K=new I(new st(4.2,1.45),H);K.position.set(0,2.05,Me*2.015),Me<0&&(K.rotation.y=Math.PI),re.add(K);let O=xe(re,4.5,.11,.55,l,0,1.25,Me*2.15),q=wn(T,{w:768,h:160,bg:pe==="tiki"?"#f16f8d":"#1f848c",fg:"#fff3d5",accent:"#ffd35d",sub:X,font:"900 86px Impact, Arial Black, sans-serif",border:8}),$=new I(new st(4.8,1),new dt({map:q,toneMapped:!1}));$.position.set(0,3.9,Me*2),Me<0&&($.rotation.y=Math.PI),re.add($);for(let se of[-2.8,2.8])xe(re,.12,3.4,.12,u,se,1.7,Me*2.7);return t(te-3.15,te+3.15,Math.min(fe-2.15,fe+Me*2.8),Math.max(fe+2.15,fe+Me*2.8),3.4),re}L(58,r.z+7.15,-1,"tiki","TIKI SCOOP","COCONUT \u2022 MANGO \u2022 REGRET","#ffd27d","#ff6e90"),L(94,r.z-7.15,1,"vinyl","VINYL & VICE","RECORDS \u2022 SUNGLASSES \u2022 TAPES","#7bd6cb","#ff79a5");let b=[],ee=ce(2504252,{roughness:.7});for(let te of[-1,1]){let fe=r.z+te*9.6;for(let Me=39;Me<=183;Me+=24)xe(e,.12,4.7,.12,u,Me,2.4,fe),xe(e,.3,.08,.3,Jt(16769434),Me,4.8,fe);for(let Me=39;Me<183;Me+=24){xe(e,24,.025,.025,ee,Me+12,4.63,fe,{cast:!1});for(let pe=1;pe<24;pe++){let T=pe/24,X=Math.sin(T*Math.PI)*.38;b.push([Me+T*24,4.63-X,fe])}}}let de=new Ie(.075,6,5),ge=new bn(de,Jt(16768720),b.length);b.forEach((te,fe)=>{m.position.set(...te),m.scale.setScalar(1),m.rotation.set(0,0,0),m.updateMatrix(),ge.setMatrixAt(fe,m.matrix)}),e.add(ge),Ud(e,180,r.z-5,-.7),Ud(e,171,r.z+5.2,.5);let le=ce(2852740,{roughness:.72});for(let te of[46,78,122,160]){let fe=te===78?1:-1,Me=r.z+fe*8.8,pe=new qe;pe.position.set(te,.06,Me),e.add(pe),xe(pe,1.9,.11,.52,le,0,.55,0),xe(pe,1.9,.55,.1,le,0,.86,fe*.26);for(let T of[-.75,.75])xe(pe,.1,.55,.46,u,T,.275,0)}let Le=0;n((te,fe)=>{Le+=te*.115,ye.rotation.z=Le;for(let Me of ke){let pe=Me.a+Le;Me.g.position.set(N+Math.cos(pe)*B,G+Math.sin(pe)*B-1.8,j),Me.g.rotation.z=Math.sin(fe*1.4+Me.a*3)*.035}ge.material.color.setHex(Math.sin(fe*2.2)>-.2?16768928:16760954)})}function Bd(i,e,t,n,s){let{group:r}=i,a=ce(1995641,{roughness:.46,metalness:.42}),o=ce(16772552,{roughness:.55}),c=new qe;c.position.set(e,.03,t),r.add(c);let l=new I(new He(.16,.26,.7,10),a);l.position.y=.35,c.add(l);let u=new I(new He(.062,.095,5.6,8),a);u.position.y=3.35,u.castShadow=!0,c.add(u);let d=new I(new Tt(.11,.035,6,12),o);d.rotation.x=Math.PI/2,d.position.y=5.9,c.add(d),Pi(c,new k(0,5.88,0),new k(n*.82,6.14,0),.048,a,6);let h=new I(new Ie(.25,12,9),Jt(16771245));h.position.set(n*.9,6.1,0),h.scale.set(1,1.14,1),c.add(h);let f=new I(new zt(.2,.17,10),a);if(f.position.set(n*.9,6.42,0),c.add(f),i.haloMaterial){let g=new Ci(i.haloMaterial);g.position.set(n*.9,6.1,0),g.scale.set(2.9,2.9,1),c.add(g)}if(s>=0&&i.bannerMaterials&&i.bannerMaterials.length){let g=i.bannerMaterials[s%i.bannerMaterials.length],x=new I(new st(.76,1.85),g);x.position.set(n*.45,4.55,0),c.add(x),xe(c,.95,.05,.05,a,n*.45,5.48,0),xe(c,.95,.05,.05,a,n*.45,3.62,0)}return c}function _y(i){return[{bg:"#ff6c8d",ink:"#fff2d3",accent:"#1db8b0",a:"OCEAN",b:"DRIVE"},{bg:"#1c9d9f",ink:"#fff3d5",accent:"#ffd25c",a:"MARIGOLD",b:"BEACH"},{bg:"#ffd35a",ink:"#1e6271",accent:"#ff6f91",a:"PELICAN",b:"VICE"},{bg:"#7c65c7",ink:"#fff2dc",accent:"#ffb75d",a:"PIER 9",b:"SUNSETS"}].map(t=>{let n=Pt(256,640,(s,r,a)=>{s.fillStyle=t.bg,s.fillRect(0,0,r,a),s.fillStyle=t.accent,s.fillRect(0,0,r,18),s.fillRect(0,a-18,r,18),s.save(),s.translate(r/2,a/2),s.rotate(Math.PI/2),s.textAlign="center",s.textBaseline="middle",s.fillStyle=t.ink,s.font="900 78px Impact, Arial Black, sans-serif",s.fillText(t.a+"  "+t.b,0,6,a-80),s.restore(),s.beginPath(),s.arc(r/2,92,34,0,Ii),s.fillStyle=t.accent,s.fill(),s.beginPath(),s.arc(r/2,a-86,26,0,Ii),s.fillStyle=t.ink,s.fill()});return new bt({map:n,roughness:.78,side:ct})})}function kd(i,e,t){let{group:n}=i,s=ce(2193277,{roughness:.52,metalness:.25}),r=new bt({color:11133919,transparent:!0,opacity:.3,roughness:.12,metalness:.25}),a=new qe;a.position.set(e,.02,t),n.add(a);for(let h of[-2.1,2.1])xe(a,.09,2.65,.09,s,0,1.32,h),xe(a,.09,2.65,.09,s,-1.05,1.32,h);xe(a,3.2,.1,5.1,s,.5,2.7,0,{cast:!0}),xe(a,2.4,.08,4.6,r,.48,2.62,0,{cast:!1});let o=new I(new st(4.2,1.9),r);o.position.set(-1.07,1.45,0),o.rotation.y=Math.PI/2,a.add(o),xe(a,.44,.09,2.6,ce(15975247),.25,.68,0);for(let h of[-.95,.95])xe(a,.38,.64,.09,s,.25,.35,h);let c=wn("MARIGOLD TROLLEY",{w:640,h:120,bg:"#1e747d",fg:"#fff1d1",accent:"#ffcf5c",font:"900 58px Impact, Arial Black, sans-serif",border:6,glow:!1}),l=new I(new st(2.9,.55),new dt({map:c,toneMapped:!1}));l.position.set(.05,2.98,-2.35),a.add(l);let u=Pt(256,384,(h,f,g)=>{h.fillStyle="#fff0cf",h.fillRect(0,0,f,g),h.fillStyle="#ff6e8e",h.fillRect(0,0,f,66),h.fillStyle="#fff4dd",h.font="900 40px Impact, sans-serif",h.textAlign="center",h.fillText("THE SUNNY 9",f/2,46),h.strokeStyle="#1d9697",h.lineWidth=10,h.beginPath(),h.moveTo(30,104),h.lineTo(30,330),h.stroke(),h.fillStyle="#1d9697";for(let x=0;x<7;x++)h.beginPath(),h.arc(30,108+x*36,11,0,Ii),h.fill(),h.fillStyle="#294b58",h.font="700 20px Arial",h.textAlign="left",h.fillText(["HOTEL MARIGOLD","PIER 9","FLAMINGO PARK","CASA PESCADO","SUNSET TACOS","LAGOON LOUNGE","DOWNTOWN"][x],56,115+x*36),h.fillStyle="#1d9697"}),d=new I(new st(.85,1.28),new dt({map:u,toneMapped:!1}));d.position.set(-1.005,1.5,-1.3),d.rotation.y=Math.PI/2,a.add(d)}function yy(i,e){let{group:t,addCollider:n,addUpdate:s}=i,r=e.minX,a=e.maxX,o=e.minZ,c=e.maxZ,l=(r+a)/2,u=(o+c)/2,d=a-r,h=c-o,f=4.7,g=ce(1386033,{roughness:.58,metalness:.2}),x=ce(1940380,{roughness:.52,metalness:.18}),p=ce(16765263,{roughness:.52}),m=ce(16739990,{roughness:.55}),v=new qe;t.add(v);let _=St(d,h,ce(2726304,{roughness:.6}),l,u,.045);v.add(_),xe(v,.42,f,h,g,r+.21,f/2,u),xe(v,d,f,.4,g,l,f/2,o+.2),xe(v,d,f,.4,g,l,f/2,c-.2);let E=Pt(512,384,(B,ae,F)=>{B.fillStyle="#103746",B.fillRect(0,0,ae,F);for(let ye=0;ye<14;ye++)B.strokeStyle=ye%2?"#27b7bc":"#ff7097",B.lineWidth=9,B.beginPath(),B.arc(256,190,40+ye*16,0,Ii),B.stroke();B.fillStyle="#fff1cf",B.font="900 66px Impact, sans-serif",B.textAlign="center",B.fillText("FRESH PAINT",256,178),B.font="900 46px Impact, sans-serif",B.fillStyle="#ffd358",B.fillText("NO QUESTIONS",256,230),B.font="700 22px Arial",B.fillStyle="#a5ece7",B.fillText("5 MINUTES  \u2022  ONE NEW ALIBI",256,326)}),A=new I(new st(h*.72,3.2),new dt({map:E,toneMapped:!1}));A.position.set(r+.45,2.25,u),A.rotation.y=Math.PI/2,v.add(A),xe(v,d+.8,.42,h+.8,g,l+.15,f+.18,u),xe(v,d+.95,.2,h+.95,m,l+.18,f+.48,u);for(let B=0;B<10;B++)xe(v,.22,.95,h/10-.12,B%2?p:m,a+.24,f-.56,o+(B+.5)*h/10);let w=Jt(5370341),C=Jt(16739998);for(let B of[o+.34,c-.34])xe(v,.26,3.9,.26,w,a+.22,1.98,B,{cast:!1});xe(v,.28,.28,h,C,a+.24,4.08,u,{cast:!1});let P=wn("SPRAY & PRAY",{w:1280,h:256,bg:"#16232e",fg:"#ffe999",accent:"#49ece0",sub:"FRESH PAINT  \u2022  LOST HEAT  \u2022  NO QUESTIONS",font:"900 126px Impact, Arial Black, sans-serif",border:10}),W=new I(new st(Math.min(13.5,h*.72),Math.min(13.5,h*.72)*.2),new dt({map:P,toneMapped:!1}));W.position.set(a+.22,f+1.72,u),W.rotation.y=Math.PI/2,v.add(W),xe(v,.16,1.3,.16,g,a-.7,f+.8,u-h*.28),xe(v,.16,1.3,.16,g,a-.7,f+.8,u+h*.28);let y=e.triggerX,M=e.triggerZ,U=Pt(512,512,(B,ae,F)=>{B.clearRect(0,0,ae,F),B.translate(256,256),B.strokeStyle="rgba(255,221,108,.9)",B.lineWidth=12,B.setLineDash([26,18]),B.beginPath(),B.arc(0,0,224,0,Ii),B.stroke(),B.setLineDash([]),B.fillStyle="rgba(23,184,180,.24)",B.beginPath(),B.arc(0,0,205,0,Ii),B.fill(),B.fillStyle="rgba(255,233,165,.95)",B.font="900 58px Impact, sans-serif",B.textAlign="center",B.fillText("WASH BAY",0,-12),B.font="700 27px Arial",B.fillStyle="rgba(255,245,220,.9)",B.fillText("SLOW DOWN INSIDE",0,34)}),N=new I(new Sn(e.radius,40),new dt({map:U,transparent:!0,depthWrite:!1,side:ct,toneMapped:!1,opacity:.88}));N.rotation.x=Math.PI/2,N.scale.x=-1,N.position.set(y,.047,M),v.add(N),n(r,a+.25,o,c,f+.6);let G=[],j=new dt({color:11464695,transparent:!0,opacity:.23,blending:Ms,depthWrite:!1,toneMapped:!1});for(let B=0;B<9;B++){let ae=new I(new Ie(.12+B%3*.06,10,7),j);ae.userData.dynamic=!0,ae.position.set(a+1.1+B%4*1,1.2+B%5*.7,o+2+B*3.7%(h-4)),ae.castShadow=!1,v.add(ae),G.push({m:ae,phase:B*1.37,y:ae.position.y,x:ae.position.x})}s((B,ae)=>{for(let F of G)F.m.position.y=F.y+Math.sin(ae*1.3+F.phase)*.28,F.m.position.x=F.x+Math.sin(ae*.7+F.phase)*.18})}function Od(i){let{group:e,rng:t,WORLD:n}=i,s=Pt(128,128,(g,x,p)=>{let m=g.createRadialGradient(64,64,2,64,64,64);m.addColorStop(0,"rgba(255,231,168,.95)"),m.addColorStop(.28,"rgba(255,202,112,.5)"),m.addColorStop(1,"rgba(255,180,90,0)"),g.fillStyle=m,g.fillRect(0,0,x,p)});i.haloMaterial=new $i({map:s,transparent:!0,blending:Ms,depthWrite:!1,toneMapped:!1,opacity:.7}),i.bannerMaterials=_y(i),xy(i);for(let g of i.SPRAY_SHACKS)yy(i,g);let r=0;for(let g=-126;g<=770;g+=36)n.crossZ.some(x=>Math.abs(g-x)<9)||g>118&&g<158||(Bd(i,-15.2,g,1,r%4),r++);let a=0;for(let g=-108;g<=758;g+=44)Math.abs(g-n.pier.z)<17||(Bd(i,19.35,g,-1,(a+1)%4),a++);let o=ce(3046786,{roughness:.66}),c=ce(16174218,{roughness:.72});for(let g of[-122,-68,-14,38,108,182,310,368,438,518,602,678,736]){if(Math.abs(g-n.pier.z)<15)continue;let x=new qe;x.position.set(17.75,.03,g),e.add(x);for(let p=0;p<4;p++)xe(x,.16,.055,2,c,.22-p*.17,.56,0);for(let p=0;p<3;p++)xe(x,.055,.15,2,c,-.45,.82+p*.18,0);xe(x,.08,.56,.1,o,0,.28,-.8),xe(x,.08,.56,.1,o,0,.28,.8),xe(x,.08,.66,.1,o,-.42,.84,-.8),xe(x,.08,.66,.1,o,-.42,.84,.8)}let l=ce(15851203,{roughness:.82}),u=ce(3050330,{roughness:.8}),d=[16739989,16765527,16773853,5035466];[-112,-44,22,102,178,210,272,356,450,538,606,644,722,756].forEach((g,x)=>{if(n.crossZ.some(v=>Math.abs(g-v)<8)||g>118&&g<156)return;let p=new qe;p.position.set(-18.5,.02,g),e.add(p),xe(p,1.15,.55,1.65,l,0,.275,0);let m=new I(new Ie(.62,10,8),u);m.position.y=.78,m.scale.set(.86,.62,1.16),p.add(m);for(let v=0;v<6;v++){let _=new I(new Ie(.095,6,5),ce(d[(v+x)%4],{roughness:.7}));_.position.set(Math.sin(v*2.1)*.43,.94+v%2*.16,-.62+v*.24),p.add(_)}});let f=ce(15227727,{roughness:.55});for(let g of[-72,42,204,330,472,632,734]){let x=new qe;x.position.set(-14.9,.03,g),e.add(x);let p=new I(new He(.12,.15,.5,9),f);p.position.y=.25,x.add(p);let m=new I(new Ie(.135,8,6),f);m.position.y=.52,x.add(m);for(let v of[-1,1]){let _=new I(new He(.075,.075,.28,8),f);_.rotation.z=Math.PI/2,_.position.set(v*.17,.32,0),x.add(_)}}kd(i,-18.15,-22),kd(i,-18.15,286)}var ji=Math.PI*2,Nn=(i,e,t)=>new k(i,e,t);function Hd(){let i=new qe,e=ce(16740255,{roughness:.6}),t=ce(16754373,{roughness:.65}),n=ce(14371455,{roughness:.65}),s=ce(3092537,{roughness:.55}),r=ce(16773851,{roughness:.6}),a=new I(new He(.035,.04,1.25,6),n);a.position.set(.08,.65,0),i.add(a);let o=new I(new He(.035,.035,.65,6),n);o.position.set(-.1,.92,.05),o.rotation.z=-.55,i.add(o);let c=new I(new He(.03,.035,.5,6),n);c.position.set(-.27,.62,.17),c.rotation.x=.9,i.add(c);let l=new I(new Ie(1,16,12),e);l.scale.set(.48,.35,.36),l.position.set(0,1.42,0),i.add(l);let u=new I(new Ie(1,14,9),t);u.scale.set(.34,.22,.25),u.position.set(-.02,1.5,-.05),u.rotation.z=-.16,i.add(u);let d=new I(new zt(.15,.42,7),n);d.rotation.x=-Math.PI/2-.35,d.position.set(.02,1.38,-.47),i.add(d);let h=[Nn(.22,1.56,.12),Nn(.34,1.86,.16),Nn(.29,2.19,.08),Nn(.12,2.38,.12),Nn(.3,2.44,.2)],f=new I(new gi(new pi(h),16,.088,8,!1),e);i.add(f);let g=new I(new Ie(.155,12,9),e);g.position.set(.31,2.45,.2),i.add(g);let x=new I(new zt(.09,.34,8),r);x.position.set(.43,2.38,.25),x.rotation.z=-1.9,i.add(x);let p=new I(new zt(.06,.14,7),s);p.position.set(.53,2.29,.25),p.rotation.z=-2.15,i.add(p);let m=new I(new Ie(.026,7,5),s);return m.position.set(.39,2.49,.31),i.add(m),i}function vy(i){let{group:e,addCollider:t,addUpdate:n,rng:s,WORLD:r}=i,a=r.park,o=(a.minX+a.maxX)/2,c=(a.minZ+a.maxZ)/2,l=a.maxX-a.minX,u=a.maxZ-a.minZ,d=ce(16777215,{map:Gt(i.textures.grass,5,24),roughness:.95}),h=St(l,u,d,o,c,.008);e.add(h);let f=ce(16777215,{map:Gt(i.textures.sidewalk,3,2),roughness:.9,color:16246475});e.add(St(l,2.25,f,o,c,.018)),e.add(St(2.1,u,f,o,c,.019));let g=new I(new Sn(5.6,32),ce(15850946,{roughness:.9}));g.rotation.x=-Math.PI/2,g.position.set(o,.024,325),g.receiveShadow=!0,e.add(g);let x=ce(16314329,{roughness:.7}),p=ce(16739741,{roughness:.58}),m=ce(2664357,{roughness:.55}),v=new qe;v.position.set(o,0,c),e.add(v);let _=new I(new He(3.25,3.45,.62,28),x);_.position.y=.31,_.castShadow=!0,v.add(_);let E=new I(new Tt(3.2,.18,8,30),p);E.rotation.x=Math.PI/2,E.position.y=.62,v.add(E);let A=new I(new Sn(2.95,28),ce(3785420,{roughness:.14,metalness:.2,emissive:941931,emissiveIntensity:.35}));A.rotation.x=-Math.PI/2,A.position.y=.64,v.add(A);let w=new I(new He(.7,.95,.9,12),x);w.position.y=.95,v.add(w);let C=new I(new He(.42,.58,.4,10),p);C.position.y=1.56,v.add(C);let P=Hd();P.position.set(.2,1.7,-.2),P.scale.setScalar(1.06),P.rotation.y=-.25,v.add(P);for(let ue=0;ue<12;ue++){let ve=ue/12*ji,me=new I(new Ie(.06,6,5),Jt(13171711));me.position.set(Math.cos(ve)*2.25,.7+ue%2*.08,Math.sin(ve)*2.25),v.add(me)}t(o-3.35,o+3.35,c-3.35,c+3.35,1.6);for(let[ue,ve,me,Te]of[[o+10.2,c-24,.55,.5],[o-9.2,c+36,.5,-.8],[o+9.5,c+59,.5,.9]]){let Se=Hd();Se.position.set(ue,.6,ve),Se.scale.setScalar(me),Se.rotation.y=Te,e.add(Se);let ke=new I(new He(.6,.72,.6,10),x);ke.position.set(ue,.3,ve),ke.castShadow=!0,e.add(ke)}let W=new qe;W.position.set(o-8,0,c+51),e.add(W);let y=new I(new He(3.2,3.4,.45,8),x);y.position.y=.225,y.castShadow=!0,W.add(y);for(let ue=0;ue<6;ue++){let ve=ue/6*ji+.26,me=xe(W,.2,3.2,.2,ce(16774108,{roughness:.6}),Math.cos(ve)*2.75,2.04,Math.sin(ve)*2.75)}let M=new I(new zt(4.05,1.8,8),m);M.position.y=4.6,M.rotation.y=.39,M.castShadow=!0,W.add(M);let U=new I(new Tt(3.72,.14,6,8),p);U.rotation.x=Math.PI/2,U.position.y=3.74,U.rotation.z=.39,W.add(U);let N=new I(new Ie(.24,10,8),Jt(16766311));N.position.y=5.62,W.add(N),t(o-11.4,o-4.6,c+47.6,c+54.4,3.5);let G=wn("FLAMINGO PARK",{w:1280,h:256,bg:"#1e858b",fg:"#fff1d2",accent:"#ffce5c",sub:"PELICANS WELCOME  \u2022  BIKES BORROWED",font:"900 118px Impact, Arial Black, sans-serif",border:10});for(let ue of[-3.7,3.7])xe(e,.34,4.1,.34,m,o+ue,2.05,a.maxZ-1.2);let j=new I(new st(8,1.6),new bt({map:G,roughness:.55,side:ct}));j.position.set(o,4.22,a.maxZ-1.2),j.rotation.y=Math.PI,e.add(j),xe(e,.26,.26,.3,m,o,4.22,a.maxZ-1.2);let B=ce(8411197,{roughness:.9}),ae=[ce(2919255,{roughness:.86}),ce(4696674,{roughness:.84}),ce(7520112,{roughness:.82})],F=[[-72,264,1.2],[-55,272,1.05],[-72.5,300,1.1],[-51,292,.95],[-73,334,1.15],[-54,346,1],[-71,362,1.05],[-51.5,388,1.15],[-76,393,.95],[-56,315,.9],[-77,305,.82],[-50.5,365,.9]],ye=[];for(let[ue,ve,me]of F){let Te=new qe;Te.position.set(ue,0,ve),e.add(Te);let Se=new I(new He(.22*me,.36*me,2.8*me,8),B);Se.position.y=1.4*me,Se.castShadow=!0,Te.add(Se);let ke=new qe;ke.position.y=3.2*me,ke.userData.dynamic=!0,Te.add(ke);for(let Ze=0;Ze<4;Ze++){let Qe=Ze*1.57+ve,V=new I(new Ro(1,1),ae[Ze%3]);V.scale.set((1.45+Ze%2*.35)*me,(1+Ze%3*.14)*me,(1.3+Ze%2*.3)*me),V.position.set(Math.cos(Qe)*.82*me,(Ze===0?.55:.2)*me,Math.sin(Qe)*.82*me),V.castShadow=!0,ke.add(V)}ye.push({crown:ke,phase:ue*.31,amp:.018})}n((ue,ve)=>{for(let me of ye)me.crown.rotation.z=Math.sin(ve*.7+me.phase)*me.amp,me.crown.rotation.x=Math.cos(ve*.55+me.phase)*me.amp*.7});let _e=ce(8280124,{roughness:.95}),we=[16740249,16766042,16773851,10778856,5560778];[[-70,279],[-57,287],[-70,340],[-56,383],[-68,392]].forEach(([ue,ve],me)=>{xe(e,4.3,.3,2.3,ce(15324598,{roughness:.85}),ue,.17,ve),xe(e,3.75,.16,1.8,_e,ue,.33,ve);for(let Te=0;Te<12;Te++){let Se=new I(new Ie(.13,6,5),ae[Te%3]);Se.position.set(ue-1.6+Te%6*.64,.44,ve-.5+Math.floor(Te/6)*1),Se.scale.y=.65,e.add(Se);let ke=new I(new Ie(.085,6,5),ce(we[(Te+me)%we.length],{roughness:.65}));ke.position.set(Se.position.x,.57,Se.position.z),e.add(ke)}});let Ye=ce(2523010,{roughness:.65}),oe=ce(15911046,{roughness:.74});for(let[ue,ve,me]of[[o-4,c-12,Math.PI/2],[o+4,c-12,-Math.PI/2],[o-4,c+12,Math.PI/2],[o+4,c+12,-Math.PI/2],[o-14,c-34,0]]){let Te=new qe;Te.position.set(ue,.02,ve),Te.rotation.y=me,e.add(Te);for(let Se=0;Se<3;Se++)xe(Te,1.85,.07,.15,oe,0,.56,-.15+Se*.16);for(let Se=0;Se<2;Se++)xe(Te,1.85,.15,.06,oe,0,.82+Se*.18,.28);xe(Te,.1,.55,.46,Ye,-.72,.285,0),xe(Te,.1,.55,.46,Ye,.72,.285,0)}for(let[ue,ve]of[[o-3.8,302],[o+3.8,302],[o-3.8,349],[o+3.8,349]]){xe(e,.1,2.7,.1,m,ue,1.38,ve);let me=new I(new Ie(.22,10,8),Jt(16770212));if(me.position.set(ue,2.82,ve),e.add(me),i.haloMaterial){let Te=new Ci(i.haloMaterial);Te.position.set(ue,2.82,ve),Te.scale.set(2.1,2.1,1),e.add(Te)}}}function My(i){let{group:e,addCollider:t,addUpdate:n,rng:s,WORLD:r}=i,a=i.textures.sand,o=r.pier.z,c=[16739469,16765010,4573373,16750934,10649058,16642520],l=c.map(y=>ce(y,{roughness:.82,side:ct})),u=ce(16774367,{roughness:.8}),d=ce(16248545,{roughness:.52,metalness:.25}),h=[16743327,3852222,16766044,9071837,16747862,6537190].map(y=>ce(y,{roughness:.9,side:ct})),f=new zt(1.95,.64,10,1,!0),g=new He(.04,.055,2.75,8);function x(y,M,U,N=!1){let G=new qe;G.position.set(y,.02,M),G.rotation.y=s()*ji,e.add(G);let j=new qe;j.rotation.z=(s()-.5)*.22,j.rotation.x=(s()-.5)*.14,G.add(j);let B=new I(g,d);B.position.y=1.37,B.castShadow=!0,j.add(B);let ae=new I(f,l[U%l.length]);ae.position.y=2.82,ae.castShadow=!0,j.add(ae);let F=new I(new Tt(1.88,.055,6,12),u);F.rotation.x=Math.PI/2,F.position.y=2.52,j.add(F);let ye=new I(new Ie(.09,7,5),u);ye.position.y=3.18,j.add(ye);for(let _e=0;_e<2;_e++){let we=y-1.55+_e*2.9+s()*.45,Be=M+1.25+s()*.8,Ye=St(1.05,1.95,h[(U+_e+1)%h.length],we,Be,.036,!1);Ye.rotation.y=(s()-.5)*.35,e.add(Ye);let oe=St(1.1,.25,u,we,Be+.42,.041,!1);oe.rotation.y=Ye.rotation.y,e.add(oe)}if(N){let _e=new qe;_e.position.set(y+1.9,.3,M+.3),e.add(_e);let we=new I(new Ie(.28,14,10),ce(c[(U+2)%4],{roughness:.55}));_e.add(we);for(let Be=0;Be<2;Be++){let Ye=new I(new Tt(.283,.028,5,16),u);Ye.rotation.x=.7+Be*.75,_e.add(Ye)}}}for(let y=0;y<26;y++){let M=-124+y*35+s()*10;Math.abs(M-o)<25&&(M+=52),M>784&&(M=776),[20,350,650].some(N=>Math.abs(M-N)<11)&&(M+=14),Math.abs(M-176)<8&&(M+=11);let U=23.2+s()*21.5;x(U,M,y,y%4===0),U<33&&y%2===0&&x(U+5+s()*1.3,M+4+s()*2,y+3,!1)}let p=ce(9402731,{roughness:.94});for(let y=0;y<14;y++){let M=new I(new Ao(.46+s()*.38,0),p);M.position.set(49.8+s()*1.8,.16,-142+y*66+s()*20),M.rotation.set(s()*2,s()*3,s()*2),M.scale.y=.62,e.add(M)}let m=[16739727,16766298,3589563,5861346,16749142];for(let y=0;y<5;y++){let M=39.6+y*.85,U=114+y*.55,N=new I(new mi(.23,1.55,4,10),ce(m[y],{roughness:.42}));N.scale.z=.16,N.position.set(M,1.05,U),N.rotation.z=(y%2?-1:1)*(.08+y*.02),N.rotation.x=.12,N.castShadow=!0,e.add(N);let G=new I(new zt(.09,.3,4),ce(16773589));G.position.set(M+.13,.28,U+.04),G.rotation.z=-1.1,e.add(G)}let v=[{body:16773850,accent:16739466,roof:2995629,trim:16765787},{body:16769930,accent:2860974,roof:16743256,trim:16773852},{body:16765894,accent:4241826,roof:8939472,trim:16769929}];function _(y,M,U){let N=v[U],G=new qe;G.position.set(y,.02,M),e.add(G);let j=ce(N.body,{roughness:.76}),B=ce(N.accent,{roughness:.65}),ae=ce(N.roof,{roughness:.62}),F=ce(N.trim,{roughness:.65});for(let Te of[-1.2,1.2])for(let Se of[-1.15,1.15])xe(G,.16,2.25,.16,F,Te,1.125,Se);Pi(G,Nn(-1.2,.3,1.15),Nn(1.2,2,1.15),.055,B,6),Pi(G,Nn(1.2,.3,-1.15),Nn(-1.2,2,-1.15),.055,B,6),xe(G,3.35,.2,3.25,F,0,2.28,0),xe(G,2.6,2.05,2.45,j,0,3.4,0),xe(G,2.76,.22,2.62,B,0,2.48,0);let ye=ce(1391689,{roughness:.16,metalness:.45}),_e=new I(new st(1.75,.88),ye);_e.position.set(-1.315,3.55,0),_e.rotation.y=-Math.PI/2,G.add(_e);let we=xe(G,.06,.12,1.95,F,-1.34,3.07,0);xe(G,.06,.11,1.95,F,-1.34,4.03,0),xe(G,1.95,.11,.06,F,0,4.03,-1.24);let Be=new I(new zt(2.55,1.05,4),ae);Be.position.set(0,5,0),Be.rotation.y=Math.PI/4,Be.scale.z=.92,Be.castShadow=!0,G.add(Be),xe(G,.08,2.6,.08,d,.85,5.8,-.6);let Ye=new st(1.05,.6,3,1);Ye.translate(.525,0,0);let oe=new I(Ye,ce(N.accent,{side:ct,roughness:.7}));oe.userData.dynamic=!0,oe.position.set(.89,6.75,-.6),oe.rotation.y=Math.PI/2,G.add(oe);let ue=wn("LIFEGUARD",{w:640,h:130,bg:"#fff2d9",fg:"#1b767c",accent:N.accent,font:"900 76px Impact, Arial Black, sans-serif",border:7,glow:!1}),ve=new I(new st(2.25,.45),new dt({map:ue,toneMapped:!1}));ve.position.set(-1.33,4.36,0),ve.rotation.y=-Math.PI/2,G.add(ve);let me=xe(G,1.08,.12,4.5,F,.3,1.22,3.45,{rx:-.52});for(let Te=0;Te<7;Te++)xe(G,1.12,.035,.12,B,.3,.27+Te*.29,1.7+Te*.52,{rx:-.52});t(y-1.85,y+1.85,M-1.75,M+1.95,2.4),n((Te,Se)=>{oe.rotation.z=Math.sin(Se*3.4+U)*.1})}_(42,20,0),_(42,350,1),_(41.5,650,2);let E=34.6,A=176;for(let y of[A-5.5,A+5.5]){let M=new I(new He(.08,.1,2.55,8),d);M.position.set(E,1.3,y),M.castShadow=!0,e.add(M);let U=new I(new Ie(.13,8,6),ce(16740234));U.position.set(E,2.62,y),e.add(U)}let w=Pt(512,96,(y,M,U)=>{y.clearRect(0,0,M,U),y.strokeStyle="rgba(255,249,232,.88)",y.lineWidth=2.4;for(let N=0;N<=M;N+=24)y.beginPath(),y.moveTo(N,0),y.lineTo(N,U),y.stroke();for(let N=0;N<=U;N+=16)y.beginPath(),y.moveTo(0,N),y.lineTo(M,N),y.stroke()}),C=new I(new st(11,.98),new bt({map:w,transparent:!0,side:ct,roughness:.8,depthWrite:!1}));C.rotation.y=Math.PI/2,C.position.set(E,1.78,A),e.add(C);for(let y of[1.31,2.25]){let M=xe(e,.035,.085,11.15,u,E,y,A)}let P=ce(15529966,{roughness:.9,transparent:!0,opacity:.72});e.add(St(12.4,.13,P,E,A-6.2,.038,!1)),e.add(St(12.4,.13,P,E,A+6.2,.038,!1)),e.add(St(.13,12.5,P,E-6.2,A,.038,!1)),e.add(St(.13,12.5,P,E+6.2,A,.038,!1));let W=ce(13872499,{roughness:.97});for(let[y,M,U]of[[30.5,-18,1],[36,492,1.25]]){let N=new qe;N.position.set(y,.02,M),N.scale.setScalar(U),e.add(N),xe(N,2.4,.65,2.1,W,0,.325,0);for(let[G,j]of[[-1.02,-.86],[1.02,-.86],[-1.02,.86],[1.02,.86],[0,.3]]){xe(N,.62,1,.62,W,G,.82,j),xe(N,.8,.18,.8,W,G,1.38,j);let B=new I(new zt(.54,.62,4),W);B.position.set(G,1.76,j),B.rotation.y=Math.PI/4,B.castShadow=!0,N.add(B);let ae=new I(new st(.34,.24),ce(16739728,{side:ct}));ae.position.set(G+.2,2.2,j),N.add(ae)}}}function Ey(i){let{group:e,addUpdate:t,rng:n,WORLD:s}=i,r=s.pier,a=Pt(64,256,(p,m,v)=>{let _=p.createLinearGradient(0,0,0,v);_.addColorStop(0,"#8d6849"),_.addColorStop(.5,"#a9825b"),_.addColorStop(1,"#765438"),p.fillStyle=_,p.fillRect(0,0,m,v);for(let E=0;E<v;E+=16)p.fillStyle="rgba(57,35,19,.32)",p.fillRect(0,E,m,4),p.fillStyle="rgba(255,223,170,.16)",p.fillRect(0,E+5,m,2);for(let E=0;E<70;E++)p.fillStyle="rgba(52,31,17,.15)",p.fillRect(E*37%m,E*91%v,2,8+E%4*2)}),o=ce(16777215,{map:Gt(a,1,4),roughness:.92}),c=Nd(4.6,1.42),l=new bt({vertexColors:!0,side:ct,roughness:.74,metalness:0}),u=[];function d(p,m,v,_,E,A=1){let w=new pi([Nn(0,0,0),Nn(_*.18,v*.34,E*.18),Nn(_*.62,v*.7,E*.62),Nn(_,v,E)]),C=new I(new gi(w,9,.21,7,!1),o);C.position.set(p,.02,m),C.scale.setScalar(A),C.castShadow=!0,e.add(C);let P=p+_*A,W=.02+v*A,y=m+E*A,M=n()*ji,U=n()*ji,N=10;for(let B=0;B<N;B++){let ae=B<4,F=U+B/N*ji+(n()-.5)*.25,ye=ae?-.62+n()*.2:.02+(n()-.5)*.22+B%2*.1;u.push({x:P,y:W,z:y,yaw:F,tilt:ye,roll:(n()-.5)*.18,scale:A*(ae?.74+n()*.16:.86+n()*.26),phase:M,k:B})}let G=ce(7162928,{roughness:.9}),j=new I(new Ie(.2*A,7,5),G);j.position.set(P+.14*A,W-.18*A,y+.1*A),j.castShadow=!0,e.add(j)}for(let p=-146;p<=790;p+=22.5)Math.abs(p-r.z)<17||d(17.05+n()*.45,p+(n()-.5)*3.5,8.1+n()*2.2,-.55+n()*1.15,-.6+n()*1.2,.93+n()*.16);for(let p=-138;p<=758;p+=26.5)s.crossZ.some(m=>Math.abs(p-m)<9.5)||p>117&&p<158||d(-16.35+n()*.35,p+(n()-.5)*2.5,7.5+n()*2,.35+n()*.65,-.55+n()*1.1,.9+n()*.16);for(let p=-132;p<=766;p+=37)Math.abs(p-r.z)<20||[20,350,650].some(m=>Math.abs(p-m)<10)||Math.abs(p-176)<9||d(22.7+n()*5.2,p+(n()-.5)*7.5,5.8+n()*2.3,-.8+n()*1.6,-.9+n()*1.8,.8+n()*.16);for(let[p,m]of[[-74,258],[-55,258],[-51.5,270],[-76,288],[-52,303],[-74,318],[-51.5,336],[-75,349],[-52.5,359],[-75,382],[-52,394],[-58,396]])d(p,m,7.2+n()*2.2,(n()-.5)*1.8,(n()-.5)*2,.86+n()*.16);d(21.5,-42,11.3,1.4,-.8,1.12),d(23.6,292,10.4,-1.25,.75,1.1),d(21,612,10.7,1.1,-.6,1.1);let h=new bn(c,l,u.length);h.castShadow=!0,h.receiveShadow=!1,h.frustumCulled=!1,h.instanceMatrix.setUsage(Uo),e.add(h);let f=new Ct,g=new zn;function x(p){for(let m=0;m<u.length;m++){let v=u[m],_=Math.sin(p*.74+v.phase+v.k*.45),E=Math.sin(p*1.5+v.phase*2.1+v.k)*.4;f.position.set(v.x+_*.035,v.y+E*.02,v.z),g.set(v.tilt+_*.03+E*.018,v.yaw+_*.065+E*.035,v.roll+_*.035,"YXZ"),f.quaternion.setFromEuler(g),f.scale.setScalar(v.scale),f.updateMatrix(),h.setMatrixAt(m,f.matrix)}h.instanceMatrix.needsUpdate=!0}x(0),t((p,m)=>x(m))}function Ty(i){let{group:e,addUpdate:t,rng:n}=i,s=[16773335,16743571,4045748,16765536,9073368],r=[16774111,16766918,16774111,13628395,16769772],a=[];[[96,120,7,0],[160,395,10,1],[128,545,8,2],[235,205,12,3],[188,690,9,4],[92,700,7,2]].forEach(([_,E,A,w],C)=>{let P=new qe;P.position.set(_,.05,E),P.userData.dynamic=!0,e.add(P);let W=ce(s[w],{roughness:.45}),y=new I(new Ie(1,14,8),W);y.scale.set(2.3,.42,.58),y.position.y=.2,P.add(y),xe(P,2.2,.12,.76,ce(16115146,{roughness:.7}),-.1,.48,0),xe(P,1,.55,.62,ce(16773336,{roughness:.72}),-.5,.78,0);let M=ce(15194303,{roughness:.5,metalness:.2});xe(P,.08,8.2,.08,M,.3,4.7,0),xe(P,2.5,.06,.06,M,1.45,2,0);let U=new Dn;U.moveTo(.36,1.8),U.lineTo(.38,8.55),U.quadraticCurveTo(1.5,6,2.55,2.15),U.lineTo(.36,1.8);let N=new bt({color:r[w],roughness:.8,side:ct}),G=new I(new Gn(U),N);G.position.z=.06,P.add(G);let j=new Dn;j.moveTo(.25,8.25),j.lineTo(.25,1.2),j.lineTo(-2.1,1.2),j.lineTo(.25,8.25);let B=new I(new Gn(j),new bt({color:16774630,roughness:.8,side:ct}));B.position.z=-.05,P.add(B);let ae=xe(P,2.1,.16,.07,ce(2133910,{roughness:.6}),0,8.58,.02),F=new st(.72,.38,3,1);F.translate(.36,0,0);let ye=new I(F,ce(16739469,{side:ct}));ye.position.set(.34,8.8,0),P.add(ye);let _e=new Dn;_e.moveTo(-1.8,-.45),_e.lineTo(-7,-1.5),_e.lineTo(-5.2,0),_e.lineTo(-7,1.5),_e.lineTo(-1.8,.45),_e.lineTo(-1.8,-.45);let we=new I(new Gn(_e),new dt({color:16187386,transparent:!0,opacity:.28,depthWrite:!1}));we.rotation.x=-Math.PI/2,we.position.y=-.02,P.add(we),a.push({b:P,bx:_,bz:E,range:A,phase:C*1.7,yaw:(n()-.5)*.5})}),t((_,E)=>{for(let A of a)A.b.position.x=A.bx+Math.sin(E*.075+A.phase)*A.range,A.b.position.z=A.bz+Math.cos(E*.06+A.phase)*A.range*.7,A.b.position.y=.06+Math.sin(E*.8+A.phase)*.12,A.b.rotation.y=A.yaw+Math.sin(E*.05+A.phase)*.25,A.b.rotation.z=Math.sin(E*.62+A.phase)*.055,A.b.rotation.x=Math.sin(E*.5+A.phase*1.3)*.03});let c=ce(16774374,{roughness:.8}),l=new bt({color:16313824,roughness:.8,side:ct}),u=new bt({color:4871259,roughness:.8,side:ct}),d=ce(16757299,{roughness:.55});function h(_){let E=new Dn,A=_?-1:1;return E.moveTo(0,0),E.lineTo(A*.56,.34),E.lineTo(A*1.25,.2),E.lineTo(A*1.08,.02),E.lineTo(A*.62,-.16),E.lineTo(0,-.12),E.lineTo(0,0),new Gn(E)}let f=h(!1),g=h(!0),x=(()=>{let _=new Dn;return _.moveTo(.88,.26),_.lineTo(1.42,.22),_.lineTo(1.1,-.04),_.lineTo(.78,.02),_.lineTo(.88,.26),new Gn(_)})(),p=(()=>{let _=new Dn;return _.moveTo(-.88,.26),_.lineTo(-1.42,.22),_.lineTo(-1.1,-.04),_.lineTo(-.78,.02),_.lineTo(-.88,.26),new Gn(_)})(),m=[{x:18,z:-24,y:19,r:19,n:4,speed:.28},{x:94,z:255,y:27,r:25,n:4,speed:.22},{x:-62,z:322,y:21,r:23,n:3,speed:.3},{x:26,z:520,y:18,r:20,n:3,speed:.25},{x:34,z:710,y:16,r:18,n:3,speed:.26}],v=[];m.forEach((_,E)=>{for(let A=0;A<_.n;A++){let w=new qe;w.userData.dynamic=!0,e.add(w);let C=new I(new Ie(1,10,7),c);C.scale.set(.18,.14,.54),w.add(C);let P=new I(new Ie(.13,9,7),c);P.position.set(0,.08,.48),w.add(P);let W=new I(new zt(.055,.27,6),d);W.rotation.x=Math.PI/2,W.position.set(0,.05,.71),w.add(W);let y=new I(new zt(.14,.34,5),l);y.rotation.x=-Math.PI/2,y.position.set(0,.02,-.6),w.add(y);let M=new I(f,l);M.rotation.x=-Math.PI/2,M.position.set(.1,.08,.05),w.add(M);let U=new I(x,u);U.rotation.x=-Math.PI/2,U.position.set(.1,.082,.05),M.add(U),U.position.set(.95,0,.03),U.rotation.x=0;let N=new I(g,l);N.rotation.x=-Math.PI/2,N.position.set(-.1,.08,.05),w.add(N);let G=new I(p,u);G.rotation.x=0,N.add(G),G.position.set(-.95,0,.03),w.scale.setScalar(1.15+A%2*.22),v.push({g:w,wingR:M,wingL:N,fl:_,a:A/_.n*ji+E*.8+(n()-.5)*.3,y:_.y+(A%3-1)*2.2,r:_.r*(.78+A*.08),phase:n()*ji,rate:4.2+n()*1.6})}}),t((_,E)=>{for(let A of v){A.a+=_*A.fl.speed;let w=A.fl.x+Math.cos(A.a)*A.r,C=A.fl.z+Math.sin(A.a)*A.r;A.g.position.set(w,A.y+Math.sin(E*.45+A.phase)*1.3,C),A.g.rotation.set(.08*Math.sin(E*.7+A.phase),-A.a+Math.PI*.03,.26);let P=Math.sin(E*A.rate+A.phase)*.55+.06;A.wingR.rotation.z=P,A.wingL.rotation.z=-P}})}function Fd(i){Ey(i),My(i),vy(i),Ty(i)}function by(i){if(!i||i.isShaderMaterial)return null;let e=i.map?i.map.uuid:"",t=i.color?i.color.getHexString():"",n=i.emissive?i.emissive.getHexString():"";return[i.type,t,e,i.roughness??"",i.metalness??"",n,i.emissiveIntensity??"",i.transparent?1:0,i.opacity??1,i.alphaTest??0,i.side??0,i.vertexColors?1:0,i.flatShading?1:0,i.toneMapped===!1?0:1,i.fog===!1?0:1,i.depthWrite===!1?0:1,i.polygonOffset?1:0].join("|")}function zd(i,e,t){if(!i.length)return null;let n=[],s=[],r=[],a=0,o=!1,c=!1,l=new vt;for(let m of i){let v=m.geometry;if(!v||!v.attributes||!v.attributes.position)continue;let _=v.index?v.toNonIndexed():v.clone();_.attributes.normal||_.computeVertexNormals(),l.multiplyMatrices(t,m.matrixWorld),_.applyMatrix4(l);let E=_.attributes.position,A=_.attributes.normal,w=_.attributes.uv,C=E.array,P=A.array,W=E.count;a+=W,n.push(new Float32Array(C.subarray(0,W*3))),s.push(new Float32Array(P.subarray(0,W*3))),w?r.push(new Float32Array(w.array.subarray(0,W*2))):r.push(new Float32Array(W*2)),o=o||m.castShadow,c=c||m.receiveShadow,_.dispose()}if(!a)return null;let u=new Float32Array(a*3),d=new Float32Array(a*3),h=new Float32Array(a*2),f=0,g=0;for(let m=0;m<n.length;m++)u.set(n[m],f),d.set(s[m],f),f+=n[m].length,h.set(r[m],g),g+=r[m].length;let x=new Yt;x.setAttribute("position",new en(u,3)),x.setAttribute("normal",new en(d,3)),x.setAttribute("uv",new en(h,2)),x.computeBoundingSphere(),x.computeBoundingBox();let p=new I(x,i[0].material);return p.castShadow=o,p.receiveShadow=c,p.frustumCulled=!0,p.userData.merged=!0,e.add(p),p}function un(i,e=null,t=!0){if(!i)return 0;t&&i.updateMatrixWorld(!0);let n=new vt().copy(i.matrixWorld).invert(),s=new Map;for(let a of i.children.slice()){if(!a.isMesh||a.isInstancedMesh||a.isSkinnedMesh||a.isSprite||!a.visible||e&&e.has(a)||a.userData.dynamic||a.userData.noMerge)continue;let o=a.material;if(!o||Array.isArray(o)||o.isShaderMaterial||o.transparent||o.vertexColors||a.geometry&&a.geometry.attributes.color)continue;let c=s.get(o.uuid);c||(c={material:o,meshes:[]},s.set(o.uuid,c)),c.meshes.push(a)}let r=0;for(let a of s.values())if(!(a.meshes.length<2||!zd(a.meshes,i,n)))for(let c of a.meshes)c.parent&&c.parent.remove(c),r++;return r}function Vd(i){i.updateMatrixWorld(!0);let e=new vt().copy(i.matrixWorld).invert(),t=new Map,n=new Map;function s(o){if(!(o!==i&&(o.userData.dynamic||o.userData.noMerge))){if(o.isMesh&&o!==i){let c=o.material;if(!o.isInstancedMesh&&!o.isSkinnedMesh&&!o.isSprite&&o.visible&&c&&!Array.isArray(c)&&!c.isShaderMaterial&&!c.isSpriteMaterial&&!c.transparent&&!!c.depthWrite&&!(c.userData&&c.userData.dynamic)&&!c.vertexColors&&!(o.geometry&&o.geometry.attributes.color)&&o.renderOrder===0&&!o.userData.dynamic){let u=by(c);if(u){let d=t.get(u);d||(d=c,t.set(u,d));let h=n.get(d.uuid);h||(h={material:d,meshes:[]},n.set(d.uuid,h)),h.meshes.push(o)}}}for(let c of o.children.slice())s(c)}}s(i);let r=0,a=0;for(let o of n.values())if(!(o.meshes.length<2||!zd(o.meshes,i,e))){a++;for(let l of o.meshes)l.parent&&l.parent.remove(l),r++}return{removed:r,mergedGroups:a}}var ot={zMin:-160,zMax:810,roadHalf:14,promenadeEnd:18.7,sandEnd:51.5,crossZ:[70,240,410,580],innerX:[-130,-86,-42],park:{minX:-80,maxX:-48,minZ:248,maxZ:402},pier:{x0:24,x1:186,z:150,half:10.5,deckY:.06},sunDir:{x:.39,y:.17,z:.9},bounds:{minX:-156,maxXBeach:50.4,maxXPier:181,minZ:-149,maxZ:800}},yr=[{id:"ocean",name:"Spray & Pray \u2014 Ocean Drive",short:"Ocean Drive",triggerX:-11.7,triggerZ:138,radius:5.8,minX:-32,maxX:-17,minZ:128,maxZ:148},{id:"flamingo",name:"Spray & Pray \u2014 Flamingo Park",short:"Flamingo Park",triggerX:-87.3,triggerZ:322,radius:5.8,minX:-101.6,maxX:-92.3,minZ:312,maxZ:332}],wh=[{key:"coral",wall:"#f2a9a2",trim:"#fff2df",accent:"#f06b84",glass:"#3e748c"},{key:"mint",wall:"#8dd9cc",trim:"#fff3da",accent:"#ff8d78",glass:"#347385"},{key:"butter",wall:"#f4d084",trim:"#fff4d8",accent:"#22b6ae",glass:"#3c7788"},{key:"lilac",wall:"#dcc0ea",trim:"#fff2f9",accent:"#8e66cb",glass:"#466788"},{key:"sky",wall:"#92cae6",trim:"#fff4e3",accent:"#ff945b",glass:"#2e6c87"},{key:"peach",wall:"#f6b997",trim:"#fff1dc",accent:"#30a9a0",glass:"#3e7180"},{key:"sage",wall:"#b8dcb0",trim:"#fff5df",accent:"#f48776",glass:"#3b7376"},{key:"cream",wall:"#f1dbc9",trim:"#ffffff",accent:"#2bb5a8",glass:"#386f83"},{key:"orange",wall:"#eea071",trim:"#fff1d6",accent:"#1f9c9b",glass:"#3c6c86"},{key:"noir",wall:"#28242a",trim:"#d2ad5c",accent:"#ffcb58",glass:"#1f3642"}],Sy={coral:0,pink:0,mint:1,butter:2,yellow:2,lilac:3,purple:3,sky:4,blue:4,teal:4,peach:5,sage:6,cream:7,orange:8,noir:9},wy={0:[{z0:-134,z1:-82,name:"HOTEL MARIGOLD",short:"MARIGOLD",pal:"coral",floors:6,roofSign:!0,wallBg:"#b93f61"},{z0:-77,z1:-2,name:"TIKI TIDE",short:"TIKI TIDE",pal:"mint",floors:4,wallBg:"#176d76"},{z0:3,z1:60,name:"COCONUT CLUB",short:"COCONUT",pal:"butter",floors:4,wallBg:"#c7623e"}],1:[{z0:78,z1:120,name:"PALMS MOTOR INN",short:"PALMS",pal:"sky",floors:5,wallBg:"#1e6c7e"},{z0:160,z1:230,name:"SEA BREEZE",short:"SEA BREEZE",pal:"butter",floors:4,wallBg:"#1c8086"}],2:[{z0:248,z1:312,name:"THE PELICAN",short:"PELICAN",pal:"coral",floors:5,wallBg:"#8a304b"},{z0:317,z1:356,name:"SUNSET TACOS",short:"TACOS",pal:"orange",floors:3,wallBg:"#b8462e"},{z0:361,z1:402,name:"VINYL & VINO",short:"VINYL",pal:"lilac",floors:4,wallBg:"#523986"}],3:[{z0:420,z1:436,name:"CORAL COURT",short:"CORAL",pal:"peach",floors:3,wallBg:"#a54860"},{z0:440,z1:552,name:"CASA PESCADO",short:"CASA PESCADO",pal:"noir",floors:4,special:!0,roofSign:!0},{z0:558,z1:572,name:"SALT & SEA",short:"SALT",pal:"mint",floors:3,wallBg:"#19747d"}],4:[{z0:590,z1:662,name:"FLAMINGO ARMS",short:"FLAMINGO",pal:"coral",floors:5,wallBg:"#b13e5c"},{z0:667,z1:748,name:"LAGOON LOUNGE",short:"LAGOON",pal:"mint",floors:4,wallBg:"#1d737a"}]},Ay=[[-136,62],[78,232],[248,402],[418,572],[588,748]],Ry=[[-156,-136],[-124,-92],[-80,-48],[-36,-20]];function Cy(i,e,t){return Pt(256,512,(n,s,r)=>{n.fillStyle=i.wall,n.fillRect(0,0,s,r);for(let h=0;h<320;h++)n.fillStyle=h%2?"rgba(255,255,255,.045)":"rgba(60,35,25,.04)",n.fillRect((h*73+t*31)%s,(h*127+t*17)%r,2+h%3,1+h%2);n.fillStyle=i.trim,n.fillRect(0,0,9,r),n.fillRect(s-9,0,9,r),n.fillStyle=i.trim,n.fillRect(0,0,s,18),n.fillStyle=i.accent,n.fillRect(0,18,s,5),n.fillStyle="rgba(45,30,25,.16)",n.fillRect(0,23,s,4);for(let h=0;h<5;h++)n.beginPath(),n.arc(48+h*40,10,4,0,Math.PI*2),n.fillStyle=i.accent,n.fill();let a=34,o=90,c=r-a-o-4,l=c/e;for(let h=0;h<e;h++){let f=a+h*l;n.fillStyle="rgba(60,38,28,.13)",n.fillRect(9,f+l-3,s-18,3);for(let g=0;g<3;g++){let x=21+g*76,p=54,m=f+l*.19,v=l*.53;n.fillStyle="rgba(40,30,30,.2)",n.fillRect(x-2,m-1,p+10,v+10),n.fillStyle=i.trim,n.fillRect(x-6,m-6,p+12,v+12);let _=(h*7+g*3+t*5+2)%13===0,E=n.createLinearGradient(x,m,x+p,m+v);if(_?(E.addColorStop(0,"#ffe1a6"),E.addColorStop(1,"#ef9e5d")):(E.addColorStop(0,"#5f93aa"),E.addColorStop(.52,"#add0d5"),E.addColorStop(1,"#47778d")),n.fillStyle=E,n.fillRect(x,m,p,v),n.fillStyle="rgba(255,255,255,.2)",n.beginPath(),n.moveTo(x+p*.12,m),n.lineTo(x+p*.42,m),n.lineTo(x+p*.16,m+v),n.lineTo(x,m+v),n.lineTo(x,m+v*.34),n.closePath(),n.fill(),!_&&(h+g+t)%3===0&&(n.fillStyle="rgba(255,241,217,.55)",n.fillRect(x+2,m+2,p*.24,v-4)),n.fillStyle=i.trim,n.fillRect(x+p*.49,m,3,v),n.fillRect(x,m+v*.47,p,3),n.fillStyle=i.trim,n.fillRect(x-9,m-10,p+18,5),n.fillStyle="rgba(30,20,20,.16)",n.fillRect(x-7,m-5,p+14,3),(h+t)%3===1){n.fillStyle=i.accent,n.fillRect(x-10,m+v+2,p+20,4);for(let A=0;A<7;A++)n.fillRect(x-8+A*10,m+v-8,2,12)}}}n.fillStyle="rgba(255,245,225,.35)",n.fillRect(12,a,2,c),n.fillRect(s-14,a,2,c);let u=r-o;n.fillStyle=i.trim,n.fillRect(0,u,s,5);let d=n.createLinearGradient(0,u+20,0,r-10);d.addColorStop(0,"#3e7382"),d.addColorStop(1,"#173440"),n.fillStyle=d,n.fillRect(12,u+22,s-24,o-38),n.fillStyle="rgba(255,233,175,.23)",n.beginPath(),n.moveTo(30,u+24),n.lineTo(82,u+24),n.lineTo(44,r-20),n.lineTo(28,r-20),n.closePath(),n.fill(),n.fillStyle=i.trim;for(let h=0;h<4;h++)n.fillRect(18+h*59,u+22,4,o-42);n.fillStyle=i.accent,n.fillRect(s-86,u+42,40,o-52),n.fillStyle="#ffe0a0",n.fillRect(s-82,u+46,32,o-62),n.fillStyle=i.trim,n.fillRect(s-54,u+62,4,24);for(let h=0;h<16;h++)n.fillStyle=h%2?i.trim:i.accent,n.fillRect(h*16,u+5,16,17);n.fillStyle="rgba(25,15,15,.24)",n.fillRect(0,u+22,s,4)})}function ra(i){let e=[["#376f8d","#79afc2","#254d69"],["#386e83","#9cc4c8","#294e66"],["#6f6aa0","#b3a2ce","#43446e"],["#9b6f74","#d7a6a1","#674754"],["#3b7781","#89bdb8","#295765"]],t=e[i%e.length];return Pt(256,512,(n,s,r)=>{let a=n.createLinearGradient(0,0,s,r);a.addColorStop(0,t[1]),a.addColorStop(.48,t[0]),a.addColorStop(1,t[2]),n.fillStyle=a,n.fillRect(0,0,s,r);let o=32,c=32;for(let l=0;l<16;l++)for(let u=0;u<8;u++){let d=u*o,h=l*c;(l*7+u*11+i*3)%17<2?(n.fillStyle=(l+u)%3===0?"#ffd08c":"#ffe5ac",n.fillRect(d+4,h+5,o-8,c-10)):(n.fillStyle="rgba(15,40,58,.22)",n.fillRect(d+4,h+5,o-8,c-10)),n.fillStyle="rgba(255,255,255,.14)",n.beginPath(),n.moveTo(d+5,h+5),n.lineTo(d+15,h+5),n.lineTo(d+6,h+c-6),n.lineTo(d+5,h+c-6),n.closePath(),n.fill(),n.fillStyle="rgba(255,255,255,.22)",n.fillRect(d,h+1,o,2),n.fillStyle="rgba(14,34,48,.35)",n.fillRect(d+1,h,2,c)}},{repeat:!0})}function Gd(i){let e=Ld(20261217),t=new qe;t.name="Marigold Shores",i.add(t);let n=[],s=[],r=(T,X,Y,z,re=3)=>{n.push({minX:T,maxX:X,minZ:Y,maxZ:z,h:re})},a=T=>s.push(T),o=Pt(256,256,(T,X,Y)=>{T.fillStyle="#4b5260",T.fillRect(0,0,X,Y);for(let z=0;z<1100;z++){let re=60+Math.floor(e()*60);T.fillStyle="rgba("+re+","+(re+4)+","+(re+12)+","+(.12+e()*.18)+")",T.fillRect(e()*X,e()*Y,1+e()*2.4,1+e()*2)}for(let z=0;z<8;z++){T.strokeStyle="rgba(28,30,38,.18)",T.lineWidth=1.4,T.beginPath();let re=e()*X,he=e()*Y;T.moveTo(re,he);for(let Re=0;Re<4;Re++)re+=(e()-.5)*34,he+=12+e()*20,T.lineTo(re,he);T.stroke()}},{repeat:!0}),c=Pt(256,256,(T,X,Y)=>{T.fillStyle="#e4d1ba",T.fillRect(0,0,X,Y);for(let z=0;z<700;z++)T.fillStyle=z%2?"rgba(255,248,232,.15)":"rgba(110,78,55,.08)",T.fillRect(e()*X,e()*Y,2,2);T.strokeStyle="rgba(126,102,82,.32)",T.lineWidth=3;for(let z=0;z<=4;z++)T.beginPath(),T.moveTo(z*64,0),T.lineTo(z*64,Y),T.stroke(),T.beginPath(),T.moveTo(0,z*64),T.lineTo(X,z*64),T.stroke();T.strokeStyle="rgba(255,249,235,.35)",T.lineWidth=1;for(let z=0;z<=4;z++)T.beginPath(),T.moveTo(z*64+2,0),T.lineTo(z*64+2,Y),T.stroke();T.strokeStyle="rgba(170,125,96,.18)",T.lineWidth=2;for(let z=0;z<4;z++)for(let re=0;re<4;re++)T.save(),T.translate(z*64+32,re*64+32),T.rotate(Math.PI/4),T.strokeRect(-10,-10,20,20),T.restore()},{repeat:!0}),l=Pt(256,256,(T,X,Y)=>{T.fillStyle="#efd2b7",T.fillRect(0,0,X,Y);let z=["#e9b5a0","#f3d9c0","#e4a28f","#f1ceb1"];for(let re=0;re<4;re++)for(let he=0;he<4;he++)T.fillStyle=z[(he+re*2)%4],T.fillRect(he*64+2,re*64+2,60,60),T.fillStyle="rgba(255,244,228,.24)",T.fillRect(he*64+7,re*64+7,50,3),T.strokeStyle="rgba(130,86,68,.22)",T.lineWidth=2,T.save(),T.translate(he*64+32,re*64+32),T.rotate(Math.PI/4),T.strokeRect(-11,-11,22,22),T.restore()},{repeat:!0}),u=Pt(256,256,(T,X,Y)=>{T.fillStyle="#edcf9a",T.fillRect(0,0,X,Y);for(let z=0;z<1500;z++)T.fillStyle=z%3===0?"rgba(255,244,214,.26)":"rgba(146,104,64,.14)",T.fillRect(e()*X,e()*Y,1.2+e()*2.5,1.2+e()*2);T.strokeStyle="rgba(174,130,82,.14)",T.lineWidth=2;for(let z=0;z<9;z++)T.beginPath(),T.moveTo(0,z*30+10),T.bezierCurveTo(70,z*30+2,130,z*30+24,256,z*30+11),T.stroke()},{repeat:!0}),d=Pt(256,256,(T,X,Y)=>{T.fillStyle="#6ea85a",T.fillRect(0,0,X,Y);for(let z=0;z<900;z++){T.strokeStyle=z%3===0?"rgba(186,220,124,.34)":"rgba(39,95,63,.3)",T.lineWidth=1.4;let re=e()*X,he=e()*Y;T.beginPath(),T.moveTo(re,he),T.lineTo(re+(e()-.5)*5,he-3-e()*6),T.stroke()}for(let z=0;z<16;z++)T.fillStyle="rgba(246,230,153,.32)",T.beginPath(),T.arc(e()*X,e()*Y,1.4,0,Math.PI*2),T.fill()},{repeat:!0}),h=Pt(256,256,(T,X,Y)=>{T.fillStyle="#b08059",T.fillRect(0,0,X,Y);let z=6;for(let re=0;re<z;re++){let he=re*Y/z;T.fillStyle=re%2?"#a6744e":"#b98861",T.fillRect(0,he,X,Y/z-3),T.fillStyle="rgba(64,38,22,.38)",T.fillRect(0,he+Y/z-3,X,3);for(let Re=0;Re<6;Re++)T.strokeStyle="rgba(78,47,26,.18)",T.lineWidth=1.4,T.beginPath(),T.moveTo(e()*X,he+4+e()*26),T.lineTo(e()*X,he+4+e()*26),T.stroke();T.fillStyle="rgba(255,224,172,.25)",T.fillRect(0,he+2,X,2),T.fillStyle="rgba(58,34,22,.32)",T.fillRect((re*93+40)%X,he,4,Y/z-3)}},{repeat:!0}),f={asphalt:o,sidewalk:c,promenade:l,sand:u,grass:d,wood:h},g=St(320,1150,ce(12298639,{roughness:1}),-55,350,-.07);g.receiveShadow=!0,t.add(g),t.add(St(154,980,ce(16777215,{map:Gt(c,15,86),roughness:.93}),-91,323,.002)),t.add(St(35.2,980,ce(16777215,{map:Gt(u,8,130),roughness:.97}),36,323,.004)),t.add(St(4.85,980,ce(16777215,{map:Gt(l,2,160),roughness:.9}),16.42,323,.018)),t.add(St(300,480,ce(16777215,{map:Gt(c,22,36),roughness:.95,color:15980989}),-30,1050,.001)),t.add(St(28.5,980,ce(16777215,{map:Gt(o,4.5,140),roughness:.94}),0,323,.02));let x=ce(16777215,{map:Gt(o,20,1.4),roughness:.94});for(let T of ot.crossZ)t.add(St(154,12.6,x,-91,T,.021));let p=ce(16777215,{map:Gt(o,1.4,140),roughness:.94});for(let T of ot.innerX)t.add(St(10.6,966,p,T,323,.021));t.add(St(2.45,962,ce(12738410,{roughness:.9}),11.68,323,.026));let m=ce(15983564,{roughness:.82});for(let[T,X]of[[-162,63],[77,233],[247,403],[417,573],[587,808]])xe(t,.28,.17,X-T,m,-14.15,.085,(T+X)/2,{cast:!1});xe(t,.28,.17,962,m,14.15,.085,323,{cast:!1}),xe(t,.28,.17,404,m,18.72,.085,96,{cast:!1}),xe(t,.28,.17,547,m,18.72,.085,534.5,{cast:!1});let v=[],_=[],E=(T,X,Y,z)=>v.push({x:T,z:X,w:Y,l:z}),A=(T,X,Y,z)=>_.push({x:T,z:X,w:Y,l:z});A(-.2,323,.13,956),A(.2,323,.13,956),E(-13.45,323,.15,956),E(13.45,323,.15,956),E(10.38,323,.1,956),E(12.98,323,.1,956);for(let T=-151;T<=798;T+=9)E(-7,T,.13,3.8),E(7,T,.13,3.8);for(let T of ot.crossZ){for(let X=-153;X<=-20;X+=8)A(X+1.7,T,3.4,.12);E(-88,T-5.55,140,.1),E(-88,T+5.55,140,.1)}for(let T of ot.innerX){for(let X=-153;X<=800;X+=8)A(T,X+1.7,.12,3.4);E(T-4.55,320,.1,956),E(T+4.55,320,.1,956)}for(let T of ot.crossZ){for(let X of[-7.6,7.6])for(let Y=-12.3;Y<=12.3;Y+=1.78)E(Y,T+X,.8,2.5);for(let X=T-4.8;X<=T+4.8;X+=1.6)E(-16.6,X,2.5,.7);E(6.7,T-9.3,12.4,.3),E(-6.7,T+9.3,12.4,.3)}for(let T of ot.crossZ)for(let X of ot.innerX)for(let Y=-4.3;Y<=4.3;Y+=1.5)E(X,T+Y,8.4,.62);let w=(T,X)=>{let Y=new st(1,1);Y.rotateX(-Math.PI/2);let z=new bt({color:X,roughness:.8,metalness:0,polygonOffset:!0,polygonOffsetFactor:-1}),re=new bn(Y,z,T.length),he=new Ct;return T.forEach((Re,H)=>{he.position.set(Re.x,.033,Re.z),he.scale.set(Re.w,1,Re.l),he.rotation.set(0,0,0),he.updateMatrix(),re.setMatrixAt(H,he.matrix)}),re.receiveShadow=!0,t.add(re),re};w(v,16181971),w(_,16106830);let C=ce(3357251,{roughness:.6,metalness:.45});for(let[T,X]of[[-3.8,-64],[4.8,34],[-5,168],[7.5,268],[-8,380],[3,465],[-2,640],[8.8,712]]){let Y=new I(new Sn(.55,18),C);Y.rotation.x=-Math.PI/2,Y.position.set(T,.0315,X),t.add(Y)}function P(T,X,Y,z,re,he,Re="#f3e4c9",H=.84){let K=Pt(1024,256,$=>{$.clearRect(0,0,1024,256),$.textAlign="center",$.textBaseline="middle",$.fillStyle=Re,$.font="900 150px Impact, Arial Black, sans-serif",$.fillText(T,512,X?112:132,990),X&&($.font="700 34px Arial, sans-serif",$.fillText(X,512,218,960))}),O=new dt({map:K,transparent:!0,opacity:H,depthWrite:!1,side:ct,toneMapped:!0}),q=new I(new st(re,he),O);q.rotation.x=Math.PI/2,q.scale.x=-1,q.position.set(Y,.0365,z),t.add(q)}P("OCEAN DRIVE","MARIGOLD SHORES  \u2022  EST. 1962",-4.2,-74,23.5,5.9,"#f1e3c8",.8),P("PIER 9","TURN RIGHT  \u2192",6.6,112,9.5,3.8,"#f3e6cd",.72),P("CASA PESCADO","DON PESCADO  \u2022  PRIVATE RESERVE",-5.4,487,22.5,5.6,"#ffda82",.8),P("SLOW","SUNSETS AHEAD",-4.6,660,8.5,4,"#f3e6cd",.6);let W=Pt(256,512,(T,X,Y)=>{T.clearRect(0,0,X,Y),T.strokeStyle="rgba(255,244,224,.9)",T.fillStyle="rgba(255,244,224,.9)",T.lineWidth=14,T.lineCap="round",T.beginPath(),T.arc(72,338,46,0,Math.PI*2),T.stroke(),T.beginPath(),T.arc(184,338,46,0,Math.PI*2),T.stroke(),T.beginPath(),T.moveTo(72,338),T.lineTo(120,258),T.lineTo(166,338),T.lineTo(110,338),T.lineTo(154,270),T.lineTo(184,338),T.stroke(),T.beginPath(),T.moveTo(118,258),T.lineTo(102,232),T.lineTo(136,232),T.stroke(),T.beginPath(),T.moveTo(154,270),T.lineTo(144,246),T.lineTo(176,246),T.stroke(),T.beginPath(),T.moveTo(128,132),T.lineTo(190,190),T.lineTo(128,190),T.closePath(),T.fill(),T.fillRect(111,192,34,30)}),y=new dt({map:W,transparent:!0,opacity:.78,depthWrite:!1,side:ct,toneMapped:!0}),M=new st(1.3,2.6);M.rotateX(Math.PI/2);let U=Math.floor(920/46),N=new bn(M,y,U);{let T=new Ct;for(let X=0;X<U;X++)T.position.set(11.67,.0335,-140+X*46),T.updateMatrix(),N.setMatrixAt(X,T.matrix)}N.frustumCulled=!1,t.add(N);let G=new k(ot.sunDir.x,ot.sunDir.y,ot.sunDir.z).normalize(),j=new qe;i.add(j);let B=new Ln({side:hn,depthWrite:!1,fog:!1,uniforms:{uSunDir:{value:G.clone()}},vertexShader:"varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:["varying vec3 vDir; uniform vec3 uSunDir;","float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }","float noise(vec2 p){ vec2 i=floor(p); vec2 f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(hash(i),hash(i+vec2(1.0,0.0)),f.x),mix(hash(i+vec2(0.0,1.0)),hash(i+vec2(1.0,1.0)),f.x),f.y); }","float fbm(vec2 p){ float v=0.0; float a=0.5; for(int i=0;i<4;i++){ v+=a*noise(p); p=p*2.03+vec2(13.1,7.7); a*=0.5; } return v; }","void main(){ vec3 d=normalize(vDir); float h=clamp(d.y,0.0,1.0);"," vec3 horizon=vec3(1.0,0.60,0.34); vec3 low=vec3(0.92,0.37,0.21); vec3 mid=vec3(0.24,0.55,0.74); vec3 high=vec3(0.035,0.22,0.52);"," vec3 col=mix(horizon,low,smoothstep(0.0,0.065,h)); col=mix(col,mid,smoothstep(0.045,0.17,h)); col=mix(col,high,smoothstep(0.13,0.5,h));"," float sd=max(dot(d,normalize(uSunDir)),0.0); col+=vec3(1.0,0.50,0.20)*pow(sd,7.0)*0.22; col+=vec3(1.0,0.78,0.48)*pow(sd,42.0)*0.28;"," float haze=exp(-abs(d.y)*10.0); col=mix(col,vec3(1.0,0.88,0.70),haze*0.32);"," float band=smoothstep(0.035,0.13,h)*(1.0-smoothstep(0.28,0.46,h));"," float n=fbm(vec2(d.x*5.0+d.z*2.2, d.z*8.0+d.y*3.5));"," float clouds=smoothstep(0.54,0.72,n+0.08*sin(d.x*12.0))*band; vec3 cloudCol=mix(vec3(1.0,0.84,0.74),vec3(1.0,0.96,0.88),pow(sd,2.0)); col=mix(col,cloudCol,clouds*0.62);"," col=mix(col,vec3(1.0,0.89,0.72),smoothstep(0.0,0.025,h)*0.22);"," gl_FragColor=vec4(col,1.0);"," #include <tonemapping_fragment>"," #include <colorspace_fragment>","}"].join(`
`)}),ae=new I(new Ie(3200,36,24),B);ae.frustumCulled=!1,ae.renderOrder=-100,j.add(ae);let F=Pt(512,512,(T,X,Y)=>{T.clearRect(0,0,X,Y);let z=T.createRadialGradient(256,256,0,256,256,256);z.addColorStop(0,"rgba(255,202,106,.55)"),z.addColorStop(.3,"rgba(255,166,85,.24)"),z.addColorStop(.67,"rgba(255,137,88,.08)"),z.addColorStop(1,"rgba(255,130,80,0)"),T.fillStyle=z,T.fillRect(0,0,X,Y),z=T.createRadialGradient(256,256,0,256,256,96),z.addColorStop(0,"rgba(255,255,242,1)"),z.addColorStop(.45,"rgba(255,247,207,1)"),z.addColorStop(.72,"rgba(255,216,140,.95)"),z.addColorStop(.86,"rgba(255,186,98,.55)"),z.addColorStop(1,"rgba(255,170,85,0)"),T.fillStyle=z,T.beginPath(),T.arc(256,256,98,0,Math.PI*2),T.fill(),T.globalCompositeOperation="destination-out",T.fillStyle="rgba(0,0,0,.26)",T.fillRect(180,272,152,6),T.fillRect(192,286,128,5),T.fillRect(204,299,104,4),T.globalCompositeOperation="source-over"}),ye=new $i({map:F,transparent:!0,blending:Ms,depthWrite:!1,depthTest:!0,fog:!1,toneMapped:!1}),_e=new Ci(ye);_e.position.copy(G).multiplyScalar(1700),_e.scale.set(470,470,1),j.add(_e);let we=Pt(512,192,(T,X,Y)=>{T.clearRect(0,0,X,Y);for(let z=0;z<16;z++){let re=60+e()*392,he=70+e()*70,Re=45+e()*75,H=14+e()*18,K=T.createRadialGradient(re,he,1,re,he,Re);K.addColorStop(0,"rgba(255,228,212,.55)"),K.addColorStop(.55,"rgba(255,201,184,.26)"),K.addColorStop(1,"rgba(255,190,170,0)"),T.save(),T.translate(re,he),T.scale(1,H/Re),T.translate(-re,-he),T.fillStyle=K,T.beginPath(),T.arc(re,he,Re,0,Math.PI*2),T.fill(),T.restore()}});for(let T=0;T<7;T++){let X=new $i({map:we,transparent:!0,opacity:.4+e()*.25,depthWrite:!1,depthTest:!0,fog:!1,color:T%2?16767436:16771543}),Y=new Ci(X);Y.position.set(-1900+T*650+e()*180,520+e()*500,2450+e()*230),Y.scale.set(850+e()*450,260+e()*130,1),j.add(Y)}let Be=new st(1250,2700,72,150);Be.rotateX(-Math.PI/2);let Ye=new Ln({uniforms:{uTime:{value:0},uCam:{value:new Ae(0,-90)}},vertexShader:["uniform float uTime; varying vec3 vWorld; varying float vLift;","void main(){ vec3 p=position; float w=sin(p.x*0.09+uTime*0.85+p.z*0.035)*0.045+sin(p.z*0.13-uTime*1.05+p.x*0.04)*0.03; p.y+=w; vLift=w; vec4 wp=modelMatrix*vec4(p,1.0); vWorld=wp.xyz; gl_Position=projectionMatrix*viewMatrix*wp; }"].join(`
`),fragmentShader:["uniform float uTime; uniform vec2 uCam; varying vec3 vWorld; varying float vLift;","void main(){ float x=vWorld.x; float z=vWorld.z; float dist=x-51.5;"," vec3 shallow=vec3(0.16,0.72,0.68); vec3 mid=vec3(0.055,0.48,0.62); vec3 deep=vec3(0.024,0.25,0.44);"," vec3 col=mix(shallow,mid,smoothstep(0.0,18.0,dist)); col=mix(col,deep,smoothstep(12.0,120.0,dist));"," float w1=sin(x*0.42+sin(z*0.06+uTime*0.24)*2.0-uTime*0.8);"," float w2=sin(z*0.34-x*0.24+uTime*0.55);"," float w3=sin(z*1.05+x*0.6-uTime*1.7+sin(x*0.33+uTime*0.3)*1.4);"," col+=vec3(0.025,0.09,0.085)*(w1*0.5+0.5)*(0.6-0.35*smoothstep(10.0,140.0,dist));"," float lineX=uCam.x+(z-uCam.y)*0.434; float width=18.0+max(0.0,z-uCam.y)*0.10; float corridor=exp(-pow((x-lineX)/width,2.0));"," float sparkle=pow(max(0.0,sin(z*1.25+x*0.8-uTime*2.0)*sin(z*0.67-x*0.5+uTime*1.3)),5.0);"," col+=vec3(1.0,0.74,0.42)*corridor*(0.22+0.9*sparkle);"," float crest=smoothstep(0.72,0.98,w3)*0.22*(1.0-smoothstep(8.0,70.0,dist)); col+=vec3(0.65,0.95,0.92)*crest;"," float far=smoothstep(700.0,1900.0,z); col=mix(col,vec3(0.72,0.68,0.60),far*0.75);"," gl_FragColor=vec4(col,1.0);"," #include <tonemapping_fragment>"," #include <colorspace_fragment>","}"].join(`
`)}),oe=new I(Be,Ye);oe.position.set(51.5+625,-.1,800),oe.frustumCulled=!1,t.add(oe);let ue=Pt(256,512,(T,X,Y)=>{T.clearRect(0,0,X,Y);for(let z=0;z<7;z++){T.strokeStyle="rgba(255,255,246,"+(.28+e()*.35)+")",T.lineWidth=3+e()*6,T.beginPath();for(let re=0;re<=X;re+=8){let he=z*74+20+Math.sin(re*.055+z*1.3)*18+Math.sin(re*.13+z)*6;re===0?T.moveTo(re,he):T.lineTo(re,he)}T.stroke()}},{repeat:!0}),ve=new dt({map:Gt(ue,1,30),transparent:!0,opacity:.78,depthWrite:!1,color:16777215}),me=St(6.2,980,ve,51.9,323,.036,!1);me.renderOrder=2,t.add(me),t.add(St(2.6,980,ce(13215612,{roughness:.55,metalness:.08,transparent:!0,opacity:.7}),50.2,323,.028,!1));let Te=new Map;function Se(T,X,Y){let z=T+":"+X+":"+Y%3;return Te.has(z)||Te.set(z,Cy(wh[T],X,Y%3)),Te.get(z)}let ke=ce(16773336,{roughness:.78}),Ze=ce(16764245,{roughness:.26,metalness:.72}),Qe=new Map;function V(T){return Qe.has(T)||Qe.set(T,ce(new $e(wh[T].wall).multiplyScalar(.86),{roughness:.88})),Qe.get(T)}function Ht(T,X,Y,z,re,he,Re,H,K,O,q=1){let $=wn(Re,{w:1024,h:192,bg:H,fg:K,accent:O,font:"900 104px Impact, Arial Black, sans-serif",border:8}),se=new I(new st(re,he),new dt({map:$,toneMapped:!1}));return se.position.set(X,Y,z),se.rotation.y=q*Math.PI/2,T.add(se),se}function at(T){let{x0:X,x1:Y,z0:z,z1:re,floors:he,palIdx:Re,name:H,shortName:K,wallBg:O,accent:q,roofSign:$,special:se,seed:be}=T,We=Y-X,De=re-z,Ne=(X+Y)/2,Ve=(z+re)/2,Je=4.3+he*3.05+1.25,Ut=wh[Re],dn=Se(Re,he,be),Xt=Gt(dn,Math.max(1,Math.round(De/10.5)),1,ei,hi),Mn=Gt(dn,Math.max(1,Math.round(We/10.5)),1,ei,hi),Bi=ce(16777215,{map:Xt,roughness:.86}),sn=ce(16777215,{map:Mn,roughness:.86}),An=V(Re),oi=new I(new nt(We,Je,De),[Bi,Bi,An,An,sn,sn]);if(oi.position.set(Ne,Je/2+.02,Ve),oi.castShadow=!0,oi.receiveShadow=!0,t.add(oi),r(X,Y,z,re,Je),xe(t,We+.45,.36,De+.45,ke,Ne,Je+.18,Ve),xe(t,We*.36,1.25,De*.24,ce(new $e(Ut.trim).multiplyScalar(.94),{roughness:.8}),Ne-We*.14,Je+1,Ve+De*.18),!se){let ci=new I(new He(.85,.85,1.7,14),ce(10186578,{roughness:.76}));ci.position.set(Ne+We*.12,Je+1.2,Ve-De*.22),ci.castShadow=!0,t.add(ci),xe(t,.1,.8,.1,ce(5125670),Ne+We*.12-.5,Je+.45,Ve-De*.22),xe(t,.1,.8,.1,ce(5125670),Ne+We*.12+.5,Je+.45,Ve-De*.22)}let xi=q||Ut.accent,_a=ce(xi,{roughness:.68});if(T.frontRow){let ci=ce(xi,{roughness:.74}),hs=Math.max(2,Math.round(De/22));for(let qt=0;qt<hs;qt++){let Bt=z+(qt+.5)*De/hs,S=Math.min(De/hs*.58,7.2);xe(t,1.45,.11,S,ci,Y+.66,3.45,Bt,{rz:-.25}),xe(t,.09,.28,S,ce(Ut.trim,{roughness:.8}),Y+1.31,3.11,Bt)}if(H){let qt=O||"#1c6a75",Bt=Math.min(Math.max(6.4,De*.36),12.5),S=se?Je-1.6:Je-1.8;Ht(t,Y+.07,S,Ve,Bt,Bt*.185,H,qt,"#fff3d6",xi,1)}if(K){let qt=Dd(K,{bg:se?"#161316":"#18212b",fg:se?"#ffd96d":Ut.trim,accent:se?"#ffd055":xi}),Bt=se?8.2:Math.min(7.4,Math.max(4.8,Je*.34)),S=Bt*144/512,Z=Math.min(Je-2.2,Math.max(6.6,Je*.56)),ie=z+Math.min(5,De*.24),ne=new qe;ne.position.set(Y+.72,Z,ie),t.add(ne),xe(ne,1.7,Bt+.3,.16,ce(1776930,{roughness:.5,metalness:.3}),0,0,0);let J=new dt({map:qt,toneMapped:!1}),Ee=new I(new st(S,Bt),J);Ee.position.z=.1,ne.add(Ee);let Pe=Ee.clone();Pe.position.z=-.1,Pe.rotation.y=Math.PI,ne.add(Pe),xe(ne,.32,.13,.38,ce(3422784,{metalness:.4}),-.95,Bt*.34,0),xe(ne,.32,.13,.38,ce(3422784,{metalness:.4}),-.95,-Bt*.34,0)}if($){let Bt=wn(H,{w:1280,h:256,bg:se?"#171417":"#b43d60",fg:se?"#ffdd7d":"#fff1d2",accent:"#ffd15a",sub:se?"DON PESCADO'S GOLDEN MILE":"MARIGOLD BEACH  \u2022  VACANCY",font:"900 128px Impact, Arial Black, sans-serif",border:10}),S=se?13.5:11.8,Z=S*.2,ie=new I(new st(S,Z),new dt({map:Bt,toneMapped:!1}));ie.position.set(Y-2.4,Je+3.4,Ve),ie.rotation.y=Math.PI/2,t.add(ie);let ne=new I(new nt(.24,Z+.3,S+.3),ce(1977654,{roughness:.6,metalness:.3}));ne.position.set(Y-2.56,Je+3.4,Ve),t.add(ne);for(let J of[-S*.34,S*.34])xe(t,.16,3.2,.16,ce(2503741,{metalness:.4}),Y-2.7,Je+1.55,Ve+J),xe(t,.12,.12,2,ce(2503741),Y-2.66,Je+2.6,Ve+J)}}else be%2===0&&xe(t,.9,.1,Math.min(De*.4,6),_a,Y+.45,3.2,Ve+(be%3-1)*De*.15,{rz:-.22});if(se){let ci=[z+7,z+De*.34,z+De*.66,re-7];for(let qt of ci){let Bt=new I(new He(.22,.28,4.75,10),Ze);Bt.position.set(Y+.52,2.42,qt),Bt.castShadow=!0,t.add(Bt),xe(t,.56,.24,.56,Ze,Y+.52,4.84,qt),xe(t,.58,.22,.58,Ze,Y+.52,.16,qt),r(Y,Y+.86,qt-.3,qt+.3,4.8)}let hs=St(3.6,16,ce(10956358,{roughness:.94}),Y+2,z+De*.5,.032,!1);t.add(hs),t.add(St(.16,16,ce(16765274,{roughness:.7}),Y+.34,z+De*.5,.034,!1)),t.add(St(.16,16,ce(16765274,{roughness:.7}),Y+3.66,z+De*.5,.034,!1));for(let qt of[z+3.5,re-3.5]){let Bt=new I(new Ie(.5,12,9),Ze);Bt.position.set(Y-1.5,Je+.75,qt),t.add(Bt),xe(t,.6,.75,.6,ce(Ut.wall,{roughness:.6}),Y-1.5,Je+.45,qt)}}return{mesh:oi,h:Je,w:We,d:De}}for(let T=0;T<5;T++)for(let X of wy[T]){let Y=Sy[X.pal]??0;at({...X,x0:-36,x1:-20,floors:X.floors,palIdx:Y,frontRow:!0,seed:T*7+Math.round(X.z0)})}function it(T,X){return T.x0<X.x1&&T.x1>X.x0&&T.z0<X.z1&&T.z1>X.z0}let ze=[{x0:-38,x1:-15,z0:118,z1:158},{x0:-104,x1:-91,z0:308,z1:336},{x0:-80,x1:-48,z0:248,z1:402}];function mt(T,X,Y,z){let re={x0:T,x1:X,z0:Y,z1:z};return!ze.some(he=>it(re,he))}for(let T=0;T<5;T++){let[X,Y]=Ay[T];for(let z=0;z<3;z++){let[re,he]=Ry[z];if(T===2&&z===2)continue;let Re=z===0||z===1?3:2,H=2.4,K=(Y-X-H*(Re-1))/Re;for(let O=0;O<Re;O++){let q=X+O*(K+H),$=q+K,be=z>0&&e()<.55?[[re,(re+he)/2-.9],[(re+he)/2+.9,he]]:[[re,he]];for(let[We,De]of be){let Ne=We+.8+e()*.5,Ve=De-.8-e()*.5,Je=q+.8,Ut=$-.8;if(Ve-Ne<8||Ut-Je<12||!mt(Ne,Ve,Je,Ut))continue;let dn=Math.max(2,Math.round((T===4?5:z===1?4:3)+e()*(z===1?4:3))),Xt=Math.floor(e()*9);at({x0:Ne,x1:Ve,z0:Je,z1:Ut,floors:dn,palIdx:Xt,frontRow:!1,seed:T*53+z*17+O*7})}}}}let Ke=[ra(0),ra(1),ra(2),ra(3),ra(4)],L=["#ff8ba8","#5bd9cb","#ffd15b","#b998f2","#ff9a5a","#f4e6c9"];function b(T,X,Y,z,re,he,Re,H={}){let K=Ke[he%Ke.length],O=Gt(K,Math.max(1,Math.round(z/12)),Math.max(1,Math.round(re/27))),q=Gt(K,Math.max(1,Math.round(Y/12)),Math.max(1,Math.round(re/27))),$=ce(16777215,{map:O,roughness:.42,metalness:.2,emissive:2306884,emissiveIntensity:.14}),se=ce(16777215,{map:q,roughness:.42,metalness:.2,emissive:2306884,emissiveIntensity:.14}),be=ce(15785410,{roughness:.72}),We=new I(new nt(Y,re,z),[$,$,be,be,se,se]);We.position.set(T,re/2,X),t.add(We),xe(t,Y*.74,2.2,z*.74,ce(15917513,{roughness:.7}),T,re+1.1,X),xe(t,Y*.44,2.6,z*.44,ce(L[(he+1)%6],{roughness:.62}),T,re+3.5,X),xe(t,.2,7.5+Re%4*1.7,.2,ce(14605266,{metalness:.5,roughness:.32}),T,re+8,X);let De=new I(new Ie(.34,8,6),Jt(16738685));if(De.position.set(T,re+12+Re%4*.85,X),t.add(De),xe(t,Y*.1,Math.min(re*.42,34),.13,Jt(L[Re%6]),T+Y*.27,re*.7,X-z/2-.08,{cast:!1}),H.sign){let Ne=wn(H.sign,{w:1024,h:192,bg:"#142336",fg:"#ffe7ae",accent:"#ffc45a",font:"900 112px Impact, Arial Black, sans-serif",border:8}),Ve=new I(new st(H.signW||13.5,(H.signW||13.5)*.19),new dt({map:Ne,toneMapped:!1}));Ve.position.set(T,re-(H.signY||8),X-z/2-.13),Ve.rotation.y=Math.PI,t.add(Ve)}return We}[[-29,888,25,23,96,0,1,{sign:"MARIGOLD",signW:15,signY:13}],[22,916,21,22,78,2,2,{sign:"SUNSET",signW:9}],[-62,902,27,24,122,1,3],[-96,882,26,23,68,2,4],[-130,925,28,26,105,3,5],[-47,966,25,22,138,0,6,{sign:"VICE",signW:10}],[0,1006,32,25,152,1,7,{sign:"PELICAN",signW:13}],[43,974,23,24,92,3,8],[-80,984,26,24,102,4,9],[-116,1005,26,24,134,2,10],[62,1028,25,24,116,1,11],[-152,973,24,22,84,0,12],[15,1044,20,21,120,4,13],[-16,1058,24,22,128,3,14],[-178,1028,25,24,100,2,15],[72,1086,30,26,118,0,16]].forEach(([T,X,Y,z,re,he,Re,H])=>b(T,X,Y,z,re,he,Re,H||{}));{let T=Gt(Ke[0],7,5),X=ce(16777215,{map:T,roughness:.4,metalness:.22,emissive:1847361,emissiveIntensity:.14}),Y=new I(new He(11.5,13,98,20),X);Y.position.set(-73,49,1048),t.add(Y);let z=new I(new Ie(11.6,20,10),ce(15982018,{roughness:.55,metalness:.25}));z.position.set(-73,98,1048),z.scale.y=.5,t.add(z),xe(t,.24,16,.24,ce(14999249,{metalness:.4}),-73,110,1048);let re=new I(new Ie(.65,10,8),Jt(16748409));re.position.set(-73,118,1048),t.add(re)}for(let T of[-15.4,15.4]){xe(t,1,8.8,1,ke,T,4.4,804),xe(t,1.3,.6,1.3,ce(1933189),T,.3,804);let X=new I(new Ie(.62,10,8),ce(16742554));X.position.set(T,9.1,804),t.add(X)}xe(t,33.2,1.15,1.1,ce(1933189,{roughness:.55}),0,8.3,804);{let T=wn("DOWNTOWN MARIGOLD",{w:1536,h:224,bg:"#176b76",fg:"#fff0ce",accent:"#ffd15b",sub:"SHOP \u2022 DINE \u2022 DISAPPEAR",font:"900 120px Impact, Arial Black, sans-serif",border:8}),X=new dt({map:T,toneMapped:!1}),Y=new I(new st(23,3.35),X);Y.position.set(0,8.55,803.42),Y.rotation.y=Math.PI,t.add(Y);let z=new I(new st(23,3.35),X);z.position.set(0,8.55,804.58),t.add(z)}let de={group:t,scene:i,colliders:n,addCollider:r,addUpdate:a,rng:e,WORLD:ot,SPRAY_SHACKS:yr,textures:f,addBuilding:at};Od(de),Fd(de);let ge=Vd(t);function le(T,X,Y){let z=!1;for(let re=0;re<2;re++)for(let he of n){if(T<he.minX-Y||T>he.maxX+Y||X<he.minZ-Y||X>he.maxZ+Y)continue;let Re=Math.max(he.minX,Math.min(T,he.maxX)),H=Math.max(he.minZ,Math.min(X,he.maxZ)),K=T-Re,O=X-H,q=K*K+O*O;if(!(q>=Y*Y))if(z=!0,q>1e-5){let $=Math.sqrt(q),se=Y-$;T+=K/$*se,X+=O/$*se}else{let $=T-he.minX,se=he.maxX-T,be=X-he.minZ,We=he.maxZ-X,De=Math.min($,se,be,We);De===$?T=he.minX-Y:De===se?T=he.maxX+Y:De===be?X=he.minZ-Y:X=he.maxZ+Y}}return{x:T,z:X,hit:z}}function Le(T,X,Y,z){let re=Y-T,he=z-X;for(let Re of n){if(Re.h<1.8)continue;let H=0,K=1,O=!0;if(Math.abs(re)<1e-7)(T<Re.minX||T>Re.maxX)&&(O=!1);else{let q=(Re.minX-T)/re,$=(Re.maxX-T)/re;if(q>$){let se=q;q=$,$=se}H=Math.max(H,q),K=Math.min(K,$),H>K&&(O=!1)}if(O){if(Math.abs(he)<1e-7)(X<Re.minZ||X>Re.maxZ)&&(O=!1);else{let q=(Re.minZ-X)/he,$=(Re.maxZ-X)/he;if(q>$){let se=q;q=$,$=se}H=Math.max(H,q),K=Math.min(K,$),H>K&&(O=!1)}if(O)return!0}}return!1}function te(T,X){let Y=ot.pier;if(T>=22&&T<=Y.x1&&Math.abs(X-Y.z)<=Y.half)return"pier";if(T>51.5)return"water";if(T>18.7)return"sand";if(Math.abs(T)<=14.25)return"road";if(T>14.25)return"promenade";for(let z of ot.crossZ)if(Math.abs(X-z)<=6.2)return"road";for(let z of ot.innerX)if(Math.abs(T-z)<=5.2)return"road";return T>=ot.park.minX&&T<=ot.park.maxX&&X>=ot.park.minZ&&X<=ot.park.maxZ?"grass":"sidewalk"}function fe(T,X){let Y=te(T,X);return Y==="road"||Y==="pier"}let Me=new Ae(0,-90);function pe(T,X,Y){for(let z of s)z(X,T);Ye.uniforms.uTime.value=T,Me.set(Y.position.x,Y.position.z),Ye.uniforms.uCam.value.copy(Me),ve.map.offset.y=-T*.035,j.position.set(Y.position.x,0,Y.position.z)}return{group:t,colliders:n,WORLD:ot,SPRAY_SHACKS:yr,textures:f,ctx:de,resolveCircle:le,lineBlocked:Le,surfaceAt:te,onRoadOrPier:fe,update:pe,addCollider:r,skyRig:j,oceanMat:Ye,sunDir:G}}var ts=[{name:"COMMON",color:"#fff0d2",css:"#ffd28a"},{name:"UNCOMMON",color:"#75ead0",css:"#65e0c1"},{name:"RARE",color:"#70cbff",css:"#54c4ff"},{name:"EPIC",color:"#ff83df",css:"#ff69d2"},{name:"LEGENDARY",color:"#ffd45a",css:"#ffd45a"}],ni={guava:{id:"guava",name:"Guava Cruiser",rarity:0,style:"cruiser",frame:16739211,accent:2279357,tire:16312264,rim:16765291,saddle:16771535,basket:!0,fish:!0,fenders:!0,streamers:!0,flag:2146228,topSpeed:22.5,accel:10.5,handling:1.14,payout:180,blurb:"Basket, bell, beach-ready."},seafoam:{id:"seafoam",name:"Seafoam Step-Thru",rarity:0,style:"cruiser",frame:3258279,accent:16769696,tire:16247765,rim:15912564,saddle:16179133,basket:!0,fish:!1,fenders:!0,streamers:!1,flag:16767349,topSpeed:21.8,accel:10.2,handling:1.12,payout:210,blurb:"A sensible ride for unreasonable behavior."},tangerine:{id:"tangerine",name:"Tangerine Tank",rarity:0,style:"road",frame:16747325,accent:2503229,tire:2633013,rim:16762957,saddle:2304047,thick:!0,topSpeed:24,accel:11.6,handling:1.06,payout:290,blurb:"Loud paint. Louder exhaust."},kelp:{id:"kelp",name:"Kelp Hauler",rarity:0,style:"cruiser",frame:4161633,accent:15189111,tire:15851715,rim:14136683,saddle:7029032,basket:!0,crate:!0,surfboard:16237403,fenders:!0,streamers:!1,topSpeed:23,accel:10.4,handling:1.02,payout:270,blurb:"Smells faintly of low tide."},banana:{id:"banana",name:"Banana Bolt",rarity:1,style:"road",frame:16767037,accent:2240571,tire:2435633,rim:16249054,saddle:2501167,drops:!0,topSpeed:28.5,accel:12.6,handling:.98,payout:520,blurb:"Slippery fast, suspiciously curved."},flamingo:{id:"flamingo",name:"Flamingo Express",rarity:1,style:"cruiser",frame:16734888,accent:16766315,tire:16576737,rim:16766315,saddle:16445153,basket:!0,fish:!1,fenders:!0,streamers:!0,flag:16738988,longTail:!0,topSpeed:25.5,accel:11.4,handling:1.22,payout:640,blurb:"Sheer pink menace with a ribbon on top."},ruby:{id:"ruby",name:"Ruby Rocket",rarity:2,style:"road",frame:13576015,accent:16765291,tire:2369068,rim:16765291,saddle:2236196,drops:!0,battery:!0,stripe:16765291,topSpeed:31.5,accel:13.6,handling:.98,payout:1100,blurb:"Roller-derby pedigree. Zero chill."},marlin3:{id:"marlin3",name:"Marlin Mach 3",rarity:2,style:"aero",frame:1875132,accent:16773850,tire:2370613,rim:16481452,saddle:2237997,battery:!0,neon:16735143,deepRim:!0,topSpeed:33,accel:14,handling:.93,payout:1250,blurb:"Tour-de-coast speed with a naughty little battery."},manta:{id:"manta",name:"Manta 9000",rarity:3,style:"aero",frame:2705593,accent:5305343,tire:1843756,rim:5305343,saddle:1777200,battery:!0,neon:10705151,deepRim:!0,stripe:5305343,fin:!0,topSpeed:37,accel:16,handling:.9,payout:2400,blurb:"Electric-blue dream machine. Catches everything but feelings."},marlin5:{id:"marlin5",name:"Marlin Mach 5",rarity:4,style:"aero",frame:16762954,accent:1775899,tire:1973024,rim:16769689,saddle:1709849,battery:!0,neon:16762954,deepRim:!0,gold:!0,crown:!0,streamers:!0,topSpeed:40,accel:17,handling:.95,payout:5e3,blurb:"Don Pescado's solid-gold pride and joy."},interceptor:{id:"interceptor",name:"Bay Patrol Interceptor",rarity:2,style:"patrol",frame:15987944,accent:3453853,tire:2304561,rim:13227475,saddle:2369836,battery:!0,patrol:!0,topSpeed:30,accel:13.5,handling:.94,payout:0,blurb:"Official Bay Patrol issue. Please do not steal."}},Mr={sonny:{shirt:16734329,accent:2214337,secondary:16769661,pants:2198934,hat:"none",glasses:"aviator",frame:16765791,lens:1454652,crest:16770726,scarf:16764764,scale:1.05,flowers:!0,star:!0,name:"Sonny Beaks"},mildred:{shirt:2927007,accent:16770725,secondary:16744054,pants:2585714,hat:"sunhat",glasses:"shades",frame:2697259,lens:2437177,crest:16183521,pearls:!0,scale:.98,flowers:!0,name:"Mildred Beakley"},chad:{shirt:16749629,accent:2340797,secondary:16770417,pants:1928842,hat:"visor",glasses:"shades",frame:1778216,lens:1451827,crest:16768902,scale:1.02,stripes:!0,name:"Chad Tidewater"},bianca:{shirt:10775515,accent:16740791,secondary:16770189,pants:6438288,hat:"sunhat",glasses:"aviator",frame:16769162,lens:4136518,crest:16376831,scarf:16748232,scale:.98,pearls:!0,name:"Bianca La Plume"},dwayne:{shirt:16754478,accent:2633013,secondary:8116420,pants:2830647,hat:"headband",glasses:"none",crest:16765816,scale:1.1,eyebrows:!0,chain:!0,beard:!0,name:"Dwayne 'The Gull' Sanders"},kelp:{shirt:4096867,accent:15846009,secondary:14245194,pants:6114102,hat:"captain",glasses:"none",crest:15985364,scale:1,eyebrows:!0,beard:!0,pipe:!1,name:"Captain Kelp"},trixie:{shirt:2369326,accent:16735132,secondary:6022111,pants:2961465,hat:"headband",glasses:"aviator",frame:16735132,lens:16746179,crest:16249060,scarf:16735132,scale:1,stripes:!0,name:"Trixie Marlin"},kai:{shirt:5467104,accent:5697768,secondary:16777215,pants:2697826,hat:"surf",glasses:"visor",frame:1975353,lens:5171960,crest:15262463,scale:1.02,flowers:!0,lei:!0,name:"Kai Manta"},lola:{shirt:12398932,accent:16765291,secondary:16747943,pants:5315893,hat:"none",glasses:"aviator",frame:16765291,lens:5052455,crest:16771512,scarf:16765291,scale:.97,star:!0,name:"Lola Lagoon"},gary:{shirt:3188677,accent:16767572,secondary:16084311,pants:2316425,hat:"none",glasses:"shades",frame:1976885,lens:1321528,crest:16770194,scale:1,stripes:!0,name:"Gary Gull"},marge:{shirt:14907461,accent:6013869,secondary:16769419,pants:7749934,hat:"sunhat",glasses:"shades",frame:15983816,lens:2764341,crest:16249062,scale:1.03,pearls:!0,lei:!0,name:"Big Marge"},poppy:{shirt:16744111,accent:9133270,secondary:16770689,pants:8011113,hat:"none",glasses:"aviator",frame:16770689,lens:4858948,crest:16771061,scarf:9133270,scale:.93,flowers:!0,name:"Poppy Paddle"},wally:{shirt:6529918,accent:16044671,secondary:15234904,pants:5134664,hat:"bucket",glasses:"none",crest:15656921,scale:1.02,beard:!0,name:"Wally Waddle"},don:{shirt:15986660,accent:1513242,secondary:16763469,pants:1776416,hat:"fedora",glasses:"shades",frame:16764757,lens:1841693,crest:15985368,chain:!0,scale:1.06,goldWatch:!0,name:"Don Pescado"},pearl:{shirt:3913118,accent:16770981,secondary:16184293,pants:2517858,hat:"police",glasses:"shades",frame:2042416,lens:1582126,crest:15919832,scale:1,badge:!0,name:"Officer Pearl"}},Cs=.945,Ps=-.275,Ch=.43,Ph=.02,vr=.17,Wn=.38,Ho=new k(0,1,0),cv=new k(1,0,0);function aa(i,e,t){return Math.max(e,Math.min(t,i))}function et(i,e={}){return new bt({color:i,roughness:.72,metalness:.02,...e})}function Rs(i,e={}){return new dt({color:i,toneMapped:!1,...e})}function gn(i,e,t,n,s=8){let r=new k().subVectors(e,i),a=r.length(),o=new I(new He(t,t,a,s),n);return o.position.copy(i).addScaledVector(r,.5),o.quaternion.setFromUnitVectors(Ho,r.normalize()),o}function Ah(i,e,t,n=16,s=8){let r=i.length===3?new gr(i[0],i[1],i[2]):new pi(i,!1,"catmullrom",.5);return new I(new gi(r,n,e,s,!1),t)}function Rh(i=.4,e=.14){let t=new st(e,i,2,5),n=t.attributes.position;for(let s=0;s<n.count;s++){let r=n.getY(s)+i/2,a=r/i,o=Math.pow(Math.sin(Math.PI*aa(a,.001,.999)),.65);n.setX(s,n.getX(s)*(.2+o)),n.setY(s,r),n.setZ(s,Math.sin(a*Math.PI)*.03)}return t.computeVertexNormals(),t}function es(i,e,t,n,s=[0,0,0]){let r=new I(e,t);return r.position.set(...n),r.rotation.set(...s),i.add(r),r}function Py(i,e,t,n=256,s=96){let r=document.createElement("canvas");r.width=n,r.height=s;let a=r.getContext("2d");a.fillStyle=e,a.fillRect(0,0,n,s),a.fillStyle=t,a.font=`900 ${Math.floor(s*.55)}px Arial Black, Impact, sans-serif`,a.textAlign="center",a.textBaseline="middle",a.fillText(i,n/2,s/2+2);let o=new mr(r);return o.colorSpace=ln,o}function Wd(i,e,t=!1){let n=new qe,s=i.thick?.058:i.style==="road"?.038:.048,r=Wn-s-.008,a=new I(new Tt(r,s,10,30),e.tire);if(a.rotation.y=Math.PI/2,n.add(a),i.style==="cruiser"){let h=new I(new Tt(r+.018,.015,6,28),e.whitewall);h.rotation.y=Math.PI/2,n.add(h)}let o=Math.max(.21,r-s-.022),c=new I(new Tt(o,i.deepRim?.034:.018,8,28),e.rim);c.rotation.y=Math.PI/2,n.add(c);let l=i.deepRim?6:8,u=o*2;for(let h=0;h<4;h++){let f=new I(new nt(.012,u,.012),e.spoke);f.rotation.x=h/4*Math.PI,n.add(f)}if(i.deepRim){let h=new I(new He(o*.8,o*.8,.022,20),e.accent);h.rotation.z=Math.PI/2,h.material=e.dark,n.add(h);let f=new I(new Tt(o*.65,.012,5,24),e.accent);f.rotation.y=Math.PI/2,n.add(f)}let d=new I(new He(.055,.055,.15,12),e.chrome);return d.rotation.z=Math.PI/2,n.add(d),n}function Iy(i,e){let t=new qe,n=M=>(t.add(M),M),s=i.style==="road"||i.style==="aero",r=i.style==="cruiser",a=s?.029:.042,o=(M,U,N)=>new k(M,U,N),c=o(0,Wn,-.56),l=o(0,Wn,.56),u=o(0,Ch,Ph),d=o(0,.84,-.235),h=o(0,.92,.4),f=o(0,.72,.455);n(gn(u,d,a,e.frame)),n(gn(u,f,a+(i.battery?.012:0),e.frame)),n(gn(d,h,a,e.frame)),n(gn(f,h,a+.012,e.frame));for(let M of[-1,1])n(gn(o(M*.055,Ch,Ph),o(M*.055,Wn,-.56),.023,e.frame)),n(gn(o(M*.055,Wn,-.56),o(M*.035,.82,-.23),.021,e.frame));r&&(n(Ah([o(0,.66,-.17),o(0,.62,.1),o(0,.77,.39)],a*.82,e.frame)),n(Ah([o(0,.77,-.2),o(0,.73,.06),o(0,.86,.39)],a*.75,e.frame)));let g=new I(new He(.075,.075,.16,12),e.frame);if(g.rotation.z=Math.PI/2,g.position.copy(u),n(g),i.fenders)for(let M of[[0,Wn,-.56,.72],[0,Wn,.56,.7]]){let U=new I(new Tt(Wn-.005,.032,6,24,Math.PI*M[3]),e.frame);U.rotation.y=Math.PI/2,U.rotation.x=-.05,U.position.set(M[0],M[1],M[2]),M[2]<0&&n(U)}if(i.gold)for(let M of[u,d,h,f]){let U=new I(new Ie(s?.048:.06,10,8),e.chrome);U.position.copy(M),n(U)}n(gn(o(0,.82,-.24),o(0,Cs-.02,Ps+.02),.028,e.chrome));let x=new I(new Ie(1,14,8),e.saddle);if(x.scale.set(.17,.052,s?.24:.27),x.position.set(0,Cs+.005,Ps),n(x),i.battery){let M=new I(new mi(.065,.34,4,8),e.dark);M.position.set(0,.6,.255),M.rotation.x=-.74,n(M);let U=new I(new nt(.016,.26,.025),Rs(i.neon||i.accent));U.position.set(.066,.615,.285),U.rotation.x=-.74,n(U);let N=U.clone();N.position.x=-.066,n(N)}if(i.stripe){let M=new I(new nt(.035,.045,.62),e.accent);M.position.set(0,.87,.09),M.rotation.x=.24,n(M)}let p=new qe;p.position.copy(u);let m=new I(new Tt(.095,.016,6,20),e.chrome);m.rotation.y=Math.PI/2,m.position.x=-.11,p.add(m);for(let M of[-1,1]){let U=new I(new nt(.03,vr,.036),e.chrome);U.position.set(M*.125,M*vr/2,0),p.add(U);let N=new I(new nt(.13,.03,.085),e.dark);N.position.set(M*.215,M*vr,0),p.add(N)}n(p);let v=new I(new nt(.022,.018,.97),e.dark);v.position.set(-.125,.405,-.27),n(v);let _=Wd(i,e,!1);_.position.copy(c),n(_);let E=new qe;E.position.set(0,.9,.42);let A=M=>(E.add(M),M);A(gn(o(0,0,.02),o(0,.17,.04),.034,e.chrome));for(let M of[-1,1])A(gn(o(M*.06,0,.03),o(M*.06,Wn-.9,.14),s?.026:.034,e.frame));let w=.2,C=.07;A(gn(o(-.33,w,C),o(.33,w,C),.026,e.chrome));for(let M of[-1,1]){let U=new I(new He(.038,.038,.14,10),e.dark);U.rotation.z=Math.PI/2,U.position.set(M*.3,w,C),A(U),i.drops&&A(Ah([o(M*.31,w,C),o(M*.31,w-.02,C+.13),o(M*.31,w-.16,C+.09)],.023,e.dark))}if(i.streamers)for(let M of[-1,1])for(let U=0;U<3;U++){let N=U===0?16768878:U===1?3922380:16743578,G=new I(new nt(.018,.28,.012),et(N,{roughness:.5}));G.position.set(M*(.365+U*.012),w-.14,C-.03),G.rotation.z=M*(.15+U*.09),G.rotation.x=-.1,A(G)}let P=Rs(16773808),W=new I(new Ie(.062,12,8),P);if(W.position.set(0,.07,.17),W.scale.z=.75,A(W),i.patrol){let M=new I(new nt(.38,.045,.075),e.dark);M.position.set(0,w+.07,C-.01),A(M);let U=Rs(16724813),N=Rs(2854399),G=new I(new Ie(.056,12,8),U);G.position.set(-.13,w+.105,C-.01),A(G);let j=new I(new Ie(.056,12,8),N);j.position.set(.13,w+.105,C-.01),A(j);for(let B of[-1,1]){let ae=new I(new nt(.17,.3,.32),e.frame);ae.position.set(B*.23,.55,-.62),n(ae);let F=new I(new nt(.012,.16,.24),e.accent);F.position.set(B*.32,.55,-.62),n(F)}t.userData.siren={redMat:U,blueMat:N,lampMat:P}}if(i.basket){let M=new qe;M.position.set(0,-.02,.31);let U=new I(new nt(.42,.27,.31),e.basket);U.position.y=.05,M.add(U);let N=new I(new nt(.35,.03,.24),e.dark);N.position.y=.185,M.add(N);let G=new I(new nt(.46,.035,.35),e.basketRim);G.position.y=.195,M.add(G);for(let j=-1;j<=1;j++){let B=new I(new nt(.43,.018,.012),e.basketRim);B.position.set(0,.06+j*.06,.158),M.add(B)}if(i.fish){let j=new qe,B=new I(new Ie(1,12,8),et(9098730,{metalness:.35,roughness:.35}));B.scale.set(.085,.17,.055),B.rotation.x=-.45,j.add(B);let ae=new I(new zt(.08,.16,4),et(5486293,{metalness:.3,roughness:.4}));ae.position.y=.21,ae.scale.z=.3,j.add(ae);let F=new I(new Ie(.016,6,5),e.dark);F.position.set(.052,.09,.04),j.add(F),j.position.set(.04,.13,0),un(j),M.add(j)}un(M),A(M)}if(i.crate){let M=new I(new nt(.38,.3,.36),e.basket);M.position.set(0,.66,-.64),n(M);for(let U=0;U<3;U++){let N=new I(new nt(.4,.02,.38),e.basketRim);N.position.set(0,.56+U*.1,-.64),n(N)}}if(i.surfboard){let M=new qe,U=new I(new mi(.12,1.15,4,10),et(i.surfboard,{roughness:.4}));U.scale.z=.32,M.add(U);let N=new I(new nt(.045,1.05,.045),et(2606272,{roughness:.45}));N.position.z=.045,M.add(N),M.position.set(.32,1.12,-.56),M.rotation.z=-.23,M.rotation.x=-.18,un(M),n(M)}if(i.fin){let M=new I(new zt(.085,.4,4),e.accent);M.position.set(0,.88,-.7),M.rotation.x=.75,M.scale.z=.32,n(M)}if(i.flag){let M=gn(o(.2,.7,-.63),o(.2,1.72,-.69),.014,e.chrome,6);n(M);let U=et(i.flag,{side:ct,roughness:.75}),N=new Dn;N.moveTo(0,0),N.lineTo(.4,-.06),N.lineTo(.28,-.16),N.lineTo(.42,-.26),N.lineTo(0,-.24),N.closePath();let G=new Gn(N),j=new I(G,U);j.position.set(.2,1.7,-.69),j.rotation.y=Math.PI/2,j.userData.baseY=Math.PI/2,n(j);let B=new I(new Ie(.035,6,5),e.chrome);B.position.set(.2,1.75,-.69),n(B),t.userData.flags=[j],t.userData.flagBase=[Math.PI/2]}if(i.longTail){let M=gn(o(.25,.7,-.66),o(.25,2,-.74),.014,e.chrome,6);n(M);let U=new st(.17,.58,2,5),N=new I(U,et(i.accent,{side:ct}));N.position.set(.25,1.76,-.7),N.rotation.y=Math.PI/2,n(N),t.userData.flags=[N],t.userData.flagBase=[Math.PI/2]}if(i.crown){let M=new qe,U=new I(new He(.1,.085,.09,10,1,!0),e.chrome);U.material.side=ct,M.add(U);for(let N=0;N<5;N++){let G=new I(new zt(.035,.13,5),e.chrome),j=N/5*Math.PI*2;G.position.set(Math.cos(j)*.085,.1,Math.sin(j)*.085),M.add(G)}M.position.set(0,w+.08,C+.14),M.scale.setScalar(.9),un(M),A(M)}if(i.patrol){let M=new I(new st(.32,.12),new dt({map:Py("BAY PATROL","#f7f3e4","#1d6f66"),toneMapped:!0}));M.position.set(0,.32,-.9),M.rotation.y=Math.PI,n(M)}let y=Wd(i,e,!0);if(y.position.set(0,Wn-.9,.14),E.add(y),i.fenders){let M=new I(new Tt(Wn-.005,.032,6,24,Math.PI*.72),e.frame);M.rotation.y=Math.PI/2,M.rotation.x=-.05,M.position.copy(y.position),E.add(M)}return t.add(E),t.userData.fork=E,t.userData.rearWheel=_,t.userData.frontWheel=y,t.userData.crank=p,t}function Ly(i){let e=new qe,t=i||Mr.sonny,n=et(16775404,{roughness:.86}),s=et(15852498,{roughness:.9}),r=et(t.shirt,{roughness:.82}),a=et(t.accent,{roughness:.72}),o=et(t.secondary||16769661,{roughness:.7}),c=et(t.pants||t.accent,{roughness:.82}),l=et(16751410,{roughness:.66}),u=et(14448164,{roughness:.7}),d=et(16757553,{roughness:.46,metalness:.02}),h=et(15625007,{roughness:.45}),f=et(16748114,{roughness:.58}),g=et(16757112,{roughness:.62}),x=et(1909545,{roughness:.55}),p=et(16764760,{roughness:.28,metalness:.72}),m=Rh(.34,.13),v=Rh(.46,.16),_=Rh(.58,.18),E=new bt({color:16775146,roughness:.9,side:ct}),A=new bt({color:15260875,roughness:.9,side:ct}),w=[],C=new bt({color:t.crest||16770726,roughness:.85,side:ct}),P=new qe;e.add(P),P.rotation.x=.14;let W=new I(new Ie(1,28,20),r);W.scale.set(.42,.52,.46),W.position.set(0,.48,0),W.rotation.x=.16,P.add(W);let y=new I(new Ie(1,20,14),r);y.scale.set(.36,.35,.36),y.position.set(0,.31,.08),P.add(y);let M=new I(new Ie(1,18,12),n);M.scale.set(.2,.29,.075),M.position.set(0,.55,.345),M.rotation.x=-.15,P.add(M);let U=new I(new nt(.09,.26,.04),a);U.position.set(-.13,.72,.3),U.rotation.z=-.45,U.rotation.x=-.3,P.add(U);let N=U.clone();if(N.position.x=.13,N.rotation.z=.45,P.add(N),t.flowers&&[[-.27,.56,.26],[.27,.47,.26],[-.23,.33,.3],[.31,.66,.14],[-.33,.7,.1],[.18,.3,.34],[-.31,.42,.19],[.3,.38,.2]].forEach((O,q)=>{let $=new I(new Ie(.032,6,5),q%2?o:a);if($.position.set(...O),P.add($),q%2===0){let se=new I(new Ie(.014,5,4),o);se.position.set(O[0],O[1],O[2]+.024),P.add(se)}}),t.stripes)for(let K of[.34,.56,.72]){let O=new I(new Tt(.4-(K-.34)*.22,.022,5,20,Math.PI*.95),a);O.position.set(0,K,0),O.rotation.x=Math.PI/2,O.rotation.z=Math.PI*.025,O.scale.z=1.08,P.add(O)}let G=new qe;G.position.set(0,.38,-.34),P.add(G),es(G,v,E,[0,0,0],[-1.78,0,0]),es(G,_,A,[-.09,-.02,-.01],[-1.88,.28,-.1]),es(G,_,E,[.09,-.02,-.01],[-1.88,-.28,.1]);let j=[];for(let K of[-1,1]){let O=new k(K*.35,.66,.11),q=new k(K*.3,.115,.69),$=new k().subVectors(q,O),se=$.length(),be=se*.46,We=se*.54,De=O.clone().addScaledVector($,.46),Ne=new I(new Ie(.135,12,10),r);Ne.position.copy(O),Ne.scale.set(1,.95,1),P.add(Ne);let Ve=gn(O,De,.105,r,10);Ve.scale.z=1,P.add(Ve);let Je=new I(new Tt(.105,.022,6,14),a);Je.position.copy(De),Je.quaternion.setFromUnitVectors(Ho,$.clone().normalize()),P.add(Je);let Ut=gn(De,q,.072,n,10);P.add(Ut);let dn=new I(new Ie(.085,10,8),n);dn.position.copy(q),dn.scale.set(1.05,.8,1.05),P.add(dn);for(let Xt=-1;Xt<=1;Xt++){let Mn=new I(new zt(.032,.16,5),A);Mn.position.set(q.x+Xt*.045,q.y-.06,q.z-.05),Mn.rotation.x=2.25,Mn.rotation.z=Xt*.2,P.add(Mn)}j.push({shoulder:O,grip:q})}let B=new I(new mi(.145,.22,5,12),n);B.position.set(0,.82,.13),B.rotation.x=.38,P.add(B);let ae=new I(new Tt(.19,.055,7,18,Math.PI*1.25),n);if(ae.position.set(0,.79,.16),ae.rotation.x=Math.PI/2-.25,ae.rotation.z=-Math.PI*.62,P.add(ae),t.scarf){let K=new bt({color:t.scarf,roughness:.8,side:ct}),O=new I(new Tt(.18,.048,6,18),K);O.position.set(0,.78,.15),O.rotation.x=Math.PI/2-.35,P.add(O);let q=new I(new Ie(.075,8,6),K);q.position.set(-.13,.76,.22),P.add(q);let $=[];for(let se=0;se<2;se++){let be=new I(new st(.16,.66,1,5),K);be.geometry.translate(0,-.3,0),be.position.set(-.15-se*.035,.75,.18),be.rotation.x=1.25+se*.15,be.rotation.z=.18+se*.16,P.add(be),$.push(be)}e.userData.scarfTails=$,w=$}if(t.chain){let K=new I(new Tt(.21,.022,6,22,Math.PI*1.15),p);K.position.set(0,.74,.16),K.rotation.x=Math.PI/2-.3,K.rotation.z=Math.PI*.92,P.add(K)}if(t.lei)for(let K=0;K<11;K++){let O=K/11*Math.PI*2,q=K%3===0?16739999:K%3===1?16769133:16775146,$=new I(new Ie(.06,7,5),et(q,{roughness:.7}));$.position.set(Math.cos(O)*.26,.72-Math.sin(O)*.08,.17+Math.sin(O)*.13),P.add($)}let F=new qe;F.position.set(0,1.01,.22),P.add(F);let ye=new I(new Ie(1,24,18),n);ye.scale.set(.26,.238,.27),ye.position.set(0,.03,0),F.add(ye);let _e=new I(new Ie(.11,10,8),n);_e.position.set(-.17,0,.08),F.add(_e);let we=_e.clone();we.position.x=.17,F.add(we);for(let K of[-1,1]){let O=new I(new Ie(.064,12,10),et(16777215,{roughness:.3}));O.position.set(K*.125,.085,.21),O.scale.set(.82,1,.72),F.add(O);let q=new I(new Ie(.034,10,8),et(1776157,{roughness:.25}));q.position.set(K*.138,.088,.264),F.add(q);let $=new I(new Ie(.011,6,5),Rs(16777215));$.position.set(K*.126,.105,.289),F.add($);let se=new I(new nt(.13,.025,.03),x);se.position.set(K*.125,.165,.22),se.rotation.z=K*.18,se.rotation.y=K*.2,F.add(se)}if(t.glasses!=="none"&&t.glasses!=="visor"){let K=et(t.frame||16765791,{roughness:.3,metalness:.65}),O=et(t.lens||1454652,{roughness:.08,metalness:.55});for(let $ of[-1,1]){let se=new I(new Ie(1,14,10),O);se.scale.set(.105,.066,.028),se.position.set($*.125,.087,.252),se.rotation.y=$*.22,F.add(se);let be=new I(new Tt(.074,.014,6,16),K);be.scale.set(1.3,.86,1),be.position.set($*.125,.087,.267),be.rotation.y=$*.22,F.add(be);let We=gn(new k($*.2,.1,.24),new k($*.255,.1,.04),.013,K,6);F.add(We);let De=new I(new nt(.048,.012,.01),Rs(16777215));De.position.set($*.115-.015,.112,.282),De.rotation.z=-.45,F.add(De)}let q=new I(new nt(.06,.02,.025),K);q.position.set(0,.097,.272),F.add(q)}else if(t.glasses==="visor"){let K=et(t.lens||3529704,{roughness:.12,metalness:.55}),O=new I(new Ie(1,16,8,0,Math.PI*2,0,Math.PI*.42),K);O.scale.set(.275,.13,.25),O.position.set(0,.09,.055),F.add(O);let q=new I(new nt(.56,.03,.035),x);q.position.set(0,.14,.24),F.add(q);let $=new I(new nt(.15,.017,.01),Rs(16777215));$.position.set(-.08,.125,.285),$.rotation.z=-.25,F.add($)}let Be=new qe;Be.position.set(0,-.005,.17),F.add(Be);let Ye=new He(.062,.178,.82,10,2);Ye.rotateX(Math.PI/2),Ye.scale(1,.46,1);let oe=new I(Ye,d);oe.position.set(0,.015,.46),Be.add(oe);let ue=new I(new nt(.035,.028,.66),et(16763733,{roughness:.42}));ue.position.set(0,.068,.51),Be.add(ue);let ve=new I(new Ie(.07,10,8),h);ve.scale.set(.95,.62,1),ve.position.set(0,0,.875),Be.add(ve);let me=new I(new zt(.052,.15,7),h);me.position.set(0,-.065,.89),me.rotation.x=Math.PI+.28,Be.add(me);let Te=new I(new Ie(.014,6,5),x);Te.position.set(-.052,.055,.23),Be.add(Te);let Se=Te.clone();Se.position.x=.052,Be.add(Se);let ke=new qe;ke.position.set(0,-.01,.08),Be.add(ke);let Ze=new I(new Ie(1,22,16),f);Ze.scale.set(.163,.205,.46),Ze.position.set(0,-.135,.345),ke.add(Ze);let Qe=new I(new Ie(1,14,10),g);Qe.scale.set(.1,.115,.26),Qe.position.set(0,-.12,.405),ke.add(Qe);let V=new I(new He(.045,.045,.63,8),d);V.rotation.x=Math.PI/2,V.scale.set(.9,1,.55),V.position.set(-.125,-.04,.4),ke.add(V);let Ht=V.clone();Ht.position.x=.125,ke.add(Ht);let at=1,it=new qe;it.position.set(0,.21,-.03),F.add(it),es(it,v,C,[0,0,0],[-1.08,.15,.02]),es(it,_,C,[-.06,-.01,-.03],[-1.32,.42,.16]),es(it,v,C,[.07,-.01,-.02],[-1.25,-.35,-.15]),es(it,m,C,[0,-.03,-.06],[-1.52,.05,0]);let ze=t.hat||"none";if(ze==="sunhat"){let K=et(15915935,{roughness:.84}),O=new I(new He(.43,.45,.032,24),K);O.position.set(0,.245,.02),O.rotation.z=-.06,F.add(O);let q=new I(new He(.23,.255,.16,18),K);q.position.set(.01,.33,0),q.rotation.z=-.06,F.add(q);let $=new I(new He(.258,.258,.055,18),o);$.position.set(.01,.285,0),$.rotation.z=-.06,F.add($)}else if(ze==="fedora"){let K=et(t.accent,{roughness:.86}),O=et(t.secondary||16763469,{roughness:.4,metalness:.35}),q=new I(new He(.32,.36,.034,24),K);q.position.set(0,.245,.02),q.rotation.z=.08,q.rotation.x=.06,F.add(q);let $=new I(new He(.195,.225,.2,18),K);$.position.set(.01,.355,-.005),$.rotation.z=.08,F.add($);let se=new I(new He(.228,.228,.06,18),O);se.position.set(.01,.29,-.005),se.rotation.z=.08,F.add(se)}else if(ze==="captain"){let K=et(16249832,{roughness:.72}),O=new I(new He(.31,.31,.032,22),K);O.position.set(0,.26,.03),O.rotation.z=-.05,F.add(O);let q=new I(new He(.225,.24,.14,18),K);q.position.set(0,.33,.01),q.rotation.z=-.05,F.add(q);let $=new I(new He(.243,.243,.045,18),x);$.position.set(0,.28,.01),F.add($);let se=new I(new nt(.34,.032,.2),x);se.position.set(0,.256,.27),se.rotation.x=.16,F.add(se);let be=new I(new Sn(.055,10),p);be.position.set(0,.36,.243),F.add(be)}else if(ze==="police"){let K=et(1917008,{roughness:.75}),O=new I(new He(.22,.245,.16,20),K);O.position.set(0,.335,.01),O.rotation.z=-.03,F.add(O);let q=new I(new He(.28,.23,.055,20),K);q.position.set(0,.43,.01),F.add(q);let $=new I(new He(.25,.25,.045,20),et(16765791,{roughness:.3,metalness:.6}));$.position.set(0,.27,.01),F.add($);let se=new I(new nt(.37,.03,.21),x);se.position.set(0,.242,.275),se.rotation.x=.17,F.add(se);let be=new I(new Sn(.062,10),p);be.position.set(0,.34,.258),F.add(be)}else if(ze==="visor"){let K=new I(new Tt(.25,.045,7,22,Math.PI),a);K.position.set(0,.21,.01),K.rotation.x=Math.PI/2,K.rotation.z=Math.PI,K.scale.z=1.06,F.add(K);let O=new I(new He(.28,.3,.03,16,1,!1,-.75,1.5),a);O.position.set(0,.225,.14),O.rotation.x=.15,F.add(O)}else if(ze==="headband"){let K=new I(new Tt(.255,.044,7,22),a);K.position.set(0,.17,.01),K.rotation.x=Math.PI/2,F.add(K);let O=new I(new Ie(.06,8,6),a);O.position.set(.25,.18,-.07),F.add(O);for(let q=0;q<2;q++){let $=new I(new nt(.055,.02,.3),a);$.position.set(.27+q*.04,.17-q*.03,-.21),$.rotation.x=.35+q*.2,$.rotation.y=.15,F.add($)}}else if(ze==="bucket"){let K=et(8098408,{roughness:.9}),O=new I(new He(.35,.4,.035,22),K);O.position.set(0,.23,.01),F.add(O);let q=new I(new He(.21,.255,.17,18),K);q.position.set(0,.315,.01),F.add(q)}else if(ze==="surf"){let K=new I(new He(.19,.22,.08,16),a);K.position.set(0,.31,-.01),F.add(K);let O=new I(new Ie(.2,14,8),a);O.position.set(0,.345,-.01),O.scale.y=.45,F.add(O)}if(t.beard){let K=new bt({color:16249060,roughness:.9,side:ct});for(let O=-2;O<=2;O++)es(F,m,K,[O*.06,-.13,.13],[2.72,0,O*.2])}if(t.pearls){let K=et(16774366,{roughness:.18,metalness:.35});for(let O=0;O<11;O++){let q=-.35+O/10*(Math.PI+.7),$=new I(new Ie(.035,8,6),K);$.position.set(Math.sin(q)*.24,.77-Math.abs(Math.cos(q))*.02-.06,.24-Math.cos(q)*.11+.11),P.add($)}}let mt=c,Ke=new mi(.078,.324,4,10),L=new mi(.05,.38,4,8),b={};for(let K of[-1,1]){let O=new I(Ke,mt),q=new I(L,l),$=new I(new Ie(.068,8,6),l),se=new qe,be=new I(new Ie(1,12,7),l);be.scale.set(.105,.045,.205),se.add(be);for(let Ve=-1;Ve<=1;Ve++){let Je=new I(new Ie(1,8,5),l);Je.scale.set(.045,.034,.115),Je.position.set(Ve*.06,0,.15),Je.rotation.y=Ve*-.32,se.add(Je)}let We=new bt({color:16753727,roughness:.72,side:ct}),De=new Dn;De.moveTo(-.075,.06),De.quadraticCurveTo(0,.28,.075,.06),De.quadraticCurveTo(0,.1,-.075,.06);let Ne=new I(new Gn(De),We);Ne.rotation.x=-Math.PI/2,Ne.position.set(0,.005,.07),se.add(Ne),e.add(O,q,$,se),b[K]={thigh:O,shin:q,kneeCap:$,foot:se}}let ee={t:0,squawkT:0,pouchScale:Ze.scale.clone(),torsoBaseX:.14,headBaseY:1.01},de=new k,ge=new k,le=new k,Le=new k,te=new k,fe=new k,Me=new k,pe=new k,T=new fi,X=.12,Y=.03,z=.2,re=.48,he=.48;function Re(K,O,q,$,se){let be=b[K];de.set(K*z,X,Y),ge.copy(O),le.subVectors(ge,de);let We=le.length(),De=re+he-.004;We>De&&(le.multiplyScalar(De/We),We=De,ge.copy(de).add(le)),We=Math.max(.06,We),le.normalize();let Ne=(re*re-he*he+We*We)/(2*We),Ve=Math.sqrt(Math.max(0,re*re-Ne*Ne));te.copy(de).addScaledVector(le,Ne),Me.set(K*.22,.05,1),fe.copy(Me).addScaledVector(le,-Me.dot(le)),fe.lengthSq()<1e-4&&fe.set(0,1,0),fe.normalize(),Le.copy(te).addScaledVector(fe,Ve),pe.addVectors(de,Le).multiplyScalar(.5),be.thigh.position.copy(pe),le.subVectors(Le,de).normalize(),T.setFromUnitVectors(Ho,le),be.thigh.quaternion.copy(T),be.thigh.scale.set(1,Math.max(.4,de.distanceTo(Le)/.48),1),pe.addVectors(Le,ge).multiplyScalar(.5),be.shin.position.copy(pe),le.subVectors(ge,Le).normalize(),T.setFromUnitVectors(Ho,le),be.shin.quaternion.copy(T),be.shin.scale.set(1,Math.max(.4,Le.distanceTo(ge)/.48),1),be.kneeCap.position.copy(Le),be.foot.position.copy(ge),be.foot.rotation.set(.08*(1-$)-K*se*.15,K*$*.55,K*(.06+$*.35))}function H(K,O){ee.t+=K;let q=O.speed||0,$=O.steer||0,se=O.pedaling!==!1&&Math.abs(q)>.15,be=O.boosting?1:0,We=aa(O.kickT||0,0,1),De=O.kickSide||1,Ne=We>0?Math.pow(Math.sin((1-We)*Math.PI),.8):0,Ve=O.phase||0;ee.squawkT=Math.max(0,ee.squawkT-K*2.3);let Je=ee.t,Ut=aa(Math.abs(q)/32,0,1),dn=aa(1-Ut*3,0,1);P.position.y=Math.sin(Ve*2)*.015*(se?1:.2)+Math.sin(Je*1.7)*.006*dn,P.position.x=Math.sin(Ve)*.014*(se?1:0)+$*.055,P.rotation.x=ee.torsoBaseX+Ut*.11+be*.09-Ne*.06+Math.sin(Ve*2+.5)*.018*(se?1:0),P.rotation.z=$*.16-De*Ne*.2,P.rotation.y=-De*Ne*.24+Math.sin(Ve*2)*.025*(se?1:0),F.rotation.y=$*.36+Math.sin(Je*.8)*.28*dn,F.rotation.x=-.03+Math.sin(Je*1.7+.7)*.035*dn-Ut*.05+Math.sin(Ve*2)*.025*(se?1:0),F.rotation.z=-$*.07,F.position.y=ee.headBaseY+Math.sin(Ve*2+1)*.012*(se?1:0)-be*.018;let Xt=Math.pow(ee.squawkT,.8);ke.rotation.x=.04+Xt*.38+Math.sin(Ve*2+.8)*.025*(se?1:0)+be*.03;let Mn=1+Math.sin(Ve*2+.6)*.045*(se?1:0)+be*.07+(O.accel||0)*.005;Ze.scale.set(ee.pouchScale.x*(1+(Mn-1)*.4),ee.pouchScale.y*Mn,ee.pouchScale.z),Qe.scale.set(.1,.115*Mn,.26),Be.rotation.x=-.02+Xt*.03;for(let sn of[-1,1]){let An=Math.cos(Ve)*vr*sn,oi=Math.sin(Ve)*vr*sn;pe.set(sn*.225,Ch+An-Cs,Ph+oi-Ps),Ne>.001&&sn===De&&(pe.x+=sn*.95*Ne,pe.y+=.32*Ne,pe.z+=.12*Ne),Re(sn,pe,De,sn===De?Ne:0,sn===De?Ne:0)}let Bi=e.userData.scarfTails;Bi&&Bi.forEach((sn,An)=>{sn.rotation.x=1.2+Ut*.42+Math.sin(Je*(4.5+Ut*6)+An*1.1)*(.1+Ut*.15),sn.rotation.z=.16+An*.16+Math.sin(Je*3.2+An)*.12}),G&&(G.rotation.x=Math.sin(Je*2.2)*.035+Ut*.1,G.rotation.z=$*.12)}e.updateMatrixWorld(!0),un(P,new Set(w),!1),un(F,null,!1),un(it,null,!1),un(Be,new Set([ke]),!1),un(G,null,!1);for(let K of[-1,1])un(b[K].foot,null,!1);return H(0,{speed:0,steer:0,pedaling:!1,phase:0}),e.userData.pelican=!0,{group:e,torso:P,head:F,pouchGroup:ke,pouchMesh:Ze,beak:Be,legs:b,squawk(){ee.squawkT=1},update:H}}function oa(i,e,t={}){let n=new qe,s=new qe;n.add(s);let r=new $e(i.frame),a={frame:et(i.frame,{roughness:i.gold?.24:.4,metalness:i.gold?.74:.32}),accent:et(i.accent,{roughness:.4,metalness:.25}),chrome:et(i.gold?16766315:14278112,{roughness:.24,metalness:.8}),dark:et(2304045,{roughness:.66,metalness:.12}),tire:et(i.tire,{roughness:.88}),whitewall:et(16773848,{roughness:.88}),rim:et(i.rim,{roughness:.28,metalness:.62}),spoke:et(14210768,{roughness:.3,metalness:.78}),saddle:et(i.saddle,{roughness:.72}),basket:et(13210194,{roughness:.84}),basketRim:et(15580534,{roughness:.78})},o=Iy(i,a);s.add(o);let c=Ly(e);c.group.position.set(0,Cs,Ps),s.add(c.group);let l=0,u=0,d=0,h={spec:i,root:n,lean:s,bike:o,rider:c,mats:a,siren:o.userData.siren||null,flags:o.userData.flags||[],flagBases:o.userData.flagBase||[],phase:l,update(f,g={}){d+=f;let x=g.speed||0,p=aa(g.steer||0,-1,1);u+=x*f/Wn;let m=h.bike.userData.rearWheel,v=h.bike.userData.frontWheel,_=h.bike.userData.fork,E=h.bike.userData.crank;m.rotation.x=u,v.rotation.x=u,_.rotation.y=p*.42;let A=g.pedaling!==!1&&Math.abs(x)>.15;A&&(l+=x*f/(vr*2.25)),E.rotation.x=l,h.phase=l,h.rider&&h.rider.update(f,{...g,speed:x,steer:p,phase:l,pedaling:A});let w=h.flags;for(let C=0;C<w.length;C++)w[C].rotation.z=Math.sin(d*5.2+C)*.09+p*.08,w[C].rotation.y=(h.flagBases[C]||0)+Math.sin(d*4.3+C*1.8)*.18}};return n.updateMatrixWorld(!0),un(o,null,!1),un(o.userData.rearWheel,null,!1),un(o.userData.frontWheel,null,!1),un(o.userData.fork,new Set([o.userData.frontWheel]),!1),un(o.userData.crank,null,!1),n.traverse(f=>{f.isMesh&&(f.castShadow=!0,f.receiveShadow=!1)}),h}function Fo(i){i&&i.traverse(e=>{e.isMesh&&(e.geometry&&!e.geometry.userData.shared&&e.geometry.dispose(),e.material&&(Array.isArray(e.material)?e.material:[e.material]).forEach(n=>{n&&n.map&&!n.userData.keepMap&&n.map.dispose?.(),n&&n.dispose?.()}))})}var Di=.14423076923076922,qd=512,Dy=.16,Ny=25,Uy=48,Ih=.96,By=160,Yd={Dmaj9:{bass:38,pad:[54,57,61,64,69],arp:[62,66,69,73,76,78,81,85]},Bm9:{bass:47,pad:[54,59,62,69,73],arp:[59,62,66,69,73,74,78,81]},Gmaj9:{bass:43,pad:[55,59,62,66,69],arp:[55,59,62,66,69,71,74,78]},A13:{bass:45,pad:[57,61,64,67,71],arp:[57,61,64,67,71,73,76,79]},A13sus4:{bass:45,pad:[57,62,64,67,71],arp:[57,62,64,67,71,74,76,79]},"F#m9":{bass:42,pad:[57,61,64,66,68],arp:[54,57,61,64,66,68,73,76]},B13:{bass:47,pad:[59,63,66,68,69],arp:[59,63,66,68,69,71,75,78]},Em9:{bass:40,pad:[55,59,62,64,66],arp:[52,55,59,62,64,66,67,71]},E13:{bass:40,pad:[56,59,62,66,68],arp:[52,56,59,62,66,68,71,74]}},Zd=["Dmaj9","Bm9","Gmaj9","A13","F#m9","B13","Em9","A13","Dmaj9","Bm9","Em9","A13","F#m9","B13","Em9","A13","Bm9","E13","Gmaj9","A13","F#m9","B13","Em9","A13sus4","Dmaj9","Bm9","Gmaj9","A13","F#m9","B13","Em9","A13"];function ky(i){return i.trim().split(" ").filter(Boolean).map(function(e){let t=e.split(":");return{s:Number(t[0]),m:Number(t[1]),l:Number(t[2])}})}function zo(i){return i.map(ky)}var Oy=["0:78:3 3:81:3 6:83:2 8:81:3 11:78:2 13:76:3","0:74:3 3:76:2 6:78:5 11:81:2 13:78:3","0:83:3 3:81:2 6:78:4 10:81:2 12:83:2 14:86:2","0:83:4 4:81:2 6:76:2 8:78:2 10:76:2 12:73:2 14:76:2","0:78:3 3:81:3 6:85:3 9:83:2 11:81:2 13:80:3","0:81:3 3:78:3 6:75:3 9:78:2 11:81:2 13:83:3","0:79:3 3:83:3 6:81:2 8:79:2 10:78:2 12:76:3 15:74:1","0:76:3 3:73:3 6:76:2 8:79:2 10:83:3 13:81:3"],Hy=["0:74:2 2:78:2 4:81:3 7:83:1 8:81:2 10:78:2 12:76:2 14:78:2","0:74:4 4:78:2 6:81:2 8:83:3 11:81:2 13:78:3","0:81:2 2:83:2 4:86:4 8:83:2 10:81:2 12:78:2 14:81:2","0:83:3 3:79:2 5:76:3 8:78:2 10:76:2 12:73:2 14:76:2","0:78:2 2:80:2 4:81:3 7:85:1 8:83:2 10:81:2 12:80:2 14:78:2","0:75:2 2:78:2 4:81:2 6:83:2 8:81:3 11:78:2 13:75:3","0:76:2 2:79:2 4:83:3 7:81:1 8:79:2 10:78:2 12:76:2 14:74:2","0:73:3 3:76:3 6:79:2 8:83:4 12:81:4"],Fy=["0:78:4 4:81:3 7:83:5 12:81:2 14:78:2","0:80:3 3:83:3 6:81:2 8:80:3 11:78:2 13:76:3","0:74:3 3:78:3 6:81:2 8:83:4 12:81:2 14:78:2","0:76:3 3:79:3 6:83:2 8:81:4 12:79:2 14:76:2","0:73:3 3:76:3 6:78:2 8:80:4 12:81:2 14:85:2","0:83:3 3:81:3 6:78:2 8:75:4 12:78:2 14:81:2","0:83:3 3:79:3 6:78:2 8:76:4 12:74:2 14:76:2","0:78:4 4:76:2 6:74:2 8:76:4 12:76:2 14:69:2"],zy=["0:78:3 3:81:3 6:83:2 8:81:2 10:78:2 12:76:2 14:74:2","0:74:3 3:78:2 5:81:3 8:83:3 11:81:1 12:78:2 14:76:2","0:74:2 2:79:2 4:83:3 7:81:1 8:78:2 10:81:2 12:83:2 14:86:2","0:85:3 3:83:2 5:81:2 7:79:1 8:76:2 10:78:2 12:76:2 14:73:2","0:78:3 3:81:3 6:85:2 8:83:2 10:81:2 12:80:2 14:78:2","0:81:3 3:78:2 5:75:2 7:78:1 8:83:3 11:81:1 12:78:2 14:75:2","0:79:3 3:83:3 6:81:2 8:79:2 10:78:2 12:76:2 14:71:2","0:76:3 3:79:3 6:83:2 8:81:2 10:76:2 12:73:2 14:76:2"],Kd=[zo(Oy),zo(Hy),zo(Fy),zo(zy)],Vy=[[0,2,4,2,1,3,5,3,4,6,7,6,5,3,2,1],[2,4,6,4,3,5,7,5,6,4,2,4,5,7,6,4]],Gy=[7,4,6,5,7,3,5,4],Wy={0:1,6:.72,8:.92,14:.7},Xd=[[0,0,2.2,1],[3,0,1.2,.72],[6,7,1.5,.85],[8,0,1.1,.92],[10,12,1,.8],[12,7,1.2,.8],[14,0,1.4,.86]],Xy=[[0,0,2.2,1],[3,0,1.2,.72],[6,7,1.5,.85],[8,0,1.1,.92],[10,12,1,.8],[12,7,1.2,.8],[14,0,1.1,.82],[15,0,.8,.62]],qy=[[0,0,3.4,1],[4,7,1.6,.8],[8,0,2,.95],[11,12,1,.75],[14,7,1.5,.8]],Yy=[Xd,Xy,qy,Xd],Zy=[[3,0,.7],[6,1,.65],[11,0,.7],[13,1,.6],[15,0,.35]],Ky=[[2,0,.55],[5,1,.65],[9,0,.6],[11,1,.55],[14,0,.65]],Jy=[[3,0,.55],[7,1,.45],[13,0,.5]],$y=[[2,0,.5],[6,1,.45],[11,0,.5]],Qy=[[2,1,.4],[4,0,.28],[7,1,.45],[10,1,.35],[14,0,.35]],jy=[[1,1,.3],[3,0,.35],[5,1,.4],[9,0,.3],[12,1,.35],[14,1,.45],[15,1,.25]],e1=[[74,81],[76,81,86],[78,81,86,90],[81,85,88,90,93],[74,78,81,85,88,90,93]],hv={title:"Marigold Shores Shuffle",bpm:104,key:"D major",bars:32,stepsPerBar:16,loopSeconds:qd*Di,sections:[{name:"A",startBar:0,bars:8},{name:"A2",startBar:8,bars:8},{name:"B",startBar:16,bars:8},{name:"A3",startBar:24,bars:8}],chords:Zd,chordTones:Yd,melodies:Kd};function Li(i){return 440*Math.pow(2,(i-69)/12)}function Vo(i){let e=Number(i);return isFinite(e)?e<0?0:e>1?1:e:0}function t1(){return typeof performance<"u"&&performance&&typeof performance.now=="function"?performance.now():Date.now()}var Lh=class{constructor(){if(this._ctx=null,this._wantStart=!1,this._paused=!1,this._hidden=!1,this._silenced=!1,this._musicEnabled=!0,this._sfxEnabled=!0,this._musicVol=.72,this._sfxVol=.82,this._intensity=0,this._step=0,this._nextStepTime=0,this._timerId=null,this._pauseToken=0,this._activeSfxVoices=0,this._gates=new Map,this._lastUpdate=0,this._contLast=0,this._sirenDist=null,this._lastError=null,this._warnedSchedulerError=!1,this._telemetry={speed:0,maxSpeed:60,boosting:!1,surface:"road",wanted:0,sirenDistance:null},this._cont={wind:0,air:0,roll:0,chain:0,boost:0,siren:0,sr:0,bst:0,prox:0},this._noiseBuffer=null,typeof window<"u")try{window.__PELICAN_AUDIO__=this}catch{}}init(){if(!this._ctx){let e=typeof window<"u"?window:typeof globalThis<"u"?globalThis:null,t=e?e.AudioContext||e.webkitAudioContext:null;if(typeof t!="function")return!1;let n=null;try{n=new t({latencyHint:"interactive"})}catch{try{n=new t}catch(r){return this._lastError=String(r&&r.message||r),!1}}this._ctx=n;try{this._buildGraph()}catch(s){this._lastError=String(s&&s.stack||s),this._ctx=null;try{n&&typeof n.close=="function"&&n.close()}catch{}return!1}if(typeof window<"u")try{window.__PELICAN_AUDIO__=this}catch{}}return this._kickContext(),!0}unlock(){this.init(),this._ctx&&this._kickContext()}start(){this._wantStart=!0,this._ctx&&this._kickContext()}setPaused(e){let t=!!e;this._paused!==t&&(this._paused=t,this._ctx&&this._updateSilenceState())}setMusicEnabled(e){this._musicEnabled=!!e,this._ctx&&this._musicBus&&this._glideBus(this._musicBus.gain,this._musicGainTarget(),.06)}setSfxEnabled(e){this._sfxEnabled=!!e,this._ctx&&this._sfxBus&&this._glideBus(this._sfxBus.gain,this._sfxGainTarget(),.06)}setMusicVolume(e){let t=Number(e);this._musicVol=Vo(isFinite(t)?t:0),this._ctx&&this._musicBus&&this._glideBus(this._musicBus.gain,this._musicGainTarget(),.05)}setSfxVolume(e){let t=Number(e);this._sfxVol=Vo(isFinite(t)?t:0),this._ctx&&this._sfxBus&&this._glideBus(this._sfxBus.gain,this._sfxGainTarget(),.05)}setIntensity(e){let t=Number(e);isFinite(t)||(t=0),t=Math.max(0,Math.min(2,Math.round(t))),t!==this._intensity&&(this._intensity=t,this._ctx&&this._applyIntensity(this._ctx.currentTime,.36))}update(e){if(!e||typeof e!="object")return;let t=this._telemetry;if(e.speed!==void 0){let r=Number(e.speed);isFinite(r)&&(t.speed=Math.max(0,r))}if(e.maxSpeed!==void 0){let r=Number(e.maxSpeed);isFinite(r)&&r>0&&(t.maxSpeed=r)}e.boosting!==void 0&&(t.boosting=!!e.boosting),e.surface!==void 0&&(t.surface=String(e.surface||"road")),e.wanted!==void 0&&(t.wanted=e.wanted),e.sirenDistance!==void 0&&(t.sirenDistance=e.sirenDistance);let n=this._ctx;if(!n||n.state!=="running"||this._paused||this._hidden)return;let s=Date.now();s-this._lastUpdate<30||(this._lastUpdate=s,this._tickContinuous(n.currentTime))}boost(e){this._telemetry.boosting=!!e;let t=this._ctx;t&&t.state==="running"&&!this._paused&&!this._hidden&&this._tickContinuous(t.currentTime)}uiClick(){if(!this._sfxReady("uiClick",30,2))return;let e=this._ctx,t=e.currentTime+.006,n=e.createGain();n.gain.setValueAtTime(1e-4,t),n.gain.linearRampToValueAtTime(.07,t+.003),n.gain.exponentialRampToValueAtTime(1e-4,t+.065),n.connect(this._sfxBus);let s=this._oscNode("sine",1120,t,t+.08,!0);s.frequency.exponentialRampToValueAtTime(820,t+.05),s.connect(n);let r=e.createGain();r.gain.setValueAtTime(1e-4,t),r.gain.linearRampToValueAtTime(.028,t+.002),r.gain.exponentialRampToValueAtTime(1e-4,t+.03),r.connect(this._sfxBus),this._oscNode("triangle",1680,t,t+.04,!0).connect(r)}bell(){if(!this._sfxReady("bell",70,10))return;let e=this._ctx.currentTime+.01;this._bellStrike(e,1760,.1,-.12),this._bellStrike(e+.135,1760,.08,.12)}_bellStrike(e,t,n,s){let r=this._ctx,a=this._makePan(s);a.connect(this._sfxBus);let o=[1,2.01,2.74,4.07,5.2],c=[1,.36,.22,.09,.04],l=[.75,.5,.34,.2,.12];for(let u=0;u<o.length;u++){let d=r.createGain(),h=Math.max(n*c[u],5e-4);d.gain.setValueAtTime(1e-4,e),d.gain.linearRampToValueAtTime(h,e+.002),d.gain.exponentialRampToValueAtTime(1e-4,e+l[u]+.03),d.connect(a),this._oscNode("sine",t*o[u],e,e+l[u]+.05,!0).connect(d)}}whoosh(){if(!this._sfxReady("whoosh",110,3))return;let e=this._ctx,t=e.currentTime+.008,n=.36,s=this._noiseNode(t,t+n+.05,!0),r=e.createBiquadFilter();r.type="bandpass",r.Q.value=1.1,r.frequency.setValueAtTime(380,t),r.frequency.exponentialRampToValueAtTime(1900,t+n*.45),r.frequency.exponentialRampToValueAtTime(480,t+n);let a=e.createBiquadFilter();a.type="lowpass",a.frequency.value=5200;let o=e.createGain();o.gain.setValueAtTime(1e-4,t),o.gain.linearRampToValueAtTime(.21,t+.07),o.gain.exponentialRampToValueAtTime(1e-4,t+n);let c=this._makePan(-.2);c.pan&&(c.pan.setValueAtTime(-.35,t),c.pan.linearRampToValueAtTime(.35,t+n)),c.connect(this._sfxBus),s.connect(r),r.connect(a),a.connect(o),o.connect(c)}kick(e){let t=!!e;if(!this._sfxReady("kick",t?45:70,4))return;let n=this._ctx,s=n.currentTime+.006;if(t){let r=this._oscNode("sine",152,s,s+.28,!0);r.frequency.exponentialRampToValueAtTime(48,s+.16);let a=n.createGain();a.gain.setValueAtTime(1e-4,s),a.gain.linearRampToValueAtTime(.23,s+.004),a.gain.exponentialRampToValueAtTime(1e-4,s+.24),r.connect(a),a.connect(this._sfxBus);let o=this._noiseNode(s,s+.1,!0),c=n.createBiquadFilter();c.type="bandpass",c.frequency.value=1500,c.Q.value=.8;let l=n.createGain();l.gain.setValueAtTime(1e-4,s),l.gain.linearRampToValueAtTime(.075,s+.003),l.gain.exponentialRampToValueAtTime(1e-4,s+.07),o.connect(c),c.connect(l),l.connect(this._sfxBus)}else{let r=this._noiseNode(s,s+.21,!0),a=n.createBiquadFilter();a.type="bandpass",a.Q.value=1,a.frequency.setValueAtTime(1050,s),a.frequency.exponentialRampToValueAtTime(330,s+.16);let o=n.createGain();o.gain.setValueAtTime(1e-4,s),o.gain.linearRampToValueAtTime(.055,s+.035),o.gain.exponentialRampToValueAtTime(1e-4,s+.19),r.connect(a),a.connect(o),o.connect(this._sfxBus);let c=this._oscNode("sine",118,s,s+.2,!0);c.frequency.exponentialRampToValueAtTime(72,s+.12);let l=n.createGain();l.gain.setValueAtTime(1e-4,s),l.gain.linearRampToValueAtTime(.04,s+.012),l.gain.exponentialRampToValueAtTime(1e-4,s+.17),c.connect(l),l.connect(this._sfxBus)}}impact(){if(!this._sfxReady("impact",55,5))return;let e=this._ctx,t=e.currentTime+.006,n=this._oscNode("sine",125,t,t+.36,!0);n.frequency.exponentialRampToValueAtTime(38,t+.24);let s=e.createGain();s.gain.setValueAtTime(1e-4,t),s.gain.linearRampToValueAtTime(.26,t+.005),s.gain.exponentialRampToValueAtTime(1e-4,t+.32),n.connect(s),s.connect(this._sfxBus);let r=this._noiseNode(t,t+.18,!0),a=e.createBiquadFilter();a.type="lowpass",a.Q.value=.6,a.frequency.setValueAtTime(950,t),a.frequency.exponentialRampToValueAtTime(420,t+.12);let o=e.createGain();o.gain.setValueAtTime(1e-4,t),o.gain.linearRampToValueAtTime(.11,t+.004),o.gain.exponentialRampToValueAtTime(1e-4,t+.15),r.connect(a),a.connect(o),o.connect(this._sfxBus);let c=this._oscNode("triangle",420,t,t+.08,!0);c.frequency.exponentialRampToValueAtTime(270,t+.05);let l=e.createGain();l.gain.setValueAtTime(1e-4,t),l.gain.linearRampToValueAtTime(.03,t+.003),l.gain.exponentialRampToValueAtTime(1e-4,t+.06),c.connect(l),l.connect(this._sfxBus)}snatch(e){let t=Math.floor(Number(e)||0);t=Math.max(0,Math.min(4,t));let n=e1[t],s=n.length*3;if(t>=2&&(s+=6),t>=3&&(s+=4),t>=4&&(s+=6),!this._sfxReady("snatch",85,s))return;let r=this._ctx,a=r.currentTime+.012,o=t<=1?.078:.064;for(let l=0;l<n.length;l++)this._pluckVoice(n[l],a+l*o,.2,.104+t*.007,this._sfxBus,l%2?.28:-.28,1,!0);let c=a+n.length*o;if(t>=2&&(this._epNote(n[n.length-1],c,.55,.045+t*.005,this._sfxBus,.1,!0),this._epNote(n[0]-12,c,.5,.04,this._sfxBus,-.1,!0)),t>=3){this._epNote(n[n.length-2],c+.01,.5,.035,this._sfxBus,.22,!0);let l=this._oscNode("sine",92,a,a+.36,!0);l.frequency.exponentialRampToValueAtTime(46,a+.2);let u=r.createGain();u.gain.setValueAtTime(1e-4,a),u.gain.linearRampToValueAtTime(.13,a+.01),u.gain.exponentialRampToValueAtTime(1e-4,a+.3),l.connect(u),u.connect(this._sfxBus)}t>=4&&(this._pluckVoice(86,a+n.length*o,.25,.08,this._sfxBus,-.2,1,!0),this._pluckVoice(93,a+n.length*o+.08,.3,.07,this._sfxBus,.2,1,!0))}feathers(){if(!this._sfxReady("feathers",95,5))return;let e=this._ctx,t=e.currentTime+.008,n=this._noiseNode(t,t+.46,!0),s=e.createBiquadFilter();s.type="bandpass",s.Q.value=.8,s.frequency.setValueAtTime(1250,t),s.frequency.linearRampToValueAtTime(2300,t+.1),s.frequency.linearRampToValueAtTime(1200,t+.4);let r=e.createBiquadFilter();r.type="lowpass",r.frequency.value=5200;let a=e.createGain();a.gain.setValueAtTime(1e-4,t);for(let c=0;c<6;c++){let l=.065*(1-c*.11),u=t+c*.045;a.gain.linearRampToValueAtTime(l,u+.018),a.gain.exponentialRampToValueAtTime(Math.max(l*.25,2e-4),u+.045)}a.gain.exponentialRampToValueAtTime(1e-4,t+.44),n.connect(s),s.connect(r),r.connect(a),a.connect(this._sfxBus);let o=[[.03,1500,980,.028],[.16,1700,1120,.021]];for(let c=0;c<o.length;c++){let l=o[c],u=t+l[0],d=this._oscNode("sine",l[1],u,u+.09,!0);d.frequency.exponentialRampToValueAtTime(l[2],u+.055);let h=e.createGain();h.gain.setValueAtTime(1e-4,u),h.gain.linearRampToValueAtTime(l[3],u+.008),h.gain.exponentialRampToValueAtTime(1e-4,u+.075),d.connect(h),h.connect(this._sfxBus)}}splash(){if(!this._sfxReady("splash",160,8))return;let e=this._ctx,t=e.currentTime+.01,n=this._noiseNode(t,t+.78,!0),s=e.createBiquadFilter();s.type="bandpass",s.Q.value=.7,s.frequency.setValueAtTime(1700,t),s.frequency.exponentialRampToValueAtTime(430,t+.5);let r=e.createBiquadFilter();r.type="lowpass",r.frequency.value=4200;let a=e.createGain();a.gain.setValueAtTime(1e-4,t),a.gain.linearRampToValueAtTime(.17,t+.015),a.gain.exponentialRampToValueAtTime(1e-4,t+.64);let o=this._makePan(.12);o.connect(this._sfxBus),n.connect(s),s.connect(r),r.connect(a),a.connect(o);let c=this._oscNode("sine",190,t,t+.36,!0);c.frequency.exponentialRampToValueAtTime(62,t+.25);let l=e.createGain();l.gain.setValueAtTime(1e-4,t),l.gain.linearRampToValueAtTime(.11,t+.01),l.gain.exponentialRampToValueAtTime(1e-4,t+.32),c.connect(l),l.connect(this._sfxBus);let u=[[.07,620,1100,.024],[.14,820,1250,.02],[.2,520,880,.018],[.29,960,1400,.014],[.37,700,1050,.012]];for(let d=0;d<u.length;d++){let h=u[d],f=t+h[0],g=this._oscNode("sine",h[1],f,f+.12,!0);g.frequency.exponentialRampToValueAtTime(h[2],f+.06);let x=e.createGain();x.gain.setValueAtTime(1e-4,f),x.gain.linearRampToValueAtTime(h[3],f+.006),x.gain.exponentialRampToValueAtTime(1e-4,f+.1),g.connect(x),x.connect(this._sfxBus)}}crash(e){let t=e==null?.6:Number(e);if(isFinite(t)||(t=.6),t=Vo(t),t<.08&&(t=.08),!this._sfxReady("crash",170,10))return;let n=this._ctx,s=n.currentTime+.008,r=this._makePan(0);r.connect(this._sfxBus);let a=this._oscNode("sine",128,s,s+.56,!0);a.frequency.exponentialRampToValueAtTime(34,s+.28);let o=n.createGain();o.gain.setValueAtTime(1e-4,s),o.gain.linearRampToValueAtTime(.2*(.45+.55*t),s+.006),o.gain.exponentialRampToValueAtTime(1e-4,s+.34+.1*t),a.connect(o),o.connect(r);let c=this._noiseNode(s,s+.58,!0),l=n.createBiquadFilter();l.type="bandpass",l.Q.value=.6,l.frequency.setValueAtTime(1150,s),l.frequency.exponentialRampToValueAtTime(340,s+.3);let u=n.createBiquadFilter();u.type="lowpass",u.frequency.value=4500;let d=n.createGain();d.gain.setValueAtTime(1e-4,s),d.gain.linearRampToValueAtTime(.14*(.35+.65*t),s+.004),d.gain.exponentialRampToValueAtTime(1e-4,s+.2+.25*t),c.connect(l),l.connect(u),u.connect(d),d.connect(r);let h=[317,487,743,1129],f=[.16,.13,.1,.08],g=[.042,.032,.026,.02];for(let x=0;x<h.length;x++){let p=this._oscNode("triangle",h[x],s,s+f[x]+.04,!0),m=n.createGain();m.gain.setValueAtTime(1e-4,s),m.gain.linearRampToValueAtTime(g[x]*t,s+.004),m.gain.exponentialRampToValueAtTime(1e-4,s+f[x]),p.connect(m),m.connect(r)}if(t>.5){let x=this._noiseNode(s,s+.2,!0),p=n.createBiquadFilter();p.type="bandpass",p.frequency.value=2800,p.Q.value=.9;let m=n.createGain();m.gain.setValueAtTime(1e-4,s),m.gain.linearRampToValueAtTime(.045*t,s+.004),m.gain.exponentialRampToValueAtTime(1e-4,s+.16),x.connect(p),p.connect(m),m.connect(r)}if(t>.72){let x=[[.04,2450],[.08,3150],[.13,3850]];for(let p=0;p<x.length;p++){let m=s+x[p][0],v=this._oscNode("sine",x[p][1],m,m+.25,!0),_=n.createGain();_.gain.setValueAtTime(1e-4,m),_.gain.linearRampToValueAtTime(.014*t,m+.004),_.gain.exponentialRampToValueAtTime(1e-4,m+.22),v.connect(_),_.connect(r)}}}contractComplete(){if(!this._sfxReady("contractComplete",300,24))return;let e=this._ctx,t=e.currentTime+.015;this._duckMusic(.55,1.35);let n=[[0,74,.16],[.125,78,.15],[.25,81,.18],[.41,86,.5]];for(let a=0;a<n.length;a++)this._pluckVoice(n[a][1],t+n[a][0],n[a][2],.15,this._sfxBus,a%2?.22:-.22,1.05,!0);this._epNote(86,t+.42,.75,.095,this._sfxBus,.12,!0),this._epNote(81,t+.42,.75,.065,this._sfxBus,-.22,!0),this._epNote(78,t+.42,.75,.055,this._sfxBus,.22,!0);let s=this._oscNode("sine",Li(93),t+.5,t+1.42,!0),r=e.createGain();r.gain.setValueAtTime(1e-4,t+.5),r.gain.linearRampToValueAtTime(.022,t+.51),r.gain.exponentialRampToValueAtTime(1e-4,t+1.38),s.connect(r),r.connect(this._sfxBus)}wantedUp(){if(!this._sfxReady("wantedUp",240,18))return;let e=this._ctx,t=e.currentTime+.012,n=[62,65,68,71,74];for(let l=0;l<n.length;l++)this._pluckVoice(n[l],t+l*.085,.17,.108,this._sfxBus,l%2?.3:-.3,1.1,!0);let s=e.createGain();s.gain.setValueAtTime(1e-4,t+.05),s.gain.linearRampToValueAtTime(.045,t+.18),s.gain.exponentialRampToValueAtTime(1e-4,t+.52),s.connect(this._sfxBus);let r=e.createBiquadFilter();r.type="lowpass",r.frequency.value=1600,r.Q.value=.8,r.connect(s);let a=this._oscNode("sawtooth",430,t+.05,t+.56,!0);a.frequency.exponentialRampToValueAtTime(920,t+.46),a.connect(r);let o=this._oscNode("sine",108,t,t+.38,!0);o.frequency.exponentialRampToValueAtTime(48,t+.25);let c=e.createGain();c.gain.setValueAtTime(1e-4,t),c.gain.linearRampToValueAtTime(.13,t+.006),c.gain.exponentialRampToValueAtTime(1e-4,t+.34),o.connect(c),c.connect(this._sfxBus),this._duckMusic(.82,.35)}evade(){if(!this._sfxReady("evade",220,22))return;let e=this._ctx,t=e.currentTime+.012,n=[81,78,74,69],s=[0,.11,.22,.36];for(let c=0;c<n.length;c++)this._pluckVoice(n[c],t+s[c],.22,.104,this._sfxBus,c%2?.25:-.25,.95,!0);this._epNote(62,t+.37,.8,.052,this._sfxBus,-.15,!0),this._epNote(66,t+.37,.8,.046,this._sfxBus,.15,!0),this._epNote(69,t+.37,.8,.052,this._sfxBus,0,!0);let r=this._noiseNode(t,t+.55,!0),a=e.createBiquadFilter();a.type="bandpass",a.Q.value=.8,a.frequency.setValueAtTime(1500,t),a.frequency.exponentialRampToValueAtTime(500,t+.45);let o=e.createGain();o.gain.setValueAtTime(1e-4,t),o.gain.linearRampToValueAtTime(.025,t+.08),o.gain.exponentialRampToValueAtTime(1e-4,t+.5),r.connect(a),a.connect(o),o.connect(this._sfxBus),this._duckMusic(.8,.95)}bust(){if(!this._sfxReady("bust",420,16))return;let e=this._ctx,t=e.currentTime+.02;this._duckMusic(.45,2);let n=[69,68,67,66],s=[0,.25,.5,.78],r=[.22,.22,.25,.95];for(let c=0;c<n.length;c++){let l=t+s[c],u=r[c],d=Li(n[c]),h=l+u+.22,f=e.createBiquadFilter();f.type="lowpass",f.Q.value=1.2,f.frequency.setValueAtTime(650,l),f.frequency.linearRampToValueAtTime(1650,l+.06),f.frequency.exponentialRampToValueAtTime(500,l+u);let g=e.createGain(),x=c===3?.082:.062,p=l+Math.max(.1,u-.05);g.gain.setValueAtTime(1e-4,l),g.gain.linearRampToValueAtTime(x,l+.035),g.gain.exponentialRampToValueAtTime(x*.72,l+Math.min(.12,u*.4)),g.gain.setValueAtTime(x*.72,p),g.gain.exponentialRampToValueAtTime(1e-4,h),g.connect(this._sfxBus),f.connect(g);let m=this._oscNode("sawtooth",d,l,h,!0);m.detune.value=-7,m.connect(f);let v=this._oscNode("sawtooth",d,l,h,!0);if(v.detune.value=7,v.connect(f),c===3){m.frequency.exponentialRampToValueAtTime(Li(62),l+u*.82),v.frequency.exponentialRampToValueAtTime(Li(62),l+u*.82);let _=e.createOscillator();_.type="sine",_.frequency.value=5.2,this._trackSfx(_);let E=e.createGain();E.gain.value=13,_.connect(E),E.connect(m.detune),E.connect(v.detune),_.start(l+.08),_.stop(h)}}let a=this._oscNode("sine",98,t,t+.42,!0);a.frequency.exponentialRampToValueAtTime(36,t+.28);let o=e.createGain();o.gain.setValueAtTime(1e-4,t),o.gain.linearRampToValueAtTime(.14,t+.006),o.gain.exponentialRampToValueAtTime(1e-4,t+.36),a.connect(o),o.connect(this._sfxBus)}restart(){this._intensity=0,this._step=0,this._paused=!1,this._telemetry={speed:0,maxSpeed:60,boosting:!1,surface:"road",wanted:0,sirenDistance:null},this._sirenDist=null,this._gates.clear(),this._lastUpdate=0,this._wantStart=!0;let e=this._ctx;if(e){if(this._stopSchedulerTimer(),this._applyIntensity(e.currentTime,.18),this._musicDuck){let t=this._musicDuck.gain,n=e.currentTime;this._hold(t,n),t.linearRampToValueAtTime(1,n+.12)}this._updateSilenceState(),!this._hidden&&e.state==="running"&&this._restartSfx(),e.state==="running"&&this._tickContinuous(e.currentTime)}}_musicGainTarget(){return this._musicEnabled?this._musicVol*1.1:0}_sfxGainTarget(){return this._sfxEnabled?this._sfxVol*1.3:0}_kickContext(){let e=this._ctx;if(!e||this._paused||this._hidden)return;if(e.state==="running"){this._handleContextRunning();return}if(e.state==="closed")return;let t=null;try{t=e.resume()}catch{t=null}if(t&&typeof t.then=="function"){let n=this;t.then(function(){n._handleContextRunning()}).catch(function(){})}}_handleContextRunning(){let e=this._ctx;if(!e||e.state!=="running"||!this._wantStart||this._paused||this._hidden||this._timerId!==null)return;this._nextStepTime=e.currentTime+.06,this._contLast=e.currentTime;let t=this;this._timerId=setInterval(function(){t._schedulerTick()},Ny),this._schedulerTick()}_stopSchedulerTimer(){this._timerId!==null&&(clearInterval(this._timerId),this._timerId=null)}_handleContextStateChange(){let e=this._ctx;if(e){if(e.state==="running"){this._handleContextRunning();return}if(this._stopSchedulerTimer(),e.state!=="closed"&&this._wantStart&&!this._paused&&!this._hidden){let t=this;setTimeout(function(){t._ctx&&t._ctx.state!=="running"&&t._ctx.state!=="closed"&&!t._paused&&!t._hidden&&t._kickContext()},40)}}}_handleVisibility(){if(typeof document>"u"||!document)return;let e=!!document.hidden;e!==this._hidden&&(this._hidden=e,this._updateSilenceState())}_updateSilenceState(){if(!this._ctx)return;let t=this._paused||this._hidden;this._pauseToken++;let n=this._pauseToken;if(this._stopSchedulerTimer(),t){this._silenced=!0,this._fadeMaster(0,.07);let s=this;setTimeout(function(){if(n!==s._pauseToken||!s._silenced)return;let r=s._ctx;if(!(!r||r.state!=="running"))try{let a=r.suspend();a&&typeof a.catch=="function"&&a.catch(function(){})}catch{}},170)}else this._silenced=!1,this._fadeMaster(Ih,.07),this._kickContext()}_fadeMaster(e,t){let n=this._ctx;if(!n||!this._master)return;let s=n.currentTime,r=this._master.gain;if(n.state!=="running"){r.value=e;return}this._hold(r,s),r.linearRampToValueAtTime(e,s+Math.max(.01,t))}_glideBus(e,t,n){let s=this._ctx;if(!s)return;let r=s.currentTime;if(s.state!=="running"){try{e.cancelScheduledValues(r)}catch{}e.value=t;return}this._hold(e,r),e.setTargetAtTime(t,r,n)}_hold(e,t){try{if(typeof e.cancelAndHoldAtTime=="function"){e.cancelAndHoldAtTime(t);return}}catch{}try{let n=e.value;e.cancelScheduledValues(t),e.setValueAtTime(n,t)}catch{}}_applyIntensity(e,t){let n=this._ctx;if(!n||!this._layerChase)return;let s=this._intensity>=1?1:0,r=this._intensity>=2?1:0,a=this._intensity>=2?2300:this._intensity>=1?1800:1450;if(n.state!=="running"){this._layerChase.gain.value=s,this._layerHeat.gain.value=r,this._padFilter.frequency.value=a;return}this._hold(this._layerChase.gain,e),this._layerChase.gain.linearRampToValueAtTime(s,e+t),this._hold(this._layerHeat.gain,e),this._layerHeat.gain.linearRampToValueAtTime(r,e+t),this._padFilter.frequency.setTargetAtTime(a,e,.2)}_duckMusic(e,t){let n=this._ctx;if(!n||!this._musicDuck||n.state!=="running")return;let s=n.currentTime,r=this._musicDuck.gain;this._hold(r,s),r.linearRampToValueAtTime(e,s+.05),r.setValueAtTime(e,s+.05+Math.max(.05,t)),r.linearRampToValueAtTime(1,s+.05+Math.max(.05,t)+.25)}_makeNoiseBuffer(){let e=this._ctx,t=e.sampleRate||44100,n=Math.max(1024,Math.floor(t*2)),s=e.createBuffer(1,n,t),r=s.getChannelData(0),a=5370206;for(let o=0;o<n;o++)a=Math.imul(a,1664525)+1013904223>>>0,r[o]=a/2147483648-1;return s}_makeSoftCurve(){let t=new Float32Array(2048),n=1.3;for(let s=0;s<2048;s++){let r=s/2047*2-1;t[s]=Math.tanh(r*n)/n}return t}_buildGraph(){let e=this._ctx;if(this._noiseBuffer=this._makeNoiseBuffer(),this._comp=e.createDynamicsCompressor(),this._comp.threshold.value=-12,this._comp.knee.value=18,this._comp.ratio.value=3,this._comp.attack.value=.005,this._comp.release.value=.22,this._safety=e.createWaveShaper(),this._safety.curve=this._makeSoftCurve(),this._safety.oversample="2x",this._master=e.createGain(),this._master.gain.value=Ih,this._mix=e.createGain(),this._mix.gain.value=.92,this._mix.connect(this._comp),this._comp.connect(this._safety),this._safety.connect(this._master),this._master.connect(e.destination),this._musicBus=e.createGain(),this._musicDuck=e.createGain(),this._musicDuck.gain.value=1,this._musicBus.connect(this._musicDuck),this._musicDuck.connect(this._mix),this._layerBase=e.createGain(),this._layerBase.gain.value=1,this._layerBase.connect(this._musicBus),this._layerChase=e.createGain(),this._layerChase.gain.value=0,this._layerChase.connect(this._musicBus),this._layerHeat=e.createGain(),this._layerHeat.gain.value=0,this._layerHeat.connect(this._musicBus),this._musicBus.gain.value=this._musicGainTarget(),this._padBus=e.createGain(),this._padBus.gain.value=1,this._padFilter=e.createBiquadFilter(),this._padFilter.type="lowpass",this._padFilter.frequency.value=1450,this._padFilter.Q.value=.5,this._padBus.connect(this._padFilter),this._padFilter.connect(this._layerBase),this._padLfo=e.createOscillator(),this._padLfo.type="sine",this._padLfo.frequency.value=.07,this._padLfoGain=e.createGain(),this._padLfoGain.gain.value=210,this._padLfo.connect(this._padLfoGain),this._padLfoGain.connect(this._padFilter.frequency),this._padLfo.start(),this._sfxBus=e.createGain(),this._sfxBus.gain.value=this._sfxGainTarget(),this._sfxBus.connect(this._mix),this._buildContinuous(),typeof document<"u"&&document&&typeof document.addEventListener=="function"){this._hidden=!!document.hidden;let n=this;this._onVisibility=function(){n._handleVisibility()},document.addEventListener("visibilitychange",this._onVisibility)}this._master.gain.value=this._paused||this._hidden?0:Ih,this._silenced=!!(this._paused||this._hidden),this._intensity!==0&&this._applyIntensity(e.currentTime,.01);let t=this;this._onStateChange=function(){t._handleContextStateChange()},e.addEventListener("statechange",this._onStateChange),this._contLast=e.currentTime}_buildContinuous(){let e=this._ctx,t=this._sfxBus,n=()=>{let s=e.createBufferSource();return s.buffer=this._noiseBuffer,s.loop=!0,s};this._windSrc=n(),this._windLP=e.createBiquadFilter(),this._windLP.type="lowpass",this._windLP.frequency.value=420,this._windLP.Q.value=.5,this._windGain=e.createGain(),this._windGain.gain.value=0,this._windSrc.connect(this._windLP),this._windLP.connect(this._windGain),this._windGain.connect(t),this._airSrc=n(),this._airBP=e.createBiquadFilter(),this._airBP.type="bandpass",this._airBP.frequency.value=820,this._airBP.Q.value=.9,this._airGain=e.createGain(),this._airGain.gain.value=0,this._airSrc.connect(this._airBP),this._airBP.connect(this._airGain),this._airGain.connect(t),this._rollSrc=n(),this._rollBP=e.createBiquadFilter(),this._rollBP.type="bandpass",this._rollBP.frequency.value=230,this._rollBP.Q.value=.6,this._rollLP=e.createBiquadFilter(),this._rollLP.type="lowpass",this._rollLP.frequency.value=800,this._rollLP.Q.value=.4,this._rollGain=e.createGain(),this._rollGain.gain.value=0,this._rollSrc.connect(this._rollBP),this._rollBP.connect(this._rollLP),this._rollLP.connect(this._rollGain),this._rollGain.connect(t),this._chainOsc=e.createOscillator(),this._chainOsc.type="sawtooth",this._chainOsc.frequency.value=34,this._chainBP=e.createBiquadFilter(),this._chainBP.type="bandpass",this._chainBP.frequency.value=650,this._chainBP.Q.value=3,this._chainGain=e.createGain(),this._chainGain.gain.value=0,this._chainOsc.connect(this._chainBP),this._chainBP.connect(this._chainGain),this._chainGain.connect(t),this._boostSrc=n(),this._boostBP=e.createBiquadFilter(),this._boostBP.type="bandpass",this._boostBP.frequency.value=650,this._boostBP.Q.value=.7,this._boostLP=e.createBiquadFilter(),this._boostLP.type="lowpass",this._boostLP.frequency.value=2800,this._boostGain=e.createGain(),this._boostGain.gain.value=0,this._boostSrc.connect(this._boostBP),this._boostBP.connect(this._boostLP),this._boostLP.connect(this._boostGain),this._boostGain.connect(t),this._sirenOsc=e.createOscillator(),this._sirenOsc.type="sawtooth",this._sirenOsc.frequency.value=780,this._sirenLfo=e.createOscillator(),this._sirenLfo.type="triangle",this._sirenLfo.frequency.value=.55,this._sirenLfoGain=e.createGain(),this._sirenLfoGain.gain.value=180,this._sirenLfo.connect(this._sirenLfoGain),this._sirenLfoGain.connect(this._sirenOsc.frequency),this._sirenBP=e.createBiquadFilter(),this._sirenBP.type="bandpass",this._sirenBP.frequency.value=1050,this._sirenBP.Q.value=1,this._sirenLP=e.createBiquadFilter(),this._sirenLP.type="lowpass",this._sirenLP.frequency.value=1800,this._sirenGain=e.createGain(),this._sirenGain.gain.value=0,this._sirenOsc.connect(this._sirenBP),this._sirenBP.connect(this._sirenLP),this._sirenLP.connect(this._sirenGain),this._sirenGain.connect(t);try{this._windSrc.start(0),this._airSrc.start(0),this._rollSrc.start(0),this._chainOsc.start(0),this._boostSrc.start(0),this._sirenOsc.start(0),this._sirenLfo.start(0)}catch{}}_tickContinuous(e){let t=this._ctx;if(!t||t.state!=="running"||!this._windGain||this._paused||this._hidden)return;let n=e-this._contLast;if(!(n>.001))return;this._contLast=e,n>.25&&(n=.25);let s=this._telemetry,r=this._cont,a=Number(s.speed);(!isFinite(a)||a<0)&&(a=0);let o=Number(s.maxSpeed);(!isFinite(o)||o<=0)&&(o=50);let c=Math.max(0,Math.min(1,a/o)),l=!!s.boosting,u=String(s.surface||"").toLowerCase(),d=Math.max(u.indexOf("sand")>=0?1:0,u.indexOf("grass")>=0||u.indexOf("dirt")>=0?.55:0),h=c>.015,f=s.wanted,g=0;typeof f=="number"?g=isFinite(f)?Math.max(0,f):0:Array.isArray(f)?g=f.length:f&&(g=1);let x=s.sirenDistance;typeof x=="string"&&x.length&&(x=Number(x)),g>0&&typeof x=="number"&&isFinite(x)?this._sirenDist=Math.max(0,x):(g<=0||x===null)&&(this._sirenDist=null);let p=0;g>0&&this._sirenDist!==null&&(p=Vo(1-this._sirenDist/By));let m=g>0?Math.pow(p,.85)*(.06+.007*Math.min(g,5)):0,v=1-Math.exp(-n/.11),_=1-Math.exp(-n/.16),E=h?.006+c*c*.075:0,A=h?c*c*.035:0,w=h?c*.052*(1-.38*d):0,C=h?c*.022*(1-.6*d):0,P=l?.105:0;r.wind+=(E-r.wind)*v,r.air+=(A-r.air)*v,r.roll+=(w-r.roll)*v,r.chain+=(C-r.chain)*v,r.boost+=(P-r.boost)*v,r.siren+=(m-r.siren)*_,r.sr+=(c-r.sr)*_,r.bst+=((l?1:0)-r.bst)*_,r.prox+=(p-r.prox)*_,this._windGain.gain.value=r.wind,this._airGain.gain.value=r.air,this._rollGain.gain.value=r.roll,this._chainGain.gain.value=r.chain,this._boostGain.gain.value=r.boost,this._sirenGain.gain.value=r.siren,this._windLP.frequency.value=420+r.sr*900+r.bst*320,this._airBP.frequency.value=820+r.sr*800+r.bst*250,this._rollBP.frequency.value=(175+r.sr*125)*(1-.25*d),this._rollLP.frequency.value=(800+r.sr*420)*(1-.55*d),this._chainOsc.frequency.value=32+r.sr*36,this._chainBP.frequency.value=(560+r.sr*480)*(1-.3*d),this._boostBP.frequency.value=600+r.sr*500,this._sirenBP.frequency.value=850+r.prox*700,this._sirenLP.frequency.value=1400+r.prox*1700}_schedulerTick(){let e=this._ctx;if(!e||e.state!=="running")return;if(!this._wantStart||this._paused||this._hidden){this._stopSchedulerTimer();return}let t=e.currentTime;this._nextStepTime<t-.2&&(this._nextStepTime=t+.05);let n=0;for(;this._nextStepTime<t+Dy&&n<8;){let s=Math.max(this._nextStepTime,t+.005);try{this._scheduleStep(this._step,s)}catch(r){this._lastError=String(r&&r.stack||r),!this._warnedSchedulerError&&typeof console<"u"&&console.warn&&(this._warnedSchedulerError=!0,console.warn("PelicanAudio scheduler error",r))}this._step=(this._step+1)%qd,this._nextStepTime+=Di,n++}try{this._tickContinuous(t)}catch(s){this._lastError=String(s&&s.stack||s)}}_scheduleStep(e,t){let n=Math.floor(e/16),s=e%16,r=n<8?0:n<16?1:n<24?2:3,a=n%8,o=Yd[Zd[n]],c=this._intensity,l=c>=1,u=c>=2,d=s&1?Di*.07:0,h=t+d,f=this._layerBase,g=this._layerChase,x=this._layerHeat,p=16*Di;s===0&&(this._playPad(o,t,p,r),n===0||n===16||n===24?this._dcymbal(t,.8,f,1.25):n===8&&this._dcymbal(t,.55,f,1),l&&(n===0||n===8||n===16||n===24)&&this._dcymbal(t,.65,g,1.05),u&&a===0&&this._dcymbal(t,.85,x,1.1)),u&&a===7&&s===12&&this._driser(t,4*Di,x,.85);let m=Yy[r];for(let P=0;P<m.length;P++){let W=m[P];W[0]===s&&this._playBass(o.bass+W[1],h,W[2]*Di,W[3],f)}let v=Kd[r][a],_=r===2?.9:r===1?.97:r===3?1.02:1;for(let P=0;P<v.length;P++){let W=v[P];if(W.s!==s)continue;let y=W.s%4===0?1:W.s%2===0?.88:.8;this._playLead(W.m,h,W.l*Di*.9,_*y,r)}let E=[o.pad[1],o.pad[2],o.pad[3]];r===2?(s===0||s===6||s===11)&&this._playEpChord(E,h,s===11?.28:.42,s===0?.6:.52,f):r===1?(s===2||s===7||s===10)&&this._playEpChord(E,h,s===7?.18:.26,.62,f):s===2||s===10?this._playEpChord(E,h,.3,.68,f):s===14&&a&1&&this._playEpChord([o.pad[2],o.pad[3]],h,.16,.52,f);let A=(s%4===0?.9:.58)*(r===2?.82:1);(s&1)===0&&this._dshaker(h,A,f);let w=Wy[s];w!==void 0&&!(r===2&&s===14)&&this._dkick(h,w*(r===2?.86:1),f),(s===4||s===12)&&this._drim(h,(s===12?.95:1)*(r===2?.82:1),f),s===7&&a&1&&r!==2&&this._drim(h,.18,f);let C;r===2?C=a&1?$y:Jy:C=a&1?Ky:Zy;for(let P=0;P<C.length;P++){let W=C[P];W[0]===s&&this._dconga(h,W[2],f,W[1]===1)}if(l){(s===4||s===12)&&(this._dsnare(h,s===12?.95:.85,g),this._dkick(h,.78,g)),(s===7||s===15)&&this._dsnare(h,.18,g),this._dhat(h,s%4===0?.8:s%2===0?.58:.36,g,!1),s&1&&this._dshaker(h,.36,g),(s===2||s===6||s===10||s===14)&&this._dhat(h,.7,g,!0),(s&1)===0&&this._playBass(o.bass+12,h,Di*.78,.5,g);let P=Vy[a+n&1],W=(s%4===0?1:s%2===0?.7:.52)*(r===2?.85:1);this._playArp(o.arp[P[s]],h,W,g,s,!1);let y=a&1?jy:Qy;for(let M=0;M<y.length;M++){let U=y[M];U[0]===s&&this._dconga(h,U[2]*.8,g,U[1]===1)}a%4===3&&(s===13?this._dtom(h,178,.65,g):s===14?this._dtom(h,146,.8,g):s===15&&(this._dtom(h,112,.95,g),this._dsnare(h,.3,g)))}if(u){if((s===4||s===12)&&this._dsnare(h,.5,x),(s===3||s===7||s===11||s===15)&&this._dsnare(h,.16,x),(s&1)===0){let W=Gy[s>>1];this._playArp(o.arp[W],h,.62,x,s+2,!0)}let P;r===2?P=a&1?[11,14]:[6]:r===1?P=a&1?[2,10,14]:[3,6,11]:P=a&1?[2,10,14]:[6,11],P.indexOf(s)!==-1&&this._stab([o.pad[1],o.pad[2],o.pad[3],o.pad[4]],h,1.4*Di,s===14?.72:.86,x),a===7&&s>=14&&this._dsnare(h,s===14?.2:.32,x)}}_makePan(e){let t=this._ctx,n=Math.max(-1,Math.min(1,Number(e)||0));if(typeof t.createStereoPanner=="function"){let s=t.createStereoPanner();return s.pan.value=n,s}return t.createGain()}_oscNode(e,t,n,s,r){let o=this._ctx.createOscillator();return o.type=e,o.frequency.setValueAtTime(t,n),r&&this._trackSfx(o),o.start(n),o.stop(Math.max(n+.02,s)),o}_noiseNode(e,t,n){let r=this._ctx.createBufferSource();return r.buffer=this._noiseBuffer,r.loop=!0,n&&this._trackSfx(r),r.start(e),r.stop(Math.max(e+.02,t)),r}_trackSfx(e){this._activeSfxVoices++;let t=!1,n=this,s=function(){t||(t=!0,n._activeSfxVoices=Math.max(0,n._activeSfxVoices-1))};try{e.addEventListener("ended",s,{once:!0})}catch{}}_sfxReady(e,t,n){let s=this._ctx;if(!s||s.state!=="running"||!this._sfxEnabled||this._sfxVol<=0||this._paused||this._hidden||this._activeSfxVoices+(n||1)>Uy)return!1;if(t>0){let r=t1(),a=this._gates.get(e);if(a!==void 0&&r-a<t)return!1;this._gates.set(e,r)}return!0}_playPad(e,t,n,s){let r=this._ctx,a=e.pad,o=a.length,c=t+n-.18,l=t+n+.72,u=l+.06,d=s===2?.034:.031;for(let h=0;h<o;h++){let f=Li(a[h]),g=this._makePan((h%2?1:-1)*(.12+.04*h));g.connect(this._padBus);let x=r.createGain();x.gain.setValueAtTime(1e-4,t),x.gain.linearRampToValueAtTime(d,t+.42),x.gain.setValueAtTime(d,c),x.gain.exponentialRampToValueAtTime(1e-4,l),x.connect(g);let p=this._oscNode("sawtooth",f,t,u,!1);p.detune.value=h%2?5:-5,p.connect(x);let m=this._oscNode("triangle",f,t,u,!1);m.detune.value=h%2?-4:4,m.connect(x)}}_playBass(e,t,n,s,r){let a=this._ctx,o=Li(e),c=Math.max(.12,n),l=t+c+.16,u=a.createGain();u.gain.value=1,u.connect(r);let d=a.createBiquadFilter();d.type="lowpass",d.Q.value=1.1,d.frequency.setValueAtTime(460+420*s,t),d.frequency.exponentialRampToValueAtTime(210,t+Math.min(.22,c)),d.connect(u);let h=a.createGain(),f=.19*s+.02,g=Math.max(f*.55,.001),x=t+Math.max(.1,c-.025);h.gain.setValueAtTime(1e-4,t),h.gain.linearRampToValueAtTime(f,t+.007),h.gain.exponentialRampToValueAtTime(g,t+.065),h.gain.setValueAtTime(g,x),h.gain.exponentialRampToValueAtTime(1e-4,l),h.connect(d),this._oscNode("triangle",o,t,l,!1).connect(h);let m=a.createGain();m.gain.value=.34,m.connect(h);let v=this._oscNode("sawtooth",o,t,l,!1);v.detune.value=5,v.connect(m)}_playLead(e,t,n,s,r){let a=(e%5-2)*.055;this._pluckVoice(e,t,n,.118*s,this._layerBase,a,.85,!1),this._epNote(e,t+.004,n*1.03,(r===2?.082:.058)*s,this._layerBase,-a*1.2,!1)}_pluckVoice(e,t,n,s,r,a,o,c){let l=this._ctx,u=Li(e),d=Math.max(.09,n),h=t+d+.14,f=h+.05,g=this._makePan(a);g.connect(r);let x=Math.max(.2,Math.min(1.4,o)),p=l.createGain();p.gain.setValueAtTime(1e-4,t),p.gain.linearRampToValueAtTime(s,t+.004),p.gain.exponentialRampToValueAtTime(Math.max(s*.34,.001),t+.075),p.gain.exponentialRampToValueAtTime(1e-4,h),p.connect(g),this._oscNode("triangle",u,t,f,c).connect(p);let v=t+.028+.075*x,_=l.createGain();if(_.gain.setValueAtTime(1e-4,t),_.gain.linearRampToValueAtTime(s*.26*x,t+.003),_.gain.exponentialRampToValueAtTime(1e-4,v),_.connect(g),this._oscNode("sine",u*2,t,v+.03,c).connect(_),x>.55){let A=t+.05,w=l.createGain();w.gain.setValueAtTime(1e-4,t),w.gain.linearRampToValueAtTime(s*.09*x,t+.002),w.gain.exponentialRampToValueAtTime(1e-4,A),w.connect(g),this._oscNode("sine",u*3,t,A+.03,c).connect(w)}}_epNote(e,t,n,s,r,a,o){let c=this._ctx,l=Li(e),u=Math.max(.1,n),d=t+u+.18,h=d+.05,f=this._makePan(a);f.connect(r);let g=c.createGain(),x=Math.max(s*.44,.001);g.gain.setValueAtTime(1e-4,t),g.gain.linearRampToValueAtTime(s,t+.007),g.gain.exponentialRampToValueAtTime(x,t+.17),g.gain.setValueAtTime(x,t+Math.max(.18,u)),g.gain.exponentialRampToValueAtTime(1e-4,d),g.connect(f),this._oscNode("sine",l,t,h,o).connect(g);let m=t+.24,v=c.createGain();v.gain.setValueAtTime(1e-4,t),v.gain.linearRampToValueAtTime(s*.24,t+.004),v.gain.exponentialRampToValueAtTime(1e-4,m),v.connect(f),this._oscNode("sine",l*2,t,m+.03,o).connect(v);let E=t+.06,A=c.createGain();A.gain.setValueAtTime(1e-4,t),A.gain.linearRampToValueAtTime(s*.09,t+.002),A.gain.exponentialRampToValueAtTime(1e-4,E),A.connect(f),this._oscNode("sine",l*3,t,E+.03,o).connect(A)}_playEpChord(e,t,n,s,r){for(let a=0;a<e.length;a++)this._epNote(e[a],t+a*.006,n,.068*s,r,(a-(e.length-1)/2)*.22,!1)}_playArp(e,t,n,s,r,a){let o=r%4<2?a?.26:-.32:a?-.26:.32;this._pluckVoice(e,t,.13,(a?.03:.045)*n,s,o,a?.45:.5,!1)}_stab(e,t,n,s,r){let a=this._ctx,o=Math.max(.13,n),c=t+o+.22;for(let l=0;l<e.length;l++){let u=Li(e[l]),d=this._makePan((l-(e.length-1)/2)*.24);d.connect(r);let h=a.createBiquadFilter();h.type="lowpass",h.Q.value=.9,h.frequency.setValueAtTime(650,t),h.frequency.linearRampToValueAtTime(2100,t+.05),h.frequency.exponentialRampToValueAtTime(850,t+o+.05);let f=a.createGain(),g=.034*s;f.gain.setValueAtTime(1e-4,t),f.gain.linearRampToValueAtTime(g,t+.028),f.gain.exponentialRampToValueAtTime(1e-4,c),f.connect(h),h.connect(d);let x=this._oscNode("sawtooth",u,t,c,!1);x.detune.value=-7,x.connect(f);let p=this._oscNode("sawtooth",u,t,c,!1);p.detune.value=7,p.connect(f)}}_dkick(e,t,n){let s=this._ctx,r=Math.max(.01,t),a=this._oscNode("sine",142,e,e+.3,!1);a.frequency.exponentialRampToValueAtTime(44,e+.13);let o=s.createGain();o.gain.setValueAtTime(1e-4,e),o.gain.linearRampToValueAtTime(.27*r,e+.004),o.gain.exponentialRampToValueAtTime(1e-4,e+.27),a.connect(o),o.connect(n);let c=this._noiseNode(e,e+.04,!1),l=s.createBiquadFilter();l.type="highpass",l.frequency.value=900;let u=s.createGain();u.gain.setValueAtTime(1e-4,e),u.gain.linearRampToValueAtTime(.03*r,e+.002),u.gain.exponentialRampToValueAtTime(1e-4,e+.022),c.connect(l),l.connect(u),u.connect(n)}_dsnare(e,t,n){let s=this._ctx,r=Math.max(.01,t),a=this._noiseNode(e,e+.23,!1),o=s.createBiquadFilter();o.type="bandpass",o.frequency.value=1900,o.Q.value=.7;let c=s.createBiquadFilter();c.type="lowpass",c.frequency.value=6500;let l=s.createGain();l.gain.setValueAtTime(1e-4,e),l.gain.linearRampToValueAtTime(.085*r,e+.003),l.gain.exponentialRampToValueAtTime(1e-4,e+.19),a.connect(o),o.connect(c),c.connect(l),l.connect(n);let u=this._oscNode("triangle",190,e,e+.14,!1);u.frequency.exponentialRampToValueAtTime(130,e+.08);let d=s.createGain();d.gain.setValueAtTime(1e-4,e),d.gain.linearRampToValueAtTime(.065*r,e+.004),d.gain.exponentialRampToValueAtTime(1e-4,e+.12),u.connect(d),d.connect(n)}_drim(e,t,n){let s=this._ctx,r=Math.max(.01,t),a=this._noiseNode(e,e+.1,!1),o=s.createBiquadFilter();o.type="bandpass",o.frequency.value=1100,o.Q.value=1.3;let c=s.createGain();c.gain.setValueAtTime(1e-4,e),c.gain.linearRampToValueAtTime(.04*r,e+.002),c.gain.exponentialRampToValueAtTime(1e-4,e+.075),a.connect(o),o.connect(c),c.connect(n);let l=this._oscNode("sine",520,e,e+.09,!1);l.frequency.exponentialRampToValueAtTime(390,e+.05);let u=s.createGain();u.gain.setValueAtTime(1e-4,e),u.gain.linearRampToValueAtTime(.028*r,e+.003),u.gain.exponentialRampToValueAtTime(1e-4,e+.065),l.connect(u),u.connect(n)}_dhat(e,t,n,s){let r=this._ctx,a=Math.max(.01,t),o=s?.16:.045,c=this._noiseNode(e,e+o+.03,!1),l=r.createBiquadFilter();l.type="highpass",l.frequency.value=4300,l.Q.value=.5;let u=r.createBiquadFilter();u.type="lowpass",u.frequency.value=9e3;let d=r.createGain();d.gain.setValueAtTime(1e-4,e),d.gain.linearRampToValueAtTime((s?.05:.036)*a,e+.002),d.gain.exponentialRampToValueAtTime(1e-4,e+o),c.connect(l),l.connect(u),u.connect(d),d.connect(n)}_dshaker(e,t,n){let s=this._ctx,r=Math.max(.01,t),a=this._noiseNode(e,e+.09,!1),o=s.createBiquadFilter();o.type="bandpass",o.frequency.value=4800,o.Q.value=1.5;let c=s.createBiquadFilter();c.type="highpass",c.frequency.value=2400;let l=s.createGain();l.gain.setValueAtTime(1e-4,e),l.gain.linearRampToValueAtTime(.038*r,e+.012),l.gain.exponentialRampToValueAtTime(1e-4,e+.07),a.connect(o),o.connect(c),c.connect(l),l.connect(n)}_dconga(e,t,n,s){let r=this._ctx,a=Math.max(.01,t),o=s?268:185,c=this._oscNode("sine",o,e,e+.2,!1);c.frequency.exponentialRampToValueAtTime(o*.84,e+.12);let l=r.createGain();l.gain.setValueAtTime(1e-4,e),l.gain.linearRampToValueAtTime((s?.066:.078)*a,e+.003),l.gain.exponentialRampToValueAtTime(1e-4,e+.16),c.connect(l),l.connect(n);let u=this._noiseNode(e,e+.035,!1),d=r.createBiquadFilter();d.type="bandpass",d.frequency.value=1500,d.Q.value=1.2;let h=r.createGain();h.gain.setValueAtTime(1e-4,e),h.gain.linearRampToValueAtTime(.018*a,e+.002),h.gain.exponentialRampToValueAtTime(1e-4,e+.022),u.connect(d),d.connect(h),h.connect(n)}_dtom(e,t,n,s){let r=this._ctx,a=Math.max(.01,n),o=this._oscNode("sine",t,e,e+.28,!1);o.frequency.exponentialRampToValueAtTime(t*.58,e+.18);let c=r.createGain();c.gain.setValueAtTime(1e-4,e),c.gain.linearRampToValueAtTime(.11*a,e+.004),c.gain.exponentialRampToValueAtTime(1e-4,e+.23),o.connect(c),c.connect(s)}_dcymbal(e,t,n,s){let r=this._ctx,a=Math.max(.2,s||1),o=this._noiseNode(e,e+a+.05,!1),c=r.createBiquadFilter();c.type="bandpass",c.frequency.value=5600,c.Q.value=.35;let l=r.createBiquadFilter();l.type="highpass",l.frequency.value=2800;let u=r.createBiquadFilter();u.type="lowpass",u.frequency.value=9500;let d=r.createGain();d.gain.setValueAtTime(1e-4,e),d.gain.linearRampToValueAtTime(.032*t,e+.012),d.gain.exponentialRampToValueAtTime(1e-4,e+a),o.connect(c),c.connect(l),l.connect(u),u.connect(d),d.connect(n)}_driser(e,t,n,s){let r=this._ctx,a=Math.max(.1,t),o=e+a+.06,c=this._noiseNode(e,o,!1),l=r.createBiquadFilter();l.type="bandpass",l.Q.value=1.4,l.frequency.setValueAtTime(380,e),l.frequency.exponentialRampToValueAtTime(4200,e+a);let u=r.createBiquadFilter();u.type="lowpass",u.frequency.value=6e3;let d=r.createGain();d.gain.setValueAtTime(1e-4,e),d.gain.linearRampToValueAtTime(.05*s,e+a*.95),d.gain.exponentialRampToValueAtTime(1e-4,o),c.connect(l),l.connect(u),u.connect(d),d.connect(n)}_restartSfx(){if(!this._sfxReady("restart",250,18))return;let e=this._ctx,t=e.currentTime+.02,n=this._noiseNode(t,t+.32,!0),s=e.createBiquadFilter();s.type="bandpass",s.Q.value=1,s.frequency.setValueAtTime(300,t),s.frequency.exponentialRampToValueAtTime(2600,t+.24);let r=e.createGain();r.gain.setValueAtTime(1e-4,t),r.gain.linearRampToValueAtTime(.052,t+.2),r.gain.exponentialRampToValueAtTime(1e-4,t+.3),n.connect(s),s.connect(r),r.connect(this._sfxBus);let a=[62,66,69,74];for(let o=0;o<a.length;o++)this._pluckVoice(a[o],t+.07+o*.065,.2,.095,this._sfxBus,o%2?.25:-.25,.9,!0);this._epNote(86,t+.33,.45,.055,this._sfxBus,0,!0)}},Ue=new Lh;var $t=Math.PI*2;var rt=(i,e,t)=>Math.max(e,Math.min(t,i)),qn=(i,e,t)=>i+(e-i)*t,ss=(i,e,t)=>i<e?Math.min(e,i+t):Math.max(e,i-t),qh=i=>Math.atan2(Math.sin(i),Math.cos(i)),ii=(i=1,e=0)=>e+Math.random()*(i-e),xn=i=>Math.round(i).toLocaleString("en-US"),Go=i=>String(i).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");var n1=["app","game","scene-fx","world-labels","hud","hud-left","cash-value","rank-chip","contract-card","contract-num","contract-reward","contract-title","contract-desc","contract-bar","contract-hint","wanted-panel","wanted-stars","wanted-status","wanted-timer","heat-fill","sound-nudge","music-btn","pause-btn","minimap","district-chip","district-name","bike-card","bike-rarity","bike-name","bike-blurb","stat-speed-fill","stat-speed-val","stat-accel-fill","stat-accel-val","stat-grip-fill","stat-grip-val","speedo","speed-ring","speed-value","boost-fill","bust-meter","bust-pct","bust-fill","streak-chip","streak-mult","context-hint","context-key","context-text","context-sub","tutorial-strip","toast-stack","big-banner","banner-kicker","banner-title","banner-sub","touch-controls","btn-grab","pause-overlay","pause-clock","pause-title","pause-sub","pause-cash","pause-ride","pause-rank","pause-best","resume-btn","restart-btn","music-toggle","music-vol","music-vol-val","sfx-toggle","sfx-vol","sfx-vol-val","touch-select","quality-select","bust-overlay","bust-case","bust-title","bust-quote","bust-bike","bust-bail","bust-streak","bust-cash","bust-continue-btn","bust-restart-btn","loading","loading-text","fatal","fatal-text","speed-lines","siren-vignette","wash-overlay","wash-title","wash-sub"],Q={};n1.forEach(i=>{Q[i]=document.getElementById(i)});var cf="pelican-vice-save-v1",ft={musicOn:!0,sfxOn:!0,musicVol:72,sfxVol:82,touchMode:"auto",quality:"high"},On={bestBankroll:0,totalStolen:0,totalKicks:0,cleanGetaways:0,contractsDone:0,busts:0};try{let i=JSON.parse(localStorage.getItem(cf)||"{}");i&&i.settings&&Object.assign(ft,i.settings),i&&i.record&&Object.assign(On,i.record)}catch{}var Dh=0;function Ds(){try{localStorage.setItem(cf,JSON.stringify({settings:ft,record:On}))}catch{}}function ri(){Dh||(Dh=setTimeout(()=>{Dh=0,Ds()},250))}var i1=window.matchMedia?window.matchMedia("(pointer: coarse)"):{matches:!1},s1=window.matchMedia?window.matchMedia("(hover: none)"):{matches:!1},Zo=!!i1.matches||(navigator.maxTouchPoints||0)>0&&!!s1.matches,wr=Q.app,tn,Dt,wt,pt,Lt,Jd,qo,$d=1;function lf(i){Q.fatal&&(Q.fatal.hidden=!1,i&&(Q["fatal-text"].textContent=i)),Q.loading&&Q.loading.classList.add("leaving")}function r1(){try{tn=new xo({canvas:Q.game,antialias:!0,alpha:!1,stencil:!1,powerPreference:"high-performance"})}catch{return lf("WebGL could not start here. Try a current browser with hardware acceleration enabled."),!1}return tn.outputColorSpace=ln,tn.toneMapping=dh,tn.toneMappingExposure=1.04,tn.shadowMap.enabled=!0,tn.shadowMap.type=uh,tn.setClearColor(10340574,1),Dt=new yo,Dt.fog=new _o(16172178,140,1480),wt=new mn(57,window.innerWidth/Math.max(1,window.innerHeight),.12,5e3),Dt.add(wt),Jd=new Lo(13823999,15778190,1.12),Dt.add(Jd),Lt=new ia(16765600,2.55),Lt.position.set(58,82,-30),Lt.castShadow=!0,Lt.shadow.mapSize.set(2048,2048),Lt.shadow.camera.left=-56,Lt.shadow.camera.right=56,Lt.shadow.camera.top=56,Lt.shadow.camera.bottom=-56,Lt.shadow.camera.near=6,Lt.shadow.camera.far=250,Lt.shadow.bias=-55e-5,Lt.shadow.normalBias=.04,Dt.add(Lt),Dt.add(Lt.target),qo=new ia(10411007,.34),qo.position.set(-30,25,18),Dt.add(qo),pt=Gd(Dt),hf(),!0}function hf(){if(!tn)return;let i=window.devicePixelRatio||1,e=ft.quality!=="performance";if($d=e?Math.min(i,Zo?1.5:2):Math.min(i,1),tn.setPixelRatio($d),tn.setSize(window.innerWidth,window.innerHeight,!1),tn.shadowMap.enabled=e,Lt){Lt.castShadow=e;let t=Zo||!e?1024:2048;Lt.shadow.mapSize.x!==t&&(Lt.shadow.mapSize.set(t,t),Lt.shadow.map&&(Lt.shadow.map.dispose(),Lt.shadow.map=null)),tn.shadowMap.needsUpdate=!0}wt&&(wt.aspect=window.innerWidth/Math.max(1,window.innerHeight),wt.updateProjectionMatrix()),pt&&pt.update(0,0,wt)}var si={x:4.8,z:-90,yaw:0,speed:7.2},uf={road:1,pier:1,promenade:.9,sidewalk:.86,grass:.74,sand:.58,water:.2},Qd=[{at:0,chip:"BEACH BUM",name:"Beach Bum"},{at:1200,chip:"BIKE BANDIT",name:"Bike Bandit"},{at:3800,chip:"SUNSET MENACE",name:"Sunset Menace"},{at:9e3,chip:"PELICAN VIP",name:"Pelican VIP"},{at:18e3,chip:"VICE LEGEND",name:"Vice Legend"}],Oh=[{title:"Fresh Meat",desc:"Pull alongside any rider and snatch their bike.",hint:"Match speed, then press E to grab.",reward:350,type:"steal",goal:1},{title:"Feathers Fly",desc:"Kick a pelican clean off their bike.",hint:"Pull close \xB7 SHIFT or K to kick.",reward:500,type:"kick",goal:1},{title:"Heat Check",desc:"Reach 2\u2605 of patrol heat, then give them the slip.",hint:"Break line of sight \u2014 or roll into a Spray & Pray bay.",reward:900,type:"evade",goalStars:2},{title:"The Big One",desc:"Steal Don Pescado's golden Marlin Mach 5.",hint:"Follow the gold diamond \xB7 he cruises Casa Pescado.",reward:2500,type:"stealDon",goal:1},{title:"Vice Legend",desc:"Stack 3\u2605 of patrol heat, then vanish in one piece.",hint:"The bigger the heat, the bigger the legend.",reward:4e3,type:"evade",goalStars:3,repeat:!0}],a1=["","PATROL ALERT","HOT PURSUIT","FULL MANHUNT","CITYWIDE LOOKOUT","MAXIMUM VICE"],R={mode:"loading",rawTime:0,worldTime:0,time:0,runTime:0,cash:0,rep:0,stolen:0,kicks:0,cleanGetaways:0,streak:0,streakTimer:0,contractIndex:0,legendRepeats:0,contractsDone:0,heat:0,peakHeat:0,evadeTimer:0,bust:0,washTimer:0,washTotal:0,washShack:null,anyCopLos:!1,nearestChaseDist:1/0,hitStop:0,shake:0,hitFlash:0,runBusts:0,tutorialHidden:!1,tutorialStart:0,grabCand:null,kickCand:null,nearestRider:null,shackHint:null,nearShack:null,bannerTimer:0,introToastShown:!1,audioUnlocked:!1,mapAccum:0,hudAccum:0,districtAccum:0,lastDistrict:"",lastHeatStars:0,lastIntensity:0,cache:{},pendingClean:null},D={rig:null,rider:null,spec:ni.guava,x:si.x,z:si.z,yaw:si.yaw,speed:si.speed,boost:100,boosting:!1,wasBoosting:!1,lean:0,pitch:0,steerVisual:0,kickT:0,kickSide:1,kickCooldown:0,grabCooldown:0,collideCooldown:0,invuln:0,accel:0,squash:0,boostLock:0},_n=[],yn=[],nn=[],as=[],ha=[],df=[],rs=[],Tr=[],br=[],Ar=new Map,Hh=0,Is=new k,Ls=new k,Nh=new k,Uh=new k,Rr=!0,kn=Object.create(null),Ni={left:!1,right:!1,pedal:!1,brake:!1,boost:!1},Yo=new Map;function Ui(i){return i==="pier"?.075:.05}function vn(){return R.heat>.04?rt(Math.ceil(R.heat-.001),1,5):0}function ff(i){return 2.4+Math.max(0,i-1)*.62}function Ko(i){let e=Qd[0];for(let t of Qd)i>=t.at&&(e=t);return e}function ua(){return Oh[rt(R.contractIndex,0,Oh.length-1)]}function pf(){let i=ua();return i.reward+(i.repeat?R.legendRepeats*1e3:0)}function Qo(i,e,t,n){let s=ot.pier,r=ot.bounds,a=!1;if(i<r.minX&&(i=r.minX,a=!0),i>r.maxXPier&&(i=r.maxXPier,a=!0),e<r.minZ&&(e=r.minZ,a=!0),e>r.maxZ&&(e=r.maxZ,a=!0),i>50.5)if(Math.abs(n-s.z)<=s.half-.2&&t>=s.x0){let o=s.z-s.half+.34,c=s.z+s.half-.34;e<o&&(e=o,a=!0),e>c&&(e=c,a=!0)}else i=50.5,a=!0;return{x:i,z:e,hit:a}}function Yh(i=""){Q.flash=Q.flash||(()=>{let e=document.createElement("div");return e.id="flash",document.getElementById("app").appendChild(e),e})(),Q.flash.className=i,Q.flash.offsetWidth,Q.flash.classList.add("go")}function ga(){return window.innerWidth<=720||window.innerHeight<=520}function o1(){if(ga()){let i=Q["hud-left"].getBoundingClientRect();Q["toast-stack"].style.top=Math.round(Math.max(i.bottom+10,70))+"px"}else Q["toast-stack"].style.top=""}function ai(i){let e=typeof i=="string"?{title:i}:i;o1();let t=document.createElement("div");t.className="toast",t.style.setProperty("--toast-accent",e.accent||"#ffd45c");let n=document.createElement("span");n.className="toast-icon",n.textContent=e.icon||"\u2605";let s=document.createElement("div");if(s.className="toast-copy",e.kicker){let c=document.createElement("span");c.className="toast-kicker",c.textContent=e.kicker,s.appendChild(c)}let r=document.createElement("strong");if(r.className="toast-title",r.textContent=e.title||"",s.appendChild(r),e.sub){let c=document.createElement("span");c.className="toast-sub",c.textContent=e.sub,s.appendChild(c)}t.appendChild(n),t.appendChild(s);let a=ga()?2:3;for(;Q["toast-stack"].children.length>=a;)Q["toast-stack"].firstElementChild.remove();Q["toast-stack"].appendChild(t);let o=e.duration||4200;setTimeout(()=>{t.classList.add("out"),setTimeout(()=>t.remove(),340)},o)}function Fh(i,e,t,n=""){ga()||(Q["banner-kicker"].textContent=i,Q["banner-title"].textContent=e,Q["banner-sub"].textContent=t,Q["big-banner"].className="big-banner "+(n||""),Q["big-banner"].offsetWidth,Q["big-banner"].classList.add("show"),clearTimeout(R.bannerTimer),R.bannerTimer=setTimeout(()=>{Q["big-banner"].classList.add("out"),setTimeout(()=>{Q["big-banner"].classList.contains("out")&&(Q["big-banner"].className="big-banner hidden")},330)},3100))}function xa(i,e,t,n,s=""){let r=document.createElement("div");r.className="floaty "+s,r.textContent=i,Q["world-labels"].appendChild(r),Tr.push({el:r,pos:new k(e,t,n),life:1.28,maxLife:1.28})}function c1(i,e,t=2.35){if(!e)return;let n=document.createElement("div");for(n.className="quip",n.textContent=e,Q["world-labels"].appendChild(n),rs.push({el:n,anchor:i,life:t,maxLife:t});rs.length>5;)rs.shift().el.remove()}function jd(i,e,t){let n=new k(i,e,t).project(wt);return{x:(n.x*.5+.5)*window.innerWidth,y:(-n.y*.5+.5)*window.innerHeight,nx:n.x,ny:n.y,z:n.z,visible:n.z<1&&n.z>-1}}var Sr=280,da=[],ef=0,an=null,Un=new Ct,mf=new $e,jo=[16775404,16773848,16766042,16743836,4839884,16751438,15261134];function l1(){let i=new st(.13,.37,1,3),e=i.attributes.position;for(let n=0;n<e.count;n++){let s=e.getY(n)+.185,r=s/.37;e.setX(n,e.getX(n)*(.35+Math.sin(r*Math.PI)*.8)),e.setZ(n,Math.sin(r*Math.PI)*.04)}i.computeVertexNormals();let t=new bt({color:16777215,roughness:.9,metalness:0,side:ct});an=new bn(i,t,Sr),an.instanceMatrix.setUsage(Uo),an.frustumCulled=!1,an.castShadow=!1,an.receiveShadow=!1,Dt.add(an),Un.scale.setScalar(1e-4),Un.updateMatrix();for(let n=0;n<Sr;n++)da.push({active:!1,x:0,y:0,z:0,vx:0,vy:0,vz:0,rx:0,ry:0,rz:0,sx:0,sy:0,sz:0,life:0,maxLife:1,size:1,grav:5.5,drag:1.3,flutter:0,phase:0,water:!1}),an.setMatrixAt(n,Un.matrix),an.setColorAt(n,mf.setHex(16777215));an.instanceColor.needsUpdate=!0,an.instanceMatrix.needsUpdate=!0}function os(i,e=30,t=jo,n={}){if(!an)return;let s=n.power||1,r=0;for(let a=0;a<e*3&&r<e;a++){let o=-1;for(let d=0;d<Sr;d++){let h=(ef+d)%Sr;if(!da[h].active){o=h,ef=(h+1)%Sr;break}}if(o<0)return;let c=da[o],l=Math.random()*$t,u=(.8+Math.random()*3.8)*s;c.active=!0,c.x=i.x+ii(.45,-.45),c.y=i.y+ii(.55,-.1),c.z=i.z+ii(.45,-.45),c.vx=Math.cos(l)*u+(n.vx||0),c.vz=Math.sin(l)*u+(n.vz||0),c.vy=(n.up||1)*(2.2+Math.random()*4.4)*(n.water?1.25:1),c.rx=Math.random()*$t,c.ry=Math.random()*$t,c.rz=Math.random()*$t,c.sx=ii(10,-10),c.sy=ii(8,-8),c.sz=ii(8,-8),c.maxLife=(n.life||1)*(1.35+Math.random()*1.25),c.life=c.maxLife,c.size=(n.size||1)*(.62+Math.random()*.7),c.grav=n.water?12:n.grav||5.6,c.drag=n.water?.7:1.25,c.flutter=n.water?0:2.5+Math.random()*4,c.phase=Math.random()*$t,c.water=!!n.water,c.color=t[Math.floor(Math.random()*t.length)],an.setColorAt(o,mf.setHex(c.color)),r++}an.instanceColor.needsUpdate=!0}function h1(i){if(!an)return;let e=R.rawTime,t=!1;for(let n=0;n<Sr;n++){let s=da[n];if(!s.active)continue;if(t=!0,s.life-=i,s.life<=0){s.active=!1,Un.position.set(0,-50,0),Un.scale.setScalar(1e-4),Un.quaternion.identity(),Un.updateMatrix(),an.setMatrixAt(n,Un.matrix);continue}s.vy-=s.grav*i,s.flutter&&(s.vx+=Math.sin(e*3.8+s.phase)*s.flutter*i,s.vz+=Math.cos(e*3.2+s.phase)*s.flutter*i);let r=Math.exp(-s.drag*i);s.vx*=r,s.vz*=r,s.water&&(s.vy*=r),s.x+=s.vx*i,s.y+=s.vy*i,s.z+=s.vz*i,!s.water&&s.y<.055&&(s.y=.055,s.vy=0,s.vx*=.78,s.vz*=.78,s.sx*=.8,s.sz*=.8),s.water&&s.y<.03&&(s.life=Math.min(s.life,.08)),s.rx+=s.sx*i,s.ry+=s.sy*i,s.rz+=s.sz*i;let a=s.size*rt(s.life/s.maxLife*2.8,0,1);Un.position.set(s.x,s.y,s.z),Un.rotation.set(s.rx,s.ry,s.rz),Un.scale.setScalar(a),Un.updateMatrix(),an.setMatrixAt(n,Un.matrix)}an.instanceMatrix.needsUpdate=t||R._featherDirty,R._featherDirty=t}function zh(i,e){let t=new Co(.48,.72,28),n=new dt({color:16056315,transparent:!0,opacity:.85,depthWrite:!1,side:ct}),s=new I(t,n);s.rotation.x=-Math.PI/2,s.position.set(i,.08,e),Dt.add(s),br.push({mesh:s,life:.9,maxLife:.9})}function u1(i){for(let e=br.length-1;e>=0;e--){let t=br[e];if(t.life-=i,t.life<=0){Dt.remove(t.mesh),t.mesh.geometry.dispose(),t.mesh.material.dispose(),br.splice(e,1);continue}let n=1-t.life/t.maxLife;t.mesh.scale.setScalar(1+n*5.5),t.mesh.material.opacity=(1-n)*.8}}function fa(){Ue.setMusicEnabled(!!ft.musicOn),Ue.setSfxEnabled(!!ft.sfxOn),Ue.setMusicVolume(rt(Number(ft.musicVol)||0,0,100)/100),Ue.setSfxVolume(rt(Number(ft.sfxVol)||0,0,100)/100)}function Xn(){if(!R.audioUnlocked){fa();try{Ue.unlock(),Ue.start()}catch{}R.audioUnlocked=!0,document.body.classList.add("audio-on"),Q["sound-nudge"]&&Q["sound-nudge"].classList.add("is-hidden"),Ue.setPaused(R.mode==="paused")}}function Cr(){R.cash>On.bestBankroll&&(On.bestBankroll=R.cash),ri()}function Us(i){R.cash=Math.max(0,Math.round(R.cash+i)),R.cash>On.bestBankroll&&(On.bestBankroll=R.cash),ri()}var tf=[{x:-8.6,z:226},{x:-8.6,z:86},{x:-20,z:75},{x:-42,z:88},{x:-42,z:232},{x:-24,z:237}],nf=[{x:-46,z:244},{x:-82,z:244},{x:-82,z:407},{x:-46,z:407}],d1=[{x:-8.6,z:420},{x:-8.6,z:580},{x:-24,z:584},{x:-42,z:578},{x:-42,z:424},{x:-30,z:409},{x:-12,z:409},{x:-8.6,z:420}];function ns(i,e,t){return{type:"line",x:i,z:e,dir:t}}function ca(i,e,t,n,s){return{type:"loop",points:i,x:e,z:t,yaw:n,wp:s}}var f1=[{id:"mildred",name:"Mildred Beakley",style:"mildred",spec:"seafoam",cruise:8.2,quip:"I JUST WAXED THAT, DEAR!",route:ns(9.2,-62,1)},{id:"chad",name:"Chad Tidewater",style:"chad",spec:"banana",cruise:16,quip:"BRO, THAT'S MY CARBON!",route:ns(4.85,26,1)},{id:"dwayne",name:"Dwayne 'The Gull' Sanders",style:"dwayne",spec:"tangerine",cruise:11,quip:"I WAS GONNA RACE THAT!",route:ns(-4.85,-24,-1)},{id:"bianca",name:"Bianca La Plume",style:"bianca",spec:"flamingo",cruise:10.6,quip:"DO YOU KNOW WHO MY ACCOUNTANT IS?",route:ca(tf,-8.6,226,Math.PI,1)},{id:"kelp",name:"Captain Kelp",style:"kelp",spec:"kelp",cruise:10.5,quip:"SHIVER ME PEDALS!",route:ca(nf,-82,300,0,2)},{id:"trixie",name:"Trixie Marlin",style:"trixie",spec:"marlin3",cruise:22.5,quip:"CATCH ME IF YOU CAN, CHUMP!",route:ns(9.45,112,1)},{id:"kai",name:"Kai Manta",style:"kai",spec:"manta",cruise:25,quip:"DUDE. NOT THE MANTA.",route:ns(9.75,290,1)},{id:"lola",name:"Lola Lagoon",style:"lola",spec:"ruby",cruise:19.5,quip:"OH, YOU ABSOLUTE SEAGULL!",route:ns(-9.2,452,-1)},{id:"gary",name:"Gary Gull",style:"gary",spec:"banana",cruise:16,quip:"MY MUM GAVE ME THAT BELL!",route:ns(4.86,520,1)},{id:"marge",name:"Big Marge",style:"marge",spec:"tangerine",cruise:11.2,quip:"I'LL SIT ON YOU!",route:ca(nf,-46,345,Math.PI,0)},{id:"poppy",name:"Poppy Paddle",style:"poppy",spec:"flamingo",cruise:11.5,quip:"RUDE! EXTREMELY RUDE!",route:ca(tf,-42,160,0,4)},{id:"wally",name:"Wally Waddle",style:"wally",spec:"seafoam",cruise:9.5,quip:"I ONLY JUST LEARNED TO STEER!",route:ns(-4.86,630,-1)},{id:"don",name:"Don Pescado",style:"don",spec:"marlin5",cruise:19,quip:"YOU HAVE MADE A POWERFUL ENEMY, FISHBREATH.",route:ca(d1,-8.6,444,0,1),isDon:!0}],p1=[{id:"cop-a",name:"Officer Pearl",x:-8.6,z:-44,yaw:Math.PI,laneX:-8.6,patrolDir:-1,cruise:10},{id:"cop-b",name:"Officer Barnacle",x:8.6,z:286,yaw:0,laneX:8.6,patrolDir:1,cruise:10.8},{id:"cop-c",name:"Officer Pelicano",x:-4.8,z:610,yaw:Math.PI,laneX:-4.8,patrolDir:-1,cruise:10.4}];function is(i){!i||!i.root||(Dt.remove(i.root),Fo(i.root))}function gf(i,e="sonny"){D.rig&&is(D.rig);let t=oa(ni[i],Mr[e]);Dt.add(t.root),D.rig=t,D.rider=t.rider,D.spec=ni[i],t.update(.001,{speed:0,steer:0,pedaling:!1,kickT:0,kickSide:1,boosting:!1,accel:0})}function m1(i="guava"){gf(i,"sonny"),D.x=si.x,D.z=si.z,D.yaw=si.yaw,D.speed=si.speed,D.boost=100,D.boosting=!1,D.wasBoosting=!1,D.lean=0,D.pitch=0,D.steerVisual=0,D.kickT=0,D.kickSide=1,D.kickCooldown=0,D.grabCooldown=0,D.collideCooldown=.3,D.invuln=1.5,D.accel=0,D.rig.root.position.set(D.x,Ui(pt.surfaceAt(D.x,D.z)),D.z),D.rig.root.rotation.y=D.yaw,Rr=!0}function xf(i){let e=oa(ni[i.spec],Mr[i.style]);Dt.add(e.root);let t=i.route,n=t.type==="line",s=t.x,r=t.z,a=n?t.dir>0?0:Math.PI:t.yaw,o={id:i.id,template:i,name:i.name,quip:i.quip,spec:ni[i.spec],rig:e,x:s,z:r,yaw:a,speed:i.cruise,cruise:i.cruise,wp:t.wp||0,route:t,phase:Math.random()*$t,isDon:!!i.isDon,isCop:!1,state:"riding"};return _n.push(o),o.rig.root.position.set(s,Ui(pt.surfaceAt(s,r)),r),o.rig.root.rotation.y=a,o.rig.update(.016,{speed:o.speed,steer:0,pedaling:!0,boosting:!1,kickT:0,kickSide:1,accel:0}),o}function g1(i){let e=oa(ni.interceptor,Mr.pearl);Dt.add(e.root);let t={id:i.id,template:i,name:i.name,spec:ni.interceptor,rig:e,x:i.x,z:i.z,yaw:i.yaw,laneX:i.laneX,patrolDir:i.patrolDir,cruise:i.cruise,speed:i.cruise,state:"patrol",los:!1,lastSeenX:i.x,lastSeenZ:i.z,respawnAt:0,isCop:!0};return yn.push(t),_f(t,.016,0),t}function _f(i,e,t){if(!i.rig)return;let n=pt.surfaceAt(i.x,i.z);i.rig.root.position.set(i.x,Ui(n),i.z),i.rig.root.rotation.y=i.yaw,i.rig.lean.rotation.z=qn(i.rig.lean.rotation.z,-t*.29*rt(i.speed/13,0,1),1-Math.exp(-e*8)),i.rig.lean.rotation.x=qn(i.rig.lean.rotation.x,0,1-Math.exp(-e*6)),i.rig.root.rotation.order="YXZ"}function x1(){for(let i of _n)i.rig&&is(i.rig);for(let i of yn)i.rig&&is(i.rig);for(let i of nn)i.rig&&is(i.rig);for(let i of as)i.group.parent&&i.group.parent.remove(i.group),Fo(i.group);D.rig&&(is(D.rig),D.rig=null,D.rider=null);for(let i of br)Dt.remove(i.mesh),i.mesh.geometry.dispose(),i.mesh.material.dispose();_n=[],yn=[],nn=[],as=[],ha=[],df=[],br=[];for(let i of da)i.active=!1;R._featherDirty=!0,B1()}function _1(){return!!(kn.KeyW||kn.ArrowUp||Ni.pedal)}function y1(){return!!(kn.KeyS||kn.ArrowDown||Ni.brake)}function v1(){return!!(kn.Space||Ni.boost)}function M1(){return(kn.KeyA||kn.ArrowLeft||Ni.left?1:0)-(kn.KeyD||kn.ArrowRight||Ni.right?1:0)}function cs(){for(let i of Object.keys(kn))kn[i]=!1;for(let i of Object.keys(Ni))Ni[i]=!1;Yo.clear(),document.querySelectorAll(".tbtn.is-down").forEach(i=>i.classList.remove("is-down"))}function Vh(i,e,t,n){let s=D;if(!s.rig)return;let r=pt.surfaceAt(s.x,s.z);s.rig.root.position.set(s.x,Ui(r),s.z),s.rig.root.rotation.order="YXZ",s.rig.root.rotation.y=s.yaw;let a=s.kickT>0?Math.sin((1-s.kickT)*Math.PI):0;s.rig.lean.rotation.z=s.lean-s.kickSide*a*.055,s.rig.lean.rotation.x=s.pitch,s.rig.update(i,{speed:s.speed,steer:s.steerVisual,pedaling:e,boosting:t,kickT:s.kickT,kickSide:s.kickSide,accel:n})}function E1(i){let e=D;if(e.kickT=Math.max(0,e.kickT-i*2.9),e.kickCooldown=Math.max(0,e.kickCooldown-i),e.grabCooldown=Math.max(0,e.grabCooldown-i),e.collideCooldown=Math.max(0,e.collideCooldown-i),e.invuln=Math.max(0,e.invuln-i),R.washTimer>0){e.speed=ss(e.speed,0,34*i),e.boosting=!1,e.lean=qn(e.lean,0,1-Math.exp(-i*8)),e.steerVisual=qn(e.steerVisual,0,1-Math.exp(-i*10)),e.pitch=qn(e.pitch,0,1-Math.exp(-i*8)),e.wasBoosting&&(Ue.boost(!1),e.wasBoosting=!1),Vh(i,!1,!1,0);return}let t=_1(),n=y1(),s=M1(),r=v1(),a=pt.surfaceAt(e.x,e.z),o=uf[a]||1,c=e.spec.topSpeed*o,l=r&&t&&e.boost>1.5&&e.speed>1,u=l?c*1.24:c,d=0;if(t){if(e.speed<u){let w=rt(1-Math.max(0,e.speed)/Math.max(1,u)*.6,.16,1);d=e.spec.accel*w*(l?1.48:1)*(e.speed<0?2.1:1),e.speed+=d*i}}else if(!n){let w=(a==="sand"?2.2:a==="grass"?1.7:a==="sidewalk"||a==="promenade"?1.15:.78)+Math.abs(e.speed)*.024;e.speed=ss(e.speed,0,w*i)}n&&(e.speed>.35?(e.speed=Math.max(0,e.speed-27*i),d=-24):(e.speed=Math.max(-6.2,e.speed-6.3*i),d=-6)),l?(e.boost=Math.max(0,e.boost-27.5*i),e.speed+=e.spec.accel*.24*i):e.boost=Math.min(100,e.boost+(R.heat>.05?9.2:8)*i),e.speed>u&&(e.speed=ss(e.speed,u,(Math.abs(e.speed)>u+5?18:8.5)*i)),e.boosting=l,e.accel=d;let h=Math.abs(e.speed),f=rt(h/e.spec.topSpeed,0,1.35),g=e.spec.handling*(1.92-.46*rt(f,0,1.2))*rt(h/2.2,.2,1);e.yaw+=s*g*i;let x=Math.sin(e.yaw),p=Math.cos(e.yaw),m=e.x+x*e.speed*i,v=e.z+p*e.speed*i,_=Qo(m,v,e.x,e.z);m=_.x,v=_.z;let E=pt.resolveCircle(m,v,.74),A=!1;if(E.hit&&(A=!0,m=E.x,v=E.z),A||_.hit)if(e.collideCooldown<=0){let w=rt(h/26,.25,1);A&&h>3.5?e.speed=-e.speed*.16:e.speed*=.42,e.collideCooldown=.5,R.shake=Math.max(R.shake,3.5+w*7.5),Ue.crash(w),A&&h>7&&a!=="sand"&&ai({kicker:"OOF!",title:"MIND THE PAINTWORK",sub:"Marigold Shores\u2019 finest stucco is load-bearing.",accent:"#ff9b7d",icon:"!",duration:2200})}else h>2&&(e.speed*=.72);e.x=m,e.z=v,e.lean=qn(e.lean,-s*(.1+.34*rt(h/22,0,1))*rt(h/3.5,0,1),1-Math.exp(-i*9)),e.steerVisual=qn(e.steerVisual,s,1-Math.exp(-i*13)),e.pitch=qn(e.pitch,rt(-d*.0072,-.08,.09)+(n?.025:0)-(l?.025:0),1-Math.exp(-i*6.5)),Vh(i,t,l,d),e.wasBoosting!==l&&(Ue.boost(l),e.wasBoosting=l)}function ec(){let i=D,e=Math.sin(i.yaw),t=Math.cos(i.yaw),n=-Math.cos(i.yaw),s=Math.sin(i.yaw),r=null,a=null,o=null,c=1/0,l=u=>{let d=u.x-i.x,h=u.z-i.z,f=Math.hypot(d,h),g=d*e+h*t,x=d*n+h*s;return{dx:d,dz:h,dist:f,fwd:g,right:x}};for(let u of _n){if(!u.rig||u.state!=="riding")continue;let d=l(u),h={kind:"rider",npc:u,spec:u.spec,name:u.name,...d};d.fwd>-3.5&&d.dist<c&&(o=h,c=d.dist),i.grabCooldown<=0&&u.speed>1.2&&d.dist<5.4&&Math.abs(d.right)<3.15&&d.fwd>-2.2&&d.fwd<4.6&&Math.abs(i.speed-u.speed)<7.6&&(!r||d.dist<r.dist)&&(r=h),d.dist<6.5&&Math.abs(d.right)<4.15&&d.fwd>-3.2&&d.fwd<4.9&&(!a||d.dist<a.dist)&&(a=h)}for(let u of yn){if(!u.rig||u.state==="down")continue;let d=l(u),h={kind:"cop",npc:u,spec:ni.interceptor,name:u.name,...d};d.dist<5.7&&Math.abs(d.right)<3.9&&d.fwd>-3&&d.fwd<4.6&&(!a||d.dist<a.dist)&&(a=h)}for(let u of nn){if(u.source!=="kick"||u.age<.22||!u.rig)continue;let d=l(u),h={kind:"loose",loose:u,spec:u.spec,name:u.fromNpc?u.fromNpc.name:"Empty bike",...d};i.grabCooldown<=0&&d.dist<5.4&&Math.abs(d.right)<3.5&&d.fwd>-2.5&&d.fwd<4.6&&Math.abs(i.speed-u.speed)<15&&(!r||d.dist<r.dist)&&(r=h)}return R.grabCand=r,R.kickCand=a,R.nearestRider=o,{grab:r,kick:a,nearest:o}}function Zh(){if(R.mode!=="playing"||R.washTimer>0)return;let i=ec().grab;i&&(i.kind==="rider"?w1(i.npc):i.kind==="loose"&&A1(i.loose))}function Kh(){if(R.mode!=="playing"||R.washTimer>0||D.kickCooldown>0)return;let i=ec().kick;if(D.kickCooldown=.62,D.kickT=1,!i){D.kickSide=1,Ue.whoosh(),Ue.kick(!1);return}D.kickSide=i.right>=0?-1:1,S1(i)}function yf(i,e){let t=_n.indexOf(i);t>=0&&_n.splice(t,1);let n=e??(i.isDon?26:8+Math.random()*7);ha.push({template:i.template,at:R.time+n})}function T1(i,e,t){let s=[[16775404,16773596,16766042,4839884,16751438],[16775404,11465181,16766042,5823682,16773596],[16775404,8378367,16770188,5555455,16773596],[16775404,16743902,5566463,16766042,12356863],[16775656,16766042,16758846,1775899,16773824]][rt(t||0,0,4)];os({x:i,y:1.42,z:e},26+(t||0)*7,s,{power:1,vx:Math.sin(D.yaw)*2,vz:Math.cos(D.yaw)*2,up:1.05}),(t||0)>=3&&os({x:i,y:1.6,z:e},16,[16766042,16773824,16760395],{power:.7,up:1.5,life:1.1,size:.7,grav:-.4})}function vf(i,e={}){if(!i)return null;let t=i.group;t.parent!==Dt&&Dt.attach(t);let n=Math.random()<.5?-1:1,s={group:t,vx:e.vx||0,vy:e.vy||5.2,vz:e.vz||0,sx:ii(6.5,2.8)*(Math.random()<.5?-1:1),sy:ii(5,1.8)*n,sz:ii(7.2,2.8)*n,life:0,bounces:0,kicked:!!e.kicked,inWater:!1,seed:Math.random()*$t};as.push(s),e.quip&&c1(t,e.quip,2.55);let r=t.position;return os({x:r.x,y:r.y-.2,z:r.z},14,jo,{power:.85,up:.85,size:.86}),s}function b1(i){for(let e=as.length-1;e>=0;e--){let t=as[e],n=t.group;if(t.life+=i,t.life>6.6){sf(e);continue}if(Math.hypot(n.position.x-D.x,n.position.z-D.z)>190){sf(e);continue}if(t.inWater){n.position.y-=i*.6,n.rotation.z+=t.sz*i*.25,t.life>2.3&&(n.position.y=-1.8);continue}t.vy-=23*i;let s=n.position.x+t.vx*i,r=n.position.y+t.vy*i,a=n.position.z+t.vz*i;if(s=rt(s,-158,200),a=rt(a,-155,810),r<2.4){let c=pt.resolveCircle(s,a,.38);c.hit&&(s=c.x,a=c.z,t.vx*=-.34,t.vz*=-.34)}if(pt.surfaceAt(s,a)==="water"&&r<1.12){t.inWater=!0,t.vx=0,t.vz=0,t.vy=0,n.position.set(s,Math.min(r,.7),a),os({x:s,y:.2,z:a},34,[15532031,8381683,16777215,3521240,12580351],{water:!0,power:1.35,up:1.35,life:1,size:1.05}),zh(s,a),zh(s+.25,a-.12),Ue.splash(),Us(150),R.rep+=35,xa("SPLASH! +$150",s,1.9,a,"aqua"),t.kicked&&ai({kicker:"SPLASH BONUS \xB7 +$150",title:"SEA BIRD, MEET SEA",sub:"Style points: impeccable. Insurance claim: pending.",accent:"#53e5d8",icon:"\u2248",duration:3600}),Cr();continue}let o=.55;r<o&&t.vy<0&&(r=o,t.bounces<2&&Math.abs(t.vy)>4?(t.vy=-t.vy*.34,t.bounces++,t.vx*=.56,t.vz*=.56,R.shake=Math.max(R.shake,2.4),os({x:s,y:.15,z:a},5,jo,{power:.5,up:.4,size:.72})):(t.vy=0,t.vx*=Math.exp(-i*6),t.vz*=Math.exp(-i*6))),n.position.set(s,r,a),(r>o+.02||t.bounces<2)&&(n.rotation.x+=t.sx*i,n.rotation.y+=t.sy*i,n.rotation.z+=t.sz*i),t.bounces>=2&&(t.sx*=Math.exp(-i*4),t.sy*=Math.exp(-i*4),t.sz*=Math.exp(-i*4))}}function sf(i){let e=as[i];e&&(e.group.parent&&e.group.parent.remove(e.group),Fo(e.group),as.splice(i,1))}function S1(i){let e=i.npc,t=i.kind==="cop",n=e.rig;if(!n)return;let s=n.rider;n.rider=null;let r=null;s&&(r=s.group,Dt.attach(r));let a={rig:n,spec:t?ni.interceptor:e.spec,x:e.x,z:e.z,yaw:e.yaw,speed:e.speed*.82+3,source:"kick",fromNpc:e,fromCop:t,age:0,seed:Math.random()*$t,lean:0,hits:0};nn.push(a),e.rig=null,t?(e.state="down",e.los=!1,e.respawnAt=R.time+15,df.push(e)):yf(e);let o=i.right>=0?1:-1,c=Math.sin(D.yaw),l=Math.cos(D.yaw),u=-Math.cos(D.yaw),d=Math.sin(D.yaw),h=o*u+c*.42,f=o*d+l*.42,g=Math.hypot(h,f)||1,x=4.8+Math.abs(D.speed)*.13,p=h/g*x+c*(2.1+Math.abs(D.speed)*.15),m=f/g*x+l*(2.1+Math.abs(D.speed)*.15);s&&vf(s,{vx:p,vz:m,vy:7.9+Math.min(2.2,Math.abs(D.speed)*.055),kicked:!0,quip:t?"YOU ARE SO BUSTED!":e.quip});let v=t?[4119504,16775404,16766042,2308170,16735367]:[16775404,15918033,16766042,3527364,16743580,16751955];os({x:e.x,y:1.4,z:e.z},50,v,{power:1.35,vx:c*3.2,vz:l*3.2,up:1.18}),Ue.kick(!0),Ue.feathers(),R.shake=Math.max(R.shake,7.5),R.hitStop=.065,Yh(""),xa(t?"COP TIPPED!":"KICKED!",e.x,2.55,e.z,"pink"),R.kicks++,On.totalKicks++,Cr();let _=t?1.55:.62+(e.spec?e.spec.rarity*.11:0);tc(_,t?"You just kicked a Bay Patrol officer. Bold.":e.isDon?"Don Pescado is going to remember that.":"A witness saw the whole graceful thing."),D.rider&&D.rider.squawk(),nc("kick",{npc:e,isCop:t}),t&&ai({kicker:"BAY PATROL ALERT",title:"OFFICER DOWN \u2014 BOLD MOVE",sub:"That will add a star to your permanent record.",accent:"#ff7b8a",icon:"\u2605",duration:3300})}function w1(i){let e=D.rig,t=D.rider,n=D.spec,s=D.speed,r=i.rig;if(!r||!e||!t)return;let a=r.rider;r.rider=null,a&&(Dt.attach(a.group),vf(a,{vx:Math.sin(i.yaw)*i.speed*.55+Math.sin(D.yaw)*2.2,vz:Math.cos(i.yaw)*i.speed*.55+Math.cos(D.yaw)*2.2,vy:4.9,kicked:!1,quip:i.quip})),e.rider=null,r.lean.add(t.group),t.group.position.set(0,Cs,Ps),t.group.rotation.set(0,0,0),r.rider=t,nn.push({rig:e,spec:n,x:D.x,z:D.z,yaw:D.yaw,speed:s*.55+1,source:"swap",fromNpc:null,age:0,seed:Math.random()*$t,lean:0,hits:0}),D.rig=r,D.rider=t,D.spec=i.spec,D.x=i.x,D.z=i.z,D.yaw=i.yaw,D.speed=rt(i.speed,4.5,i.spec.topSpeed*.95)+1.5,D.boost=Math.min(100,D.boost+28),D.lean=0,D.pitch=0,D.steerVisual=0,D.grabCooldown=.65,D.kickCooldown=0,D.collideCooldown=.35,D.invuln=.9;let o=i.spec;yf(i),i.rig=null,R.streak=R.streakTimer>0?R.streak+1:1,R.streakTimer=42;let c=1+Math.min(R.streak-1,4)*.25,l=Math.round(o.payout*c);Us(l),R.rep+=Math.round(l*.32),R.stolen++,On.totalStolen++,tc(.82+o.rarity*.23+(i.isDon?.75:0),i.isDon?"Don Pescado is calling in favors.":"Somebody saw you. Somebody always sees you."),Ue.snatch(o.rarity),Ue.feathers(),T1(i.x,i.z,o.rarity),R.shake=Math.max(R.shake,5.5),R.hitStop=.04,Yh("aqua"),xa("+$"+xn(l),i.x,2.45,i.z,o.rarity>=3?"pink":""),ai({kicker:"BIKE SNATCHED \xB7 +$"+xn(l),title:o.name,sub:i.name+" is having a worse afternoon."+(c>1?"  Snatch streak \xD7"+c.toFixed(2):""),accent:ts[o.rarity].css,icon:"\xBB",duration:4300}),D.rider&&D.rider.squawk(),nc("steal",{npc:i,spec:o,empty:!1}),Ns(),ls(),Pr(),Ir(!0),ri()}function A1(i){let e=nn.indexOf(i);if(e<0)return;let t=D.rig,n=D.rider,s=D.spec,r=D.speed,a=i.rig;if(!a||!t||!n)return;nn.splice(e,1),t.rider=null,a.lean.add(n.group),n.group.position.set(0,Cs,Ps),n.group.rotation.set(0,0,0),a.rider=n,nn.push({rig:t,spec:s,x:D.x,z:D.z,yaw:D.yaw,speed:r*.45,source:"swap",fromNpc:null,age:0,seed:Math.random()*$t,lean:0,hits:0}),D.rig=a,D.rider=n,D.spec=i.spec,D.x=i.x,D.z=i.z,D.yaw=i.yaw,D.speed=rt(i.speed+4.6,4.5,i.spec.topSpeed),D.boost=Math.min(100,D.boost+20),D.lean=0,D.pitch=0,D.steerVisual=0,D.grabCooldown=.65,D.kickCooldown=0,D.collideCooldown=.3,D.invuln=.8;let o=i.fromCop||i.spec.id==="interceptor",c=i.fromNpc;R.streak=R.streakTimer>0?R.streak+1:1,R.streakTimer=42;let l=1+Math.min(R.streak-1,4)*.25,u=Math.round((o?350:i.spec.payout*.9)*l);Us(u),R.rep+=Math.round(u*.3),R.stolen++,On.totalStolen++,tc(o?1.25:.3+i.spec.rarity*.12,o?"A stolen patrol bike turns heads.":"A tidy bit of grand theft bicycle."),Ue.snatch(Math.max(1,i.spec.rarity)),os({x:D.x,y:1.4,z:D.z},14,jo,{power:.8,up:.9,size:.8}),xa("+$"+xn(u),i.x,2.2,i.z,"aqua"),ai({kicker:"EMPTY BIKE HIJACKED \xB7 +$"+xn(u),title:i.spec.name,sub:o?"You are now wanted on a patrol bike. Incredible.":"Kick first, hop on second. A classic two-step.",accent:o?"#ff7b8a":ts[i.spec.rarity].css,icon:"\u21E2",duration:4200}),D.rider&&D.rider.squawk(),nc("steal",{npc:c,spec:i.spec,empty:!0}),Ns(),ls(),Pr(),Ir(!0),ri()}function R1(i){for(let e=nn.length-1;e>=0;e--){let t=nn[e];if(!t.rig){nn.splice(e,1);continue}t.age+=i;let n=t.rig.root,s=Math.hypot(t.x-D.x,t.z-D.z)<125;if(n.visible=s,!s){(t.age>45||t.source==="swap"&&t.age>26)&&(is(t.rig),t.rig=null,nn.splice(e,1));continue}if(t.speed=Math.max(0,t.speed-(1.7+(t.speed>8?1.8:0))*i),t.speed>.08){let o=Math.sin(t.yaw),c=Math.cos(t.yaw),l=t.x+o*t.speed*i,u=t.z+c*t.speed*i,d=Qo(l,u,t.x,t.z);if(l=d.x,u=d.z,d.hit&&(t.speed*=.5),pt.surfaceAt(l,u)==="water"&&t.x>51){zh(l,u),is(t.rig),t.rig=null,nn.splice(e,1);continue}let h=pt.resolveCircle(l,u,.58);h.hit&&(t.speed*=.42,t.yaw+=t.seed>Math.PI?.9:-.9,t.hits++),t.x=h.x,t.z=h.z,t.yaw+=Math.sin(t.age*1.5+t.seed)*.16*rt(t.speed/9,0,1)*i}let r=t.speed<1.7?t.seed>Math.PI?.45:-.45:Math.sin(t.age*1.9+t.seed)*.035;t.lean=qn(t.lean,r,1-Math.exp(-i*4));let a=pt.surfaceAt(t.x,t.z);n&&(n.position.set(t.x,Ui(a),t.z),n.rotation.y=t.yaw,t.rig.lean.rotation.z=t.lean,t.rig.lean.rotation.x=0,t.rig.update(i,{speed:t.speed,steer:0,pedaling:!1,boosting:!1,kickT:0,kickSide:1,accel:0})),(t.age>45||t.source==="swap"&&t.age>26)&&(is(t.rig),t.rig=null,nn.splice(e,1))}}function Mf(i){let e=D;for(let t of _n){let n=t.route,s=0,r=0,a=Math.hypot(e.x-t.x,e.z-t.z),o=1;if(a<11&&e.speed>t.speed+1&&(o=1.09),t.isDon&&a<16&&(o=Math.max(o,1.16)),n.type==="line")t.speed=ss(t.speed,t.cruise*o,5*i),t.yaw=n.dir>0?0:Math.PI,t.x=n.x,t.z+=n.dir*t.speed*i,n.dir>0&&t.z>766?t.z=-137:n.dir<0&&t.z<-139&&(t.z=766);else{let d=n.points,h=d[t.wp],f=h.x-t.x,g=h.z-t.z,x=Math.hypot(f,g);x<4.2&&(t.wp=(t.wp+1)%d.length,h=d[t.wp],f=h.x-t.x,g=h.z-t.z,x=Math.hypot(f,g));let p=Math.atan2(f,g);r=qh(p-t.yaw),t.yaw+=rt(r,-2.3*i,2.3*i);let m=Math.abs(r)>.6?.64:Math.abs(r)>.25?.84:1;t.speed=ss(t.speed,t.cruise*m*o,5*i);let v=t.x+Math.sin(t.yaw)*t.speed*i,_=t.z+Math.cos(t.yaw)*t.speed*i,E=pt.resolveCircle(v,_,.58);E.hit&&t.speed>3&&(t.speed*=.6,Math.random()<.05&&(t.speed=5)),t.x=E.x,t.z=E.z,s=rt(r*1.4,-1,1)}let c=t.rig;if(!c)continue;let l=Math.hypot(t.x-e.x,t.z-e.z)<155;if(c.root.visible=l,!l)continue;let u=pt.surfaceAt(t.x,t.z);c.root.position.set(t.x,Ui(u),t.z),c.root.rotation.order="YXZ",c.root.rotation.y=t.yaw,c.lean.rotation.z=qn(c.lean.rotation.z,-s*.25*rt(t.speed/12,0,1),1-Math.exp(-i*8)),c.lean.rotation.x=qn(c.lean.rotation.x,0,1-Math.exp(-i*7)),c.update(i,{speed:t.speed,steer:s,pedaling:!0,boosting:!1,kickT:0,kickSide:1,accel:0}),t.isDon&&R.contractIndex===3&&a<128&&(R.sparkleAccum=(R.sparkleAccum||0)+i,R.sparkleAccum>.085&&(R.sparkleAccum=0,os({x:t.x+ii(.85,-.85),y:1.45+Math.random()*1.4,z:t.z+ii(.85,-.85)},1,[16766042,16773814,16758852],{power:.15,up:.42,life:.8,size:.44,grav:-1.1})))}}function C1(i){for(let e=ha.length-1;e>=0;e--){let t=ha[e];if(R.time<t.at)continue;let n=t.template.route;if(Math.hypot(D.x-n.x,D.z-n.z)<30){t.at=R.time+3;continue}ha.splice(e,1),xf(t.template)}}function rf(i,e,t,n,s,r,a){let o=e-i.x,c=t-i.z,l=Math.hypot(o,c)||1,u=Math.atan2(o,c),d=[0,.28,-.28,.55,-.55,.85,-.85,1.2,-1.2,1.65,-1.65,2.1,-2.1,2.55,-2.55],h=u+2.4;for(let w=0;w<d.length;w++){let C=u+d[w],P=i.x+Math.sin(C)*4.8,W=i.z+Math.cos(C)*4.8;if(P<ot.bounds.minX+1||P>ot.bounds.maxXPier-1||W<ot.bounds.minZ+1||W>ot.bounds.maxZ-1||pt.surfaceAt(P,W)==="water"&&!(Math.abs(W-ot.pier.z)<=ot.pier.half&&P>=22)||pt.lineBlocked(i.x,i.z,P,W))continue;let y=pt.resolveCircle(P,W,.82);if(!(Math.hypot(y.x-P,y.z-W)>.26)){h=C;break}}let f=qh(h-i.yaw),g=2.65,x=rt(f,-g*n,g*n);i.yaw+=x;let p=s;Math.abs(f)>.9?p*=.62:Math.abs(f)>.45&&(p*=.84),l<4.5&&r&&(p*=.76);let m=uf[pt.surfaceAt(i.x,i.z)]||1;p*=Math.max(.6,m),i.speed=ss(i.speed,p,(p>i.speed?11.5:17)*n);let v=i.x+Math.sin(i.yaw)*i.speed*n,_=i.z+Math.cos(i.yaw)*i.speed*n,E=Qo(v,_,i.x,i.z);v=E.x,_=E.z;let A=pt.resolveCircle(v,_,.68);return A.hit&&(i.speed*=.74),i.x=A.x,i.z=A.z,{steer:rt(x/(g*n+1e-5),-1,1),diff:f}}function P1(i){let e=i.template,t=oa(ni.interceptor,Mr.pearl);Dt.add(t.root),i.rig=t;let n=rt(D.z+(e.patrolDir>0?-155:155),-132,760);i.x=e.laneX,i.z=n,i.yaw=e.patrolDir>0?0:Math.PI,i.speed=e.cruise,i.state=vn()>0?"chase":"patrol",i.los=!1,i.lastSeenX=D.x,i.lastSeenZ=D.z,i.respawnAt=0}function Ef(i){let e=!1,t=1/0,n=vn();for(let s of yn){if(!s.rig||s.state==="down"){!s.rig&&s.respawnAt>0&&R.time>=s.respawnAt&&P1(s);continue}let r=D.x-s.x,a=D.z-s.z,o=Math.hypot(r,a);n>0?s.state!=="chase"&&(o<225||n>=2)&&(s.state="chase",s.lastSeenX=D.x,s.lastSeenZ=D.z,s.los=!1):s.state==="chase"&&(s.state="patrol",s.los=!1);let c=0,l=!1;if(s.state==="chase"){let d=o<118&&!pt.lineBlocked(s.x,s.z,D.x,D.z);s.los=d,d&&(s.lastSeenX=D.x+Math.sin(D.yaw)*Math.max(0,D.speed)*.2,s.lastSeenZ=D.z+Math.cos(D.yaw)*Math.max(0,D.speed)*.2,e=!0),t=Math.min(t,o);let h=!d&&Math.hypot(s.lastSeenX-s.x,s.lastSeenZ-s.z)<5.5,f=(21.6+Math.min(5,n)*2.05)*(d?1:h?.36:.63);c=rf(s,s.lastSeenX,s.lastSeenZ,i,f,d,o).steer,l=!0}else if(s.los=!1,Math.abs(s.x-s.laneX)>1.3)c=rf(s,s.laneX,s.z+s.patrolDir*32,i,s.cruise,!1,0).steer;else{s.x=ss(s.x,s.laneX,3.2*i),s.yaw+=rt(qh((s.patrolDir>0?0:Math.PI)-s.yaw),-2.6*i,2.6*i),s.speed=ss(s.speed,s.cruise,6*i),s.z+=Math.cos(s.yaw)*s.speed*i,s.patrolDir>0&&s.z>772&&(s.z=-137),s.patrolDir<0&&s.z<-139&&(s.z=768);let d=Qo(s.x,s.z,s.x,s.z);s.x=d.x,s.z=d.z}let u=o<220;if(s.rig.root.visible=u,!!u&&(_f(s,i,c),s.rig.update(i,{speed:s.speed,steer:c*.85,pedaling:!0,boosting:l&&s.speed>s.cruise*1.15,kickT:0,kickSide:1,accel:0}),s.rig.siren)){let d=Math.sin(R.rawTime*19+(s.id==="cop-a"?0:s.id==="cop-b"?2.1:4.2));l?(s.rig.siren.redMat.color.setHex(d>0?16727902:5708325),s.rig.siren.blueMat.color.setHex(d>0?1719154:4168959)):(s.rig.siren.redMat.color.setHex(5382442),s.rig.siren.blueMat.color.setHex(1913680))}}R.anyCopLos=e,R.nearestChaseDist=t}function tc(i,e){let t=vn();R.heat=Math.min(5,R.heat+i),R.peakHeat=Math.max(R.peakHeat,R.heat);let n=vn();if(n>t){Ue.wantedUp(),ga()||ai({kicker:"PATROL HEAT",title:"\u2605".repeat(n)+" \u2014 "+a1[n],sub:e||"The Bay Patrol wants a word.",accent:"#ff7b8a",icon:"\u2605",duration:3700});for(let s of yn){if(!s.rig||s.state==="down")continue;let r=Math.hypot(D.x-s.x,D.z-s.z);(n>=2||r<235)&&(s.state="chase",s.lastSeenX=D.x,s.lastSeenZ=D.z)}}ls(),Bs()}function nc(i,e){let t=ua(),n=!1;(t.type==="steal"&&i==="steal"||t.type==="kick"&&i==="kick"&&e&&!e.isCop||t.type==="stealDon"&&i==="steal"&&e&&e.npc&&e.npc.template&&e.npc.template.id==="don"||t.type==="evade"&&i==="evade"&&e&&e.stars>=t.goalStars)&&(n=!0),n?Tf():ls()}function Tf(){let i=ua(),e=pf(),t=Ko(R.rep);Us(e),R.rep+=Math.round(e*.32),R.contractsDone++,On.contractsDone++;let n=i.title;i.repeat?R.legendRepeats++:R.contractIndex=Math.min(Oh.length-1,R.contractIndex+1);let s=Ko(R.rep);Ue.contractComplete(),Yh("");let r=i.repeat?"Bonus round "+R.legendRepeats+" banked \u2014 the next reward just grew by $1,000.":"Next on the list: "+ua().title+".";Fh("VICE LIST CLEARED",n,"+$"+xn(e)+"  \xB7  "+r,"gold"),ai({kicker:"VICE LIST CLEARED",title:n,sub:"+$"+xn(e)+" wired to your sunny little bankroll.",accent:"#ffd45c",icon:"\u2605",duration:4700}),s.at>t.at&&setTimeout(()=>{R.mode==="playing"&&ai({kicker:"RANK UP",title:s.chip,sub:"Marigold Shores is starting to whisper your name.",accent:"#ffa2c2",icon:"\u2191",duration:4200})},800),Q["contract-card"].classList.remove("flash"),Q["contract-card"].offsetWidth,Q["contract-card"].classList.add("flash"),ls(),Pr(),Ns(),Cr(),ri()}function Jh(i="stealth",e={}){let t=vn();if(t<=0)return;let n=i==="wash"?0:t*180+100;n>0&&Us(n),R.cleanGetaways++,On.cleanGetaways++;let s=e.fee||0;R.heat=0,R.peakHeat=0,R.evadeTimer=0,R.bust=0,R.anyCopLos=!1,R.nearestChaseDist=1/0,R.lastEvadeStars=t;for(let r of yn)!r.rig||r.state==="down"||(r.state="patrol",r.los=!1,Math.abs(r.x-r.laneX)>28&&(r.x=r.laneX,r.z=rt(D.z+r.patrolDir*70,-130,760),r.yaw=r.patrolDir>0?0:Math.PI,r.speed=r.cruise));D.wasBoosting&&(Ue.boost(!1),D.wasBoosting=!1),Ue.evade(),i==="wash"?Fh("FRESH PAINT",t+"\u2605 HEAT WASHED OFF","Clean feathers, lighter wallet. Spray & Pray fee \u2212$"+xn(s)+".","aqua"):Fh("CLEAN GETAWAY",t+"\u2605 HEAT LOST","You vanished like a complimentary mint. +$"+xn(n),"aqua"),xa(i==="wash"?"CLEAN!":"+$"+xn(n),D.x,2.9,D.z,"aqua"),ai({kicker:"CLEAN GETAWAY",title:t+"\u2605 HEAT LOST",sub:i==="wash"?"Spray & Pray: fresh paint, clean slate.":"You vanished like a complimentary mint.",accent:"#52e3d5",icon:"\u2713",duration:3500}),Bs(),Cr(),nc("evade",{stars:t,method:i}),ri()}function I1(i){let e=vn();if(e===0){R.evadeTimer=0,R.peakHeat=0,R.bust=Math.max(0,R.bust-30*i);return}if(R.washTimer>0){R.bust=Math.max(0,R.bust-14*i);return}R.anyCopLos?R.evadeTimer=0:R.evadeTimer+=i;let t=ff(e);if(R.evadeTimer>=t){Jh("stealth");return}let n=!1;for(let s of yn)s.state==="chase"&&s.rig&&s.los&&Math.hypot(D.x-s.x,D.z-s.z)<7.6&&(n=!0);n?(R.bust=Math.min(100,R.bust+(43+e*3.6+(R.bust>0?8:0))*i),R.shake=Math.max(R.shake,1.8)):R.bust=Math.max(0,R.bust-25*i),R.bust>=100&&bf()}var af=["Book \u2019em, Pearl. And somebody feed that bird.","A pelican with a bicycle obsession. I have seen everything now.","You have the right to remain silent. You do not have the right to one more bell.","Tell it to the judge, sunshine. He cycles too.","You stole the wrong bike, pal. Well \u2014 technically every bike was the wrong bike."];function bf(){if(R.mode!=="playing")return;let i=vn(),e=Math.min(R.cash,Math.max(200,Math.round(R.cash*.2/10)*10));Us(-e),R.heat=0,R.peakHeat=0,R.evadeTimer=0,R.bust=0,R.streak=0,R.streakTimer=0,R.washTimer=0,R.washShack=null,Q["wash-overlay"].classList.remove("on"),R.mode="busted",R.runBusts++,On.busts++;for(let t of yn)t.state=t.rig?"patrol":"down",t.los=!1;D.wasBoosting&&(Ue.boost(!1),D.wasBoosting=!1),cs(),Ue.setPaused(!1),Ue.start(),Ue.setIntensity(0),Ue.bust(),Q["bust-case"].textContent="CASE #"+String(Math.floor(1e3+Math.random()*8999)),Q["bust-quote"].textContent="\u201C"+af[Math.floor(Math.random()*af.length)]+"\u201D",Q["bust-bike"].textContent=D.spec.name,Q["bust-bail"].textContent=e>0?"\u2212$"+xn(e):"$0 \u2014 lucky bird",Q["bust-streak"].textContent="Reset ("+(i>0?i+"\u2605 heat":"ice cold")+")",Q["bust-cash"].textContent="$"+xn(R.cash),Q["bust-overlay"].classList.remove("hidden"),wr.dataset.mode="busted",R.shake=0,R.hitStop=0,Bs(),Ir(!0),Cr(),ri(),setTimeout(()=>{try{Q["bust-continue-btn"].focus({preventScroll:!0})}catch{}},80)}function Sf(){if(R.mode==="busted"){Q["bust-overlay"].classList.add("hidden"),wr.dataset.mode="playing",R.mode="playing",gf("guava","sonny"),D.x=si.x,D.z=si.z,D.yaw=si.yaw,D.speed=5.8,D.boost=100,D.boosting=!1,D.wasBoosting=!1,D.lean=0,D.pitch=0,D.steerVisual=0,D.kickT=0,D.kickCooldown=.3,D.grabCooldown=.3,D.collideCooldown=.3,D.invuln=1.6,R.heat=0,R.peakHeat=0,R.evadeTimer=0,R.bust=0,R.washTimer=0,R.washShack=null,R.streak=0,R.streakTimer=0,R.anyCopLos=!1,R.nearestChaseDist=1/0,R.hitStop=0,R.shake=0;for(let i of yn){if(!i.rig)continue;let e=i.template;(Math.hypot(D.x-i.x,D.z-i.z)<32||i.state==="chase")&&(i.x=e.x,i.z=e.z,i.yaw=e.yaw,i.speed=e.cruise),i.state="patrol",i.los=!1}cs(),Rr=!0,pa=performance.now(),Ue.setPaused(!1),Ue.unlock(),Ue.start(),Ue.setIntensity(0),Ue.boost(!1),Ns(),ls(),Pr(),Bs(),Ir(!0),$h(!0),ai({kicker:"OUT ON BAIL",title:"BACK ON THE STREET",sub:"A shiny new Guava Cruiser and a clean slate. Your Vice List survived.",accent:"#ffd45c",icon:"\u2713",duration:4800}),Cr(),ri()}}function wf(i){R.washTimer=1.65,R.washTotal=1.65,R.washShack=i,D.speed=0,D.boosting=!1,D.boost=Math.min(100,D.boost+18),D.grabCooldown=.4,D.kickCooldown=.3,Ue.boost(!1),Ue.whoosh(),Q["wash-overlay"].classList.add("on"),Q["wash-title"].textContent="FRESH PAINT",Q["wash-sub"].textContent="Scrubbing the heat off your feathers at "+i.short+"\u2026",cs()}function L1(i){R.washTimer<=0||(R.washTimer-=i,R.washTimer<=0&&D1())}function D1(){let i=Math.min(R.cash,150);R.washTimer=0,R.washShack=null,Q["wash-overlay"].classList.remove("on"),i>0&&Us(-i),Ue.splash(),D.invuln=1,D.collideCooldown=.3,Jh("wash",{fee:i})}function N1(i){if(R.shackHint=null,R.nearShack=null,R.heat<=.04)return;let e=null,t=1/0;for(let n of yr){let s=Math.hypot(D.x-n.triggerX,D.z-n.triggerZ);s<t&&(t=s,e=n)}R.nearShack=e,e&&t<38&&(R.shackHint=e),e&&R.washTimer<=0&&t<=e.radius&&Math.abs(D.speed)<4.8&&wf(e)}function U1(i){if(R.mode!=="playing")return;let e=i;if(R.hitStop>0&&(R.hitStop-=i,e=i*.07),R.runTime+=i,R.streakTimer>0&&(R.streakTimer-=i,R.streakTimer<=0&&(R.streak=0)),E1(e),Mf(e),R1(e),Ef(e),I1(e),R.mode!=="playing"){Wh(i,!1);return}b1(e),L1(i),N1(i),C1(e),Wh(i,!1),R.shake*=Math.exp(-i*7.2),$h(!1)}var mv=new k(ot.sunDir.x,ot.sunDir.y,ot.sunDir.z).normalize();function Af(i,e){let n=window.innerWidth/Math.max(1,window.innerHeight)<.82,s=rt(Math.abs(D.speed)/36,0,1.25),r=D.boosting?1:0,a=(n?8.15:6.85)+s*(n?.8:.9)+r*(n?.3:.38),o=(n?3.05:3.95)+s*.25,c=(n?3.85:3.16)+s*.16,l=D.yaw,u=Math.cos(l),d=Math.sin(l),h=[{r:o,b:a},{r:o*.32,b:a*.92},{r:-o*.65,b:a*.86},{r:-o*1.15,b:a*.8},{r:0,b:a*.62}],f=null;for(let v=0;v<h.length;v++){let _=h[v],E=-_.r,A=-_.b,w=D.x+E*u+A*d,C=D.z-E*d+A*u;if(!pt.lineBlocked(D.x,D.z,w,C)){f={wx:w,wz:C,t:1};break}if(v===0){let P=.34;for(let W=8;W>=5;W--){let y=W/10,M=D.x+(w-D.x)*y,U=D.z+(C-D.z)*y;if(!pt.lineBlocked(D.x,D.z,M,U)){P=y;break}}f={wx:w,wz:C,t:P}}}f||(f={wx:D.x+1.1*d-3.5*u,wz:D.z-1.1*u-3.5*d,t:1});let g=f.t,x=g<.9?(.9-g)*1.7:0;i.set(D.x+(f.wx-D.x)*g,1.48+(c-1.48)*g+x,D.z+(f.wz-D.z)*g);let p=n?1.85:2.5,m=(n?7.3:8.35)+s*.65;e.set(D.x+p*u+m*d,1.4+(n?.24:0),D.z-p*d+m*u)}function Gh(){if(Rr=!0,Af(Is,Ls),wt){wt.position.copy(Is),wt.lookAt(Ls);let i=window.innerWidth/Math.max(1,window.innerHeight);wt.fov=i<.82?68:i<1.25?62:57,wt.aspect=i,wt.updateProjectionMatrix()}}function Wh(i){Af(Nh,Uh),Rr&&(Is.copy(Nh),Ls.copy(Uh),Rr=!1);let e=1-Math.exp(-i*7),t=1-Math.exp(-i*9.2);Is.lerp(Nh,e),Ls.lerp(Uh,t);let n=R.shake,s=Math.sin(R.rawTime*97+1)*n*.05,r=Math.cos(R.rawTime*83)*n*.055,a=Math.sin(R.rawTime*71)*n*.04;wt.position.set(Is.x+s,Math.max(.7,Is.y+r),Is.z+a),wt.lookAt(Ls.x+s*.35,Ls.y+r*.35,Ls.z);let o=window.innerWidth/Math.max(1,window.innerHeight),c=o<.82?68:o<1.25?62:57,l=rt(Math.abs(D.speed)/36,0,1.3),u=c+l*4+(D.boosting?5:0);wt.fov=qn(wt.fov,u,1-Math.exp(-i*4.2)),wt.updateProjectionMatrix(),Lt.position.set(D.x+58,82,D.z-26),Lt.target.position.set(D.x,0,D.z+6),Lt.target.updateMatrixWorld(),qo.position.set(D.x-30,25,D.z+18)}var gt={};function Bn(i,e,t){let n=typeof i=="string"?Q[i]:i;if(!n)return;let s=t||n.id;gt[s]!==e&&(n.textContent=e,gt[s]=e)}function Rf(){for(let i of Object.keys(gt))delete gt[i]}function B1(){for(let i of rs)i.el&&i.el.parentNode&&i.el.parentNode.removeChild(i.el);rs=[];for(let i of Tr)i.el&&i.el.parentNode&&i.el.parentNode.removeChild(i.el);Tr=[];for(let i of Ar.values())i.el&&i.el.parentNode&&i.el.parentNode.removeChild(i.el);for(Ar.clear(),Hh++;Q["toast-stack"].firstChild;)Q["toast-stack"].removeChild(Q["toast-stack"].firstChild);clearTimeout(R.bannerTimer),Q["big-banner"].className="big-banner hidden",Q["context-hint"].classList.add("hidden"),Q["wanted-panel"].classList.add("hidden"),Q["bust-meter"].classList.add("hidden"),Q["streak-chip"].classList.add("hidden"),Q["bust-overlay"].classList.add("hidden"),Q["pause-overlay"].classList.add("hidden"),Q["wash-overlay"].classList.remove("on"),Q["tutorial-strip"].classList.remove("fade"),Q["big-banner"].classList.contains("out")&&Q["big-banner"].classList.remove("out")}function Pr(){let i=Ko(R.rep);Bn(Q["rank-chip"],i.chip,"rank-chip"),Bn(Q["pause-rank"],i.name,"pause-rank")}function Ns(){let i=D.spec,e=ts[i.rarity];Q["bike-card"].className="bike-card rarity-"+i.rarity,Q["bike-rarity"].textContent=e.name,Q["bike-rarity"].style.color=e.css,Q["bike-rarity"].style.borderColor=e.css+"99",Q["bike-rarity"].style.background=e.css+"1c",Q["bike-name"].textContent=i.name,Q["bike-blurb"].textContent=i.blurb,Q["stat-speed-val"].textContent=String(Math.round(i.topSpeed*3.6)),Q["stat-accel-val"].textContent=i.accel.toFixed(1),Q["stat-grip-val"].textContent=i.handling.toFixed(2),Q["stat-speed-fill"].style.width=rt(i.topSpeed/40*100,12,100)+"%",Q["stat-accel-fill"].style.width=rt(i.accel/17*100,12,100)+"%",Q["stat-grip-fill"].style.width=rt(i.handling/1.25*100,22,100)+"%"}function ls(i=!1){let e=ua(),t=pf(),n=R.contractIndex,s=e.repeat?"BONUS "+String(R.legendRepeats+1).padStart(2,"0"):"0"+(n+1)+" / 04";Bn(Q["contract-num"],s,"contract-num"),Bn(Q["contract-reward"],"$"+xn(t),"contract-reward"),Bn(Q["contract-title"],e.title,"contract-title"),Bn(Q["contract-desc"],e.desc,"contract-desc"),Bn(Q["contract-hint"],e.hint,"contract-hint");let r=100;e.type==="evade"?r=rt(R.peakHeat/e.goalStars*100,0,100):r=0,gt.contractPct!==r&&(Q["contract-bar"].style.width=r+"%",gt.contractPct=r)}function Bs(){let i=vn();if(i<=0||R.heat<=.04){Q["wanted-panel"].classList.add("hidden"),Q["bust-meter"].classList.add("hidden");return}Q["wanted-panel"].classList.remove("hidden");let e="";for(let c=1;c<=5;c++)e+='<i class="'+(c<=i?"on":"")+'"></i>';gt.starsHtml!==e&&(Q["wanted-stars"].innerHTML=e,gt.starsHtml=e);let t=ff(i),n=R.evadeTimer>.001&&!R.anyCopLos,s=n||!R.anyCopLos&&R.washTimer<=0;Q["wanted-panel"].classList.toggle("evading",s);let r,a;R.washTimer>0?(r="FRESH PAINT IN PROGRESS",a=Math.max(0,R.washTimer).toFixed(1)+"s"):n?(r="LOSING THEM \u2014 STAY HIDDEN",a=Math.max(0,t-R.evadeTimer).toFixed(1)+"s"):R.anyCopLos?(r="SEEN \u2014 BREAK LINE OF SIGHT",a=isFinite(R.nearestChaseDist)?Math.round(R.nearestChaseDist)+"m":""):(r="SHAKE THE PATROL",a=""),Bn(Q["wanted-status"],r,"wanted-status"),Bn(Q["wanted-timer"],a,"wanted-timer");let o=rt(R.heat/5*100,0,100).toFixed(1)+"%";if(gt.heatPct!==o&&(Q["heat-fill"].style.width=o,gt.heatPct=o),R.bust>.8){Q["bust-meter"].classList.remove("hidden");let c=rt(R.bust,0,100);gt.bustPct!==c&&(Q["bust-fill"].style.width=c+"%",Q["bust-pct"].textContent=Math.round(c)+"%",gt.bustPct=c)}else Q["bust-meter"].classList.add("hidden")}function Ir(i=!1){i&&Rf();let e=xn(R.cash);if(gt.cash!==e){let a=gt.cash;if(Q["cash-value"].textContent=e,gt.cash=e,a!==void 0&&R.cash>Number(String(a).replace(/,/g,""))){let o=Q["cash-value"].closest(".cash-box");o&&(o.classList.remove("bump"),o.offsetWidth,o.classList.add("bump"))}}Pr(),Ns();let t=Math.round(Math.abs(D.speed)*3.6);if(gt.kmh!==t){Q["speed-value"].textContent=String(t),gt.kmh=t;let a=(320.44*(1-rt(t/150,0,1))).toFixed(1);Q["speed-ring"].style.strokeDashoffset=a}Q["speed-ring"].style.stroke=D.boosting?"#4ce3d5":t>125?"#ff8b6b":"#ffd45c";let n=rt(D.boost,0,100).toFixed(1)+"%";gt.boost!==n&&(Q["boost-fill"].style.width=n,gt.boost=n),Q.speedo.querySelector(".speedo-main").classList.toggle("boosting",D.boosting),Q.speedo.querySelector(".boost-box").classList.toggle("active",D.boosting);let s=R.streak>=2&&R.streakTimer>0,r=(s&&!R.tutorialHidden,s);if(gt.streakShow!==r&&(Q["streak-chip"].classList.toggle("hidden",!r),gt.streakShow=r),s&&Bn(Q["streak-mult"],"\xD7"+(1+Math.min(R.streak-1,4)*.25).toFixed(2),"streak-mult"),Bs(),R.mode==="playing"){let o=rt((Math.abs(D.speed)/D.spec.topSpeed-.82)*.42+(D.boosting?.54:0),0,.8).toFixed(2);gt.speedLines!==o&&(Q["speed-lines"].style.opacity=o,gt.speedLines=o);let l=(vn()>0&&(R.anyCopLos||R.nearestChaseDist<70)?rt(.26+R.bust/100*.45,0,.7):0).toFixed(2);gt.siren!==l&&(Q["siren-vignette"].style.opacity=l,gt.siren=l)}}function $h(i){if(!R.tutorialHidden){if(i){Q["tutorial-strip"].classList.remove("fade");return}(R.runTime>34||R.stolen>0||R.kicks>0||R.heat>.1)&&(R.tutorialHidden=!0,Q["tutorial-strip"].classList.add("fade"))}}function k1(i){let e=Ar.get(i);if(!e){let t=document.createElement("div");t.className="world-label";let n=document.createElement("div");n.className="npc-tag";let s=document.createElement("div");s.className="tag-pin",t.appendChild(n),t.appendChild(s),Q["world-labels"].appendChild(t),e={el:t,tag:n,pin:s,content:"",classes:"",rarity:"",token:0},Ar.set(i,e)}return e}function Er(i,e,t,n,s,r){let a=k1(i);if(a.token=r,!s){a.el.style.display!=="none"&&(a.el.style.display="none");return}a.content!==e&&(a.tag.innerHTML=e,a.content=e),a.classes!==t&&(a.tag.className=t,a.classes=t),a.rarity!==n&&(a.tag.style.setProperty("--rarity",n),a.pin.style.borderTopColor=n,a.rarity=n),a.el.style.display==="none"&&(a.el.style.display="flex"),a.el.style.transform="translate("+Math.round(s.x)+"px,"+Math.round(s.y)+"px) translate(-50%,-100%)"}function Bh(i,e,t,n){let s=new k(i,e,t).project(wt);if(s.z>1||s.z<-1)return null;let r=s.x,a=s.y;if(n){let o=window.innerWidth<=720;r=rt(r,o?-.58:-.86,o?.58:.86),a=rt(a,-.62,.78)}else if(r<-1.07||r>1.07||a<-1.07||a>1.08)return null;return{x:(r*.5+.5)*window.innerWidth,y:(-a*.5+.5)*window.innerHeight}}function Wo(i,e,t,n,s){let r=Q["context-hint"];if(gt.ctxShow!==i&&(r.classList.toggle("hidden",!i),gt.ctxShow=i),!i)return;Bn(Q["context-key"],e,"context-key"),Bn(Q["context-text"],t,"context-text"),Bn(Q["context-sub"],n||"","context-sub");let a="context-hint "+(s||"");gt.ctxClass!==a&&(r.className=a+(i?"":" hidden"),gt.ctxClass=a)}function O1(i){if(R.mode==="playing"){let e=ec(),t=document.body.classList.contains("touch-on"),n=e.grab,s=e.kick;if(n){let u=n.kind==="loose";Wo(!0,"E",u?"HOP ON \u2014 EMPTY BIKE":"GRAB BIKE",n.spec.name,u?"aqua":"")}else if(s)Wo(!0,"SHIFT",s.kind==="cop"?"KICK BAY PATROL":"KICK RIDER",s.name,"danger");else if(R.shackHint&&R.washTimer<=0&&vn()>0){let u=Math.round(Math.hypot(D.x-R.shackHint.triggerX,D.z-R.shackHint.triggerZ));Wo(!0,"WASH","SPRAY & PRAY \u2014 ROLL IN SLOW",u+"m \xB7 under 17 km/h","aqua")}else Wo(!1,"","","","");Q["btn-grab"].classList.toggle("ready",!!n);let r=document.querySelector('#touch-controls [data-action="kick"]');r&&r.classList.toggle("ready",!!s),Hh++;let a=Hh,o=new Map,c=(u,d)=>{let h=o.get(u);return h||(h={npc:null,loose:null,shack:null,grab:!1,kick:!1,donTarget:!1,cop:!1},o.set(u,h)),d&&Object.assign(h,d),h};e.nearest&&e.nearest.dist<62&&c("r-"+e.nearest.npc.id,{npc:e.nearest.npc}),n&&n.kind==="rider"&&c("r-"+n.npc.id,{npc:n.npc,grab:!0}),s&&s.kind==="rider"&&c("r-"+s.npc.id,{npc:s.npc,kick:!0}),s&&s.kind==="cop"&&c("c-"+s.npc.id,{npc:s.npc,kick:!0,cop:!0}),n&&n.kind==="loose"&&c("l-"+n.loose.seed,{loose:n.loose,grab:!0});for(let u of nn)u.source!=="kick"||u.age>40||Math.hypot(u.x-D.x,u.z-D.z)<34&&c("l-"+u.seed,{loose:u});let l=null;if(R.contractIndex===3&&(l=_n.find(u=>u.isDon&&u.rig)),l&&c("r-"+l.id,{npc:l,donTarget:!0}),vn()>0&&R.washTimer<=0)for(let u of yr)(Math.hypot(D.x-u.triggerX,D.z-u.triggerZ)<105||u===R.nearShack)&&c("s-"+u.id,{shack:u});for(let[u,d]of o)if(d.npc){let h=d.npc,f=Math.hypot(h.x-D.x,h.z-D.z),g=Ui(pt.surfaceAt(h.x,h.z)),x=d.donTarget,p=Bh(h.x,g+(d.cop?3.2:3.28)+(d.donTarget?.15:0),h.z,x);if(!p){Er(u,"","","",null,a);continue}let m=d.cop?"#ff9aa5":ts[h.spec.rarity].css,_='<div class="tag-top"><span>'+(d.donTarget?"BIG ONE":d.cop?"BAY PATROL":ts[h.spec.rarity].name)+"</span><span>"+Math.round(f)+"m</span></div><b>"+Go(h.spec.name)+"</b><em>"+Go(h.name)+"</em>";d.grab&&d.kick?_+='<div class="tag-prompt"><kbd>E</kbd> GRAB \xB7 <kbd>SHIFT</kbd> KICK</div>':d.grab?_+='<div class="tag-prompt"><kbd>E</kbd> GRAB</div>':d.kick&&(_+='<div class="tag-prompt"><kbd>SHIFT</kbd> KICK</div>');let E="npc-tag"+(d.grab||d.kick?" in-range":"")+(d.donTarget?" don":"")+(d.cop?" alert":"");Er(u,_,E,m,p,a)}else if(d.loose){let h=d.loose,f=Math.hypot(h.x-D.x,h.z-D.z),g=Bh(h.x,Ui(pt.surfaceAt(h.x,h.z))+2.15,h.z,!1);if(!g){Er(u,"","","",null,a);continue}let x='<div class="tag-top"><span>EMPTY BIKE</span><span>'+Math.round(f)+"m</span></div><b>"+Go(h.spec.name)+"</b><em>"+(h.fromCop?"Bay Patrol issue":"Still rolling. Hop on.")+"</em>";d.grab&&(x+='<div class="tag-prompt"><kbd>E</kbd> GRAB IT</div>'),Er(u,x,"npc-tag loose"+(d.grab?" in-range":""),ts[h.spec.rarity].css,g,a)}else if(d.shack){let h=d.shack,f=Math.hypot(D.x-h.triggerX,D.z-h.triggerZ),g=Bh(h.maxX+.8,6.75,h.triggerZ,!0);if(!g){Er(u,"","","",null,a);continue}let x='<div class="tag-top"><span>SPRAY &amp; PRAY</span><span>'+Math.round(f)+"m</span></div><b>"+Go(h.short)+"</b><em>"+(f<=h.radius?"SLOW DOWN IN THE BAY":"FRESH PAINT \xB7 LOST HEAT")+"</em>";Er(u,x,"npc-tag shack-tag","#5be5d7",g,a)}for(let u of Ar.values())u.token!==a&&u.el.style.display!=="none"&&(u.el.style.display="none")}else for(let e of Ar.values())e.el.style.display!=="none"&&(e.el.style.display="none");for(let e=rs.length-1;e>=0;e--){let t=rs[e];if(t.life-=i,t.life<=0){t.el.remove(),rs.splice(e,1);continue}let n=t.anchor,s=n.isObject3D?n.position.x:n.x,r=n.isObject3D?n.position.y+1.65:n.y,a=n.isObject3D?n.position.z:n.z,o=jd(s,r+(1-t.life/t.maxLife)*.25,a);o.visible&&o.z<1?(t.el.style.display="",t.el.style.transform="translate("+Math.round(o.x)+"px,"+Math.round(o.y)+"px) translate(-50%,-100%)"):t.el.style.display="none"}for(let e=Tr.length-1;e>=0;e--){let t=Tr[e];if(t.life-=i,t.life<=0){t.el.remove(),Tr.splice(e,1);continue}let n=1-t.life/t.maxLife,s=jd(t.pos.x,t.pos.y+n*2.1,t.pos.z);s.visible&&s.z<1?(t.el.style.display="",t.el.style.transform="translate("+Math.round(s.x)+"px,"+Math.round(s.y)+"px) translate(-50%,-50%)"):t.el.style.display="none"}}var H1=Q.minimap,Wt=H1.getContext("2d"),Xo=document.querySelector(".map-north");function la(i,e){let t=i-D.x,n=e-D.z,s=Math.cos(D.yaw),r=Math.sin(D.yaw),a=1.28;return{x:180+(-s*t+r*n)*a,y:180+(-r*t-s*n)*a}}function Cf(i,e){return i>=22&&i<=ot.pier.x1&&Math.abs(e-ot.pier.z)<=ot.pier.half+1?"PIER 9":i>18.7?"MARIGOLD BEACH":i<-14.2?i>=-80&&i<=-48&&e>=248&&e<=402?"FLAMINGO PARK":i>-38&&i<-17&&e>=430&&e<=558?"CASA PESCADO":e>580?"UPTOWN":e>400?"MIDTOWN":i<-92?"THE BACKSTREETS":"CORAL COURT":"OCEAN DRIVE"}function Pf(){let i=Cf(D.x,D.z);if(i!==R.lastDistrict){if(R.lastDistrict=i,Q["district-name"].textContent=i,!gt.district)gt.district=!0;else if(R.mode==="playing"){let e=Q["district-chip"];e.style.transform="scale(1.05)",setTimeout(()=>{e.style.transform=""},180)}}}function kh(i,e,t,n){let s=la(i,e),r=s.x-180,a=s.y-180,o=Math.hypot(r,a);if(o<150)return;r/=o,a/=o;let c=180+r*148,l=180+a*148;Wt.save(),Wt.translate(c,l),Wt.rotate(Math.atan2(a,r)),Wt.fillStyle=t,Wt.strokeStyle="#10253a",Wt.lineWidth=4,Wt.beginPath(),Wt.moveTo(12,0),Wt.lineTo(-8,-8),Wt.lineTo(-4,0),Wt.lineTo(-8,8),Wt.closePath(),Wt.fill(),Wt.stroke(),Wt.restore(),n&&(Wt.fillStyle="#10253a",Wt.font="900 10px Arial",Wt.textAlign="center",Wt.textBaseline="middle")}function If(){let i=Wt,e=360,t=180,n=167,s=1.28;i.setTransform(1,0,0,1,0,0),i.clearRect(0,0,e,e),i.save(),i.beginPath(),i.arc(t,t,n,0,$t),i.clip(),i.fillStyle="#1a8099",i.fillRect(0,0,e,e);let r=Math.cos(D.yaw),a=Math.sin(D.yaw),o=-r*s,c=-a*s,l=a*s,u=-r*s;i.save(),i.transform(o,c,l,u,t-(o*D.x+l*D.z),t-(c*D.x+u*D.z)),i.fillStyle="#9b8d82",i.fillRect(-178,-180,234,1060),i.fillStyle="#efd6a7",i.fillRect(18.7,-180,32.8,1040),i.fillStyle="#f4ddbd",i.fillRect(14.2,-180,4.5,1040),i.fillStyle="#197f9c",i.fillRect(51.5,-180,420,1040),i.fillStyle="#5ec77b",i.fillRect(-80,248,32,154),i.fillStyle="#405a72",i.fillRect(-170,-180,155.8,1010);for(let h of ot.crossZ)i.fillRect(-170,h-6.2,155.8,12.4);for(let h of ot.innerX)i.fillRect(h-5.2,-180,10.4,1010);i.fillRect(-14.25,-180,28.5,1010),i.fillStyle="#bd5f6b",i.fillRect(10.45,-180,2.45,1010),i.fillStyle="#b68c5e",i.fillRect(22,ot.pier.z-ot.pier.half,164,ot.pier.half*2),i.strokeStyle="rgba(255,242,214,.3)",i.lineWidth=.5,i.strokeRect(22,ot.pier.z-ot.pier.half,164,ot.pier.half*2),i.strokeStyle="rgba(255,211,96,.86)",i.lineWidth=.55,i.beginPath(),i.moveTo(-.45,-150),i.lineTo(-.45,800),i.moveTo(.45,-150),i.lineTo(.45,800),i.stroke(),i.strokeStyle="rgba(240,230,211,.38)",i.lineWidth=.35;for(let h of[-7,7])i.setLineDash([3.5,4.2]),i.beginPath(),i.moveTo(h,-150),i.lineTo(h,800),i.stroke();i.setLineDash([]),i.fillStyle="rgba(30,42,62,.68)",i.strokeStyle="rgba(255,242,218,.16)",i.lineWidth=.35;for(let h of pt.colliders)h.h>=10&&(i.fillRect(h.minX,h.minZ,h.maxX-h.minX,h.maxZ-h.minZ),i.strokeRect(h.minX,h.minZ,h.maxX-h.minX,h.maxZ-h.minZ));i.fillStyle="rgba(241,222,194,.72)",i.fillRect(-80,323.9,32,2.2),i.fillRect(-65,248,2,154),i.fillStyle="#ff7fa0",i.beginPath(),i.arc(-64,325,2.6,0,$t),i.fill(),i.restore();let d=vn();for(let h of yr){let f=la(h.triggerX,h.triggerZ),g=Math.hypot(f.x-t,f.y-t),x=Math.hypot(D.x-h.triggerX,D.z-h.triggerZ)<75;if(g<n-8){if(d>0){let p=8.5+Math.sin(R.rawTime*5)*2.3;i.beginPath(),i.arc(f.x,f.y,p+3,0,$t),i.strokeStyle="rgba(88,236,223,.65)",i.lineWidth=2.5,i.stroke()}i.beginPath(),i.arc(f.x,f.y,9,0,$t),i.fillStyle=d>0?"#ffd45c":"rgba(255,212,92,.7)",i.fill(),i.strokeStyle="#12283e",i.lineWidth=2.5,i.stroke(),i.fillStyle="#142a40",i.font="900 11px Arial Black, Arial",i.textAlign="center",i.textBaseline="middle",i.fillText("S",f.x,f.y+.5)}else(d>0&&x||d>0&&h===R.nearShack)&&kh(h.triggerX,h.triggerZ,"#48e4d6","S")}for(let h of nn){if(h.source!=="kick")continue;let f=la(h.x,h.z);Math.hypot(f.x-t,f.y-t)>n-10||(i.save(),i.translate(f.x,f.y),i.rotate(Math.PI/4),i.fillStyle="#fff2d8",i.strokeStyle="#1a354b",i.lineWidth=2.5,i.fillRect(-5,-5,10,10),i.strokeRect(-5,-5,10,10),i.restore())}for(let h of yn){if(!h.rig||h.state==="down")continue;let f=la(h.x,h.z);if(Math.hypot(f.x-t,f.y-t)>n-10)continue;let g=Math.sin(R.rawTime*16)>0;i.beginPath(),i.arc(f.x,f.y,7,0,$t),i.fillStyle=g?"#ff4c70":"#399bff",i.fill(),i.strokeStyle="#fff5df",i.lineWidth=2.2,i.stroke(),h.state==="chase"&&(i.beginPath(),i.arc(f.x,f.y,11,0,$t),i.strokeStyle=g?"rgba(255,76,112,.55)":"rgba(57,155,255,.55)",i.lineWidth=2,i.stroke())}for(let h of _n){if(!h.rig)continue;let f=la(h.x,h.z);if(Math.hypot(f.x-t,f.y-t)>n-10)continue;h.isDon&&R.contractIndex===3?(i.save(),i.translate(f.x,f.y),i.rotate(Math.PI/4),i.fillStyle="#ffd45a",i.strokeStyle="#12283e",i.lineWidth=3,i.fillRect(-7,-7,14,14),i.strokeRect(-7,-7,14,14),i.restore(),i.fillStyle="#12283e",i.font="900 9px Arial Black, Arial",i.textAlign="center",i.textBaseline="middle",i.fillText("D",f.x,f.y+.5)):(i.beginPath(),i.arc(f.x,f.y,h.spec.rarity>=3?7:h.spec.rarity>=2?6:5,0,$t),i.fillStyle=ts[h.spec.rarity].css,i.fill(),i.strokeStyle="#11263b",i.lineWidth=2.2,i.stroke())}if(R.contractIndex===3){let h=_n.find(f=>f.isDon);h&&kh(h.x,h.z,"#ffd45a","D")}i.save(),i.translate(t,t),i.beginPath(),i.arc(0,0,15,0,$t),i.fillStyle="rgba(255,106,142,.18)",i.fill(),i.beginPath(),i.moveTo(0,-13),i.lineTo(10,10),i.lineTo(0,5),i.lineTo(-10,10),i.closePath(),i.fillStyle="#ff6b8e",i.fill(),i.strokeStyle="#fff5df",i.lineWidth=3,i.lineJoin="round",i.stroke(),i.restore(),i.restore(),i.beginPath(),i.arc(t,t,n-2,0,$t),i.strokeStyle="rgba(7,22,39,.55)",i.lineWidth=5,i.stroke()}function F1(i){R.mapAccum+=i,R.districtAccum+=i,R.districtAccum>.18&&(R.districtAccum=0,Pf(),Lf()),R.mapAccum>.065&&(R.mapAccum=0,If())}function Lf(){if(!Xo)return;let i=Math.sin(D.yaw),e=Math.cos(D.yaw);Xo.style.left=50+39*i+"%",Xo.style.top=50-39*e+"%",Xo.style.transform="translate(-50%, -50%)"}function Jo(i=!1){R.mode="loading",wr.dataset.mode="loading",x1(),cs(),clearTimeout(R.bannerTimer),R.cash=0,R.rep=0,R.stolen=0,R.kicks=0,R.cleanGetaways=0,R.streak=0,R.streakTimer=0,R.contractIndex=0,R.legendRepeats=0,R.contractsDone=0,R.heat=0,R.peakHeat=0,R.evadeTimer=0,R.bust=0,R.washTimer=0,R.washTotal=0,R.washShack=null,R.anyCopLos=!1,R.nearestChaseDist=1/0,R.hitStop=0,R.shake=0,R.runBusts=0,R.runTime=0,R.time=0,R.tutorialHidden=!1,R.introToastShown=!1,R.mapAccum=0,R.districtAccum=0,R.grabCand=null,R.kickCand=null,R.nearestRider=null,R.shackHint=null,R.nearShack=null,R.lastDistrict="",R.lastHeatStars=0,R.lastIntensity=0,R.pendingClean=null,R.sparkleAccum=0,Rf(),Q["tutorial-strip"].classList.remove("fade"),Q["wash-overlay"].classList.remove("on"),Q["context-hint"].classList.add("hidden"),Ns(),m1("guava"),yn=[];for(let e of p1)g1(e);_n=[];for(let e of f1)xf(e);Vh(.016,!1,!1,0);for(let e of _n)Mf(1e-4);for(let e of yn)Ef(1e-4);R.mode="playing",wr.dataset.mode="playing",Ue.setPaused(!1),Ue.setIntensity(0),Ue.boost(!1),R.audioUnlocked&&Ue.restart(),Ns(),ls(!0),Pr(),Bs(),Ir(!0),$h(!0),Gh(),Lf(),Pf(),If(),pa=performance.now(),setTimeout(()=>{R.mode==="playing"&&R.stolen===0&&R.contractIndex===0&&ai({kicker:"MARIGOLD SHORES \xB7 6:42 PM",title:"THE SUNNY SIDE OF STOLEN",sub:Zo?"Mildred Beakley is just ahead. Ride up beside her and tap GRAB.":"Mildred Beakley is just ahead on a Seafoam Step-Thru. Pull alongside and press E.",accent:"#ffd45c",icon:"\u2600",duration:5800})},i?650:420),ri()}var pa=performance.now();function ma(){Q["music-toggle"].setAttribute("aria-checked",ft.musicOn?"true":"false"),Q["sfx-toggle"].setAttribute("aria-checked",ft.sfxOn?"true":"false"),Q["music-vol"].value=String(ft.musicVol),Q["sfx-vol"].value=String(ft.sfxVol),Q["music-vol-val"].textContent=ft.musicVol+"%",Q["sfx-vol-val"].textContent=ft.sfxVol+"%",Q["touch-select"].value=ft.touchMode,Q["quality-select"].value=ft.quality,Q["music-btn"].classList.toggle("muted",!ft.musicOn),Qh()}function Qh(){let i=ft.touchMode==="on"||ft.touchMode==="auto"&&Zo;document.body.classList.toggle("touch-on",i)}function $o(){if(R.mode!=="playing")return;R.mode="paused",wr.dataset.mode="paused",cs(),D.wasBoosting&&(D.wasBoosting=!1,D.boosting=!1,Ue.boost(!1)),Ue.setPaused(!0),Q["pause-cash"].textContent="$"+xn(R.cash),Q["pause-ride"].textContent=D.spec.name,Q["pause-rank"].textContent=Ko(R.rep).name,Q["pause-best"].textContent="$"+xn(On.bestBankroll);let i=Cf(D.x,D.z);Q["pause-sub"].textContent=vn()>0?"Sonny Beaks is catching his breath in "+i+". The patrol is still looking, but the sun will wait.":"Sonny Beaks is taking five in "+i+". The patrol can wait.",Q["pause-clock"].textContent="6:42 PM",ma(),Q["pause-overlay"].classList.remove("hidden"),setTimeout(()=>{try{Q["resume-btn"].focus({preventScroll:!0})}catch{}},70)}function jh(){R.mode==="paused"&&(Q["pause-overlay"].classList.add("hidden"),R.mode="playing",wr.dataset.mode="playing",Ue.setPaused(!1),R.audioUnlocked&&(Ue.unlock(),Ue.start()),pa=performance.now(),cs(),document.activeElement&&document.activeElement.blur&&document.activeElement.blur())}function Df(){Xn(),ft.musicOn=!ft.musicOn,fa(),ma(),Ds(),Ue.uiClick(),ft.musicOn&&Ue.start()}function z1(){try{hf()}catch{}Ds()}function V1(){Q["music-btn"].addEventListener("click",()=>{Df(),Q["music-btn"].blur()}),Q["pause-btn"].addEventListener("click",()=>{Xn(),Ue.uiClick(),$o(),Q["pause-btn"].blur()}),Q["sound-nudge"].addEventListener("click",()=>{Xn(),Ue.uiClick(),Q["sound-nudge"].blur()}),Q["resume-btn"].addEventListener("click",()=>{Xn(),Ue.uiClick(),jh()}),Q["restart-btn"].addEventListener("click",()=>{Xn(),Ue.uiClick(),Q["pause-overlay"].classList.add("hidden"),Jo(!1),Ue.restart(),Ue.setPaused(!1),document.activeElement&&document.activeElement.blur&&document.activeElement.blur()}),Q["bust-continue-btn"].addEventListener("click",()=>{Xn(),Ue.uiClick(),Sf(),document.activeElement&&document.activeElement.blur&&document.activeElement.blur()}),Q["bust-restart-btn"].addEventListener("click",()=>{Xn(),Ue.uiClick(),Q["bust-overlay"].classList.add("hidden"),Jo(!1),Ue.restart(),Ue.setPaused(!1),document.activeElement&&document.activeElement.blur&&document.activeElement.blur()}),Q["music-toggle"].addEventListener("click",()=>{Xn(),ft.musicOn=!ft.musicOn,fa(),ma(),Ds(),Ue.uiClick()}),Q["sfx-toggle"].addEventListener("click",()=>{Xn(),ft.sfxOn=!ft.sfxOn,fa(),ma(),Ds(),Ue.uiClick()}),Q["music-vol"].addEventListener("input",i=>{ft.musicVol=rt(Number(i.target.value)||0,0,100),Q["music-vol-val"].textContent=ft.musicVol+"%",Ue.setMusicVolume(ft.musicVol/100),ri()}),Q["sfx-vol"].addEventListener("input",i=>{ft.sfxVol=rt(Number(i.target.value)||0,0,100),Q["sfx-vol-val"].textContent=ft.sfxVol+"%",Ue.setSfxVolume(ft.sfxVol/100),ri()}),Q["touch-select"].addEventListener("change",i=>{ft.touchMode=i.target.value,Qh(),Ds()}),Q["quality-select"].addEventListener("change",i=>{ft.quality=i.target.value,z1()}),Q["quality-select"].addEventListener("change",()=>{document.activeElement&&document.activeElement.blur&&document.activeElement.blur()}),document.addEventListener("pointerdown",Xn,{capture:!0,passive:!0}),document.querySelectorAll("#touch-controls [data-action]").forEach(i=>{let e=i.dataset.action;i.addEventListener("pointerdown",n=>{n.preventDefault(),n.stopPropagation(),Xn();try{i.setPointerCapture(n.pointerId)}catch{}if(e==="kick"||e==="grab"){e==="kick"?Kh():Zh(),i.classList.add("is-down"),setTimeout(()=>i.classList.remove("is-down"),140);return}Yo.set(n.pointerId,{action:e,btn:i}),Ni[e]=!0,i.classList.add("is-down")});let t=n=>{let s=Yo.get(n.pointerId);s&&(Ni[s.action]=!1,s.btn.classList.remove("is-down"),Yo.delete(n.pointerId))};i.addEventListener("pointerup",t),i.addEventListener("pointercancel",t),i.addEventListener("lostpointercapture",t),i.addEventListener("contextmenu",n=>n.preventDefault())}),window.addEventListener("keydown",G1),window.addEventListener("keyup",i=>{kn[i.code]=!1}),window.addEventListener("blur",()=>{cs()}),document.addEventListener("visibilitychange",()=>{document.hidden&&(R.mode==="playing"&&$o(),cs())}),window.addEventListener("resize",W1),window.addEventListener("beforeunload",Ds),Q.game.addEventListener("contextmenu",i=>i.preventDefault())}function of(i){return Array.from(i.querySelectorAll('button, select, input, [tabindex]:not([tabindex="-1"])')).filter(e=>!e.disabled&&!e.hidden&&e.offsetParent!==null)}function G1(i){Xn();let e=i.target&&i.target.tagName||"",t=e==="INPUT"||e==="SELECT"||e==="TEXTAREA";if(i.code==="Escape"||i.code==="KeyP"&&!t){if(R.mode==="playing"){i.preventDefault(),$o();return}if(R.mode==="paused"){i.preventDefault(),jh();return}}if(R.mode==="paused"){if(i.code==="Tab"){let s=of(Q["pause-overlay"]);if(!s.length)return;let r=s[0],a=s[s.length-1];i.shiftKey&&document.activeElement===r?(i.preventDefault(),a.focus()):!i.shiftKey&&document.activeElement===a&&(i.preventDefault(),r.focus())}return}if(R.mode==="busted"){if(i.code==="Tab"){let s=of(Q["bust-overlay"]);if(!s.length)return;let r=s[0],a=s[s.length-1];i.shiftKey&&document.activeElement===r?(i.preventDefault(),a.focus()):!i.shiftKey&&document.activeElement===a&&(i.preventDefault(),r.focus())}return}if(R.mode!=="playing"||t)return;if(i.code==="KeyM"){i.repeat||Df();return}i.code==="Tab"||(["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space","ShiftLeft","ShiftRight","KeyK","KeyE"].indexOf(i.code)>=0&&i.preventDefault(),i.repeat)||(kn[i.code]=!0,i.code==="KeyE"?Zh():i.code==="ShiftLeft"||i.code==="ShiftRight"||i.code==="KeyK"?Kh():i.code==="KeyB"&&(Ue.bell(),D.rider&&D.rider.squawk()))}function W1(){!tn||!wt||(tn.setSize(window.innerWidth,window.innerHeight,!1),wt.aspect=window.innerWidth/Math.max(1,window.innerHeight),wt.updateProjectionMatrix(),Qh(),ga()||(Q["toast-stack"].style.top=""))}var Xh=0;function Nf(i){if(requestAnimationFrame(Nf),!tn||!pt)return;let e=Math.min(.05,Math.max(5e-4,(i-pa)/1e3));if(pa=i,R.rawTime+=e,R.worldTime+=e,R.mode==="playing"?U1(e):R.mode==="busted"&&(R.shake*=Math.exp(-e*5),Wh(e),Ue.update({speed:0,maxSpeed:1,boosting:!1,surface:"road",wanted:0,sirenDistance:9999})),pt.update(R.worldTime,e,wt),h1(e),u1(e),R.mode!=="paused"&&R.mode!=="loading"&&(O1(e),F1(e),R.mode==="playing")){Ir(!1);let t=vn();Ue.update({speed:Math.abs(D.speed),maxSpeed:D.spec.topSpeed*(D.boosting?1.24:1),boosting:D.boosting,surface:pt.surfaceAt(D.x,D.z),wanted:t,sirenDistance:t>0&&isFinite(R.nearestChaseDist)?R.nearestChaseDist:9999});let n=t<=0?0:t<=2?1:2;n!==R.lastIntensity&&(R.lastIntensity=n,Ue.setIntensity(n))}tn.render(Dt,wt),Xh++,Xh===2&&Q.loading&&!Q.loading.classList.contains("leaving")&&(Q.loading.classList.add("leaving"),setTimeout(()=>Q.loading.classList.add("hidden"),650))}function X1(){r1()&&(l1(),fa(),ma(),V1(),Jo(!0),window.__PELICAN__={game:R,player:D,world:pt,camera:wt,scene:Dt,renderer:tn,get riders(){return _n},get cops(){return yn},get looseBikes(){return nn},get ragdolls(){return as},actions:{grab:Zh,kick:Kh,startRun:Jo,pause:$o,resume:jh,continueAfterBust:Sf,triggerBust:bf,cleanGetaway:Jh,addHeat:tc,completeContract:Tf,startWash:wf},debug:{teleport(i,e,t=0,n=8){D.x=i,D.z=e,D.yaw=t,D.speed=n,D.lean=0,D.steerVisual=0,Rr=!0,Gh(),D.rig&&(D.rig.root.position.set(i,Ui(pt.surfaceAt(i,e)),e),D.rig.root.rotation.y=t)},setHeat(i){R.heat=i,R.peakHeat=Math.max(R.peakHeat,i),Bs(),ls()},collect:ec,nearestDon(){return _n.find(i=>i.isDon)||null},info(){return{mode:R.mode,cash:R.cash,heat:R.heat,stars:vn(),contractIndex:R.contractIndex,riders:_n.length,cops:yn.length,loose:nn.length,fpsFrames:Xh}}}},Gh(),pt.update(R.worldTime,.016,wt),tn.render(Dt,wt),requestAnimationFrame(Nf))}try{X1()}catch(i){try{console.error(i)}catch{}lf("Something went sideways while building Marigold Shores: "+String(i&&i.message?i.message:i))}})();
