var zd=Object.defineProperty;var lh=(n,t)=>{for(var e in t)zd(n,e,{get:t[e],enumerable:!0})};var rn={highlights:[["8","","stepper motors"],["16","","step and direction lines"]],specs:{Size:"85 \xD7 100 mm",Layers:"4",Drivers:"StepStick modules","Driver settings":"SPI or UART",MCU:"STM32F411"},guide:[{title:"Card connector",text:"Plugs into the backplane. Brings in power, 16 signal lines, and a serial link to the microcontroller.",sheets:["FPGA Connector"],main:["J1"]},{title:"Microcontroller",text:"Sets up the motor drivers, and watches supply voltage and current.",sheets:["MCU"],main:["U1"]},{title:"Driver sockets",text:"Each motor has a socket for a StepStick driver module, so a driver can be swapped by hand.",sheets:["STEPSTICK*"],main:["J12","J13"]},{title:"Driver settings",text:"Shift registers switch each driver on and pick which one the microcontroller talks to. A jumper per driver chooses SPI or UART.",sheets:["StepSticks"],main:["U87","U19","JP1"],parts:["U87","U88","U89","U90","U19","U20","U21","U22","JP1","JP2","JP3","JP4","JP5","JP6","JP7","JP8"]},{title:"Motor supply",text:"The motors have their own supply input with surge protection. Two sensors measure the total current and any current leaking through the ground.",sheets:["StepSticks"],main:["J11","U17","U24"],parts:["J11","U17","U23","U24","C26","C27","C28","C29","C30","C31","C32","C33"]}],repo:"https://github.com/J-Mosco/stepper-card-hardware-dev",view:"https://j-mosco.github.io/stepper-card-hardware-dev/",name:"Stepper card",what:"Plug-in card that holds 8 stepper motor drivers for the open source robot controller.",draft:"Draft. The clear schematic faults are fixed, and some points still need a decision. Only the shared card section is placed; the driver sockets and connectors are not. Do not order this board.",prices_checked:"2026-12-30",has:{"gerbers.zip":!1,assembly:!1,"3d-model.step":!1,"schematic.pdf":!0},license:!0};var Qn=[{refs:["C26","C27","C28","C29","C30","C31","C32","C33"],value:"100uf",qty:8,mpn:"63SEV100M10X10.5",lcsc:"C88801",price:.2681},{refs:["X1"],value:"25Mhz",qty:1,mpn:"SX3V25.000B20100F30TNN",lcsc:"C5179998",price:1.5211},{refs:["C17","C19","C20","C21","C22","C23","C24","C25","C37"],value:"4.7uf",qty:9,mpn:"FCC1206B475M101HT",lcsc:"C56463228",price:.0926},{refs:["J1"],value:"Conn_02x25_Odd_Even",qty:1,mpn:"X4621WR-2x25I-C40D28",lcsc:"C2883281",price:.7435},{refs:["U23","U24"],value:"INA181",qty:2,mpn:"INA181A2IDBVR",lcsc:"C2058784",price:.3707},{refs:["U19","U20","U21","U22"],value:"74LVC125",qty:4,mpn:"74LVC125APW",lcsc:"C54411083",price:.1529},{refs:["U87","U88","U89","U90"],value:"74HC595",qty:4,mpn:"74HC595BQ,115",lcsc:"C730243",price:.1485},{refs:["D1"],value:"22-23C",qty:1,mpn:"22-23C/R6GHBHW-C01/2C",lcsc:"C181865",price:.1571},{refs:["C11","C12"],value:"22uf",qty:2,mpn:"CL31A226KAHNNNE",lcsc:"C12891",price:.062},{refs:["J20"],value:"LED FRONT PANEL",qty:1,mpn:"HC-1.25-4PLT",lcsc:"C2845390",price:.0918},{refs:["U7","U8"],value:"74LVC1G126",qty:2,mpn:"74LVC1G126CT05ARCQ",lcsc:"C48391411",price:.04},{refs:["C10","C15","C16","C18","C34","C35","C104","C105","C106","C107","C108","C109","C110","C111","C112"],value:".1uf",qty:15,mpn:"CC0402KRX5R9BB104",lcsc:"C105882",price:.0043},{refs:["U6"],value:"D1213A-04S-7",qty:1,mpn:"D1213A-04S-7-ES",lcsc:"C41409235",price:.0478},{refs:["RN1","RN2","RN3","RN4","RN5","RN6","RN7","RN8"],value:"10k",qty:8,mpn:"4D02WGJ0103TCE",lcsc:"C25725",price:.0058},{refs:["D3","D4","D5"],value:"BAT54SLT1G",qty:3,mpn:"LBAT54SLT1G",lcsc:"C12765",price:.0127},{refs:["C14"],value:"2.2uf",qty:1,mpn:"CL10A225KA8NNNC",lcsc:"C57895",price:.0121},{refs:["R27","R28","R29","R30","R31","R32","R33","R34"],value:"3.3k",qty:8,mpn:"RC0402FR-073K3L",lcsc:"C137992",price:.001},{refs:["R36","R37","R38","R39","R40","R41","R42","R43"],value:"4.7k",qty:8,mpn:"RC0402FR-074K7L",lcsc:"C105871",price:.001},{refs:["R1","R2","R8","R10"],value:"1k",qty:4,mpn:"RC0402FR-071KL",lcsc:"C106235",price:.0011},{refs:["R7","R22","R35"],value:"10k",qty:3,mpn:"RC0402FR-0710KL",lcsc:"C60490",price:9e-4},{refs:["R21"],value:"100k",qty:1,mpn:"RC0402FR-07100KL",lcsc:"C60491",price:.0015},{refs:["C1","C3"],value:"4.7uf",qty:2,mpn:"",lcsc:"",price:null},{refs:["C2","C4","C5","C6","C7","C8","C9","C36"],value:".1uf",qty:8,mpn:"",lcsc:"",price:null},{refs:["R3","R4","R5","R9","R11","R12","R13","R14","R15","R16","R25","R26"],value:"10k",qty:12,mpn:"",lcsc:"",price:null},{refs:["R6","R23","R24"],value:"1k",qty:3,mpn:"",lcsc:"",price:null},{refs:["U1"],value:"STM32F411RETx",qty:1,mpn:"",lcsc:"",price:null},{refs:["D2"],value:"D_Schottky",qty:1,mpn:"",lcsc:"",price:null},{refs:["J3"],value:"M1",qty:1,mpn:"",lcsc:"",price:null},{refs:["J4"],value:"M2",qty:1,mpn:"",lcsc:"",price:null},{refs:["J5"],value:"M3",qty:1,mpn:"",lcsc:"",price:null},{refs:["J6"],value:"M4",qty:1,mpn:"",lcsc:"",price:null},{refs:["J7"],value:"M5",qty:1,mpn:"",lcsc:"",price:null},{refs:["J8"],value:"M6",qty:1,mpn:"",lcsc:"",price:null},{refs:["J9"],value:"M7",qty:1,mpn:"",lcsc:"",price:null},{refs:["J10"],value:"M8",qty:1,mpn:"",lcsc:"",price:null},{refs:["J11"],value:"VBUS",qty:1,mpn:"",lcsc:"",price:null},{refs:["R17","R18","R19","R20"],value:"10m",qty:4,mpn:"",lcsc:"",price:null},{refs:["U17"],value:"TVS3300DRV",qty:1,mpn:"",lcsc:"",price:null},{refs:["J12","J13","J14","J15","J16","J17","J18","J19","J21","J22","J23","J24","J25","J26","J27","J28"],value:"Conn_01x08_Socket",qty:16,mpn:"",lcsc:"",price:null}];var un=null;var cn={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Rn={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Wd=0,hh=1,qd=2;var Su=1,Xd=2,Hn=3,hi=0,Ge=1,Vn=2,ci=0,ys=1,uh=2,dh=3,fh=4,ml=5,Ii=100,jd=101,Kd=102,Yd=103,$d=104,Jd=200,gl=201,Zd=202,Qd=203,Ko=204,or=205,tf=206,ef=207,nf=208,sf=209,rf=210,af=211,of=212,cf=213,lf=214,Yo=0,$o=1,Jo=2,Ts=3,Zo=4,Qo=5,tc=6,ec=7,wu=0,hf=1,uf=2,li=0,df=1,ff=2,pf=3,mf=4,gf=5,bf=6,xf=7;var Eu=300,As=301,Rs=302,nc=303,ic=304,Ha=306,sc=1e3,Di=1001,rc=1002,We=1003,_f=1004;var Cr=1005;var $e=1006,mo=1007;var Ui=1008;var Xn=1009,Tu=1010,Au=1011,cr=1012,bl=1013,Fi=1014,pn=1015,Gi=1016,xl=1017,_l=1018,Cs=1020,Ru=35902,Cu=1021,Pu=1022,Qe=1023,Iu=1024,Lu=1025,Ms=1026,Ps=1027,Fs=1028,vl=1029,Du=1030,yl=1031;var Ml=1033,aa=33776,oa=33777,ca=33778,la=33779,ac=35840,oc=35841,cc=35842,lc=35843,hc=36196,uc=37492,dc=37496,fc=37808,pc=37809,mc=37810,gc=37811,bc=37812,xc=37813,_c=37814,vc=37815,yc=37816,Mc=37817,Sc=37818,wc=37819,Ec=37820,Tc=37821,ha=36492,Ac=36494,Rc=36495,Uu=36283,Cc=36284,Pc=36285,Ic=36286;var ua=2300,Lc=2301,go=2302,ph=2400,mh=2401,gh=2402;var vf=3200,yf=3201;var Mf=0,Sf=1,ai="",fn="srgb",pi="srgb-linear",Va="linear",me="srgb";var is=7680,Fu=7681;var Nu=514;var ku=517;var bh=519,wf=512,Ef=513,Tf=514,Ou=515,Af=516,Rf=517,Cf=518,Pf=519,xh=35044;var _h="300 es",Wn=2e3,da=2001,jn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},He=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],vh=1234567,Ss=Math.PI/180,lr=180/Math.PI;function Wi(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(He[n&255]+He[n>>8&255]+He[n>>16&255]+He[n>>24&255]+"-"+He[t&255]+He[t>>8&255]+"-"+He[t>>16&15|64]+He[t>>24&255]+"-"+He[e&63|128]+He[e>>8&255]+"-"+He[e>>16&255]+He[e>>24&255]+He[i&255]+He[i>>8&255]+He[i>>16&255]+He[i>>24&255]).toLowerCase()}function Ie(n,t,e){return Math.max(t,Math.min(e,n))}function Sl(n,t){return(n%t+t)%t}function If(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Lf(n,t,e){return n!==t?(e-n)/(t-n):0}function ir(n,t,e){return(1-e)*n+e*t}function Df(n,t,e,i){return ir(n,t,1-Math.exp(-e*i))}function Uf(n,t=1){return t-Math.abs(Sl(n,t*2)-t)}function Ff(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Nf(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function kf(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Of(n,t){return n+Math.random()*(t-n)}function Bf(n){return n*(.5-Math.random())}function zf(n){n!==void 0&&(vh=n);let t=vh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Hf(n){return n*Ss}function Vf(n){return n*lr}function Gf(n){return(n&n-1)===0&&n!==0}function Wf(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function qf(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Xf(n,t,e,i,s){let r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),l=r((t+i)/2),h=a((t+i)/2),d=r((t-i)/2),u=a((t-i)/2),p=r((i-t)/2),g=a((i-t)/2);switch(s){case"XYX":n.set(o*h,c*d,c*u,o*l);break;case"YZY":n.set(c*u,o*h,c*d,o*l);break;case"ZXZ":n.set(c*d,c*u,o*h,o*l);break;case"XZX":n.set(o*h,c*g,c*p,o*l);break;case"YXY":n.set(c*p,o*h,c*g,o*l);break;case"ZYZ":n.set(c*g,c*p,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function xs(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function je(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Bu={DEG2RAD:Ss,RAD2DEG:lr,generateUUID:Wi,clamp:Ie,euclideanModulo:Sl,mapLinear:If,inverseLerp:Lf,lerp:ir,damp:Df,pingpong:Uf,smoothstep:Ff,smootherstep:Nf,randInt:kf,randFloat:Of,randFloatSpread:Bf,seededRandom:zf,degToRad:Hf,radToDeg:Vf,isPowerOfTwo:Gf,ceilPowerOfTwo:Wf,floorPowerOfTwo:qf,setQuaternionFromProperEuler:Xf,normalize:je,denormalize:xs},Ct=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ie(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ne=class n{constructor(t,e,i,s,r,a,o,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l)}set(t,e,i,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],d=i[7],u=i[2],p=i[5],g=i[8],b=s[0],m=s[3],f=s[6],E=s[1],S=s[4],_=s[7],k=s[2],P=s[5],D=s[8];return r[0]=a*b+o*E+c*k,r[3]=a*m+o*S+c*P,r[6]=a*f+o*_+c*D,r[1]=l*b+h*E+d*k,r[4]=l*m+h*S+d*P,r[7]=l*f+h*_+d*D,r[2]=u*b+p*E+g*k,r[5]=u*m+p*S+g*P,r[8]=u*f+p*_+g*D,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-i*r*h+i*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],d=h*a-o*l,u=o*c-h*r,p=l*r-a*c,g=e*d+i*u+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/g;return t[0]=d*b,t[1]=(s*l-h*i)*b,t[2]=(o*i-s*a)*b,t[3]=u*b,t[4]=(h*e-s*c)*b,t[5]=(s*r-o*e)*b,t[6]=p*b,t[7]=(i*c-l*e)*b,t[8]=(a*e-i*r)*b,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(bo.makeScale(t,e)),this}rotate(t){return this.premultiply(bo.makeRotation(-t)),this}translate(t,e){return this.premultiply(bo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},bo=new ne;function zu(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function fa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function jf(){let n=fa("canvas");return n.style.display="block",n}var yh={};function er(n){n in yh||(yh[n]=!0,console.warn(n))}function Kf(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function Yf(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function $f(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var le={enabled:!0,workingColorSpace:pi,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===me&&(n.r=qn(n.r),n.g=qn(n.g),n.b=qn(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===me&&(n.r=ws(n.r),n.g=ws(n.g),n.b=ws(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===ai?Va:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function qn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ws(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Mh=[.64,.33,.3,.6,.15,.06],Sh=[.2126,.7152,.0722],wh=[.3127,.329],Eh=new ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Th=new ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);le.define({[pi]:{primaries:Mh,whitePoint:wh,transfer:Va,toXYZ:Eh,fromXYZ:Th,luminanceCoefficients:Sh,workingColorSpaceConfig:{unpackColorSpace:fn},outputColorSpaceConfig:{drawingBufferColorSpace:fn}},[fn]:{primaries:Mh,whitePoint:wh,transfer:me,toXYZ:Eh,fromXYZ:Th,luminanceCoefficients:Sh,outputColorSpaceConfig:{drawingBufferColorSpace:fn}}});var ss,Dc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ss===void 0&&(ss=fa("canvas")),ss.width=t.width,ss.height=t.height;let i=ss.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=ss}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=fa("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=qn(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(qn(e[i]/255)*255):e[i]=qn(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Jf=0,pa=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Jf++}),this.uuid=Wi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(xo(s[a].image)):r.push(xo(s[a]))}else r=xo(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function xo(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Dc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Zf=0,tn=class n extends jn{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Di,s=Di,r=$e,a=Ui,o=Qe,c=Xn,l=n.DEFAULT_ANISOTROPY,h=ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zf++}),this.uuid=Wi(),this.name="",this.source=new pa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Ct(0,0),this.repeat=new Ct(1,1),this.center=new Ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ne,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Eu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case sc:t.x=t.x-Math.floor(t.x);break;case Di:t.x=t.x<0?0:1;break;case rc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case sc:t.y=t.y-Math.floor(t.y);break;case Di:t.y=t.y<0?0:1;break;case rc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};tn.DEFAULT_IMAGE=null;tn.DEFAULT_MAPPING=Eu;tn.DEFAULT_ANISOTROPY=1;var we=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],h=c[4],d=c[8],u=c[1],p=c[5],g=c[9],b=c[2],m=c[6],f=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-b)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+b)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(l+1)/2,_=(p+1)/2,k=(f+1)/2,P=(h+u)/4,D=(d+b)/4,O=(g+m)/4;return S>_&&S>k?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=P/i,r=D/i):_>k?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=P/s,r=O/s):k<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(k),i=D/r,s=O/r),this.set(i,s,r,e),this}let E=Math.sqrt((m-g)*(m-g)+(d-b)*(d-b)+(u-h)*(u-h));return Math.abs(E)<.001&&(E=1),this.x=(m-g)/E,this.y=(d-b)/E,this.z=(u-h)/E,this.w=Math.acos((l+p+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Uc=class extends jn{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new we(0,0,t,e),this.scissorTest=!1,this.viewport=new we(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$e,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new tn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new pa(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},mn=class extends Uc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ma=class extends tn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=We,this.minFilter=We,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var hr=class extends tn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=We,this.minFilter=We,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var En=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let c=i[s+0],l=i[s+1],h=i[s+2],d=i[s+3],u=r[a+0],p=r[a+1],g=r[a+2],b=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d;return}if(o===1){t[e+0]=u,t[e+1]=p,t[e+2]=g,t[e+3]=b;return}if(d!==b||c!==u||l!==p||h!==g){let m=1-o,f=c*u+l*p+h*g+d*b,E=f>=0?1:-1,S=1-f*f;if(S>Number.EPSILON){let k=Math.sqrt(S),P=Math.atan2(k,f*E);m=Math.sin(m*P)/k,o=Math.sin(o*P)/k}let _=o*E;if(c=c*m+u*_,l=l*m+p*_,h=h*m+g*_,d=d*m+b*_,m===1-o){let k=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=k,l*=k,h*=k,d*=k}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],c=i[s+1],l=i[s+2],h=i[s+3],d=r[a],u=r[a+1],p=r[a+2],g=r[a+3];return t[e]=o*g+h*d+c*p-l*u,t[e+1]=c*g+h*u+l*d-o*p,t[e+2]=l*g+h*p+o*u-c*d,t[e+3]=h*g-o*d-c*u-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(s/2),d=o(r/2),u=c(i/2),p=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=u*h*d+l*p*g,this._y=l*p*d-u*h*g,this._z=l*h*g+u*p*d,this._w=l*h*d-u*p*g;break;case"YXZ":this._x=u*h*d+l*p*g,this._y=l*p*d-u*h*g,this._z=l*h*g-u*p*d,this._w=l*h*d+u*p*g;break;case"ZXY":this._x=u*h*d-l*p*g,this._y=l*p*d+u*h*g,this._z=l*h*g+u*p*d,this._w=l*h*d-u*p*g;break;case"ZYX":this._x=u*h*d-l*p*g,this._y=l*p*d+u*h*g,this._z=l*h*g-u*p*d,this._w=l*h*d+u*p*g;break;case"YZX":this._x=u*h*d+l*p*g,this._y=l*p*d+u*h*g,this._z=l*h*g-u*p*d,this._w=l*h*d-u*p*g;break;case"XZY":this._x=u*h*d-l*p*g,this._y=l*p*d-u*h*g,this._z=l*h*g+u*p*d,this._w=l*h*d+u*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],d=e[10],u=i+o+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(a-s)*p}else if(i>o&&i>d){let p=2*Math.sqrt(1+i-o-d);this._w=(h-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+l)/p}else if(o>d){let p=2*Math.sqrt(1+o-i-d);this._w=(r-l)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+d-i-o);this._w=(a-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ie(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-i*l,this._z=r*h+a*l+i*c-s*o,this._w=a*h-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+i*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let p=1-e;return this._w=p*a+e*this._w,this._x=p*i+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),d=Math.sin((1-e)*h)/l,u=Math.sin(e*h)/l;return this._w=a*d+this._w*u,this._x=i*d+this._x*u,this._y=s*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ah.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ah.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*i),h=2*(o*e-r*s),d=2*(r*i-a*e);return this.x=e+c*l+a*d-o*h,this.y=i+c*h+o*l-r*d,this.z=s+c*d+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return _o.copy(this).projectOnVector(t),this.sub(_o)}reflect(t){return this.sub(_o.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ie(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},_o=new B,Ah=new En,Tn=class{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(yn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(yn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=yn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,yn):yn.fromBufferAttribute(r,a),yn.applyMatrix4(t.matrixWorld),this.expandByPoint(yn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Pr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Pr.copy(i.boundingBox)),Pr.applyMatrix4(t.matrixWorld),this.union(Pr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,yn),yn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ks),Ir.subVectors(this.max,Ks),rs.subVectors(t.a,Ks),as.subVectors(t.b,Ks),os.subVectors(t.c,Ks),ti.subVectors(as,rs),ei.subVectors(os,as),wi.subVectors(rs,os);let e=[0,-ti.z,ti.y,0,-ei.z,ei.y,0,-wi.z,wi.y,ti.z,0,-ti.x,ei.z,0,-ei.x,wi.z,0,-wi.x,-ti.y,ti.x,0,-ei.y,ei.x,0,-wi.y,wi.x,0];return!vo(e,rs,as,os,Ir)||(e=[1,0,0,0,1,0,0,0,1],!vo(e,rs,as,os,Ir))?!1:(Lr.crossVectors(ti,ei),e=[Lr.x,Lr.y,Lr.z],vo(e,rs,as,os,Ir))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,yn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(yn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Nn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Nn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Nn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Nn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Nn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Nn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Nn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Nn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Nn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Nn=[new B,new B,new B,new B,new B,new B,new B,new B],yn=new B,Pr=new Tn,rs=new B,as=new B,os=new B,ti=new B,ei=new B,wi=new B,Ks=new B,Ir=new B,Lr=new B,Ei=new B;function vo(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Ei.fromArray(n,r);let o=s.x*Math.abs(Ei.x)+s.y*Math.abs(Ei.y)+s.z*Math.abs(Ei.z),c=t.dot(Ei),l=e.dot(Ei),h=i.dot(Ei);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Qf=new Tn,Ys=new B,yo=new B,ui=class{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Qf.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ys.subVectors(t,this.center);let e=Ys.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Ys,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(yo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ys.copy(t.center).add(yo)),this.expandByPoint(Ys.copy(t.center).sub(yo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},kn=new B,Mo=new B,Dr=new B,ni=new B,So=new B,Ur=new B,wo=new B,Ni=class{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,kn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=kn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(kn.copy(this.origin).addScaledVector(this.direction,e),kn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Mo.copy(t).add(e).multiplyScalar(.5),Dr.copy(e).sub(t).normalize(),ni.copy(this.origin).sub(Mo);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Dr),o=ni.dot(this.direction),c=-ni.dot(Dr),l=ni.lengthSq(),h=Math.abs(1-a*a),d,u,p,g;if(h>0)if(d=a*c-o,u=a*o-c,g=r*h,d>=0)if(u>=-g)if(u<=g){let b=1/h;d*=b,u*=b,p=d*(d+a*u+2*o)+u*(a*d+u+2*c)+l}else u=r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*c)+l;else u=-r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*c)+l;else u<=-g?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-c),r),p=-d*d+u*(u+2*c)+l):u<=g?(d=0,u=Math.min(Math.max(-r,-c),r),p=u*(u+2*c)+l):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-c),r),p=-d*d+u*(u+2*c)+l);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Mo).addScaledVector(Dr,u),p}intersectSphere(t,e){kn.subVectors(t.center,this.origin);let i=kn.dot(this.direction),s=kn.dot(kn)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(i=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(i=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,c=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,c=(t.min.z-u.z)*d),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,kn)!==null}intersectTriangle(t,e,i,s,r){So.subVectors(e,t),Ur.subVectors(i,t),wo.crossVectors(So,Ur);let a=this.direction.dot(wo),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ni.subVectors(this.origin,t);let c=o*this.direction.dot(Ur.crossVectors(ni,Ur));if(c<0)return null;let l=o*this.direction.dot(So.cross(ni));if(l<0||c+l>a)return null;let h=-o*ni.dot(wo);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ge=class n{constructor(t,e,i,s,r,a,o,c,l,h,d,u,p,g,b,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l,h,d,u,p,g,b,m)}set(t,e,i,s,r,a,o,c,l,h,d,u,p,g,b,m){let f=this.elements;return f[0]=t,f[4]=e,f[8]=i,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=c,f[2]=l,f[6]=h,f[10]=d,f[14]=u,f[3]=p,f[7]=g,f[11]=b,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/cs.setFromMatrixColumn(t,0).length(),r=1/cs.setFromMatrixColumn(t,1).length(),a=1/cs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,p=a*d,g=o*h,b=o*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=p+g*l,e[5]=u-b*l,e[9]=-o*c,e[2]=b-u*l,e[6]=g+p*l,e[10]=a*c}else if(t.order==="YXZ"){let u=c*h,p=c*d,g=l*h,b=l*d;e[0]=u+b*o,e[4]=g*o-p,e[8]=a*l,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=p*o-g,e[6]=b+u*o,e[10]=a*c}else if(t.order==="ZXY"){let u=c*h,p=c*d,g=l*h,b=l*d;e[0]=u-b*o,e[4]=-a*d,e[8]=g+p*o,e[1]=p+g*o,e[5]=a*h,e[9]=b-u*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let u=a*h,p=a*d,g=o*h,b=o*d;e[0]=c*h,e[4]=g*l-p,e[8]=u*l+b,e[1]=c*d,e[5]=b*l+u,e[9]=p*l-g,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let u=a*c,p=a*l,g=o*c,b=o*l;e[0]=c*h,e[4]=b-u*d,e[8]=g*d+p,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=p*d+g,e[10]=u-b*d}else if(t.order==="XZY"){let u=a*c,p=a*l,g=o*c,b=o*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=u*d+b,e[5]=a*h,e[9]=p*d-g,e[2]=g*d-p,e[6]=o*h,e[10]=b*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(tp,t,ep)}lookAt(t,e,i){let s=this.elements;return an.subVectors(t,e),an.lengthSq()===0&&(an.z=1),an.normalize(),ii.crossVectors(i,an),ii.lengthSq()===0&&(Math.abs(i.z)===1?an.x+=1e-4:an.z+=1e-4,an.normalize(),ii.crossVectors(i,an)),ii.normalize(),Fr.crossVectors(an,ii),s[0]=ii.x,s[4]=Fr.x,s[8]=an.x,s[1]=ii.y,s[5]=Fr.y,s[9]=an.y,s[2]=ii.z,s[6]=Fr.z,s[10]=an.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],d=i[5],u=i[9],p=i[13],g=i[2],b=i[6],m=i[10],f=i[14],E=i[3],S=i[7],_=i[11],k=i[15],P=s[0],D=s[4],O=s[8],y=s[12],v=s[1],L=s[5],Y=s[9],W=s[13],Q=s[2],ot=s[6],Z=s[10],ht=s[14],et=s[3],It=s[7],Ut=s[11],Ft=s[15];return r[0]=a*P+o*v+c*Q+l*et,r[4]=a*D+o*L+c*ot+l*It,r[8]=a*O+o*Y+c*Z+l*Ut,r[12]=a*y+o*W+c*ht+l*Ft,r[1]=h*P+d*v+u*Q+p*et,r[5]=h*D+d*L+u*ot+p*It,r[9]=h*O+d*Y+u*Z+p*Ut,r[13]=h*y+d*W+u*ht+p*Ft,r[2]=g*P+b*v+m*Q+f*et,r[6]=g*D+b*L+m*ot+f*It,r[10]=g*O+b*Y+m*Z+f*Ut,r[14]=g*y+b*W+m*ht+f*Ft,r[3]=E*P+S*v+_*Q+k*et,r[7]=E*D+S*L+_*ot+k*It,r[11]=E*O+S*Y+_*Z+k*Ut,r[15]=E*y+S*W+_*ht+k*Ft,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],d=t[6],u=t[10],p=t[14],g=t[3],b=t[7],m=t[11],f=t[15];return g*(+r*c*d-s*l*d-r*o*u+i*l*u+s*o*p-i*c*p)+b*(+e*c*p-e*l*u+r*a*u-s*a*p+s*l*h-r*c*h)+m*(+e*l*d-e*o*p-r*a*d+i*a*p+r*o*h-i*l*h)+f*(-s*o*h-e*c*d+e*o*u+s*a*d-i*a*u+i*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],d=t[9],u=t[10],p=t[11],g=t[12],b=t[13],m=t[14],f=t[15],E=d*m*l-b*u*l+b*c*p-o*m*p-d*c*f+o*u*f,S=g*u*l-h*m*l-g*c*p+a*m*p+h*c*f-a*u*f,_=h*b*l-g*d*l+g*o*p-a*b*p-h*o*f+a*d*f,k=g*d*c-h*b*c-g*o*u+a*b*u+h*o*m-a*d*m,P=e*E+i*S+s*_+r*k;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/P;return t[0]=E*D,t[1]=(b*u*r-d*m*r-b*s*p+i*m*p+d*s*f-i*u*f)*D,t[2]=(o*m*r-b*c*r+b*s*l-i*m*l-o*s*f+i*c*f)*D,t[3]=(d*c*r-o*u*r-d*s*l+i*u*l+o*s*p-i*c*p)*D,t[4]=S*D,t[5]=(h*m*r-g*u*r+g*s*p-e*m*p-h*s*f+e*u*f)*D,t[6]=(g*c*r-a*m*r-g*s*l+e*m*l+a*s*f-e*c*f)*D,t[7]=(a*u*r-h*c*r+h*s*l-e*u*l-a*s*p+e*c*p)*D,t[8]=_*D,t[9]=(g*d*r-h*b*r-g*i*p+e*b*p+h*i*f-e*d*f)*D,t[10]=(a*b*r-g*o*r+g*i*l-e*b*l-a*i*f+e*o*f)*D,t[11]=(h*o*r-a*d*r-h*i*l+e*d*l+a*i*p-e*o*p)*D,t[12]=k*D,t[13]=(h*b*s-g*d*s+g*i*u-e*b*u-h*i*m+e*d*m)*D,t[14]=(g*o*s-a*b*s-g*i*c+e*b*c+a*i*m-e*o*m)*D,t[15]=(a*d*s-h*o*s+h*i*c-e*d*c-a*i*u+e*o*u)*D,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+i,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,d=o+o,u=r*l,p=r*h,g=r*d,b=a*h,m=a*d,f=o*d,E=c*l,S=c*h,_=c*d,k=i.x,P=i.y,D=i.z;return s[0]=(1-(b+f))*k,s[1]=(p+_)*k,s[2]=(g-S)*k,s[3]=0,s[4]=(p-_)*P,s[5]=(1-(u+f))*P,s[6]=(m+E)*P,s[7]=0,s[8]=(g+S)*D,s[9]=(m-E)*D,s[10]=(1-(u+b))*D,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=cs.set(s[0],s[1],s[2]).length(),a=cs.set(s[4],s[5],s[6]).length(),o=cs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Mn.copy(this);let l=1/r,h=1/a,d=1/o;return Mn.elements[0]*=l,Mn.elements[1]*=l,Mn.elements[2]*=l,Mn.elements[4]*=h,Mn.elements[5]*=h,Mn.elements[6]*=h,Mn.elements[8]*=d,Mn.elements[9]*=d,Mn.elements[10]*=d,e.setFromRotationMatrix(Mn),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=Wn){let c=this.elements,l=2*r/(e-t),h=2*r/(i-s),d=(e+t)/(e-t),u=(i+s)/(i-s),p,g;if(o===Wn)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===da)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Wn){let c=this.elements,l=1/(e-t),h=1/(i-s),d=1/(a-r),u=(e+t)*l,p=(i+s)*h,g,b;if(o===Wn)g=(a+r)*d,b=-2*d;else if(o===da)g=r*d,b=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=b,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},cs=new B,Mn=new ge,tp=new B(0,0,0),ep=new B(1,1,1),ii=new B,Fr=new B,an=new B,Rh=new ge,Ch=new En,Kn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],d=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ie(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ie(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ie(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Ie(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Rh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Rh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ch.setFromEuler(this),this.setFromQuaternion(Ch,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Kn.DEFAULT_ORDER="XYZ";var ur=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},np=0,Ph=new B,ls=new En,On=new ge,Nr=new B,$s=new B,ip=new B,sp=new En,Ih=new B(1,0,0),Lh=new B(0,1,0),Dh=new B(0,0,1),Uh={type:"added"},rp={type:"removed"},hs={type:"childadded",child:null},Eo={type:"childremoved",child:null},gn=class n extends jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:np++}),this.uuid=Wi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new B,e=new Kn,i=new En,s=new B(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ge},normalMatrix:{value:new ne}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ur,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ls.setFromAxisAngle(t,e),this.quaternion.multiply(ls),this}rotateOnWorldAxis(t,e){return ls.setFromAxisAngle(t,e),this.quaternion.premultiply(ls),this}rotateX(t){return this.rotateOnAxis(Ih,t)}rotateY(t){return this.rotateOnAxis(Lh,t)}rotateZ(t){return this.rotateOnAxis(Dh,t)}translateOnAxis(t,e){return Ph.copy(t).applyQuaternion(this.quaternion),this.position.add(Ph.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ih,t)}translateY(t){return this.translateOnAxis(Lh,t)}translateZ(t){return this.translateOnAxis(Dh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(On.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Nr.copy(t):Nr.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),$s.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?On.lookAt($s,Nr,this.up):On.lookAt(Nr,$s,this.up),this.quaternion.setFromRotationMatrix(On),s&&(On.extractRotation(s.matrixWorld),ls.setFromRotationMatrix(On),this.quaternion.premultiply(ls.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Uh),hs.child=t,this.dispatchEvent(hs),hs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(rp),Eo.child=t,this.dispatchEvent(Eo),Eo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),On.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),On.multiply(t.parent.matrixWorld)),t.applyMatrix4(On),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Uh),hs.child=t,this.dispatchEvent(hs),hs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($s,t,ip),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($s,sp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),p=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};gn.DEFAULT_UP=new B(0,1,0);gn.DEFAULT_MATRIX_AUTO_UPDATE=!0;gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Sn=new B,Bn=new B,To=new B,zn=new B,us=new B,ds=new B,Fh=new B,Ao=new B,Ro=new B,Co=new B,Po=new we,Io=new we,Lo=new we,oi=class n{constructor(t=new B,e=new B,i=new B){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Sn.subVectors(t,e),s.cross(Sn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Sn.subVectors(s,e),Bn.subVectors(i,e),To.subVectors(t,e);let a=Sn.dot(Sn),o=Sn.dot(Bn),c=Sn.dot(To),l=Bn.dot(Bn),h=Bn.dot(To),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,p=(l*c-o*h)*u,g=(a*h-o*c)*u;return r.set(1-p-g,g,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,zn)===null?!1:zn.x>=0&&zn.y>=0&&zn.x+zn.y<=1}static getInterpolation(t,e,i,s,r,a,o,c){return this.getBarycoord(t,e,i,s,zn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,zn.x),c.addScaledVector(a,zn.y),c.addScaledVector(o,zn.z),c)}static getInterpolatedAttribute(t,e,i,s,r,a){return Po.setScalar(0),Io.setScalar(0),Lo.setScalar(0),Po.fromBufferAttribute(t,e),Io.fromBufferAttribute(t,i),Lo.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Po,r.x),a.addScaledVector(Io,r.y),a.addScaledVector(Lo,r.z),a}static isFrontFacing(t,e,i,s){return Sn.subVectors(i,e),Bn.subVectors(t,e),Sn.cross(Bn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Sn.subVectors(this.c,this.b),Bn.subVectors(this.a,this.b),Sn.cross(Bn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;us.subVectors(s,i),ds.subVectors(r,i),Ao.subVectors(t,i);let c=us.dot(Ao),l=ds.dot(Ao);if(c<=0&&l<=0)return e.copy(i);Ro.subVectors(t,s);let h=us.dot(Ro),d=ds.dot(Ro);if(h>=0&&d<=h)return e.copy(s);let u=c*d-h*l;if(u<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(i).addScaledVector(us,a);Co.subVectors(t,r);let p=us.dot(Co),g=ds.dot(Co);if(g>=0&&p<=g)return e.copy(r);let b=p*l-c*g;if(b<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(i).addScaledVector(ds,o);let m=h*g-p*d;if(m<=0&&d-h>=0&&p-g>=0)return Fh.subVectors(r,s),o=(d-h)/(d-h+(p-g)),e.copy(s).addScaledVector(Fh,o);let f=1/(m+b+u);return a=b*f,o=u*f,e.copy(i).addScaledVector(us,a).addScaledVector(ds,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Hu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},si={h:0,s:0,l:0},kr={h:0,s:0,l:0};function Do(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var ae=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=fn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,le.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=le.workingColorSpace){return this.r=t,this.g=e,this.b=i,le.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=le.workingColorSpace){if(t=Sl(t,1),e=Ie(e,0,1),i=Ie(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Do(a,r,t+1/3),this.g=Do(a,r,t),this.b=Do(a,r,t-1/3)}return le.toWorkingColorSpace(this,s),this}setStyle(t,e=fn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=fn){let i=Hu[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=qn(t.r),this.g=qn(t.g),this.b=qn(t.b),this}copyLinearToSRGB(t){return this.r=ws(t.r),this.g=ws(t.g),this.b=ws(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=fn){return le.fromWorkingColorSpace(Ve.copy(this),t),Math.round(Ie(Ve.r*255,0,255))*65536+Math.round(Ie(Ve.g*255,0,255))*256+Math.round(Ie(Ve.b*255,0,255))}getHexString(t=fn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=le.workingColorSpace){le.fromWorkingColorSpace(Ve.copy(this),e);let i=Ve.r,s=Ve.g,r=Ve.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=h<=.5?d/(a+o):d/(2-a-o),a){case i:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-i)/d+2;break;case r:c=(i-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=le.workingColorSpace){return le.fromWorkingColorSpace(Ve.copy(this),e),t.r=Ve.r,t.g=Ve.g,t.b=Ve.b,t}getStyle(t=fn){le.fromWorkingColorSpace(Ve.copy(this),t);let e=Ve.r,i=Ve.g,s=Ve.b;return t!==fn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(si),this.setHSL(si.h+t,si.s+e,si.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(si),t.getHSL(kr);let i=ir(si.h,kr.h,e),s=ir(si.s,kr.s,e),r=ir(si.l,kr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ve=new ae;ae.NAMES=Hu;var ap=0,ki=class extends jn{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ap++}),this.uuid=Wi(),this.name="",this.blending=ys,this.side=hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ko,this.blendDst=or,this.blendEquation=Ii,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ae(0,0,0),this.blendAlpha=0,this.depthFunc=Ts,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=bh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=is,this.stencilZFail=is,this.stencilZPass=is,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ys&&(i.blending=this.blending),this.side!==hi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ko&&(i.blendSrc=this.blendSrc),this.blendDst!==or&&(i.blendDst=this.blendDst),this.blendEquation!==Ii&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ts&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==bh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==is&&(i.stencilFail=this.stencilFail),this.stencilZFail!==is&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==is&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ga=class extends ki{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.combine=wu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Gn=op();function op(){let n=new ArrayBuffer(4),t=new Float32Array(n),e=new Uint32Array(n),i=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(i[c]=0,i[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(i[c]=1024>>-l-14,i[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(i[c]=l+15<<10,i[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(i[c]=31744,i[c|256]=64512,s[c]=24,s[c|256]=24):(i[c]=31744,i[c|256]=64512,s[c]=13,s[c|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,r[c]=l|h}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function cp(n){Math.abs(n)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),n=Ie(n,-65504,65504),Gn.floatView[0]=n;let t=Gn.uint32View[0],e=t>>23&511;return Gn.baseTable[e]+((t&8388607)>>Gn.shiftTable[e])}function lp(n){let t=n>>10;return Gn.uint32View[0]=Gn.mantissaTable[Gn.offsetTable[t]+(n&1023)]+Gn.exponentTable[t],Gn.floatView[0]}var Vu={toHalfFloat:cp,fromHalfFloat:lp},Ce=new B,Or=new Ct,Me=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=xh,this.updateRanges=[],this.gpuType=pn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Or.fromBufferAttribute(this,e),Or.applyMatrix3(t),this.setXY(e,Or.x,Or.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix3(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix4(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ce.fromBufferAttribute(this,e),Ce.applyNormalMatrix(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ce.fromBufferAttribute(this,e),Ce.transformDirection(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=xs(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=je(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=xs(e,this.array)),e}setX(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=xs(e,this.array)),e}setY(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=xs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=xs(e,this.array)),e}setW(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=je(e,this.array),i=je(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=je(e,this.array),i=je(i,this.array),s=je(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=je(e,this.array),i=je(i,this.array),s=je(s,this.array),r=je(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==xh&&(t.usage=this.usage),t}};var ba=class extends Me{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var xa=class extends Me{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Te=class extends Me{constructor(t,e,i){super(new Float32Array(t),e,i)}},hp=0,dn=new ge,Uo=new gn,fs=new B,on=new Tn,Js=new Tn,ke=new B,Be=class n extends jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hp++}),this.uuid=Wi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(zu(t)?xa:ba)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ne().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return dn.makeRotationFromQuaternion(t),this.applyMatrix4(dn),this}rotateX(t){return dn.makeRotationX(t),this.applyMatrix4(dn),this}rotateY(t){return dn.makeRotationY(t),this.applyMatrix4(dn),this}rotateZ(t){return dn.makeRotationZ(t),this.applyMatrix4(dn),this}translate(t,e,i){return dn.makeTranslation(t,e,i),this.applyMatrix4(dn),this}scale(t,e,i){return dn.makeScale(t,e,i),this.applyMatrix4(dn),this}lookAt(t){return Uo.lookAt(t),Uo.updateMatrix(),this.applyMatrix4(Uo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fs).negate(),this.translate(fs.x,fs.y,fs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Te(i,3))}else{for(let i=0,s=e.count;i<s;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Tn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];on.setFromBufferAttribute(r),this.morphTargetsRelative?(ke.addVectors(this.boundingBox.min,on.min),this.boundingBox.expandByPoint(ke),ke.addVectors(this.boundingBox.max,on.max),this.boundingBox.expandByPoint(ke)):(this.boundingBox.expandByPoint(on.min),this.boundingBox.expandByPoint(on.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ui);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let i=this.boundingSphere.center;if(on.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Js.setFromBufferAttribute(o),this.morphTargetsRelative?(ke.addVectors(on.min,Js.min),on.expandByPoint(ke),ke.addVectors(on.max,Js.max),on.expandByPoint(ke)):(on.expandByPoint(Js.min),on.expandByPoint(Js.max))}on.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)ke.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(ke));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)ke.fromBufferAttribute(o,l),c&&(fs.fromBufferAttribute(t,l),ke.add(fs)),s=Math.max(s,i.distanceToSquared(ke))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Me(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let O=0;O<i.count;O++)o[O]=new B,c[O]=new B;let l=new B,h=new B,d=new B,u=new Ct,p=new Ct,g=new Ct,b=new B,m=new B;function f(O,y,v){l.fromBufferAttribute(i,O),h.fromBufferAttribute(i,y),d.fromBufferAttribute(i,v),u.fromBufferAttribute(r,O),p.fromBufferAttribute(r,y),g.fromBufferAttribute(r,v),h.sub(l),d.sub(l),p.sub(u),g.sub(u);let L=1/(p.x*g.y-g.x*p.y);isFinite(L)&&(b.copy(h).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(L),m.copy(d).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(L),o[O].add(b),o[y].add(b),o[v].add(b),c[O].add(m),c[y].add(m),c[v].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let O=0,y=E.length;O<y;++O){let v=E[O],L=v.start,Y=v.count;for(let W=L,Q=L+Y;W<Q;W+=3)f(t.getX(W+0),t.getX(W+1),t.getX(W+2))}let S=new B,_=new B,k=new B,P=new B;function D(O){k.fromBufferAttribute(s,O),P.copy(k);let y=o[O];S.copy(y),S.sub(k.multiplyScalar(k.dot(y))).normalize(),_.crossVectors(P,y);let L=_.dot(c[O])<0?-1:1;a.setXYZW(O,S.x,S.y,S.z,L)}for(let O=0,y=E.length;O<y;++O){let v=E[O],L=v.start,Y=v.count;for(let W=L,Q=L+Y;W<Q;W+=3)D(t.getX(W+0)),D(t.getX(W+1)),D(t.getX(W+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Me(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);let s=new B,r=new B,a=new B,o=new B,c=new B,l=new B,h=new B,d=new B;if(t)for(let u=0,p=t.count;u<p;u+=3){let g=t.getX(u+0),b=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,b),a.fromBufferAttribute(e,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(i,g),c.fromBufferAttribute(i,b),l.fromBufferAttribute(i,m),o.add(h),c.add(h),l.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(b,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)ke.fromBufferAttribute(t,e),ke.normalize(),t.setXYZ(e,ke.x,ke.y,ke.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,d=o.normalized,u=new l.constructor(c.length*h),p=0,g=0;for(let b=0,m=c.length;b<m;b++){o.isInterleavedBufferAttribute?p=c[b]*o.data.stride+o.offset:p=c[b]*h;for(let f=0;f<h;f++)u[g++]=l[p++]}return new Me(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,i);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,d=l.length;h<d;h++){let u=l[h],p=t(u,i);c.push(p)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){let p=l[d];h.push(p.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],d=r[l];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nh=new ge,Ti=new Ni,Br=new ui,kh=new B,zr=new B,Hr=new B,Vr=new B,Fo=new B,Gr=new B,Oh=new B,Wr=new B,ye=class extends gn{constructor(t=new Be,e=new ga){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Gr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],d=r[c];h!==0&&(Fo.fromBufferAttribute(d,t),a?Gr.addScaledVector(Fo,h):Gr.addScaledVector(Fo.sub(e),h))}e.add(Gr)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Br.copy(i.boundingSphere),Br.applyMatrix4(r),Ti.copy(t.ray).recast(t.near),!(Br.containsPoint(Ti.origin)===!1&&(Ti.intersectSphere(Br,kh)===null||Ti.origin.distanceToSquared(kh)>(t.far-t.near)**2))&&(Nh.copy(r).invert(),Ti.copy(t.ray).applyMatrix4(Nh),!(i.boundingBox!==null&&Ti.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ti)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,b=u.length;g<b;g++){let m=u[g],f=a[m.materialIndex],E=Math.max(m.start,p.start),S=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let _=E,k=S;_<k;_+=3){let P=o.getX(_),D=o.getX(_+1),O=o.getX(_+2);s=qr(this,f,t,i,l,h,d,P,D,O),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),b=Math.min(o.count,p.start+p.count);for(let m=g,f=b;m<f;m+=3){let E=o.getX(m),S=o.getX(m+1),_=o.getX(m+2);s=qr(this,a,t,i,l,h,d,E,S,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,b=u.length;g<b;g++){let m=u[g],f=a[m.materialIndex],E=Math.max(m.start,p.start),S=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let _=E,k=S;_<k;_+=3){let P=_,D=_+1,O=_+2;s=qr(this,f,t,i,l,h,d,P,D,O),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),b=Math.min(c.count,p.start+p.count);for(let m=g,f=b;m<f;m+=3){let E=m,S=m+1,_=m+2;s=qr(this,a,t,i,l,h,d,E,S,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function up(n,t,e,i,s,r,a,o){let c;if(t.side===Ge?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,t.side===hi,o),c===null)return null;Wr.copy(o),Wr.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(Wr);return l<e.near||l>e.far?null:{distance:l,point:Wr.clone(),object:n}}function qr(n,t,e,i,s,r,a,o,c,l){n.getVertexPosition(o,zr),n.getVertexPosition(c,Hr),n.getVertexPosition(l,Vr);let h=up(n,t,e,i,zr,Hr,Vr,Oh);if(h){let d=new B;oi.getBarycoord(Oh,zr,Hr,Vr,d),s&&(h.uv=oi.getInterpolatedAttribute(s,o,c,l,d,new Ct)),r&&(h.uv1=oi.getInterpolatedAttribute(r,o,c,l,d,new Ct)),a&&(h.normal=oi.getInterpolatedAttribute(a,o,c,l,d,new B),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new B,materialIndex:0};oi.getNormal(zr,Hr,Vr,u.normal),h.face=u,h.barycoord=d}return h}var di=class n extends Be{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],d=[],u=0,p=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,s,a,2),g("x","z","y",1,-1,t,i,-e,s,a,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Te(l,3)),this.setAttribute("normal",new Te(h,3)),this.setAttribute("uv",new Te(d,2));function g(b,m,f,E,S,_,k,P,D,O,y){let v=_/D,L=k/O,Y=_/2,W=k/2,Q=P/2,ot=D+1,Z=O+1,ht=0,et=0,It=new B;for(let Ut=0;Ut<Z;Ut++){let Ft=Ut*L-W;for(let Yt=0;Yt<ot;Yt++){let se=Yt*v-Y;It[b]=se*E,It[m]=Ft*S,It[f]=Q,l.push(It.x,It.y,It.z),It[b]=0,It[m]=0,It[f]=P>0?1:-1,h.push(It.x,It.y,It.z),d.push(Yt/D),d.push(1-Ut/O),ht+=1}}for(let Ut=0;Ut<O;Ut++)for(let Ft=0;Ft<D;Ft++){let Yt=u+Ft+ot*Ut,se=u+Ft+ot*(Ut+1),st=u+(Ft+1)+ot*(Ut+1),j=u+(Ft+1)+ot*Ut;c.push(Yt,se,j),c.push(se,st,j),et+=6}o.addGroup(p,et,y),p+=et,u+=ht}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Is(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Ke(n){let t={};for(let e=0;e<n.length;e++){let i=Is(n[e]);for(let s in i)t[s]=i[s]}return t}function dp(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Gu(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:le.workingColorSpace}var fp={clone:Is,merge:Ke},pp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,mp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Pe=class extends ki{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pp,this.fragmentShader=mp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Is(t.uniforms),this.uniformsGroups=dp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},_a=class extends gn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=Wn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ri=new B,Bh=new Ct,zh=new Ct,Ye=class extends _a{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=lr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ss*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return lr*2*Math.atan(Math.tan(Ss*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ri.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ri.x,ri.y).multiplyScalar(-t/ri.z),ri.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ri.x,ri.y).multiplyScalar(-t/ri.z)}getViewSize(t,e){return this.getViewBounds(t,Bh,zh),e.subVectors(zh,Bh)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ss*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ps=-90,ms=1,Fc=class extends gn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ye(ps,ms,t,e);s.layers=this.layers,this.add(s);let r=new Ye(ps,ms,t,e);r.layers=this.layers,this.add(r);let a=new Ye(ps,ms,t,e);a.layers=this.layers,this.add(a);let o=new Ye(ps,ms,t,e);o.layers=this.layers,this.add(o);let c=new Ye(ps,ms,t,e);c.layers=this.layers,this.add(c);let l=new Ye(ps,ms,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===Wn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===da)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let b=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=b,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(d,u,p),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},va=class extends tn{constructor(t,e,i,s,r,a,o,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:As,super(t,e,i,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Nc=class extends mn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new va(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:$e}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new di(5,5,5),r=new Pe({name:"CubemapFromEquirect",uniforms:Is(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ge,blending:ci});r.uniforms.tEquirect.value=e;let a=new ye(s,r),o=e.minFilter;return e.minFilter===Ui&&(e.minFilter=$e),new Fc(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},No=new B,gp=new B,bp=new ne,wn=class{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=No.subVectors(i,e).cross(gp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(No),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||bp.getNormalMatrix(t),s=this.coplanarPoint(No).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ai=new ui,Xr=new B,ya=class{constructor(t=new wn,e=new wn,i=new wn,s=new wn,r=new wn,a=new wn){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Wn){let i=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],h=s[5],d=s[6],u=s[7],p=s[8],g=s[9],b=s[10],m=s[11],f=s[12],E=s[13],S=s[14],_=s[15];if(i[0].setComponents(c-r,u-l,m-p,_-f).normalize(),i[1].setComponents(c+r,u+l,m+p,_+f).normalize(),i[2].setComponents(c+a,u+h,m+g,_+E).normalize(),i[3].setComponents(c-a,u-h,m-g,_-E).normalize(),i[4].setComponents(c-o,u-d,m-b,_-S).normalize(),e===Wn)i[5].setComponents(c+o,u+d,m+b,_+S).normalize();else if(e===da)i[5].setComponents(o,d,b,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ai.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ai.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ai)}intersectsSprite(t){return Ai.center.set(0,0,0),Ai.radius=.7071067811865476,Ai.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ai)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Xr.x=s.normal.x>0?t.max.x:t.min.x,Xr.y=s.normal.y>0?t.max.y:t.min.y,Xr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Xr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Wu(){let n=null,t=!1,e=null,i=null;function s(r,a){e(r,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function xp(n){let t=new WeakMap;function e(o,c){let l=o.array,h=o.usage,d=l.byteLength,u=n.createBuffer();n.bindBuffer(c,u),n.bufferData(c,l,h),o.onUploadCallback();let p;if(l instanceof Float32Array)p=n.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=n.SHORT;else if(l instanceof Uint32Array)p=n.UNSIGNED_INT;else if(l instanceof Int32Array)p=n.INT;else if(l instanceof Int8Array)p=n.BYTE;else if(l instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,c,l){let h=c.array,d=c.updateRanges;if(n.bindBuffer(l,o),d.length===0)n.bufferSubData(l,0,h);else{d.sort((p,g)=>p.start-g.start);let u=0;for(let p=1;p<d.length;p++){let g=d[u],b=d[p];b.start<=g.start+g.count+1?g.count=Math.max(g.count,b.start+b.count-g.start):(++u,d[u]=b)}d.length=u+1;for(let p=0,g=d.length;p<g;p++){let b=d[p];n.bufferSubData(l,b.start*h.BYTES_PER_ELEMENT,h,b.start,b.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(n.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var fi=class n extends Be{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),c=Math.floor(s),l=o+1,h=c+1,d=t/o,u=e/c,p=[],g=[],b=[],m=[];for(let f=0;f<h;f++){let E=f*u-a;for(let S=0;S<l;S++){let _=S*d-r;g.push(_,-E,0),b.push(0,0,1),m.push(S/o),m.push(1-f/c)}}for(let f=0;f<c;f++)for(let E=0;E<o;E++){let S=E+l*f,_=E+l*(f+1),k=E+1+l*(f+1),P=E+1+l*f;p.push(S,_,P),p.push(_,k,P)}this.setIndex(p),this.setAttribute("position",new Te(g,3)),this.setAttribute("normal",new Te(b,3)),this.setAttribute("uv",new Te(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},_p=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,vp=`#ifdef USE_ALPHAHASH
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
#endif`,yp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Mp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ep=`#ifdef USE_AOMAP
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
#endif`,Tp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ap=`#ifdef USE_BATCHING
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
#endif`,Rp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Cp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Pp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ip=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Lp=`#ifdef USE_IRIDESCENCE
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
#endif`,Dp=`#ifdef USE_BUMPMAP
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
#endif`,Up=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Fp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Np=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,kp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Op=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Bp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,zp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Hp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Vp=`#define PI 3.141592653589793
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
} // validated`,Gp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Wp=`vec3 transformedNormal = objectNormal;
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
#endif`,qp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,jp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Kp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Yp="gl_FragColor = linearToOutputTexel( gl_FragColor );",$p=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Jp=`#ifdef USE_ENVMAP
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
#endif`,Zp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Qp=`#ifdef USE_ENVMAP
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
#endif`,tm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,em=`#ifdef USE_ENVMAP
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
#endif`,nm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,im=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,sm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,rm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,am=`#ifdef USE_GRADIENTMAP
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
}`,om=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,cm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hm=`uniform bool receiveShadow;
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
#endif`,um=`#ifdef USE_ENVMAP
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
#endif`,dm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,fm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,pm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,mm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,gm=`PhysicalMaterial material;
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
#endif`,bm=`struct PhysicalMaterial {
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
}`,xm=`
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
#endif`,_m=`#if defined( RE_IndirectDiffuse )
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
#endif`,vm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ym=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Mm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Em=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Tm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Am=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Rm=`#if defined( USE_POINTS_UV )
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
#endif`,Cm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Pm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Im=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Lm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Dm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Um=`#ifdef USE_MORPHTARGETS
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
#endif`,Fm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Nm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,km=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Om=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Hm=`#ifdef USE_NORMALMAP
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
#endif`,Vm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Gm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Wm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,qm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Xm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Km=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ym=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$m=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Jm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Zm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Qm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,tg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,eg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ng=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ig=`float getShadowMask() {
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
}`,sg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,rg=`#ifdef USE_SKINNING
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
#endif`,ag=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,og=`#ifdef USE_SKINNING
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
#endif`,cg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,lg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,hg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ug=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,dg=`#ifdef USE_TRANSMISSION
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
#endif`,fg=`#ifdef USE_TRANSMISSION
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
#endif`,pg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,xg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_g=`uniform sampler2D t2D;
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
}`,vg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Mg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wg=`#include <common>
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
}`,Eg=`#if DEPTH_PACKING == 3200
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
}`,Tg=`#define DISTANCE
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
}`,Ag=`#define DISTANCE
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
}`,Rg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Cg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pg=`uniform float scale;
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
}`,Ig=`uniform vec3 diffuse;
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
}`,Lg=`#include <common>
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
}`,Dg=`uniform vec3 diffuse;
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
}`,Ug=`#define LAMBERT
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
}`,Fg=`#define LAMBERT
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
}`,Ng=`#define MATCAP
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
}`,kg=`#define MATCAP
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
}`,Og=`#define NORMAL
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
}`,Bg=`#define NORMAL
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
}`,zg=`#define PHONG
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
}`,Hg=`#define PHONG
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
}`,Vg=`#define STANDARD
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
}`,Gg=`#define STANDARD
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
}`,Wg=`#define TOON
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
}`,qg=`#define TOON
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
}`,Xg=`uniform float size;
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
}`,jg=`uniform vec3 diffuse;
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
}`,Kg=`#include <common>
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
}`,Yg=`uniform vec3 color;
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
}`,$g=`uniform float rotation;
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
}`,Jg=`uniform vec3 diffuse;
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
}`,ie={alphahash_fragment:_p,alphahash_pars_fragment:vp,alphamap_fragment:yp,alphamap_pars_fragment:Mp,alphatest_fragment:Sp,alphatest_pars_fragment:wp,aomap_fragment:Ep,aomap_pars_fragment:Tp,batching_pars_vertex:Ap,batching_vertex:Rp,begin_vertex:Cp,beginnormal_vertex:Pp,bsdfs:Ip,iridescence_fragment:Lp,bumpmap_pars_fragment:Dp,clipping_planes_fragment:Up,clipping_planes_pars_fragment:Fp,clipping_planes_pars_vertex:Np,clipping_planes_vertex:kp,color_fragment:Op,color_pars_fragment:Bp,color_pars_vertex:zp,color_vertex:Hp,common:Vp,cube_uv_reflection_fragment:Gp,defaultnormal_vertex:Wp,displacementmap_pars_vertex:qp,displacementmap_vertex:Xp,emissivemap_fragment:jp,emissivemap_pars_fragment:Kp,colorspace_fragment:Yp,colorspace_pars_fragment:$p,envmap_fragment:Jp,envmap_common_pars_fragment:Zp,envmap_pars_fragment:Qp,envmap_pars_vertex:tm,envmap_physical_pars_fragment:um,envmap_vertex:em,fog_vertex:nm,fog_pars_vertex:im,fog_fragment:sm,fog_pars_fragment:rm,gradientmap_pars_fragment:am,lightmap_pars_fragment:om,lights_lambert_fragment:cm,lights_lambert_pars_fragment:lm,lights_pars_begin:hm,lights_toon_fragment:dm,lights_toon_pars_fragment:fm,lights_phong_fragment:pm,lights_phong_pars_fragment:mm,lights_physical_fragment:gm,lights_physical_pars_fragment:bm,lights_fragment_begin:xm,lights_fragment_maps:_m,lights_fragment_end:vm,logdepthbuf_fragment:ym,logdepthbuf_pars_fragment:Mm,logdepthbuf_pars_vertex:Sm,logdepthbuf_vertex:wm,map_fragment:Em,map_pars_fragment:Tm,map_particle_fragment:Am,map_particle_pars_fragment:Rm,metalnessmap_fragment:Cm,metalnessmap_pars_fragment:Pm,morphinstance_vertex:Im,morphcolor_vertex:Lm,morphnormal_vertex:Dm,morphtarget_pars_vertex:Um,morphtarget_vertex:Fm,normal_fragment_begin:Nm,normal_fragment_maps:km,normal_pars_fragment:Om,normal_pars_vertex:Bm,normal_vertex:zm,normalmap_pars_fragment:Hm,clearcoat_normal_fragment_begin:Vm,clearcoat_normal_fragment_maps:Gm,clearcoat_pars_fragment:Wm,iridescence_pars_fragment:qm,opaque_fragment:Xm,packing:jm,premultiplied_alpha_fragment:Km,project_vertex:Ym,dithering_fragment:$m,dithering_pars_fragment:Jm,roughnessmap_fragment:Zm,roughnessmap_pars_fragment:Qm,shadowmap_pars_fragment:tg,shadowmap_pars_vertex:eg,shadowmap_vertex:ng,shadowmask_pars_fragment:ig,skinbase_vertex:sg,skinning_pars_vertex:rg,skinning_vertex:ag,skinnormal_vertex:og,specularmap_fragment:cg,specularmap_pars_fragment:lg,tonemapping_fragment:hg,tonemapping_pars_fragment:ug,transmission_fragment:dg,transmission_pars_fragment:fg,uv_pars_fragment:pg,uv_pars_vertex:mg,uv_vertex:gg,worldpos_vertex:bg,background_vert:xg,background_frag:_g,backgroundCube_vert:vg,backgroundCube_frag:yg,cube_vert:Mg,cube_frag:Sg,depth_vert:wg,depth_frag:Eg,distanceRGBA_vert:Tg,distanceRGBA_frag:Ag,equirect_vert:Rg,equirect_frag:Cg,linedashed_vert:Pg,linedashed_frag:Ig,meshbasic_vert:Lg,meshbasic_frag:Dg,meshlambert_vert:Ug,meshlambert_frag:Fg,meshmatcap_vert:Ng,meshmatcap_frag:kg,meshnormal_vert:Og,meshnormal_frag:Bg,meshphong_vert:zg,meshphong_frag:Hg,meshphysical_vert:Vg,meshphysical_frag:Gg,meshtoon_vert:Wg,meshtoon_frag:qg,points_vert:Xg,points_frag:jg,shadow_vert:Kg,shadow_frag:Yg,sprite_vert:$g,sprite_frag:Jg},kt={common:{diffuse:{value:new ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ne}},envmap:{envMap:{value:null},envMapRotation:{value:new ne},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ne},normalScale:{value:new Ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ae(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0},uvTransform:{value:new ne}},sprite:{diffuse:{value:new ae(16777215)},opacity:{value:1},center:{value:new Ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}}},In={basic:{uniforms:Ke([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.fog]),vertexShader:ie.meshbasic_vert,fragmentShader:ie.meshbasic_frag},lambert:{uniforms:Ke([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new ae(0)}}]),vertexShader:ie.meshlambert_vert,fragmentShader:ie.meshlambert_frag},phong:{uniforms:Ke([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new ae(0)},specular:{value:new ae(1118481)},shininess:{value:30}}]),vertexShader:ie.meshphong_vert,fragmentShader:ie.meshphong_frag},standard:{uniforms:Ke([kt.common,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.roughnessmap,kt.metalnessmap,kt.fog,kt.lights,{emissive:{value:new ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag},toon:{uniforms:Ke([kt.common,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.gradientmap,kt.fog,kt.lights,{emissive:{value:new ae(0)}}]),vertexShader:ie.meshtoon_vert,fragmentShader:ie.meshtoon_frag},matcap:{uniforms:Ke([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,{matcap:{value:null}}]),vertexShader:ie.meshmatcap_vert,fragmentShader:ie.meshmatcap_frag},points:{uniforms:Ke([kt.points,kt.fog]),vertexShader:ie.points_vert,fragmentShader:ie.points_frag},dashed:{uniforms:Ke([kt.common,kt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ie.linedashed_vert,fragmentShader:ie.linedashed_frag},depth:{uniforms:Ke([kt.common,kt.displacementmap]),vertexShader:ie.depth_vert,fragmentShader:ie.depth_frag},normal:{uniforms:Ke([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,{opacity:{value:1}}]),vertexShader:ie.meshnormal_vert,fragmentShader:ie.meshnormal_frag},sprite:{uniforms:Ke([kt.sprite,kt.fog]),vertexShader:ie.sprite_vert,fragmentShader:ie.sprite_frag},background:{uniforms:{uvTransform:{value:new ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ie.background_vert,fragmentShader:ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ne}},vertexShader:ie.backgroundCube_vert,fragmentShader:ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ie.cube_vert,fragmentShader:ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ie.equirect_vert,fragmentShader:ie.equirect_frag},distanceRGBA:{uniforms:Ke([kt.common,kt.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ie.distanceRGBA_vert,fragmentShader:ie.distanceRGBA_frag},shadow:{uniforms:Ke([kt.lights,kt.fog,{color:{value:new ae(0)},opacity:{value:1}}]),vertexShader:ie.shadow_vert,fragmentShader:ie.shadow_frag}};In.physical={uniforms:Ke([In.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ne},clearcoatNormalScale:{value:new Ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ne},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ne},sheen:{value:0},sheenColor:{value:new ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ne},transmissionSamplerSize:{value:new Ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ne},attenuationDistance:{value:0},attenuationColor:{value:new ae(0)},specularColor:{value:new ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ne},anisotropyVector:{value:new Ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ne}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag};var jr={r:0,b:0,g:0},Ri=new Kn,Zg=new ge;function Qg(n,t,e,i,s,r,a){let o=new ae(0),c=r===!0?0:1,l,h,d=null,u=0,p=null;function g(E){let S=E.isScene===!0?E.background:null;return S&&S.isTexture&&(S=(E.backgroundBlurriness>0?e:t).get(S)),S}function b(E){let S=!1,_=g(E);_===null?f(o,c):_&&_.isColor&&(f(_,1),S=!0);let k=n.xr.getEnvironmentBlendMode();k==="additive"?i.buffers.color.setClear(0,0,0,1,a):k==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||S)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(E,S){let _=g(S);_&&(_.isCubeTexture||_.mapping===Ha)?(h===void 0&&(h=new ye(new di(1,1,1),new Pe({name:"BackgroundCubeMaterial",uniforms:Is(In.backgroundCube.uniforms),vertexShader:In.backgroundCube.vertexShader,fragmentShader:In.backgroundCube.fragmentShader,side:Ge,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(k,P,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ri.copy(S.backgroundRotation),Ri.x*=-1,Ri.y*=-1,Ri.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Ri.y*=-1,Ri.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Zg.makeRotationFromEuler(Ri)),h.material.toneMapped=le.getTransfer(_.colorSpace)!==me,(d!==_||u!==_.version||p!==n.toneMapping)&&(h.material.needsUpdate=!0,d=_,u=_.version,p=n.toneMapping),h.layers.enableAll(),E.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new ye(new fi(2,2),new Pe({name:"BackgroundMaterial",uniforms:Is(In.background.uniforms),vertexShader:In.background.vertexShader,fragmentShader:In.background.fragmentShader,side:hi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=le.getTransfer(_.colorSpace)!==me,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(d!==_||u!==_.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,d=_,u=_.version,p=n.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function f(E,S){E.getRGB(jr,Gu(n)),i.buffers.color.setClear(jr.r,jr.g,jr.b,S,a)}return{getClearColor:function(){return o},setClearColor:function(E,S=1){o.set(E),c=S,f(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(E){c=E,f(o,c)},render:b,addToRenderList:m}}function tb(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(v,L,Y,W,Q){let ot=!1,Z=d(W,Y,L);r!==Z&&(r=Z,l(r.object)),ot=p(v,W,Y,Q),ot&&g(v,W,Y,Q),Q!==null&&t.update(Q,n.ELEMENT_ARRAY_BUFFER),(ot||a)&&(a=!1,_(v,L,Y,W),Q!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(Q).buffer))}function c(){return n.createVertexArray()}function l(v){return n.bindVertexArray(v)}function h(v){return n.deleteVertexArray(v)}function d(v,L,Y){let W=Y.wireframe===!0,Q=i[v.id];Q===void 0&&(Q={},i[v.id]=Q);let ot=Q[L.id];ot===void 0&&(ot={},Q[L.id]=ot);let Z=ot[W];return Z===void 0&&(Z=u(c()),ot[W]=Z),Z}function u(v){let L=[],Y=[],W=[];for(let Q=0;Q<e;Q++)L[Q]=0,Y[Q]=0,W[Q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:Y,attributeDivisors:W,object:v,attributes:{},index:null}}function p(v,L,Y,W){let Q=r.attributes,ot=L.attributes,Z=0,ht=Y.getAttributes();for(let et in ht)if(ht[et].location>=0){let Ut=Q[et],Ft=ot[et];if(Ft===void 0&&(et==="instanceMatrix"&&v.instanceMatrix&&(Ft=v.instanceMatrix),et==="instanceColor"&&v.instanceColor&&(Ft=v.instanceColor)),Ut===void 0||Ut.attribute!==Ft||Ft&&Ut.data!==Ft.data)return!0;Z++}return r.attributesNum!==Z||r.index!==W}function g(v,L,Y,W){let Q={},ot=L.attributes,Z=0,ht=Y.getAttributes();for(let et in ht)if(ht[et].location>=0){let Ut=ot[et];Ut===void 0&&(et==="instanceMatrix"&&v.instanceMatrix&&(Ut=v.instanceMatrix),et==="instanceColor"&&v.instanceColor&&(Ut=v.instanceColor));let Ft={};Ft.attribute=Ut,Ut&&Ut.data&&(Ft.data=Ut.data),Q[et]=Ft,Z++}r.attributes=Q,r.attributesNum=Z,r.index=W}function b(){let v=r.newAttributes;for(let L=0,Y=v.length;L<Y;L++)v[L]=0}function m(v){f(v,0)}function f(v,L){let Y=r.newAttributes,W=r.enabledAttributes,Q=r.attributeDivisors;Y[v]=1,W[v]===0&&(n.enableVertexAttribArray(v),W[v]=1),Q[v]!==L&&(n.vertexAttribDivisor(v,L),Q[v]=L)}function E(){let v=r.newAttributes,L=r.enabledAttributes;for(let Y=0,W=L.length;Y<W;Y++)L[Y]!==v[Y]&&(n.disableVertexAttribArray(Y),L[Y]=0)}function S(v,L,Y,W,Q,ot,Z){Z===!0?n.vertexAttribIPointer(v,L,Y,Q,ot):n.vertexAttribPointer(v,L,Y,W,Q,ot)}function _(v,L,Y,W){b();let Q=W.attributes,ot=Y.getAttributes(),Z=L.defaultAttributeValues;for(let ht in ot){let et=ot[ht];if(et.location>=0){let It=Q[ht];if(It===void 0&&(ht==="instanceMatrix"&&v.instanceMatrix&&(It=v.instanceMatrix),ht==="instanceColor"&&v.instanceColor&&(It=v.instanceColor)),It!==void 0){let Ut=It.normalized,Ft=It.itemSize,Yt=t.get(It);if(Yt===void 0)continue;let se=Yt.buffer,st=Yt.type,j=Yt.bytesPerElement,it=st===n.INT||st===n.UNSIGNED_INT||It.gpuType===bl;if(It.isInterleavedBufferAttribute){let lt=It.data,St=lt.stride,Nt=It.offset;if(lt.isInstancedInterleavedBuffer){for(let vt=0;vt<et.locationSize;vt++)f(et.location+vt,lt.meshPerAttribute);v.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let vt=0;vt<et.locationSize;vt++)m(et.location+vt);n.bindBuffer(n.ARRAY_BUFFER,se);for(let vt=0;vt<et.locationSize;vt++)S(et.location+vt,Ft/et.locationSize,st,Ut,St*j,(Nt+Ft/et.locationSize*vt)*j,it)}else{if(It.isInstancedBufferAttribute){for(let lt=0;lt<et.locationSize;lt++)f(et.location+lt,It.meshPerAttribute);v.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=It.meshPerAttribute*It.count)}else for(let lt=0;lt<et.locationSize;lt++)m(et.location+lt);n.bindBuffer(n.ARRAY_BUFFER,se);for(let lt=0;lt<et.locationSize;lt++)S(et.location+lt,Ft/et.locationSize,st,Ut,Ft*j,Ft/et.locationSize*lt*j,it)}}else if(Z!==void 0){let Ut=Z[ht];if(Ut!==void 0)switch(Ut.length){case 2:n.vertexAttrib2fv(et.location,Ut);break;case 3:n.vertexAttrib3fv(et.location,Ut);break;case 4:n.vertexAttrib4fv(et.location,Ut);break;default:n.vertexAttrib1fv(et.location,Ut)}}}}E()}function k(){O();for(let v in i){let L=i[v];for(let Y in L){let W=L[Y];for(let Q in W)h(W[Q].object),delete W[Q];delete L[Y]}delete i[v]}}function P(v){if(i[v.id]===void 0)return;let L=i[v.id];for(let Y in L){let W=L[Y];for(let Q in W)h(W[Q].object),delete W[Q];delete L[Y]}delete i[v.id]}function D(v){for(let L in i){let Y=i[L];if(Y[v.id]===void 0)continue;let W=Y[v.id];for(let Q in W)h(W[Q].object),delete W[Q];delete Y[v.id]}}function O(){y(),a=!0,r!==s&&(r=s,l(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:O,resetDefaultState:y,dispose:k,releaseStatesOfGeometry:P,releaseStatesOfProgram:D,initAttributes:b,enableAttribute:m,disableUnusedAttributes:E}}function eb(n,t,e){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),e.update(h,i,1)}function a(l,h,d){d!==0&&(n.drawArraysInstanced(i,l,h,d),e.update(h,i,d))}function o(l,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,d);let p=0;for(let g=0;g<d;g++)p+=h[g];e.update(p,i,1)}function c(l,h,d,u){if(d===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)a(l[g],h[g],u[g]);else{p.multiDrawArraysInstancedWEBGL(i,l,0,h,0,u,0,d);let g=0;for(let b=0;b<d;b++)g+=h[b]*u[b];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function nb(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let D=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(D){return!(D!==Qe&&i.convert(D)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(D){let O=D===Gi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(D!==Xn&&i.convert(D)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&D!==pn&&!O)}function c(D){if(D==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";D="mediump"}return D==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),E=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),k=g>0,P=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:p,maxVertexTextures:g,maxTextureSize:b,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:E,maxVaryings:S,maxFragmentUniforms:_,vertexTextures:k,maxSamples:P}}function ib(n){let t=this,e=null,i=0,s=!1,r=!1,a=new wn,o=new ne,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let p=d.length!==0||u||i!==0||s;return s=u,i=d.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,p){let g=d.clippingPlanes,b=d.clipIntersection,m=d.clipShadows,f=n.get(d);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let E=r?0:i,S=E*4,_=f.clippingState||null;c.value=_,_=h(g,u,S,p);for(let k=0;k!==S;++k)_[k]=e[k];f.clippingState=_,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=E}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,u,p,g){let b=d!==null?d.length:0,m=null;if(b!==0){if(m=c.value,g!==!0||m===null){let f=p+b*4,E=u.matrixWorldInverse;o.getNormalMatrix(E),(m===null||m.length<f)&&(m=new Float32Array(f));for(let S=0,_=p;S!==b;++S,_+=4)a.copy(d[S]).applyMatrix4(E,o),a.normal.toArray(m,_),m[_+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=b,t.numIntersection=0,m}}function sb(n){let t=new WeakMap;function e(a,o){return o===nc?a.mapping=As:o===ic&&(a.mapping=Rs),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===nc||o===ic)if(t.has(a)){let c=t.get(a).texture;return e(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new Nc(c.height);return l.fromEquirectangularTexture(n,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var dr=class extends _a{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},_s=4,Hh=[.125,.215,.35,.446,.526,.582],Li=20,ko=new dr,Vh=new ae,Oo=null,Bo=0,zo=0,Ho=!1,Pi=(1+Math.sqrt(5))/2,gs=1/Pi,Gh=[new B(-Pi,gs,0),new B(Pi,gs,0),new B(-gs,0,Pi),new B(gs,0,Pi),new B(0,Pi,-gs),new B(0,Pi,gs),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)],Ma=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){Oo=this._renderer.getRenderTarget(),Bo=this._renderer.getActiveCubeFace(),zo=this._renderer.getActiveMipmapLevel(),Ho=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Oo,Bo,zo),this._renderer.xr.enabled=Ho,t.scissorTest=!1,Kr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===As||t.mapping===Rs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Oo=this._renderer.getRenderTarget(),Bo=this._renderer.getActiveCubeFace(),zo=this._renderer.getActiveMipmapLevel(),Ho=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:$e,minFilter:$e,generateMipmaps:!1,type:Gi,format:Qe,colorSpace:pi,depthBuffer:!1},s=Wh(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Wh(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=rb(r)),this._blurMaterial=ab(r,t,e)}return s}_compileMaterial(t){let e=new ye(this._lodPlanes[0],t);this._renderer.compile(e,ko)}_sceneToCubeUV(t,e,i,s){let o=new Ye(90,1,e,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(Vh),h.toneMapping=li,h.autoClear=!1;let p=new ga({name:"PMREM.Background",side:Ge,depthWrite:!1,depthTest:!1}),g=new ye(new di,p),b=!1,m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,b=!0):(p.color.copy(Vh),b=!0);for(let f=0;f<6;f++){let E=f%3;E===0?(o.up.set(0,c[f],0),o.lookAt(l[f],0,0)):E===1?(o.up.set(0,0,c[f]),o.lookAt(0,l[f],0)):(o.up.set(0,c[f],0),o.lookAt(0,0,l[f]));let S=this._cubeSize;Kr(s,E*S,f>2?S:0,S,S),h.setRenderTarget(s),b&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=u,h.autoClear=d,t.background=m}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===As||t.mapping===Rs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=qh());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new ye(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let c=this._cubeSize;Kr(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(a,ko)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Gh[(s-r-1)%Gh.length];this._blur(t,r-1,r,a,o)}e.autoClear=i}_blur(t,e,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new ye(this._lodPlanes[s],l),u=l.uniforms,p=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Li-1),b=r/g,m=isFinite(r)?1+Math.floor(h*b):Li;m>Li&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Li}`);let f=[],E=0;for(let D=0;D<Li;++D){let O=D/b,y=Math.exp(-O*O/2);f.push(y),D===0?E+=y:D<m&&(E+=2*y)}for(let D=0;D<f.length;D++)f[D]=f[D]/E;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=f,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:S}=this;u.dTheta.value=g,u.mipInt.value=S-i;let _=this._sizeLods[s],k=3*_*(s>S-_s?s-S+_s:0),P=4*(this._cubeSize-_);Kr(e,k,P,3*_,2*_),c.setRenderTarget(e),c.render(d,ko)}};function rb(n){let t=[],e=[],i=[],s=n,r=n-_s+1+Hh.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let c=1/o;a>n-_s?c=Hh[a-n+_s-1]:a===0&&(c=0),i.push(c);let l=1/(o-2),h=-l,d=1+l,u=[h,h,d,h,d,d,h,h,d,d,h,d],p=6,g=6,b=3,m=2,f=1,E=new Float32Array(b*g*p),S=new Float32Array(m*g*p),_=new Float32Array(f*g*p);for(let P=0;P<p;P++){let D=P%3*2/3-1,O=P>2?0:-1,y=[D,O,0,D+2/3,O,0,D+2/3,O+1,0,D,O,0,D+2/3,O+1,0,D,O+1,0];E.set(y,b*g*P),S.set(u,m*g*P);let v=[P,P,P,P,P,P];_.set(v,f*g*P)}let k=new Be;k.setAttribute("position",new Me(E,b)),k.setAttribute("uv",new Me(S,m)),k.setAttribute("faceIndex",new Me(_,f)),t.push(k),s>_s&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Wh(n,t,e){let i=new mn(n,t,e);return i.texture.mapping=Ha,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Kr(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function ab(n,t,e){let i=new Float32Array(Li),s=new B(0,1,0);return new Pe({name:"SphericalGaussianBlur",defines:{n:Li,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:wl(),fragmentShader:`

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
		`,blending:ci,depthTest:!1,depthWrite:!1})}function qh(){return new Pe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:wl(),fragmentShader:`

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
		`,blending:ci,depthTest:!1,depthWrite:!1})}function Xh(){return new Pe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:wl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ci,depthTest:!1,depthWrite:!1})}function wl(){return`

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
	`}function ob(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){let c=o.mapping,l=c===nc||c===ic,h=c===As||c===Rs;if(l||h){let d=t.get(o),u=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return e===null&&(e=new Ma(n)),d=l?e.fromEquirectangular(o,d):e.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{let p=o.image;return l&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new Ma(n)),d=l?e.fromEquirectangular(o):e.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function cb(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&er("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function lb(n,t,e,i){let s={},r=new WeakMap;function a(d){let u=d.target;u.index!==null&&t.remove(u.index);for(let g in u.attributes)t.remove(u.attributes[g]);for(let g in u.morphAttributes){let b=u.morphAttributes[g];for(let m=0,f=b.length;m<f;m++)t.remove(b[m])}u.removeEventListener("dispose",a),delete s[u.id];let p=r.get(u);p&&(t.remove(p),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(d,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,e.memory.geometries++),u}function c(d){let u=d.attributes;for(let g in u)t.update(u[g],n.ARRAY_BUFFER);let p=d.morphAttributes;for(let g in p){let b=p[g];for(let m=0,f=b.length;m<f;m++)t.update(b[m],n.ARRAY_BUFFER)}}function l(d){let u=[],p=d.index,g=d.attributes.position,b=0;if(p!==null){let E=p.array;b=p.version;for(let S=0,_=E.length;S<_;S+=3){let k=E[S+0],P=E[S+1],D=E[S+2];u.push(k,P,P,D,D,k)}}else if(g!==void 0){let E=g.array;b=g.version;for(let S=0,_=E.length/3-1;S<_;S+=3){let k=S+0,P=S+1,D=S+2;u.push(k,P,P,D,D,k)}}else return;let m=new(zu(u)?xa:ba)(u,1);m.version=b;let f=r.get(d);f&&t.remove(f),r.set(d,m)}function h(d){let u=r.get(d);if(u){let p=d.index;p!==null&&u.version<p.version&&l(d)}else l(d);return r.get(d)}return{get:o,update:c,getWireframeAttribute:h}}function hb(n,t,e){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,p){n.drawElements(i,p,r,u*a),e.update(p,i,1)}function l(u,p,g){g!==0&&(n.drawElementsInstanced(i,p,r,u*a,g),e.update(p,i,g))}function h(u,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,u,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];e.update(m,i,1)}function d(u,p,g,b){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<u.length;f++)l(u[f]/a,p[f],b[f]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,r,u,0,b,0,g);let f=0;for(let E=0;E<g;E++)f+=p[E]*b[E];e.update(f,i,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function ub(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function db(n,t,e){let i=new WeakMap,s=new we;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==d){let y=function(){D.dispose(),i.delete(o),o.removeEventListener("dispose",y)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],E=o.morphAttributes.color||[],S=0;p===!0&&(S=1),g===!0&&(S=2),b===!0&&(S=3);let _=o.attributes.position.count*S,k=1;_>t.maxTextureSize&&(k=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let P=new Float32Array(_*k*4*d),D=new ma(P,_,k,d);D.type=pn,D.needsUpdate=!0;let O=S*4;for(let v=0;v<d;v++){let L=m[v],Y=f[v],W=E[v],Q=_*k*4*v;for(let ot=0;ot<L.count;ot++){let Z=ot*O;p===!0&&(s.fromBufferAttribute(L,ot),P[Q+Z+0]=s.x,P[Q+Z+1]=s.y,P[Q+Z+2]=s.z,P[Q+Z+3]=0),g===!0&&(s.fromBufferAttribute(Y,ot),P[Q+Z+4]=s.x,P[Q+Z+5]=s.y,P[Q+Z+6]=s.z,P[Q+Z+7]=0),b===!0&&(s.fromBufferAttribute(W,ot),P[Q+Z+8]=s.x,P[Q+Z+9]=s.y,P[Q+Z+10]=s.z,P[Q+Z+11]=W.itemSize===4?s.w:1)}}u={count:d,texture:D,size:new Ct(_,k)},i.set(o,u),o.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let p=0;for(let b=0;b<l.length;b++)p+=l[b];let g=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function fb(n,t,e,i){let s=new WeakMap;function r(c){let l=i.render.frame,h=c.geometry,d=t.get(c,h);if(s.get(d)!==l&&(t.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return d}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}var Sa=class extends tn{constructor(t,e,i,s,r,a,o,c,l,h=Ms){if(h!==Ms&&h!==Ps)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Ms&&(i=Fi),i===void 0&&h===Ps&&(i=Cs),super(null,s,r,a,o,c,h,i,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:We,this.minFilter=c!==void 0?c:We,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},qu=new tn,jh=new Sa(1,1),Xu=new ma,ju=new hr,Ku=new va,Kh=[],Yh=[],$h=new Float32Array(16),Jh=new Float32Array(9),Zh=new Float32Array(4);function Ns(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Kh[s];if(r===void 0&&(r=new Float32Array(s),Kh[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Le(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function De(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Ga(n,t){let e=Yh[t];e===void 0&&(e=new Int32Array(t),Yh[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function pb(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function mb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;n.uniform2fv(this.addr,t),De(e,t)}}function gb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Le(e,t))return;n.uniform3fv(this.addr,t),De(e,t)}}function bb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;n.uniform4fv(this.addr,t),De(e,t)}}function xb(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Le(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),De(e,t)}else{if(Le(e,i))return;Zh.set(i),n.uniformMatrix2fv(this.addr,!1,Zh),De(e,i)}}function _b(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Le(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),De(e,t)}else{if(Le(e,i))return;Jh.set(i),n.uniformMatrix3fv(this.addr,!1,Jh),De(e,i)}}function vb(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Le(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),De(e,t)}else{if(Le(e,i))return;$h.set(i),n.uniformMatrix4fv(this.addr,!1,$h),De(e,i)}}function yb(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Mb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;n.uniform2iv(this.addr,t),De(e,t)}}function Sb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;n.uniform3iv(this.addr,t),De(e,t)}}function wb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;n.uniform4iv(this.addr,t),De(e,t)}}function Eb(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Tb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;n.uniform2uiv(this.addr,t),De(e,t)}}function Ab(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;n.uniform3uiv(this.addr,t),De(e,t)}}function Rb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;n.uniform4uiv(this.addr,t),De(e,t)}}function Cb(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(jh.compareFunction=Ou,r=jh):r=qu,e.setTexture2D(t||r,s)}function Pb(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||ju,s)}function Ib(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Ku,s)}function Lb(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Xu,s)}function Db(n){switch(n){case 5126:return pb;case 35664:return mb;case 35665:return gb;case 35666:return bb;case 35674:return xb;case 35675:return _b;case 35676:return vb;case 5124:case 35670:return yb;case 35667:case 35671:return Mb;case 35668:case 35672:return Sb;case 35669:case 35673:return wb;case 5125:return Eb;case 36294:return Tb;case 36295:return Ab;case 36296:return Rb;case 35678:case 36198:case 36298:case 36306:case 35682:return Cb;case 35679:case 36299:case 36307:return Pb;case 35680:case 36300:case 36308:case 36293:return Ib;case 36289:case 36303:case 36311:case 36292:return Lb}}function Ub(n,t){n.uniform1fv(this.addr,t)}function Fb(n,t){let e=Ns(t,this.size,2);n.uniform2fv(this.addr,e)}function Nb(n,t){let e=Ns(t,this.size,3);n.uniform3fv(this.addr,e)}function kb(n,t){let e=Ns(t,this.size,4);n.uniform4fv(this.addr,e)}function Ob(n,t){let e=Ns(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Bb(n,t){let e=Ns(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function zb(n,t){let e=Ns(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Hb(n,t){n.uniform1iv(this.addr,t)}function Vb(n,t){n.uniform2iv(this.addr,t)}function Gb(n,t){n.uniform3iv(this.addr,t)}function Wb(n,t){n.uniform4iv(this.addr,t)}function qb(n,t){n.uniform1uiv(this.addr,t)}function Xb(n,t){n.uniform2uiv(this.addr,t)}function jb(n,t){n.uniform3uiv(this.addr,t)}function Kb(n,t){n.uniform4uiv(this.addr,t)}function Yb(n,t,e){let i=this.cache,s=t.length,r=Ga(e,s);Le(i,r)||(n.uniform1iv(this.addr,r),De(i,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||qu,r[a])}function $b(n,t,e){let i=this.cache,s=t.length,r=Ga(e,s);Le(i,r)||(n.uniform1iv(this.addr,r),De(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||ju,r[a])}function Jb(n,t,e){let i=this.cache,s=t.length,r=Ga(e,s);Le(i,r)||(n.uniform1iv(this.addr,r),De(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Ku,r[a])}function Zb(n,t,e){let i=this.cache,s=t.length,r=Ga(e,s);Le(i,r)||(n.uniform1iv(this.addr,r),De(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Xu,r[a])}function Qb(n){switch(n){case 5126:return Ub;case 35664:return Fb;case 35665:return Nb;case 35666:return kb;case 35674:return Ob;case 35675:return Bb;case 35676:return zb;case 5124:case 35670:return Hb;case 35667:case 35671:return Vb;case 35668:case 35672:return Gb;case 35669:case 35673:return Wb;case 5125:return qb;case 36294:return Xb;case 36295:return jb;case 36296:return Kb;case 35678:case 36198:case 36298:case 36306:case 35682:return Yb;case 35679:case 36299:case 36307:return $b;case 35680:case 36300:case 36308:case 36293:return Jb;case 36289:case 36303:case 36311:case 36292:return Zb}}var kc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Db(e.type)}},Oc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Qb(e.type)}},Bc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},Vo=/(\w+)(\])?(\[|\.)?/g;function Qh(n,t){n.seq.push(t),n.map[t.id]=t}function t0(n,t,e){let i=n.name,s=i.length;for(Vo.lastIndex=0;;){let r=Vo.exec(i),a=Vo.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Qh(e,l===void 0?new kc(o,n,t):new Oc(o,n,t));break}else{let d=e.map[o];d===void 0&&(d=new Bc(o),Qh(e,d)),e=d}}}var Es=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);t0(r,a,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function tu(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var e0=37297,n0=0;function i0(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var eu=new ne;function s0(n){le._getMatrix(eu,le.workingColorSpace,n);let t=`mat3( ${eu.elements.map(e=>e.toFixed(4))} )`;switch(le.getTransfer(n)){case Va:return[t,"LinearTransferOETF"];case me:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function nu(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+i0(n.getShaderSource(t),a)}else return s}function r0(n,t){let e=s0(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function a0(n,t){let e;switch(t){case df:e="Linear";break;case ff:e="Reinhard";break;case pf:e="Cineon";break;case mf:e="ACESFilmic";break;case bf:e="AgX";break;case xf:e="Neutral";break;case gf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Yr=new B;function o0(){le.getLuminanceCoefficients(Yr);let n=Yr.x.toFixed(4),t=Yr.y.toFixed(4),e=Yr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function c0(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(nr).join(`
`)}function l0(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function h0(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function nr(n){return n!==""}function iu(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function su(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var u0=/^[ \t]*#include +<([\w\d./]+)>/gm;function zc(n){return n.replace(u0,f0)}var d0=new Map;function f0(n,t){let e=ie[t];if(e===void 0){let i=d0.get(t);if(i!==void 0)e=ie[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return zc(e)}var p0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ru(n){return n.replace(p0,m0)}function m0(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function au(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function g0(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Su?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Xd?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Hn&&(t="SHADOWMAP_TYPE_VSM"),t}function b0(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case As:case Rs:t="ENVMAP_TYPE_CUBE";break;case Ha:t="ENVMAP_TYPE_CUBE_UV";break}return t}function x0(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Rs&&(t="ENVMAP_MODE_REFRACTION"),t}function _0(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case wu:t="ENVMAP_BLENDING_MULTIPLY";break;case hf:t="ENVMAP_BLENDING_MIX";break;case uf:t="ENVMAP_BLENDING_ADD";break}return t}function v0(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function y0(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=g0(e),l=b0(e),h=x0(e),d=_0(e),u=v0(e),p=c0(e),g=l0(r),b=s.createProgram(),m,f,E=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(nr).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(nr).join(`
`),f.length>0&&(f+=`
`)):(m=[au(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(nr).join(`
`),f=[au(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==li?"#define TONE_MAPPING":"",e.toneMapping!==li?ie.tonemapping_pars_fragment:"",e.toneMapping!==li?a0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ie.colorspace_pars_fragment,r0("linearToOutputTexel",e.outputColorSpace),o0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(nr).join(`
`)),a=zc(a),a=iu(a,e),a=su(a,e),o=zc(o),o=iu(o,e),o=su(o,e),a=ru(a),o=ru(o),e.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",e.glslVersion===_h?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===_h?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let S=E+m+a,_=E+f+o,k=tu(s,s.VERTEX_SHADER,S),P=tu(s,s.FRAGMENT_SHADER,_);s.attachShader(b,k),s.attachShader(b,P),e.index0AttributeName!==void 0?s.bindAttribLocation(b,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(b,0,"position"),s.linkProgram(b);function D(L){if(n.debug.checkShaderErrors){let Y=s.getProgramInfoLog(b).trim(),W=s.getShaderInfoLog(k).trim(),Q=s.getShaderInfoLog(P).trim(),ot=!0,Z=!0;if(s.getProgramParameter(b,s.LINK_STATUS)===!1)if(ot=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,b,k,P);else{let ht=nu(s,k,"vertex"),et=nu(s,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(b,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+Y+`
`+ht+`
`+et)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):(W===""||Q==="")&&(Z=!1);Z&&(L.diagnostics={runnable:ot,programLog:Y,vertexShader:{log:W,prefix:m},fragmentShader:{log:Q,prefix:f}})}s.deleteShader(k),s.deleteShader(P),O=new Es(s,b),y=h0(s,b)}let O;this.getUniforms=function(){return O===void 0&&D(this),O};let y;this.getAttributes=function(){return y===void 0&&D(this),y};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(b,e0)),v},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(b),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=n0++,this.cacheKey=t,this.usedTimes=1,this.program=b,this.vertexShader=k,this.fragmentShader=P,this}var M0=0,Hc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Vc(t),e.set(t,i)),i}},Vc=class{constructor(t){this.id=M0++,this.code=t,this.usedTimes=0}};function S0(n,t,e,i,s,r,a){let o=new ur,c=new Hc,l=new Set,h=[],d=s.logarithmicDepthBuffer,u=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(y){return l.add(y),y===0?"uv":`uv${y}`}function m(y,v,L,Y,W){let Q=Y.fog,ot=W.geometry,Z=y.isMeshStandardMaterial?Y.environment:null,ht=(y.isMeshStandardMaterial?e:t).get(y.envMap||Z),et=ht&&ht.mapping===Ha?ht.image.height:null,It=g[y.type];y.precision!==null&&(p=s.getMaxPrecision(y.precision),p!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",p,"instead."));let Ut=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,Ft=Ut!==void 0?Ut.length:0,Yt=0;ot.morphAttributes.position!==void 0&&(Yt=1),ot.morphAttributes.normal!==void 0&&(Yt=2),ot.morphAttributes.color!==void 0&&(Yt=3);let se,st,j,it;if(It){let re=In[It];se=re.vertexShader,st=re.fragmentShader}else se=y.vertexShader,st=y.fragmentShader,c.update(y),j=c.getVertexShaderID(y),it=c.getFragmentShaderID(y);let lt=n.getRenderTarget(),St=n.state.buffers.depth.getReversed(),Nt=W.isInstancedMesh===!0,vt=W.isBatchedMesh===!0,zt=!!y.map,rt=!!y.matcap,xt=!!ht,A=!!y.aoMap,Bt=!!y.lightMap,gt=!!y.bumpMap,Rt=!!y.normalMap,wt=!!y.displacementMap,Xt=!!y.emissiveMap,Ot=!!y.metalnessMap,T=!!y.roughnessMap,w=y.anisotropy>0,X=y.clearcoat>0,ct=y.dispersion>0,x=y.iridescence>0,R=y.sheen>0,F=y.transmission>0,U=w&&!!y.anisotropyMap,tt=X&&!!y.clearcoatMap,nt=X&&!!y.clearcoatNormalMap,q=X&&!!y.clearcoatRoughnessMap,pt=x&&!!y.iridescenceMap,Et=x&&!!y.iridescenceThicknessMap,mt=R&&!!y.sheenColorMap,dt=R&&!!y.sheenRoughnessMap,_t=!!y.specularMap,$=!!y.specularColorMap,Dt=!!y.specularIntensityMap,I=F&&!!y.transmissionMap,K=F&&!!y.thicknessMap,V=!!y.gradientMap,J=!!y.alphaMap,Tt=y.alphaTest>0,Mt=!!y.alphaHash,Gt=!!y.extensions,$t=li;y.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&($t=n.toneMapping);let he={shaderID:It,shaderType:y.type,shaderName:y.name,vertexShader:se,fragmentShader:st,defines:y.defines,customVertexShaderID:j,customFragmentShaderID:it,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:p,batching:vt,batchingColor:vt&&W._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&W.instanceColor!==null,instancingMorph:Nt&&W.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:lt===null?n.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:pi,alphaToCoverage:!!y.alphaToCoverage,map:zt,matcap:rt,envMap:xt,envMapMode:xt&&ht.mapping,envMapCubeUVHeight:et,aoMap:A,lightMap:Bt,bumpMap:gt,normalMap:Rt,displacementMap:u&&wt,emissiveMap:Xt,normalMapObjectSpace:Rt&&y.normalMapType===Sf,normalMapTangentSpace:Rt&&y.normalMapType===Mf,metalnessMap:Ot,roughnessMap:T,anisotropy:w,anisotropyMap:U,clearcoat:X,clearcoatMap:tt,clearcoatNormalMap:nt,clearcoatRoughnessMap:q,dispersion:ct,iridescence:x,iridescenceMap:pt,iridescenceThicknessMap:Et,sheen:R,sheenColorMap:mt,sheenRoughnessMap:dt,specularMap:_t,specularColorMap:$,specularIntensityMap:Dt,transmission:F,transmissionMap:I,thicknessMap:K,gradientMap:V,opaque:y.transparent===!1&&y.blending===ys&&y.alphaToCoverage===!1,alphaMap:J,alphaTest:Tt,alphaHash:Mt,combine:y.combine,mapUv:zt&&b(y.map.channel),aoMapUv:A&&b(y.aoMap.channel),lightMapUv:Bt&&b(y.lightMap.channel),bumpMapUv:gt&&b(y.bumpMap.channel),normalMapUv:Rt&&b(y.normalMap.channel),displacementMapUv:wt&&b(y.displacementMap.channel),emissiveMapUv:Xt&&b(y.emissiveMap.channel),metalnessMapUv:Ot&&b(y.metalnessMap.channel),roughnessMapUv:T&&b(y.roughnessMap.channel),anisotropyMapUv:U&&b(y.anisotropyMap.channel),clearcoatMapUv:tt&&b(y.clearcoatMap.channel),clearcoatNormalMapUv:nt&&b(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&b(y.clearcoatRoughnessMap.channel),iridescenceMapUv:pt&&b(y.iridescenceMap.channel),iridescenceThicknessMapUv:Et&&b(y.iridescenceThicknessMap.channel),sheenColorMapUv:mt&&b(y.sheenColorMap.channel),sheenRoughnessMapUv:dt&&b(y.sheenRoughnessMap.channel),specularMapUv:_t&&b(y.specularMap.channel),specularColorMapUv:$&&b(y.specularColorMap.channel),specularIntensityMapUv:Dt&&b(y.specularIntensityMap.channel),transmissionMapUv:I&&b(y.transmissionMap.channel),thicknessMapUv:K&&b(y.thicknessMap.channel),alphaMapUv:J&&b(y.alphaMap.channel),vertexTangents:!!ot.attributes.tangent&&(Rt||w),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!ot.attributes.uv&&(zt||J),fog:!!Q,useFog:y.fog===!0,fogExp2:!!Q&&Q.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:St,skinning:W.isSkinnedMesh===!0,morphTargets:ot.morphAttributes.position!==void 0,morphNormals:ot.morphAttributes.normal!==void 0,morphColors:ot.morphAttributes.color!==void 0,morphTargetsCount:Ft,morphTextureStride:Yt,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:$t,decodeVideoTexture:zt&&y.map.isVideoTexture===!0&&le.getTransfer(y.map.colorSpace)===me,decodeVideoTextureEmissive:Xt&&y.emissiveMap.isVideoTexture===!0&&le.getTransfer(y.emissiveMap.colorSpace)===me,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Vn,flipSided:y.side===Ge,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Gt&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Gt&&y.extensions.multiDraw===!0||vt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return he.vertexUv1s=l.has(1),he.vertexUv2s=l.has(2),he.vertexUv3s=l.has(3),l.clear(),he}function f(y){let v=[];if(y.shaderID?v.push(y.shaderID):(v.push(y.customVertexShaderID),v.push(y.customFragmentShaderID)),y.defines!==void 0)for(let L in y.defines)v.push(L),v.push(y.defines[L]);return y.isRawShaderMaterial===!1&&(E(v,y),S(v,y),v.push(n.outputColorSpace)),v.push(y.customProgramCacheKey),v.join()}function E(y,v){y.push(v.precision),y.push(v.outputColorSpace),y.push(v.envMapMode),y.push(v.envMapCubeUVHeight),y.push(v.mapUv),y.push(v.alphaMapUv),y.push(v.lightMapUv),y.push(v.aoMapUv),y.push(v.bumpMapUv),y.push(v.normalMapUv),y.push(v.displacementMapUv),y.push(v.emissiveMapUv),y.push(v.metalnessMapUv),y.push(v.roughnessMapUv),y.push(v.anisotropyMapUv),y.push(v.clearcoatMapUv),y.push(v.clearcoatNormalMapUv),y.push(v.clearcoatRoughnessMapUv),y.push(v.iridescenceMapUv),y.push(v.iridescenceThicknessMapUv),y.push(v.sheenColorMapUv),y.push(v.sheenRoughnessMapUv),y.push(v.specularMapUv),y.push(v.specularColorMapUv),y.push(v.specularIntensityMapUv),y.push(v.transmissionMapUv),y.push(v.thicknessMapUv),y.push(v.combine),y.push(v.fogExp2),y.push(v.sizeAttenuation),y.push(v.morphTargetsCount),y.push(v.morphAttributeCount),y.push(v.numDirLights),y.push(v.numPointLights),y.push(v.numSpotLights),y.push(v.numSpotLightMaps),y.push(v.numHemiLights),y.push(v.numRectAreaLights),y.push(v.numDirLightShadows),y.push(v.numPointLightShadows),y.push(v.numSpotLightShadows),y.push(v.numSpotLightShadowsWithMaps),y.push(v.numLightProbes),y.push(v.shadowMapType),y.push(v.toneMapping),y.push(v.numClippingPlanes),y.push(v.numClipIntersection),y.push(v.depthPacking)}function S(y,v){o.disableAll(),v.supportsVertexTextures&&o.enable(0),v.instancing&&o.enable(1),v.instancingColor&&o.enable(2),v.instancingMorph&&o.enable(3),v.matcap&&o.enable(4),v.envMap&&o.enable(5),v.normalMapObjectSpace&&o.enable(6),v.normalMapTangentSpace&&o.enable(7),v.clearcoat&&o.enable(8),v.iridescence&&o.enable(9),v.alphaTest&&o.enable(10),v.vertexColors&&o.enable(11),v.vertexAlphas&&o.enable(12),v.vertexUv1s&&o.enable(13),v.vertexUv2s&&o.enable(14),v.vertexUv3s&&o.enable(15),v.vertexTangents&&o.enable(16),v.anisotropy&&o.enable(17),v.alphaHash&&o.enable(18),v.batching&&o.enable(19),v.dispersion&&o.enable(20),v.batchingColor&&o.enable(21),y.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reverseDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),y.push(o.mask)}function _(y){let v=g[y.type],L;if(v){let Y=In[v];L=fp.clone(Y.uniforms)}else L=y.uniforms;return L}function k(y,v){let L;for(let Y=0,W=h.length;Y<W;Y++){let Q=h[Y];if(Q.cacheKey===v){L=Q,++L.usedTimes;break}}return L===void 0&&(L=new y0(n,v,y,r),h.push(L)),L}function P(y){if(--y.usedTimes===0){let v=h.indexOf(y);h[v]=h[h.length-1],h.pop(),y.destroy()}}function D(y){c.remove(y)}function O(){c.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:_,acquireProgram:k,releaseProgram:P,releaseShaderCache:D,programs:h,dispose:O}}function w0(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function E0(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function ou(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function cu(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(d,u,p,g,b,m){let f=n[t];return f===void 0?(f={id:d.id,object:d,geometry:u,material:p,groupOrder:g,renderOrder:d.renderOrder,z:b,group:m},n[t]=f):(f.id=d.id,f.object=d,f.geometry=u,f.material=p,f.groupOrder=g,f.renderOrder=d.renderOrder,f.z=b,f.group=m),t++,f}function o(d,u,p,g,b,m){let f=a(d,u,p,g,b,m);p.transmission>0?i.push(f):p.transparent===!0?s.push(f):e.push(f)}function c(d,u,p,g,b,m){let f=a(d,u,p,g,b,m);p.transmission>0?i.unshift(f):p.transparent===!0?s.unshift(f):e.unshift(f)}function l(d,u){e.length>1&&e.sort(d||E0),i.length>1&&i.sort(u||ou),s.length>1&&s.sort(u||ou)}function h(){for(let d=t,u=n.length;d<u;d++){let p=n[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function T0(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new cu,n.set(i,[a])):s>=r.length?(a=new cu,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function A0(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new B,color:new ae};break;case"SpotLight":e={position:new B,direction:new B,color:new ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new ae,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new ae,groundColor:new ae};break;case"RectAreaLight":e={color:new ae,position:new B,halfWidth:new B,halfHeight:new B};break}return n[t.id]=e,e}}}function R0(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var C0=0;function P0(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function I0(n){let t=new A0,e=R0(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new B);let s=new B,r=new ge,a=new ge;function o(l){let h=0,d=0,u=0;for(let y=0;y<9;y++)i.probe[y].set(0,0,0);let p=0,g=0,b=0,m=0,f=0,E=0,S=0,_=0,k=0,P=0,D=0;l.sort(P0);for(let y=0,v=l.length;y<v;y++){let L=l[y],Y=L.color,W=L.intensity,Q=L.distance,ot=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=Y.r*W,d+=Y.g*W,u+=Y.b*W;else if(L.isLightProbe){for(let Z=0;Z<9;Z++)i.probe[Z].addScaledVector(L.sh.coefficients[Z],W);D++}else if(L.isDirectionalLight){let Z=t.get(L);if(Z.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let ht=L.shadow,et=e.get(L);et.shadowIntensity=ht.intensity,et.shadowBias=ht.bias,et.shadowNormalBias=ht.normalBias,et.shadowRadius=ht.radius,et.shadowMapSize=ht.mapSize,i.directionalShadow[p]=et,i.directionalShadowMap[p]=ot,i.directionalShadowMatrix[p]=L.shadow.matrix,E++}i.directional[p]=Z,p++}else if(L.isSpotLight){let Z=t.get(L);Z.position.setFromMatrixPosition(L.matrixWorld),Z.color.copy(Y).multiplyScalar(W),Z.distance=Q,Z.coneCos=Math.cos(L.angle),Z.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),Z.decay=L.decay,i.spot[b]=Z;let ht=L.shadow;if(L.map&&(i.spotLightMap[k]=L.map,k++,ht.updateMatrices(L),L.castShadow&&P++),i.spotLightMatrix[b]=ht.matrix,L.castShadow){let et=e.get(L);et.shadowIntensity=ht.intensity,et.shadowBias=ht.bias,et.shadowNormalBias=ht.normalBias,et.shadowRadius=ht.radius,et.shadowMapSize=ht.mapSize,i.spotShadow[b]=et,i.spotShadowMap[b]=ot,_++}b++}else if(L.isRectAreaLight){let Z=t.get(L);Z.color.copy(Y).multiplyScalar(W),Z.halfWidth.set(L.width*.5,0,0),Z.halfHeight.set(0,L.height*.5,0),i.rectArea[m]=Z,m++}else if(L.isPointLight){let Z=t.get(L);if(Z.color.copy(L.color).multiplyScalar(L.intensity),Z.distance=L.distance,Z.decay=L.decay,L.castShadow){let ht=L.shadow,et=e.get(L);et.shadowIntensity=ht.intensity,et.shadowBias=ht.bias,et.shadowNormalBias=ht.normalBias,et.shadowRadius=ht.radius,et.shadowMapSize=ht.mapSize,et.shadowCameraNear=ht.camera.near,et.shadowCameraFar=ht.camera.far,i.pointShadow[g]=et,i.pointShadowMap[g]=ot,i.pointShadowMatrix[g]=L.shadow.matrix,S++}i.point[g]=Z,g++}else if(L.isHemisphereLight){let Z=t.get(L);Z.skyColor.copy(L.color).multiplyScalar(W),Z.groundColor.copy(L.groundColor).multiplyScalar(W),i.hemi[f]=Z,f++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=kt.LTC_FLOAT_1,i.rectAreaLTC2=kt.LTC_FLOAT_2):(i.rectAreaLTC1=kt.LTC_HALF_1,i.rectAreaLTC2=kt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let O=i.hash;(O.directionalLength!==p||O.pointLength!==g||O.spotLength!==b||O.rectAreaLength!==m||O.hemiLength!==f||O.numDirectionalShadows!==E||O.numPointShadows!==S||O.numSpotShadows!==_||O.numSpotMaps!==k||O.numLightProbes!==D)&&(i.directional.length=p,i.spot.length=b,i.rectArea.length=m,i.point.length=g,i.hemi.length=f,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=E,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=_+k-P,i.spotLightMap.length=k,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=D,O.directionalLength=p,O.pointLength=g,O.spotLength=b,O.rectAreaLength=m,O.hemiLength=f,O.numDirectionalShadows=E,O.numPointShadows=S,O.numSpotShadows=_,O.numSpotMaps=k,O.numLightProbes=D,i.version=C0++)}function c(l,h){let d=0,u=0,p=0,g=0,b=0,m=h.matrixWorldInverse;for(let f=0,E=l.length;f<E;f++){let S=l[f];if(S.isDirectionalLight){let _=i.directional[d];_.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),d++}else if(S.isSpotLight){let _=i.spot[p];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),p++}else if(S.isRectAreaLight){let _=i.rectArea[g];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(m),a.identity(),r.copy(S.matrixWorld),r.premultiply(m),a.extractRotation(r),_.halfWidth.set(S.width*.5,0,0),_.halfHeight.set(0,S.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),g++}else if(S.isPointLight){let _=i.point[u];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(m),u++}else if(S.isHemisphereLight){let _=i.hemi[b];_.direction.setFromMatrixPosition(S.matrixWorld),_.direction.transformDirection(m),b++}}}return{setup:o,setupView:c,state:i}}function lu(n){let t=new I0(n),e=[],i=[];function s(h){l.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function a(h){i.push(h)}function o(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function L0(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new lu(n),t.set(s,[o])):r>=a.length?(o=new lu(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Gc=class extends ki{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=vf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Wc=class extends ki{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},D0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,U0=`uniform sampler2D shadow_pass;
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
}`;function F0(n,t,e){let i=new ya,s=new Ct,r=new Ct,a=new we,o=new Gc({depthPacking:yf}),c=new Wc,l={},h=e.maxTextureSize,d={[hi]:Ge,[Ge]:hi,[Vn]:Vn},u=new Pe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ct},radius:{value:4}},vertexShader:D0,fragmentShader:U0}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let g=new Be;g.setAttribute("position",new Me(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new ye(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Su;let f=this.type;this.render=function(P,D,O){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||P.length===0)return;let y=n.getRenderTarget(),v=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),Y=n.state;Y.setBlending(ci),Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);let W=f!==Hn&&this.type===Hn,Q=f===Hn&&this.type!==Hn;for(let ot=0,Z=P.length;ot<Z;ot++){let ht=P[ot],et=ht.shadow;if(et===void 0){console.warn("THREE.WebGLShadowMap:",ht,"has no shadow.");continue}if(et.autoUpdate===!1&&et.needsUpdate===!1)continue;s.copy(et.mapSize);let It=et.getFrameExtents();if(s.multiply(It),r.copy(et.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/It.x),s.x=r.x*It.x,et.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/It.y),s.y=r.y*It.y,et.mapSize.y=r.y)),et.map===null||W===!0||Q===!0){let Ft=this.type!==Hn?{minFilter:We,magFilter:We}:{};et.map!==null&&et.map.dispose(),et.map=new mn(s.x,s.y,Ft),et.map.texture.name=ht.name+".shadowMap",et.camera.updateProjectionMatrix()}n.setRenderTarget(et.map),n.clear();let Ut=et.getViewportCount();for(let Ft=0;Ft<Ut;Ft++){let Yt=et.getViewport(Ft);a.set(r.x*Yt.x,r.y*Yt.y,r.x*Yt.z,r.y*Yt.w),Y.viewport(a),et.updateMatrices(ht,Ft),i=et.getFrustum(),_(D,O,et.camera,ht,this.type)}et.isPointLightShadow!==!0&&this.type===Hn&&E(et,O),et.needsUpdate=!1}f=this.type,m.needsUpdate=!1,n.setRenderTarget(y,v,L)};function E(P,D){let O=t.update(b);u.defines.VSM_SAMPLES!==P.blurSamples&&(u.defines.VSM_SAMPLES=P.blurSamples,p.defines.VSM_SAMPLES=P.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new mn(s.x,s.y)),u.uniforms.shadow_pass.value=P.map.texture,u.uniforms.resolution.value=P.mapSize,u.uniforms.radius.value=P.radius,n.setRenderTarget(P.mapPass),n.clear(),n.renderBufferDirect(D,null,O,u,b,null),p.uniforms.shadow_pass.value=P.mapPass.texture,p.uniforms.resolution.value=P.mapSize,p.uniforms.radius.value=P.radius,n.setRenderTarget(P.map),n.clear(),n.renderBufferDirect(D,null,O,p,b,null)}function S(P,D,O,y){let v=null,L=O.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(L!==void 0)v=L;else if(v=O.isPointLight===!0?c:o,n.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0){let Y=v.uuid,W=D.uuid,Q=l[Y];Q===void 0&&(Q={},l[Y]=Q);let ot=Q[W];ot===void 0&&(ot=v.clone(),Q[W]=ot,D.addEventListener("dispose",k)),v=ot}if(v.visible=D.visible,v.wireframe=D.wireframe,y===Hn?v.side=D.shadowSide!==null?D.shadowSide:D.side:v.side=D.shadowSide!==null?D.shadowSide:d[D.side],v.alphaMap=D.alphaMap,v.alphaTest=D.alphaTest,v.map=D.map,v.clipShadows=D.clipShadows,v.clippingPlanes=D.clippingPlanes,v.clipIntersection=D.clipIntersection,v.displacementMap=D.displacementMap,v.displacementScale=D.displacementScale,v.displacementBias=D.displacementBias,v.wireframeLinewidth=D.wireframeLinewidth,v.linewidth=D.linewidth,O.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let Y=n.properties.get(v);Y.light=O}return v}function _(P,D,O,y,v){if(P.visible===!1)return;if(P.layers.test(D.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&v===Hn)&&(!P.frustumCulled||i.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,P.matrixWorld);let W=t.update(P),Q=P.material;if(Array.isArray(Q)){let ot=W.groups;for(let Z=0,ht=ot.length;Z<ht;Z++){let et=ot[Z],It=Q[et.materialIndex];if(It&&It.visible){let Ut=S(P,It,y,v);P.onBeforeShadow(n,P,D,O,W,Ut,et),n.renderBufferDirect(O,null,W,Ut,P,et),P.onAfterShadow(n,P,D,O,W,Ut,et)}}}else if(Q.visible){let ot=S(P,Q,y,v);P.onBeforeShadow(n,P,D,O,W,ot,null),n.renderBufferDirect(O,null,W,ot,P,null),P.onAfterShadow(n,P,D,O,W,ot,null)}}let Y=P.children;for(let W=0,Q=Y.length;W<Q;W++)_(Y[W],D,O,y,v)}function k(P){P.target.removeEventListener("dispose",k);for(let O in l){let y=l[O],v=P.target.uuid;v in y&&(y[v].dispose(),delete y[v])}}}var N0={[Yo]:$o,[Jo]:tc,[Zo]:ec,[Ts]:Qo,[$o]:Yo,[tc]:Jo,[ec]:Zo,[Qo]:Ts};function k0(n,t){function e(){let I=!1,K=new we,V=null,J=new we(0,0,0,0);return{setMask:function(Tt){V!==Tt&&!I&&(n.colorMask(Tt,Tt,Tt,Tt),V=Tt)},setLocked:function(Tt){I=Tt},setClear:function(Tt,Mt,Gt,$t,he){he===!0&&(Tt*=$t,Mt*=$t,Gt*=$t),K.set(Tt,Mt,Gt,$t),J.equals(K)===!1&&(n.clearColor(Tt,Mt,Gt,$t),J.copy(K))},reset:function(){I=!1,V=null,J.set(-1,0,0,0)}}}function i(){let I=!1,K=!1,V=null,J=null,Tt=null;return{setReversed:function(Mt){if(K!==Mt){let Gt=t.get("EXT_clip_control");K?Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.ZERO_TO_ONE_EXT):Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.NEGATIVE_ONE_TO_ONE_EXT);let $t=Tt;Tt=null,this.setClear($t)}K=Mt},getReversed:function(){return K},setTest:function(Mt){Mt?lt(n.DEPTH_TEST):St(n.DEPTH_TEST)},setMask:function(Mt){V!==Mt&&!I&&(n.depthMask(Mt),V=Mt)},setFunc:function(Mt){if(K&&(Mt=N0[Mt]),J!==Mt){switch(Mt){case Yo:n.depthFunc(n.NEVER);break;case $o:n.depthFunc(n.ALWAYS);break;case Jo:n.depthFunc(n.LESS);break;case Ts:n.depthFunc(n.LEQUAL);break;case Zo:n.depthFunc(n.EQUAL);break;case Qo:n.depthFunc(n.GEQUAL);break;case tc:n.depthFunc(n.GREATER);break;case ec:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}J=Mt}},setLocked:function(Mt){I=Mt},setClear:function(Mt){Tt!==Mt&&(K&&(Mt=1-Mt),n.clearDepth(Mt),Tt=Mt)},reset:function(){I=!1,V=null,J=null,Tt=null,K=!1}}}function s(){let I=!1,K=null,V=null,J=null,Tt=null,Mt=null,Gt=null,$t=null,he=null;return{setTest:function(re){I||(re?lt(n.STENCIL_TEST):St(n.STENCIL_TEST))},setMask:function(re){K!==re&&!I&&(n.stencilMask(re),K=re)},setFunc:function(re,Re,Xe){(V!==re||J!==Re||Tt!==Xe)&&(n.stencilFunc(re,Re,Xe),V=re,J=Re,Tt=Xe)},setOp:function(re,Re,Xe){(Mt!==re||Gt!==Re||$t!==Xe)&&(n.stencilOp(re,Re,Xe),Mt=re,Gt=Re,$t=Xe)},setLocked:function(re){I=re},setClear:function(re){he!==re&&(n.clearStencil(re),he=re)},reset:function(){I=!1,K=null,V=null,J=null,Tt=null,Mt=null,Gt=null,$t=null,he=null}}}let r=new e,a=new i,o=new s,c=new WeakMap,l=new WeakMap,h={},d={},u=new WeakMap,p=[],g=null,b=!1,m=null,f=null,E=null,S=null,_=null,k=null,P=null,D=new ae(0,0,0),O=0,y=!1,v=null,L=null,Y=null,W=null,Q=null,ot=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,ht=0,et=n.getParameter(n.VERSION);et.indexOf("WebGL")!==-1?(ht=parseFloat(/^WebGL (\d)/.exec(et)[1]),Z=ht>=1):et.indexOf("OpenGL ES")!==-1&&(ht=parseFloat(/^OpenGL ES (\d)/.exec(et)[1]),Z=ht>=2);let It=null,Ut={},Ft=n.getParameter(n.SCISSOR_BOX),Yt=n.getParameter(n.VIEWPORT),se=new we().fromArray(Ft),st=new we().fromArray(Yt);function j(I,K,V,J){let Tt=new Uint8Array(4),Mt=n.createTexture();n.bindTexture(I,Mt),n.texParameteri(I,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(I,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Gt=0;Gt<V;Gt++)I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY?n.texImage3D(K,0,n.RGBA,1,1,J,0,n.RGBA,n.UNSIGNED_BYTE,Tt):n.texImage2D(K+Gt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Tt);return Mt}let it={};it[n.TEXTURE_2D]=j(n.TEXTURE_2D,n.TEXTURE_2D,1),it[n.TEXTURE_CUBE_MAP]=j(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),it[n.TEXTURE_2D_ARRAY]=j(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),it[n.TEXTURE_3D]=j(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),lt(n.DEPTH_TEST),a.setFunc(Ts),gt(!1),Rt(hh),lt(n.CULL_FACE),A(ci);function lt(I){h[I]!==!0&&(n.enable(I),h[I]=!0)}function St(I){h[I]!==!1&&(n.disable(I),h[I]=!1)}function Nt(I,K){return d[I]!==K?(n.bindFramebuffer(I,K),d[I]=K,I===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=K),I===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=K),!0):!1}function vt(I,K){let V=p,J=!1;if(I){V=u.get(K),V===void 0&&(V=[],u.set(K,V));let Tt=I.textures;if(V.length!==Tt.length||V[0]!==n.COLOR_ATTACHMENT0){for(let Mt=0,Gt=Tt.length;Mt<Gt;Mt++)V[Mt]=n.COLOR_ATTACHMENT0+Mt;V.length=Tt.length,J=!0}}else V[0]!==n.BACK&&(V[0]=n.BACK,J=!0);J&&n.drawBuffers(V)}function zt(I){return g!==I?(n.useProgram(I),g=I,!0):!1}let rt={[Ii]:n.FUNC_ADD,[jd]:n.FUNC_SUBTRACT,[Kd]:n.FUNC_REVERSE_SUBTRACT};rt[Yd]=n.MIN,rt[$d]=n.MAX;let xt={[Jd]:n.ZERO,[gl]:n.ONE,[Zd]:n.SRC_COLOR,[Ko]:n.SRC_ALPHA,[rf]:n.SRC_ALPHA_SATURATE,[nf]:n.DST_COLOR,[tf]:n.DST_ALPHA,[Qd]:n.ONE_MINUS_SRC_COLOR,[or]:n.ONE_MINUS_SRC_ALPHA,[sf]:n.ONE_MINUS_DST_COLOR,[ef]:n.ONE_MINUS_DST_ALPHA,[af]:n.CONSTANT_COLOR,[of]:n.ONE_MINUS_CONSTANT_COLOR,[cf]:n.CONSTANT_ALPHA,[lf]:n.ONE_MINUS_CONSTANT_ALPHA};function A(I,K,V,J,Tt,Mt,Gt,$t,he,re){if(I===ci){b===!0&&(St(n.BLEND),b=!1);return}if(b===!1&&(lt(n.BLEND),b=!0),I!==ml){if(I!==m||re!==y){if((f!==Ii||_!==Ii)&&(n.blendEquation(n.FUNC_ADD),f=Ii,_=Ii),re)switch(I){case ys:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case uh:n.blendFunc(n.ONE,n.ONE);break;case dh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case fh:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case ys:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case uh:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case dh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case fh:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}E=null,S=null,k=null,P=null,D.set(0,0,0),O=0,m=I,y=re}return}Tt=Tt||K,Mt=Mt||V,Gt=Gt||J,(K!==f||Tt!==_)&&(n.blendEquationSeparate(rt[K],rt[Tt]),f=K,_=Tt),(V!==E||J!==S||Mt!==k||Gt!==P)&&(n.blendFuncSeparate(xt[V],xt[J],xt[Mt],xt[Gt]),E=V,S=J,k=Mt,P=Gt),($t.equals(D)===!1||he!==O)&&(n.blendColor($t.r,$t.g,$t.b,he),D.copy($t),O=he),m=I,y=!1}function Bt(I,K){I.side===Vn?St(n.CULL_FACE):lt(n.CULL_FACE);let V=I.side===Ge;K&&(V=!V),gt(V),I.blending===ys&&I.transparent===!1?A(ci):A(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let J=I.stencilWrite;o.setTest(J),J&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Xt(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?lt(n.SAMPLE_ALPHA_TO_COVERAGE):St(n.SAMPLE_ALPHA_TO_COVERAGE)}function gt(I){v!==I&&(I?n.frontFace(n.CW):n.frontFace(n.CCW),v=I)}function Rt(I){I!==Wd?(lt(n.CULL_FACE),I!==L&&(I===hh?n.cullFace(n.BACK):I===qd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):St(n.CULL_FACE),L=I}function wt(I){I!==Y&&(Z&&n.lineWidth(I),Y=I)}function Xt(I,K,V){I?(lt(n.POLYGON_OFFSET_FILL),(W!==K||Q!==V)&&(n.polygonOffset(K,V),W=K,Q=V)):St(n.POLYGON_OFFSET_FILL)}function Ot(I){I?lt(n.SCISSOR_TEST):St(n.SCISSOR_TEST)}function T(I){I===void 0&&(I=n.TEXTURE0+ot-1),It!==I&&(n.activeTexture(I),It=I)}function w(I,K,V){V===void 0&&(It===null?V=n.TEXTURE0+ot-1:V=It);let J=Ut[V];J===void 0&&(J={type:void 0,texture:void 0},Ut[V]=J),(J.type!==I||J.texture!==K)&&(It!==V&&(n.activeTexture(V),It=V),n.bindTexture(I,K||it[I]),J.type=I,J.texture=K)}function X(){let I=Ut[It];I!==void 0&&I.type!==void 0&&(n.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function ct(){try{n.compressedTexImage2D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function x(){try{n.compressedTexImage3D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function R(){try{n.texSubImage2D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function F(){try{n.texSubImage3D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function U(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function tt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function nt(){try{n.texStorage2D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function q(){try{n.texStorage3D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function pt(){try{n.texImage2D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Et(){try{n.texImage3D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function mt(I){se.equals(I)===!1&&(n.scissor(I.x,I.y,I.z,I.w),se.copy(I))}function dt(I){st.equals(I)===!1&&(n.viewport(I.x,I.y,I.z,I.w),st.copy(I))}function _t(I,K){let V=l.get(K);V===void 0&&(V=new WeakMap,l.set(K,V));let J=V.get(I);J===void 0&&(J=n.getUniformBlockIndex(K,I.name),V.set(I,J))}function $(I,K){let J=l.get(K).get(I);c.get(K)!==J&&(n.uniformBlockBinding(K,J,I.__bindingPointIndex),c.set(K,J))}function Dt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},It=null,Ut={},d={},u=new WeakMap,p=[],g=null,b=!1,m=null,f=null,E=null,S=null,_=null,k=null,P=null,D=new ae(0,0,0),O=0,y=!1,v=null,L=null,Y=null,W=null,Q=null,se.set(0,0,n.canvas.width,n.canvas.height),st.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:lt,disable:St,bindFramebuffer:Nt,drawBuffers:vt,useProgram:zt,setBlending:A,setMaterial:Bt,setFlipSided:gt,setCullFace:Rt,setLineWidth:wt,setPolygonOffset:Xt,setScissorTest:Ot,activeTexture:T,bindTexture:w,unbindTexture:X,compressedTexImage2D:ct,compressedTexImage3D:x,texImage2D:pt,texImage3D:Et,updateUBOMapping:_t,uniformBlockBinding:$,texStorage2D:nt,texStorage3D:q,texSubImage2D:R,texSubImage3D:F,compressedTexSubImage2D:U,compressedTexSubImage3D:tt,scissor:mt,viewport:dt,reset:Dt}}function hu(n,t,e,i){let s=O0(i);switch(e){case Cu:return n*t;case Iu:return n*t;case Lu:return n*t*2;case Fs:return n*t/s.components*s.byteLength;case vl:return n*t/s.components*s.byteLength;case Du:return n*t*2/s.components*s.byteLength;case yl:return n*t*2/s.components*s.byteLength;case Pu:return n*t*3/s.components*s.byteLength;case Qe:return n*t*4/s.components*s.byteLength;case Ml:return n*t*4/s.components*s.byteLength;case aa:case oa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ca:case la:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case oc:case lc:return Math.max(n,16)*Math.max(t,8)/4;case ac:case cc:return Math.max(n,8)*Math.max(t,8)/2;case hc:case uc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case dc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case fc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case pc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case mc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case gc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case bc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case xc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case _c:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case vc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case yc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Mc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Sc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case wc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Ec:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Tc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case ha:case Ac:case Rc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Uu:case Cc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Pc:case Ic:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function O0(n){switch(n){case Xn:case Tu:return{byteLength:1,components:1};case cr:case Au:case Gi:return{byteLength:2,components:1};case xl:case _l:return{byteLength:2,components:4};case Fi:case bl:case pn:return{byteLength:4,components:1};case Ru:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function B0(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ct,h=new WeakMap,d,u=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,w){return p?new OffscreenCanvas(T,w):fa("canvas")}function b(T,w,X){let ct=1,x=Ot(T);if((x.width>X||x.height>X)&&(ct=X/Math.max(x.width,x.height)),ct<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let R=Math.floor(ct*x.width),F=Math.floor(ct*x.height);d===void 0&&(d=g(R,F));let U=w?g(R,F):d;return U.width=R,U.height=F,U.getContext("2d").drawImage(T,0,0,R,F),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+x.width+"x"+x.height+") to ("+R+"x"+F+")."),U}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+x.width+"x"+x.height+")."),T;return T}function m(T){return T.generateMipmaps}function f(T){n.generateMipmap(T)}function E(T){return T.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?n.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(T,w,X,ct,x=!1){if(T!==null){if(n[T]!==void 0)return n[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let R=w;if(w===n.RED&&(X===n.FLOAT&&(R=n.R32F),X===n.HALF_FLOAT&&(R=n.R16F),X===n.UNSIGNED_BYTE&&(R=n.R8)),w===n.RED_INTEGER&&(X===n.UNSIGNED_BYTE&&(R=n.R8UI),X===n.UNSIGNED_SHORT&&(R=n.R16UI),X===n.UNSIGNED_INT&&(R=n.R32UI),X===n.BYTE&&(R=n.R8I),X===n.SHORT&&(R=n.R16I),X===n.INT&&(R=n.R32I)),w===n.RG&&(X===n.FLOAT&&(R=n.RG32F),X===n.HALF_FLOAT&&(R=n.RG16F),X===n.UNSIGNED_BYTE&&(R=n.RG8)),w===n.RG_INTEGER&&(X===n.UNSIGNED_BYTE&&(R=n.RG8UI),X===n.UNSIGNED_SHORT&&(R=n.RG16UI),X===n.UNSIGNED_INT&&(R=n.RG32UI),X===n.BYTE&&(R=n.RG8I),X===n.SHORT&&(R=n.RG16I),X===n.INT&&(R=n.RG32I)),w===n.RGB_INTEGER&&(X===n.UNSIGNED_BYTE&&(R=n.RGB8UI),X===n.UNSIGNED_SHORT&&(R=n.RGB16UI),X===n.UNSIGNED_INT&&(R=n.RGB32UI),X===n.BYTE&&(R=n.RGB8I),X===n.SHORT&&(R=n.RGB16I),X===n.INT&&(R=n.RGB32I)),w===n.RGBA_INTEGER&&(X===n.UNSIGNED_BYTE&&(R=n.RGBA8UI),X===n.UNSIGNED_SHORT&&(R=n.RGBA16UI),X===n.UNSIGNED_INT&&(R=n.RGBA32UI),X===n.BYTE&&(R=n.RGBA8I),X===n.SHORT&&(R=n.RGBA16I),X===n.INT&&(R=n.RGBA32I)),w===n.RGB&&X===n.UNSIGNED_INT_5_9_9_9_REV&&(R=n.RGB9_E5),w===n.RGBA){let F=x?Va:le.getTransfer(ct);X===n.FLOAT&&(R=n.RGBA32F),X===n.HALF_FLOAT&&(R=n.RGBA16F),X===n.UNSIGNED_BYTE&&(R=F===me?n.SRGB8_ALPHA8:n.RGBA8),X===n.UNSIGNED_SHORT_4_4_4_4&&(R=n.RGBA4),X===n.UNSIGNED_SHORT_5_5_5_1&&(R=n.RGB5_A1)}return(R===n.R16F||R===n.R32F||R===n.RG16F||R===n.RG32F||R===n.RGBA16F||R===n.RGBA32F)&&t.get("EXT_color_buffer_float"),R}function _(T,w){let X;return T?w===null||w===Fi||w===Cs?X=n.DEPTH24_STENCIL8:w===pn?X=n.DEPTH32F_STENCIL8:w===cr&&(X=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Fi||w===Cs?X=n.DEPTH_COMPONENT24:w===pn?X=n.DEPTH_COMPONENT32F:w===cr&&(X=n.DEPTH_COMPONENT16),X}function k(T,w){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==We&&T.minFilter!==$e?Math.log2(Math.max(w.width,w.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?w.mipmaps.length:1}function P(T){let w=T.target;w.removeEventListener("dispose",P),O(w),w.isVideoTexture&&h.delete(w)}function D(T){let w=T.target;w.removeEventListener("dispose",D),v(w)}function O(T){let w=i.get(T);if(w.__webglInit===void 0)return;let X=T.source,ct=u.get(X);if(ct){let x=ct[w.__cacheKey];x.usedTimes--,x.usedTimes===0&&y(T),Object.keys(ct).length===0&&u.delete(X)}i.remove(T)}function y(T){let w=i.get(T);n.deleteTexture(w.__webglTexture);let X=T.source,ct=u.get(X);delete ct[w.__cacheKey],a.memory.textures--}function v(T){let w=i.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),i.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let ct=0;ct<6;ct++){if(Array.isArray(w.__webglFramebuffer[ct]))for(let x=0;x<w.__webglFramebuffer[ct].length;x++)n.deleteFramebuffer(w.__webglFramebuffer[ct][x]);else n.deleteFramebuffer(w.__webglFramebuffer[ct]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[ct])}else{if(Array.isArray(w.__webglFramebuffer))for(let ct=0;ct<w.__webglFramebuffer.length;ct++)n.deleteFramebuffer(w.__webglFramebuffer[ct]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ct=0;ct<w.__webglColorRenderbuffer.length;ct++)w.__webglColorRenderbuffer[ct]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[ct]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let X=T.textures;for(let ct=0,x=X.length;ct<x;ct++){let R=i.get(X[ct]);R.__webglTexture&&(n.deleteTexture(R.__webglTexture),a.memory.textures--),i.remove(X[ct])}i.remove(T)}let L=0;function Y(){L=0}function W(){let T=L;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),L+=1,T}function Q(T){let w=[];return w.push(T.wrapS),w.push(T.wrapT),w.push(T.wrapR||0),w.push(T.magFilter),w.push(T.minFilter),w.push(T.anisotropy),w.push(T.internalFormat),w.push(T.format),w.push(T.type),w.push(T.generateMipmaps),w.push(T.premultiplyAlpha),w.push(T.flipY),w.push(T.unpackAlignment),w.push(T.colorSpace),w.join()}function ot(T,w){let X=i.get(T);if(T.isVideoTexture&&wt(T),T.isRenderTargetTexture===!1&&T.version>0&&X.__version!==T.version){let ct=T.image;if(ct===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ct.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{st(X,T,w);return}}e.bindTexture(n.TEXTURE_2D,X.__webglTexture,n.TEXTURE0+w)}function Z(T,w){let X=i.get(T);if(T.version>0&&X.__version!==T.version){st(X,T,w);return}e.bindTexture(n.TEXTURE_2D_ARRAY,X.__webglTexture,n.TEXTURE0+w)}function ht(T,w){let X=i.get(T);if(T.version>0&&X.__version!==T.version){st(X,T,w);return}e.bindTexture(n.TEXTURE_3D,X.__webglTexture,n.TEXTURE0+w)}function et(T,w){let X=i.get(T);if(T.version>0&&X.__version!==T.version){j(X,T,w);return}e.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+w)}let It={[sc]:n.REPEAT,[Di]:n.CLAMP_TO_EDGE,[rc]:n.MIRRORED_REPEAT},Ut={[We]:n.NEAREST,[_f]:n.NEAREST_MIPMAP_NEAREST,[Cr]:n.NEAREST_MIPMAP_LINEAR,[$e]:n.LINEAR,[mo]:n.LINEAR_MIPMAP_NEAREST,[Ui]:n.LINEAR_MIPMAP_LINEAR},Ft={[wf]:n.NEVER,[Pf]:n.ALWAYS,[Ef]:n.LESS,[Ou]:n.LEQUAL,[Tf]:n.EQUAL,[Cf]:n.GEQUAL,[Af]:n.GREATER,[Rf]:n.NOTEQUAL};function Yt(T,w){if(w.type===pn&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===$e||w.magFilter===mo||w.magFilter===Cr||w.magFilter===Ui||w.minFilter===$e||w.minFilter===mo||w.minFilter===Cr||w.minFilter===Ui)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(T,n.TEXTURE_WRAP_S,It[w.wrapS]),n.texParameteri(T,n.TEXTURE_WRAP_T,It[w.wrapT]),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,It[w.wrapR]),n.texParameteri(T,n.TEXTURE_MAG_FILTER,Ut[w.magFilter]),n.texParameteri(T,n.TEXTURE_MIN_FILTER,Ut[w.minFilter]),w.compareFunction&&(n.texParameteri(T,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(T,n.TEXTURE_COMPARE_FUNC,Ft[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===We||w.minFilter!==Cr&&w.minFilter!==Ui||w.type===pn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let X=t.get("EXT_texture_filter_anisotropic");n.texParameterf(T,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function se(T,w){let X=!1;T.__webglInit===void 0&&(T.__webglInit=!0,w.addEventListener("dispose",P));let ct=w.source,x=u.get(ct);x===void 0&&(x={},u.set(ct,x));let R=Q(w);if(R!==T.__cacheKey){x[R]===void 0&&(x[R]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,X=!0),x[R].usedTimes++;let F=x[T.__cacheKey];F!==void 0&&(x[T.__cacheKey].usedTimes--,F.usedTimes===0&&y(w)),T.__cacheKey=R,T.__webglTexture=x[R].texture}return X}function st(T,w,X){let ct=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ct=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ct=n.TEXTURE_3D);let x=se(T,w),R=w.source;e.bindTexture(ct,T.__webglTexture,n.TEXTURE0+X);let F=i.get(R);if(R.version!==F.__version||x===!0){e.activeTexture(n.TEXTURE0+X);let U=le.getPrimaries(le.workingColorSpace),tt=w.colorSpace===ai?null:le.getPrimaries(w.colorSpace),nt=w.colorSpace===ai||U===tt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);let q=b(w.image,!1,s.maxTextureSize);q=Xt(w,q);let pt=r.convert(w.format,w.colorSpace),Et=r.convert(w.type),mt=S(w.internalFormat,pt,Et,w.colorSpace,w.isVideoTexture);Yt(ct,w);let dt,_t=w.mipmaps,$=w.isVideoTexture!==!0,Dt=F.__version===void 0||x===!0,I=R.dataReady,K=k(w,q);if(w.isDepthTexture)mt=_(w.format===Ps,w.type),Dt&&($?e.texStorage2D(n.TEXTURE_2D,1,mt,q.width,q.height):e.texImage2D(n.TEXTURE_2D,0,mt,q.width,q.height,0,pt,Et,null));else if(w.isDataTexture)if(_t.length>0){$&&Dt&&e.texStorage2D(n.TEXTURE_2D,K,mt,_t[0].width,_t[0].height);for(let V=0,J=_t.length;V<J;V++)dt=_t[V],$?I&&e.texSubImage2D(n.TEXTURE_2D,V,0,0,dt.width,dt.height,pt,Et,dt.data):e.texImage2D(n.TEXTURE_2D,V,mt,dt.width,dt.height,0,pt,Et,dt.data);w.generateMipmaps=!1}else $?(Dt&&e.texStorage2D(n.TEXTURE_2D,K,mt,q.width,q.height),I&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,q.width,q.height,pt,Et,q.data)):e.texImage2D(n.TEXTURE_2D,0,mt,q.width,q.height,0,pt,Et,q.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){$&&Dt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,K,mt,_t[0].width,_t[0].height,q.depth);for(let V=0,J=_t.length;V<J;V++)if(dt=_t[V],w.format!==Qe)if(pt!==null)if($){if(I)if(w.layerUpdates.size>0){let Tt=hu(dt.width,dt.height,w.format,w.type);for(let Mt of w.layerUpdates){let Gt=dt.data.subarray(Mt*Tt/dt.data.BYTES_PER_ELEMENT,(Mt+1)*Tt/dt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,V,0,0,Mt,dt.width,dt.height,1,pt,Gt)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,V,0,0,0,dt.width,dt.height,q.depth,pt,dt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,V,mt,dt.width,dt.height,q.depth,0,dt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else $?I&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,V,0,0,0,dt.width,dt.height,q.depth,pt,Et,dt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,V,mt,dt.width,dt.height,q.depth,0,pt,Et,dt.data)}else{$&&Dt&&e.texStorage2D(n.TEXTURE_2D,K,mt,_t[0].width,_t[0].height);for(let V=0,J=_t.length;V<J;V++)dt=_t[V],w.format!==Qe?pt!==null?$?I&&e.compressedTexSubImage2D(n.TEXTURE_2D,V,0,0,dt.width,dt.height,pt,dt.data):e.compressedTexImage2D(n.TEXTURE_2D,V,mt,dt.width,dt.height,0,dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$?I&&e.texSubImage2D(n.TEXTURE_2D,V,0,0,dt.width,dt.height,pt,Et,dt.data):e.texImage2D(n.TEXTURE_2D,V,mt,dt.width,dt.height,0,pt,Et,dt.data)}else if(w.isDataArrayTexture)if($){if(Dt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,K,mt,q.width,q.height,q.depth),I)if(w.layerUpdates.size>0){let V=hu(q.width,q.height,w.format,w.type);for(let J of w.layerUpdates){let Tt=q.data.subarray(J*V/q.data.BYTES_PER_ELEMENT,(J+1)*V/q.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,J,q.width,q.height,1,pt,Et,Tt)}w.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,q.width,q.height,q.depth,pt,Et,q.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,mt,q.width,q.height,q.depth,0,pt,Et,q.data);else if(w.isData3DTexture)$?(Dt&&e.texStorage3D(n.TEXTURE_3D,K,mt,q.width,q.height,q.depth),I&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,q.width,q.height,q.depth,pt,Et,q.data)):e.texImage3D(n.TEXTURE_3D,0,mt,q.width,q.height,q.depth,0,pt,Et,q.data);else if(w.isFramebufferTexture){if(Dt)if($)e.texStorage2D(n.TEXTURE_2D,K,mt,q.width,q.height);else{let V=q.width,J=q.height;for(let Tt=0;Tt<K;Tt++)e.texImage2D(n.TEXTURE_2D,Tt,mt,V,J,0,pt,Et,null),V>>=1,J>>=1}}else if(_t.length>0){if($&&Dt){let V=Ot(_t[0]);e.texStorage2D(n.TEXTURE_2D,K,mt,V.width,V.height)}for(let V=0,J=_t.length;V<J;V++)dt=_t[V],$?I&&e.texSubImage2D(n.TEXTURE_2D,V,0,0,pt,Et,dt):e.texImage2D(n.TEXTURE_2D,V,mt,pt,Et,dt);w.generateMipmaps=!1}else if($){if(Dt){let V=Ot(q);e.texStorage2D(n.TEXTURE_2D,K,mt,V.width,V.height)}I&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,pt,Et,q)}else e.texImage2D(n.TEXTURE_2D,0,mt,pt,Et,q);m(w)&&f(ct),F.__version=R.version,w.onUpdate&&w.onUpdate(w)}T.__version=w.version}function j(T,w,X){if(w.image.length!==6)return;let ct=se(T,w),x=w.source;e.bindTexture(n.TEXTURE_CUBE_MAP,T.__webglTexture,n.TEXTURE0+X);let R=i.get(x);if(x.version!==R.__version||ct===!0){e.activeTexture(n.TEXTURE0+X);let F=le.getPrimaries(le.workingColorSpace),U=w.colorSpace===ai?null:le.getPrimaries(w.colorSpace),tt=w.colorSpace===ai||F===U?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let nt=w.isCompressedTexture||w.image[0].isCompressedTexture,q=w.image[0]&&w.image[0].isDataTexture,pt=[];for(let J=0;J<6;J++)!nt&&!q?pt[J]=b(w.image[J],!0,s.maxCubemapSize):pt[J]=q?w.image[J].image:w.image[J],pt[J]=Xt(w,pt[J]);let Et=pt[0],mt=r.convert(w.format,w.colorSpace),dt=r.convert(w.type),_t=S(w.internalFormat,mt,dt,w.colorSpace),$=w.isVideoTexture!==!0,Dt=R.__version===void 0||ct===!0,I=x.dataReady,K=k(w,Et);Yt(n.TEXTURE_CUBE_MAP,w);let V;if(nt){$&&Dt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,K,_t,Et.width,Et.height);for(let J=0;J<6;J++){V=pt[J].mipmaps;for(let Tt=0;Tt<V.length;Tt++){let Mt=V[Tt];w.format!==Qe?mt!==null?$?I&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Tt,0,0,Mt.width,Mt.height,mt,Mt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Tt,_t,Mt.width,Mt.height,0,Mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$?I&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Tt,0,0,Mt.width,Mt.height,mt,dt,Mt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Tt,_t,Mt.width,Mt.height,0,mt,dt,Mt.data)}}}else{if(V=w.mipmaps,$&&Dt){V.length>0&&K++;let J=Ot(pt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,K,_t,J.width,J.height)}for(let J=0;J<6;J++)if(q){$?I&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,pt[J].width,pt[J].height,mt,dt,pt[J].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,_t,pt[J].width,pt[J].height,0,mt,dt,pt[J].data);for(let Tt=0;Tt<V.length;Tt++){let Gt=V[Tt].image[J].image;$?I&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Tt+1,0,0,Gt.width,Gt.height,mt,dt,Gt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Tt+1,_t,Gt.width,Gt.height,0,mt,dt,Gt.data)}}else{$?I&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,mt,dt,pt[J]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,_t,mt,dt,pt[J]);for(let Tt=0;Tt<V.length;Tt++){let Mt=V[Tt];$?I&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Tt+1,0,0,mt,dt,Mt.image[J]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Tt+1,_t,mt,dt,Mt.image[J])}}}m(w)&&f(n.TEXTURE_CUBE_MAP),R.__version=x.version,w.onUpdate&&w.onUpdate(w)}T.__version=w.version}function it(T,w,X,ct,x,R){let F=r.convert(X.format,X.colorSpace),U=r.convert(X.type),tt=S(X.internalFormat,F,U,X.colorSpace),nt=i.get(w),q=i.get(X);if(q.__renderTarget=w,!nt.__hasExternalTextures){let pt=Math.max(1,w.width>>R),Et=Math.max(1,w.height>>R);x===n.TEXTURE_3D||x===n.TEXTURE_2D_ARRAY?e.texImage3D(x,R,tt,pt,Et,w.depth,0,F,U,null):e.texImage2D(x,R,tt,pt,Et,0,F,U,null)}e.bindFramebuffer(n.FRAMEBUFFER,T),Rt(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ct,x,q.__webglTexture,0,gt(w)):(x===n.TEXTURE_2D||x>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&x<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ct,x,q.__webglTexture,R),e.bindFramebuffer(n.FRAMEBUFFER,null)}function lt(T,w,X){if(n.bindRenderbuffer(n.RENDERBUFFER,T),w.depthBuffer){let ct=w.depthTexture,x=ct&&ct.isDepthTexture?ct.type:null,R=_(w.stencilBuffer,x),F=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,U=gt(w);Rt(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,U,R,w.width,w.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,U,R,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,R,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,F,n.RENDERBUFFER,T)}else{let ct=w.textures;for(let x=0;x<ct.length;x++){let R=ct[x],F=r.convert(R.format,R.colorSpace),U=r.convert(R.type),tt=S(R.internalFormat,F,U,R.colorSpace),nt=gt(w);X&&Rt(w)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,nt,tt,w.width,w.height):Rt(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,nt,tt,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,tt,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function St(T,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,T),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ct=i.get(w.depthTexture);ct.__renderTarget=w,(!ct.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),ot(w.depthTexture,0);let x=ct.__webglTexture,R=gt(w);if(w.depthTexture.format===Ms)Rt(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,x,0,R):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,x,0);else if(w.depthTexture.format===Ps)Rt(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,x,0,R):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,x,0);else throw new Error("Unknown depthTexture format")}function Nt(T){let w=i.get(T),X=T.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==T.depthTexture){let ct=T.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ct){let x=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ct.removeEventListener("dispose",x)};ct.addEventListener("dispose",x),w.__depthDisposeCallback=x}w.__boundDepthTexture=ct}if(T.depthTexture&&!w.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");St(w.__webglFramebuffer,T)}else if(X){w.__webglDepthbuffer=[];for(let ct=0;ct<6;ct++)if(e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[ct]),w.__webglDepthbuffer[ct]===void 0)w.__webglDepthbuffer[ct]=n.createRenderbuffer(),lt(w.__webglDepthbuffer[ct],T,!1);else{let x=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,R=w.__webglDepthbuffer[ct];n.bindRenderbuffer(n.RENDERBUFFER,R),n.framebufferRenderbuffer(n.FRAMEBUFFER,x,n.RENDERBUFFER,R)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),lt(w.__webglDepthbuffer,T,!1);else{let ct=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,x=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,x),n.framebufferRenderbuffer(n.FRAMEBUFFER,ct,n.RENDERBUFFER,x)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function vt(T,w,X){let ct=i.get(T);w!==void 0&&it(ct.__webglFramebuffer,T,T.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),X!==void 0&&Nt(T)}function zt(T){let w=T.texture,X=i.get(T),ct=i.get(w);T.addEventListener("dispose",D);let x=T.textures,R=T.isWebGLCubeRenderTarget===!0,F=x.length>1;if(F||(ct.__webglTexture===void 0&&(ct.__webglTexture=n.createTexture()),ct.__version=w.version,a.memory.textures++),R){X.__webglFramebuffer=[];for(let U=0;U<6;U++)if(w.mipmaps&&w.mipmaps.length>0){X.__webglFramebuffer[U]=[];for(let tt=0;tt<w.mipmaps.length;tt++)X.__webglFramebuffer[U][tt]=n.createFramebuffer()}else X.__webglFramebuffer[U]=n.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){X.__webglFramebuffer=[];for(let U=0;U<w.mipmaps.length;U++)X.__webglFramebuffer[U]=n.createFramebuffer()}else X.__webglFramebuffer=n.createFramebuffer();if(F)for(let U=0,tt=x.length;U<tt;U++){let nt=i.get(x[U]);nt.__webglTexture===void 0&&(nt.__webglTexture=n.createTexture(),a.memory.textures++)}if(T.samples>0&&Rt(T)===!1){X.__webglMultisampledFramebuffer=n.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let U=0;U<x.length;U++){let tt=x[U];X.__webglColorRenderbuffer[U]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,X.__webglColorRenderbuffer[U]);let nt=r.convert(tt.format,tt.colorSpace),q=r.convert(tt.type),pt=S(tt.internalFormat,nt,q,tt.colorSpace,T.isXRRenderTarget===!0),Et=gt(T);n.renderbufferStorageMultisample(n.RENDERBUFFER,Et,pt,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+U,n.RENDERBUFFER,X.__webglColorRenderbuffer[U])}n.bindRenderbuffer(n.RENDERBUFFER,null),T.depthBuffer&&(X.__webglDepthRenderbuffer=n.createRenderbuffer(),lt(X.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(R){e.bindTexture(n.TEXTURE_CUBE_MAP,ct.__webglTexture),Yt(n.TEXTURE_CUBE_MAP,w);for(let U=0;U<6;U++)if(w.mipmaps&&w.mipmaps.length>0)for(let tt=0;tt<w.mipmaps.length;tt++)it(X.__webglFramebuffer[U][tt],T,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+U,tt);else it(X.__webglFramebuffer[U],T,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+U,0);m(w)&&f(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(F){for(let U=0,tt=x.length;U<tt;U++){let nt=x[U],q=i.get(nt);e.bindTexture(n.TEXTURE_2D,q.__webglTexture),Yt(n.TEXTURE_2D,nt),it(X.__webglFramebuffer,T,nt,n.COLOR_ATTACHMENT0+U,n.TEXTURE_2D,0),m(nt)&&f(n.TEXTURE_2D)}e.unbindTexture()}else{let U=n.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(U=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(U,ct.__webglTexture),Yt(U,w),w.mipmaps&&w.mipmaps.length>0)for(let tt=0;tt<w.mipmaps.length;tt++)it(X.__webglFramebuffer[tt],T,w,n.COLOR_ATTACHMENT0,U,tt);else it(X.__webglFramebuffer,T,w,n.COLOR_ATTACHMENT0,U,0);m(w)&&f(U),e.unbindTexture()}T.depthBuffer&&Nt(T)}function rt(T){let w=T.textures;for(let X=0,ct=w.length;X<ct;X++){let x=w[X];if(m(x)){let R=E(T),F=i.get(x).__webglTexture;e.bindTexture(R,F),f(R),e.unbindTexture()}}}let xt=[],A=[];function Bt(T){if(T.samples>0){if(Rt(T)===!1){let w=T.textures,X=T.width,ct=T.height,x=n.COLOR_BUFFER_BIT,R=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,F=i.get(T),U=w.length>1;if(U)for(let tt=0;tt<w.length;tt++)e.bindFramebuffer(n.FRAMEBUFFER,F.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+tt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,F.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+tt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,F.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,F.__webglFramebuffer);for(let tt=0;tt<w.length;tt++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(x|=n.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(x|=n.STENCIL_BUFFER_BIT)),U){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,F.__webglColorRenderbuffer[tt]);let nt=i.get(w[tt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,nt,0)}n.blitFramebuffer(0,0,X,ct,0,0,X,ct,x,n.NEAREST),c===!0&&(xt.length=0,A.length=0,xt.push(n.COLOR_ATTACHMENT0+tt),T.depthBuffer&&T.resolveDepthBuffer===!1&&(xt.push(R),A.push(R),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,A)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,xt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),U)for(let tt=0;tt<w.length;tt++){e.bindFramebuffer(n.FRAMEBUFFER,F.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+tt,n.RENDERBUFFER,F.__webglColorRenderbuffer[tt]);let nt=i.get(w[tt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,F.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+tt,n.TEXTURE_2D,nt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,F.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&c){let w=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function gt(T){return Math.min(s.maxSamples,T.samples)}function Rt(T){let w=i.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function wt(T){let w=a.render.frame;h.get(T)!==w&&(h.set(T,w),T.update())}function Xt(T,w){let X=T.colorSpace,ct=T.format,x=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||X!==pi&&X!==ai&&(le.getTransfer(X)===me?(ct!==Qe||x!==Xn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),w}function Ot(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(l.width=T.naturalWidth||T.width,l.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(l.width=T.displayWidth,l.height=T.displayHeight):(l.width=T.width,l.height=T.height),l}this.allocateTextureUnit=W,this.resetTextureUnits=Y,this.setTexture2D=ot,this.setTexture2DArray=Z,this.setTexture3D=ht,this.setTextureCube=et,this.rebindTextures=vt,this.setupRenderTarget=zt,this.updateRenderTargetMipmap=rt,this.updateMultisampleRenderTarget=Bt,this.setupDepthRenderbuffer=Nt,this.setupFrameBufferTexture=it,this.useMultisampledRTT=Rt}function z0(n,t){function e(i,s=ai){let r,a=le.getTransfer(s);if(i===Xn)return n.UNSIGNED_BYTE;if(i===xl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===_l)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ru)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Tu)return n.BYTE;if(i===Au)return n.SHORT;if(i===cr)return n.UNSIGNED_SHORT;if(i===bl)return n.INT;if(i===Fi)return n.UNSIGNED_INT;if(i===pn)return n.FLOAT;if(i===Gi)return n.HALF_FLOAT;if(i===Cu)return n.ALPHA;if(i===Pu)return n.RGB;if(i===Qe)return n.RGBA;if(i===Iu)return n.LUMINANCE;if(i===Lu)return n.LUMINANCE_ALPHA;if(i===Ms)return n.DEPTH_COMPONENT;if(i===Ps)return n.DEPTH_STENCIL;if(i===Fs)return n.RED;if(i===vl)return n.RED_INTEGER;if(i===Du)return n.RG;if(i===yl)return n.RG_INTEGER;if(i===Ml)return n.RGBA_INTEGER;if(i===aa||i===oa||i===ca||i===la)if(a===me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===aa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===la)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===aa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===oa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ca)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===la)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ac||i===oc||i===cc||i===lc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ac)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===oc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===cc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===lc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===hc||i===uc||i===dc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===hc||i===uc)return a===me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===dc)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===fc||i===pc||i===mc||i===gc||i===bc||i===xc||i===_c||i===vc||i===yc||i===Mc||i===Sc||i===wc||i===Ec||i===Tc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===fc)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===pc)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===mc)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===gc)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===bc)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===xc)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===_c)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===vc)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===yc)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Mc)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Sc)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===wc)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ec)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Tc)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ha||i===Ac||i===Rc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===ha)return a===me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ac)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Rc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Uu||i===Cc||i===Pc||i===Ic)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===ha)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Cc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Pc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ic)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Cs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var qc=class extends Ye{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Oe=class extends gn{constructor(){super(),this.isGroup=!0,this.type="Group"}},H0={type:"move"},sr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Oe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Oe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Oe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let b of t.hand.values()){let m=e.getJointPose(b,i),f=this._getHandJoint(l,b);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,g=.005;l.inputState.pinching&&u>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(H0)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Oe;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},V0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,G0=`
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

}`,Xc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new tn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Pe({vertexShader:V0,fragmentShader:G0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ye(new fi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},jc=class extends jn{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,d=null,u=null,p=null,g=null,b=new Xc,m=e.getContextAttributes(),f=null,E=null,S=[],_=[],k=new Ct,P=null,D=new Ye;D.viewport=new we;let O=new Ye;O.viewport=new we;let y=[D,O],v=new qc,L=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(st){let j=S[st];return j===void 0&&(j=new sr,S[st]=j),j.getTargetRaySpace()},this.getControllerGrip=function(st){let j=S[st];return j===void 0&&(j=new sr,S[st]=j),j.getGripSpace()},this.getHand=function(st){let j=S[st];return j===void 0&&(j=new sr,S[st]=j),j.getHandSpace()};function W(st){let j=_.indexOf(st.inputSource);if(j===-1)return;let it=S[j];it!==void 0&&(it.update(st.inputSource,st.frame,l||a),it.dispatchEvent({type:st.type,data:st.inputSource}))}function Q(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",Q),s.removeEventListener("inputsourceschange",ot);for(let st=0;st<S.length;st++){let j=_[st];j!==null&&(_[st]=null,S[st].disconnect(j))}L=null,Y=null,b.reset(),t.setRenderTarget(f),p=null,u=null,d=null,s=null,E=null,se.stop(),i.isPresenting=!1,t.setPixelRatio(P),t.setSize(k.width,k.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(st){r=st,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(st){o=st,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(st){l=st},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(st){if(s=st,s!==null){if(f=t.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",Q),s.addEventListener("inputsourceschange",ot),m.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(k),s.renderState.layers===void 0){let j={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,j),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),E=new mn(p.framebufferWidth,p.framebufferHeight,{format:Qe,type:Xn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let j=null,it=null,lt=null;m.depth&&(lt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,j=m.stencil?Ps:Ms,it=m.stencil?Cs:Fi);let St={colorFormat:e.RGBA8,depthFormat:lt,scaleFactor:r};d=new XRWebGLBinding(s,e),u=d.createProjectionLayer(St),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),E=new mn(u.textureWidth,u.textureHeight,{format:Qe,type:Xn,depthTexture:new Sa(u.textureWidth,u.textureHeight,it,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),se.setContext(s),se.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function ot(st){for(let j=0;j<st.removed.length;j++){let it=st.removed[j],lt=_.indexOf(it);lt>=0&&(_[lt]=null,S[lt].disconnect(it))}for(let j=0;j<st.added.length;j++){let it=st.added[j],lt=_.indexOf(it);if(lt===-1){for(let Nt=0;Nt<S.length;Nt++)if(Nt>=_.length){_.push(it),lt=Nt;break}else if(_[Nt]===null){_[Nt]=it,lt=Nt;break}if(lt===-1)break}let St=S[lt];St&&St.connect(it)}}let Z=new B,ht=new B;function et(st,j,it){Z.setFromMatrixPosition(j.matrixWorld),ht.setFromMatrixPosition(it.matrixWorld);let lt=Z.distanceTo(ht),St=j.projectionMatrix.elements,Nt=it.projectionMatrix.elements,vt=St[14]/(St[10]-1),zt=St[14]/(St[10]+1),rt=(St[9]+1)/St[5],xt=(St[9]-1)/St[5],A=(St[8]-1)/St[0],Bt=(Nt[8]+1)/Nt[0],gt=vt*A,Rt=vt*Bt,wt=lt/(-A+Bt),Xt=wt*-A;if(j.matrixWorld.decompose(st.position,st.quaternion,st.scale),st.translateX(Xt),st.translateZ(wt),st.matrixWorld.compose(st.position,st.quaternion,st.scale),st.matrixWorldInverse.copy(st.matrixWorld).invert(),St[10]===-1)st.projectionMatrix.copy(j.projectionMatrix),st.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{let Ot=vt+wt,T=zt+wt,w=gt-Xt,X=Rt+(lt-Xt),ct=rt*zt/T*Ot,x=xt*zt/T*Ot;st.projectionMatrix.makePerspective(w,X,ct,x,Ot,T),st.projectionMatrixInverse.copy(st.projectionMatrix).invert()}}function It(st,j){j===null?st.matrixWorld.copy(st.matrix):st.matrixWorld.multiplyMatrices(j.matrixWorld,st.matrix),st.matrixWorldInverse.copy(st.matrixWorld).invert()}this.updateCamera=function(st){if(s===null)return;let j=st.near,it=st.far;b.texture!==null&&(b.depthNear>0&&(j=b.depthNear),b.depthFar>0&&(it=b.depthFar)),v.near=O.near=D.near=j,v.far=O.far=D.far=it,(L!==v.near||Y!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),L=v.near,Y=v.far),D.layers.mask=st.layers.mask|2,O.layers.mask=st.layers.mask|4,v.layers.mask=D.layers.mask|O.layers.mask;let lt=st.parent,St=v.cameras;It(v,lt);for(let Nt=0;Nt<St.length;Nt++)It(St[Nt],lt);St.length===2?et(v,D,O):v.projectionMatrix.copy(D.projectionMatrix),Ut(st,v,lt)};function Ut(st,j,it){it===null?st.matrix.copy(j.matrixWorld):(st.matrix.copy(it.matrixWorld),st.matrix.invert(),st.matrix.multiply(j.matrixWorld)),st.matrix.decompose(st.position,st.quaternion,st.scale),st.updateMatrixWorld(!0),st.projectionMatrix.copy(j.projectionMatrix),st.projectionMatrixInverse.copy(j.projectionMatrixInverse),st.isPerspectiveCamera&&(st.fov=lr*2*Math.atan(1/st.projectionMatrix.elements[5]),st.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(u===null&&p===null))return c},this.setFoveation=function(st){c=st,u!==null&&(u.fixedFoveation=st),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=st)},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(v)};let Ft=null;function Yt(st,j){if(h=j.getViewerPose(l||a),g=j,h!==null){let it=h.views;p!==null&&(t.setRenderTargetFramebuffer(E,p.framebuffer),t.setRenderTarget(E));let lt=!1;it.length!==v.cameras.length&&(v.cameras.length=0,lt=!0);for(let Nt=0;Nt<it.length;Nt++){let vt=it[Nt],zt=null;if(p!==null)zt=p.getViewport(vt);else{let xt=d.getViewSubImage(u,vt);zt=xt.viewport,Nt===0&&(t.setRenderTargetTextures(E,xt.colorTexture,u.ignoreDepthValues?void 0:xt.depthStencilTexture),t.setRenderTarget(E))}let rt=y[Nt];rt===void 0&&(rt=new Ye,rt.layers.enable(Nt),rt.viewport=new we,y[Nt]=rt),rt.matrix.fromArray(vt.transform.matrix),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.projectionMatrix.fromArray(vt.projectionMatrix),rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert(),rt.viewport.set(zt.x,zt.y,zt.width,zt.height),Nt===0&&(v.matrix.copy(rt.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),lt===!0&&v.cameras.push(rt)}let St=s.enabledFeatures;if(St&&St.includes("depth-sensing")){let Nt=d.getDepthInformation(it[0]);Nt&&Nt.isValid&&Nt.texture&&b.init(t,Nt,s.renderState)}}for(let it=0;it<S.length;it++){let lt=_[it],St=S[it];lt!==null&&St!==void 0&&St.update(lt,j,l||a)}Ft&&Ft(st,j),j.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:j}),g=null}let se=new Wu;se.setAnimationLoop(Yt),this.setAnimationLoop=function(st){Ft=st},this.dispose=function(){}}},Ci=new Kn,W0=new ge;function q0(n,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,Gu(n)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,E,S,_){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),d(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),u(m,f),f.isMeshPhysicalMaterial&&p(m,f,_)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),b(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?c(m,f,E,S):f.isSpriteMaterial?l(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Ge&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Ge&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let E=t.get(f),S=E.envMap,_=E.envMapRotation;S&&(m.envMap.value=S,Ci.copy(_),Ci.x*=-1,Ci.y*=-1,Ci.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Ci.y*=-1,Ci.z*=-1),m.envMapRotation.value.setFromMatrix4(W0.makeRotationFromEuler(Ci)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function c(m,f,E,S){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*E,m.scale.value=S*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function d(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function u(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,E){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Ge&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function b(m,f){let E=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function X0(n,t,e,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(E,S){let _=S.program;i.uniformBlockBinding(E,_)}function l(E,S){let _=s[E.id];_===void 0&&(g(E),_=h(E),s[E.id]=_,E.addEventListener("dispose",m));let k=S.program;i.updateUBOMapping(E,k);let P=t.render.frame;r[E.id]!==P&&(u(E),r[E.id]=P)}function h(E){let S=d();E.__bindingPointIndex=S;let _=n.createBuffer(),k=E.__size,P=E.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,k,P),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,S,_),_}function d(){for(let E=0;E<o;E++)if(a.indexOf(E)===-1)return a.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(E){let S=s[E.id],_=E.uniforms,k=E.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let P=0,D=_.length;P<D;P++){let O=Array.isArray(_[P])?_[P]:[_[P]];for(let y=0,v=O.length;y<v;y++){let L=O[y];if(p(L,P,y,k)===!0){let Y=L.__offset,W=Array.isArray(L.value)?L.value:[L.value],Q=0;for(let ot=0;ot<W.length;ot++){let Z=W[ot],ht=b(Z);typeof Z=="number"||typeof Z=="boolean"?(L.__data[0]=Z,n.bufferSubData(n.UNIFORM_BUFFER,Y+Q,L.__data)):Z.isMatrix3?(L.__data[0]=Z.elements[0],L.__data[1]=Z.elements[1],L.__data[2]=Z.elements[2],L.__data[3]=0,L.__data[4]=Z.elements[3],L.__data[5]=Z.elements[4],L.__data[6]=Z.elements[5],L.__data[7]=0,L.__data[8]=Z.elements[6],L.__data[9]=Z.elements[7],L.__data[10]=Z.elements[8],L.__data[11]=0):(Z.toArray(L.__data,Q),Q+=ht.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,Y,L.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(E,S,_,k){let P=E.value,D=S+"_"+_;if(k[D]===void 0)return typeof P=="number"||typeof P=="boolean"?k[D]=P:k[D]=P.clone(),!0;{let O=k[D];if(typeof P=="number"||typeof P=="boolean"){if(O!==P)return k[D]=P,!0}else if(O.equals(P)===!1)return O.copy(P),!0}return!1}function g(E){let S=E.uniforms,_=0,k=16;for(let D=0,O=S.length;D<O;D++){let y=Array.isArray(S[D])?S[D]:[S[D]];for(let v=0,L=y.length;v<L;v++){let Y=y[v],W=Array.isArray(Y.value)?Y.value:[Y.value];for(let Q=0,ot=W.length;Q<ot;Q++){let Z=W[Q],ht=b(Z),et=_%k,It=et%ht.boundary,Ut=et+It;_+=It,Ut!==0&&k-Ut<ht.storage&&(_+=k-Ut),Y.__data=new Float32Array(ht.storage/Float32Array.BYTES_PER_ELEMENT),Y.__offset=_,_+=ht.storage}}}let P=_%k;return P>0&&(_+=k-P),E.__size=_,E.__cache={},this}function b(E){let S={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(S.boundary=4,S.storage=4):E.isVector2?(S.boundary=8,S.storage=8):E.isVector3||E.isColor?(S.boundary=16,S.storage=12):E.isVector4?(S.boundary=16,S.storage=16):E.isMatrix3?(S.boundary=48,S.storage=48):E.isMatrix4?(S.boundary=64,S.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),S}function m(E){let S=E.target;S.removeEventListener("dispose",m);let _=a.indexOf(S.__bindingPointIndex);a.splice(_,1),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function f(){for(let E in s)n.deleteBuffer(s[E]);a=[],s={},r={}}return{bind:c,update:l,dispose:f}}var wa=class{constructor(t={}){let{canvas:e=jf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let g=new Uint32Array(4),b=new Int32Array(4),m=null,f=null,E=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=fn,this.toneMapping=li,this.toneMappingExposure=1;let _=this,k=!1,P=0,D=0,O=null,y=-1,v=null,L=new we,Y=new we,W=null,Q=new ae(0),ot=0,Z=e.width,ht=e.height,et=1,It=null,Ut=null,Ft=new we(0,0,Z,ht),Yt=new we(0,0,Z,ht),se=!1,st=new ya,j=!1,it=!1,lt=new ge,St=new ge,Nt=new B,vt=new we,zt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},rt=!1;function xt(){return O===null?et:1}let A=i;function Bt(M,C){return e.getContext(M,C)}try{let M={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",J,!1),e.addEventListener("webglcontextrestored",Tt,!1),e.addEventListener("webglcontextcreationerror",Mt,!1),A===null){let C="webgl2";if(A=Bt(C,M),A===null)throw Bt(C)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let gt,Rt,wt,Xt,Ot,T,w,X,ct,x,R,F,U,tt,nt,q,pt,Et,mt,dt,_t,$,Dt,I;function K(){gt=new cb(A),gt.init(),$=new z0(A,gt),Rt=new nb(A,gt,t,$),wt=new k0(A,gt),Rt.reverseDepthBuffer&&u&&wt.buffers.depth.setReversed(!0),Xt=new ub(A),Ot=new w0,T=new B0(A,gt,wt,Ot,Rt,$,Xt),w=new sb(_),X=new ob(_),ct=new xp(A),Dt=new tb(A,ct),x=new lb(A,ct,Xt,Dt),R=new fb(A,x,ct,Xt),mt=new db(A,Rt,T),q=new ib(Ot),F=new S0(_,w,X,gt,Rt,Dt,q),U=new q0(_,Ot),tt=new T0,nt=new L0(gt),Et=new Qg(_,w,X,wt,R,p,c),pt=new F0(_,R,Rt),I=new X0(A,Xt,Rt,wt),dt=new eb(A,gt,Xt),_t=new hb(A,gt,Xt),Xt.programs=F.programs,_.capabilities=Rt,_.extensions=gt,_.properties=Ot,_.renderLists=tt,_.shadowMap=pt,_.state=wt,_.info=Xt}K();let V=new jc(_,A);this.xr=V,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){let M=gt.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=gt.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return et},this.setPixelRatio=function(M){M!==void 0&&(et=M,this.setSize(Z,ht,!1))},this.getSize=function(M){return M.set(Z,ht)},this.setSize=function(M,C,G=!0){if(V.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Z=M,ht=C,e.width=Math.floor(M*et),e.height=Math.floor(C*et),G===!0&&(e.style.width=M+"px",e.style.height=C+"px"),this.setViewport(0,0,M,C)},this.getDrawingBufferSize=function(M){return M.set(Z*et,ht*et).floor()},this.setDrawingBufferSize=function(M,C,G){Z=M,ht=C,et=G,e.width=Math.floor(M*G),e.height=Math.floor(C*G),this.setViewport(0,0,M,C)},this.getCurrentViewport=function(M){return M.copy(L)},this.getViewport=function(M){return M.copy(Ft)},this.setViewport=function(M,C,G,H){M.isVector4?Ft.set(M.x,M.y,M.z,M.w):Ft.set(M,C,G,H),wt.viewport(L.copy(Ft).multiplyScalar(et).round())},this.getScissor=function(M){return M.copy(Yt)},this.setScissor=function(M,C,G,H){M.isVector4?Yt.set(M.x,M.y,M.z,M.w):Yt.set(M,C,G,H),wt.scissor(Y.copy(Yt).multiplyScalar(et).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(M){wt.setScissorTest(se=M)},this.setOpaqueSort=function(M){It=M},this.setTransparentSort=function(M){Ut=M},this.getClearColor=function(M){return M.copy(Et.getClearColor())},this.setClearColor=function(){Et.setClearColor.apply(Et,arguments)},this.getClearAlpha=function(){return Et.getClearAlpha()},this.setClearAlpha=function(){Et.setClearAlpha.apply(Et,arguments)},this.clear=function(M=!0,C=!0,G=!0){let H=0;if(M){let N=!1;if(O!==null){let at=O.texture.format;N=at===Ml||at===yl||at===vl}if(N){let at=O.texture.type,yt=at===Xn||at===Fi||at===cr||at===Cs||at===xl||at===_l,Pt=Et.getClearColor(),Lt=Et.getClearAlpha(),qt=Pt.r,Qt=Pt.g,Ht=Pt.b;yt?(g[0]=qt,g[1]=Qt,g[2]=Ht,g[3]=Lt,A.clearBufferuiv(A.COLOR,0,g)):(b[0]=qt,b[1]=Qt,b[2]=Ht,b[3]=Lt,A.clearBufferiv(A.COLOR,0,b))}else H|=A.COLOR_BUFFER_BIT}C&&(H|=A.DEPTH_BUFFER_BIT),G&&(H|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),A.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",J,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),tt.dispose(),nt.dispose(),Ot.dispose(),w.dispose(),X.dispose(),R.dispose(),Dt.dispose(),I.dispose(),F.dispose(),V.dispose(),V.removeEventListener("sessionstart",Rr),V.removeEventListener("sessionend",ts),Fn.stop()};function J(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),k=!0}function Tt(){console.log("THREE.WebGLRenderer: Context Restored."),k=!1;let M=Xt.autoReset,C=pt.enabled,G=pt.autoUpdate,H=pt.needsUpdate,N=pt.type;K(),Xt.autoReset=M,pt.enabled=C,pt.autoUpdate=G,pt.needsUpdate=H,pt.type=N}function Mt(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function Gt(M){let C=M.target;C.removeEventListener("dispose",Gt),$t(C)}function $t(M){he(M),Ot.remove(M)}function he(M){let C=Ot.get(M).programs;C!==void 0&&(C.forEach(function(G){F.releaseProgram(G)}),M.isShaderMaterial&&F.releaseShaderCache(M))}this.renderBufferDirect=function(M,C,G,H,N,at){C===null&&(C=zt);let yt=N.isMesh&&N.matrixWorld.determinant()<0,Pt=bt(M,C,G,H,N);wt.setMaterial(H,yt);let Lt=G.index,qt=1;if(H.wireframe===!0){if(Lt=x.getWireframeAttribute(G),Lt===void 0)return;qt=2}let Qt=G.drawRange,Ht=G.attributes.position,ee=Qt.start*qt,ue=(Qt.start+Qt.count)*qt;at!==null&&(ee=Math.max(ee,at.start*qt),ue=Math.min(ue,(at.start+at.count)*qt)),Lt!==null?(ee=Math.max(ee,0),ue=Math.min(ue,Lt.count)):Ht!=null&&(ee=Math.max(ee,0),ue=Math.min(ue,Ht.count));let fe=ue-ee;if(fe<0||fe===1/0)return;Dt.setup(N,H,Pt,G,Lt);let Ne,ce=dt;if(Lt!==null&&(Ne=ct.get(Lt),ce=_t,ce.setIndex(Ne)),N.isMesh)H.wireframe===!0?(wt.setLineWidth(H.wireframeLinewidth*xt()),ce.setMode(A.LINES)):ce.setMode(A.TRIANGLES);else if(N.isLine){let Vt=H.linewidth;Vt===void 0&&(Vt=1),wt.setLineWidth(Vt*xt()),N.isLineSegments?ce.setMode(A.LINES):N.isLineLoop?ce.setMode(A.LINE_LOOP):ce.setMode(A.LINE_STRIP)}else N.isPoints?ce.setMode(A.POINTS):N.isSprite&&ce.setMode(A.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)ce.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(gt.get("WEBGL_multi_draw"))ce.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{let Vt=N._multiDrawStarts,Ze=N._multiDrawCounts,de=N._multiDrawCount,vn=Lt?ct.get(Lt).bytesPerElement:1,ns=Ot.get(H).currentProgram.getUniforms();for(let sn=0;sn<de;sn++)ns.setValue(A,"_gl_DrawID",sn),ce.render(Vt[sn]/vn,Ze[sn])}else if(N.isInstancedMesh)ce.renderInstances(ee,fe,N.count);else if(G.isInstancedBufferGeometry){let Vt=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Ze=Math.min(G.instanceCount,Vt);ce.renderInstances(ee,fe,Ze)}else ce.render(ee,fe)};function re(M,C,G){M.transparent===!0&&M.side===Vn&&M.forceSinglePass===!1?(M.side=Ge,M.needsUpdate=!0,ut(M,C,G),M.side=hi,M.needsUpdate=!0,ut(M,C,G),M.side=Vn):ut(M,C,G)}this.compile=function(M,C,G=null){G===null&&(G=M),f=nt.get(G),f.init(C),S.push(f),G.traverseVisible(function(N){N.isLight&&N.layers.test(C.layers)&&(f.pushLight(N),N.castShadow&&f.pushShadow(N))}),M!==G&&M.traverseVisible(function(N){N.isLight&&N.layers.test(C.layers)&&(f.pushLight(N),N.castShadow&&f.pushShadow(N))}),f.setupLights();let H=new Set;return M.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;let at=N.material;if(at)if(Array.isArray(at))for(let yt=0;yt<at.length;yt++){let Pt=at[yt];re(Pt,G,N),H.add(Pt)}else re(at,G,N),H.add(at)}),S.pop(),f=null,H},this.compileAsync=function(M,C,G=null){let H=this.compile(M,C,G);return new Promise(N=>{function at(){if(H.forEach(function(yt){Ot.get(yt).currentProgram.isReady()&&H.delete(yt)}),H.size===0){N(M);return}setTimeout(at,10)}gt.get("KHR_parallel_shader_compile")!==null?at():setTimeout(at,10)})};let Re=null;function Xe(M){Re&&Re(M)}function Rr(){Fn.stop()}function ts(){Fn.start()}let Fn=new Wu;Fn.setAnimationLoop(Xe),typeof self<"u"&&Fn.setContext(self),this.setAnimationLoop=function(M){Re=M,V.setAnimationLoop(M),M===null?Fn.stop():Fn.start()},V.addEventListener("sessionstart",Rr),V.addEventListener("sessionend",ts),this.render=function(M,C){if(C!==void 0&&C.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),C.parent===null&&C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),V.enabled===!0&&V.isPresenting===!0&&(V.cameraAutoUpdate===!0&&V.updateCamera(C),C=V.getCamera()),M.isScene===!0&&M.onBeforeRender(_,M,C,O),f=nt.get(M,S.length),f.init(C),S.push(f),St.multiplyMatrices(C.projectionMatrix,C.matrixWorldInverse),st.setFromProjectionMatrix(St),it=this.localClippingEnabled,j=q.init(this.clippingPlanes,it),m=tt.get(M,E.length),m.init(),E.push(m),V.enabled===!0&&V.isPresenting===!0){let at=_.xr.getDepthSensingMesh();at!==null&&qs(at,C,-1/0,_.sortObjects)}qs(M,C,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(It,Ut),rt=V.enabled===!1||V.isPresenting===!1||V.hasDepthSensing()===!1,rt&&Et.addToRenderList(m,M),this.info.render.frame++,j===!0&&q.beginShadows();let G=f.state.shadowsArray;pt.render(G,M,C),j===!0&&q.endShadows(),this.info.autoReset===!0&&this.info.reset();let H=m.opaque,N=m.transmissive;if(f.setupLights(),C.isArrayCamera){let at=C.cameras;if(N.length>0)for(let yt=0,Pt=at.length;yt<Pt;yt++){let Lt=at[yt];Si(H,N,M,Lt)}rt&&Et.render(M);for(let yt=0,Pt=at.length;yt<Pt;yt++){let Lt=at[yt];Mi(m,M,Lt,Lt.viewport)}}else N.length>0&&Si(H,N,M,C),rt&&Et.render(M),Mi(m,M,C);O!==null&&(T.updateMultisampleRenderTarget(O),T.updateRenderTargetMipmap(O)),M.isScene===!0&&M.onAfterRender(_,M,C),Dt.resetDefaultState(),y=-1,v=null,S.pop(),S.length>0?(f=S[S.length-1],j===!0&&q.setGlobalState(_.clippingPlanes,f.state.camera)):f=null,E.pop(),E.length>0?m=E[E.length-1]:m=null};function qs(M,C,G,H){if(M.visible===!1)return;if(M.layers.test(C.layers)){if(M.isGroup)G=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(C);else if(M.isLight)f.pushLight(M),M.castShadow&&f.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||st.intersectsSprite(M)){H&&vt.setFromMatrixPosition(M.matrixWorld).applyMatrix4(St);let yt=R.update(M),Pt=M.material;Pt.visible&&m.push(M,yt,Pt,G,vt.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||st.intersectsObject(M))){let yt=R.update(M),Pt=M.material;if(H&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),vt.copy(M.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),vt.copy(yt.boundingSphere.center)),vt.applyMatrix4(M.matrixWorld).applyMatrix4(St)),Array.isArray(Pt)){let Lt=yt.groups;for(let qt=0,Qt=Lt.length;qt<Qt;qt++){let Ht=Lt[qt],ee=Pt[Ht.materialIndex];ee&&ee.visible&&m.push(M,yt,ee,G,vt.z,Ht)}}else Pt.visible&&m.push(M,yt,Pt,G,vt.z,null)}}let at=M.children;for(let yt=0,Pt=at.length;yt<Pt;yt++)qs(at[yt],C,G,H)}function Mi(M,C,G,H){let N=M.opaque,at=M.transmissive,yt=M.transparent;f.setupLightsView(G),j===!0&&q.setGlobalState(_.clippingPlanes,G),H&&wt.viewport(L.copy(H)),N.length>0&&es(N,C,G),at.length>0&&es(at,C,G),yt.length>0&&es(yt,C,G),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function Si(M,C,G,H){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[H.id]===void 0&&(f.state.transmissionRenderTarget[H.id]=new mn(1,1,{generateMipmaps:!0,type:gt.has("EXT_color_buffer_half_float")||gt.has("EXT_color_buffer_float")?Gi:Xn,minFilter:Ui,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:le.workingColorSpace}));let at=f.state.transmissionRenderTarget[H.id],yt=H.viewport||L;at.setSize(yt.z,yt.w);let Pt=_.getRenderTarget();_.setRenderTarget(at),_.getClearColor(Q),ot=_.getClearAlpha(),ot<1&&_.setClearColor(16777215,.5),_.clear(),rt&&Et.render(G);let Lt=_.toneMapping;_.toneMapping=li;let qt=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),f.setupLightsView(H),j===!0&&q.setGlobalState(_.clippingPlanes,H),es(M,G,H),T.updateMultisampleRenderTarget(at),T.updateRenderTargetMipmap(at),gt.has("WEBGL_multisampled_render_to_texture")===!1){let Qt=!1;for(let Ht=0,ee=C.length;Ht<ee;Ht++){let ue=C[Ht],fe=ue.object,Ne=ue.geometry,ce=ue.material,Vt=ue.group;if(ce.side===Vn&&fe.layers.test(H.layers)){let Ze=ce.side;ce.side=Ge,ce.needsUpdate=!0,z(fe,G,H,Ne,ce,Vt),ce.side=Ze,ce.needsUpdate=!0,Qt=!0}}Qt===!0&&(T.updateMultisampleRenderTarget(at),T.updateRenderTargetMipmap(at))}_.setRenderTarget(Pt),_.setClearColor(Q,ot),qt!==void 0&&(H.viewport=qt),_.toneMapping=Lt}function es(M,C,G){let H=C.isScene===!0?C.overrideMaterial:null;for(let N=0,at=M.length;N<at;N++){let yt=M[N],Pt=yt.object,Lt=yt.geometry,qt=H===null?yt.material:H,Qt=yt.group;Pt.layers.test(G.layers)&&z(Pt,C,G,Lt,qt,Qt)}}function z(M,C,G,H,N,at){M.onBeforeRender(_,C,G,H,N,at),M.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),N.onBeforeRender(_,C,G,H,M,at),N.transparent===!0&&N.side===Vn&&N.forceSinglePass===!1?(N.side=Ge,N.needsUpdate=!0,_.renderBufferDirect(G,C,H,N,M,at),N.side=hi,N.needsUpdate=!0,_.renderBufferDirect(G,C,H,N,M,at),N.side=Vn):_.renderBufferDirect(G,C,H,N,M,at),M.onAfterRender(_,C,G,H,N,at)}function ut(M,C,G){C.isScene!==!0&&(C=zt);let H=Ot.get(M),N=f.state.lights,at=f.state.shadowsArray,yt=N.state.version,Pt=F.getParameters(M,N.state,at,C,G),Lt=F.getProgramCacheKey(Pt),qt=H.programs;H.environment=M.isMeshStandardMaterial?C.environment:null,H.fog=C.fog,H.envMap=(M.isMeshStandardMaterial?X:w).get(M.envMap||H.environment),H.envMapRotation=H.environment!==null&&M.envMap===null?C.environmentRotation:M.envMapRotation,qt===void 0&&(M.addEventListener("dispose",Gt),qt=new Map,H.programs=qt);let Qt=qt.get(Lt);if(Qt!==void 0){if(H.currentProgram===Qt&&H.lightsStateVersion===yt)return At(M,Pt),Qt}else Pt.uniforms=F.getUniforms(M),M.onBeforeCompile(Pt,_),Qt=F.acquireProgram(Pt,Lt),qt.set(Lt,Qt),H.uniforms=Pt.uniforms;let Ht=H.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Ht.clippingPlanes=q.uniform),At(M,Pt),H.needsLights=Wt(M),H.lightsStateVersion=yt,H.needsLights&&(Ht.ambientLightColor.value=N.state.ambient,Ht.lightProbe.value=N.state.probe,Ht.directionalLights.value=N.state.directional,Ht.directionalLightShadows.value=N.state.directionalShadow,Ht.spotLights.value=N.state.spot,Ht.spotLightShadows.value=N.state.spotShadow,Ht.rectAreaLights.value=N.state.rectArea,Ht.ltc_1.value=N.state.rectAreaLTC1,Ht.ltc_2.value=N.state.rectAreaLTC2,Ht.pointLights.value=N.state.point,Ht.pointLightShadows.value=N.state.pointShadow,Ht.hemisphereLights.value=N.state.hemi,Ht.directionalShadowMap.value=N.state.directionalShadowMap,Ht.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Ht.spotShadowMap.value=N.state.spotShadowMap,Ht.spotLightMatrix.value=N.state.spotLightMatrix,Ht.spotLightMap.value=N.state.spotLightMap,Ht.pointShadowMap.value=N.state.pointShadowMap,Ht.pointShadowMatrix.value=N.state.pointShadowMatrix),H.currentProgram=Qt,H.uniformsList=null,Qt}function ft(M){if(M.uniformsList===null){let C=M.currentProgram.getUniforms();M.uniformsList=Es.seqWithValue(C.seq,M.uniforms)}return M.uniformsList}function At(M,C){let G=Ot.get(M);G.outputColorSpace=C.outputColorSpace,G.batching=C.batching,G.batchingColor=C.batchingColor,G.instancing=C.instancing,G.instancingColor=C.instancingColor,G.instancingMorph=C.instancingMorph,G.skinning=C.skinning,G.morphTargets=C.morphTargets,G.morphNormals=C.morphNormals,G.morphColors=C.morphColors,G.morphTargetsCount=C.morphTargetsCount,G.numClippingPlanes=C.numClippingPlanes,G.numIntersection=C.numClipIntersection,G.vertexAlphas=C.vertexAlphas,G.vertexTangents=C.vertexTangents,G.toneMapping=C.toneMapping}function bt(M,C,G,H,N){C.isScene!==!0&&(C=zt),T.resetTextureUnits();let at=C.fog,yt=H.isMeshStandardMaterial?C.environment:null,Pt=O===null?_.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:pi,Lt=(H.isMeshStandardMaterial?X:w).get(H.envMap||yt),qt=H.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Qt=!!G.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Ht=!!G.morphAttributes.position,ee=!!G.morphAttributes.normal,ue=!!G.morphAttributes.color,fe=li;H.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(fe=_.toneMapping);let Ne=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,ce=Ne!==void 0?Ne.length:0,Vt=Ot.get(H),Ze=f.state.lights;if(j===!0&&(it===!0||M!==v)){let hn=M===v&&H.id===y;q.setState(H,M,hn)}let de=!1;H.version===Vt.__version?(Vt.needsLights&&Vt.lightsStateVersion!==Ze.state.version||Vt.outputColorSpace!==Pt||N.isBatchedMesh&&Vt.batching===!1||!N.isBatchedMesh&&Vt.batching===!0||N.isBatchedMesh&&Vt.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Vt.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Vt.instancing===!1||!N.isInstancedMesh&&Vt.instancing===!0||N.isSkinnedMesh&&Vt.skinning===!1||!N.isSkinnedMesh&&Vt.skinning===!0||N.isInstancedMesh&&Vt.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Vt.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Vt.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Vt.instancingMorph===!1&&N.morphTexture!==null||Vt.envMap!==Lt||H.fog===!0&&Vt.fog!==at||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==q.numPlanes||Vt.numIntersection!==q.numIntersection)||Vt.vertexAlphas!==qt||Vt.vertexTangents!==Qt||Vt.morphTargets!==Ht||Vt.morphNormals!==ee||Vt.morphColors!==ue||Vt.toneMapping!==fe||Vt.morphTargetsCount!==ce)&&(de=!0):(de=!0,Vt.__version=H.version);let vn=Vt.currentProgram;de===!0&&(vn=ut(H,C,N));let ns=!1,sn=!1,Xs=!1,ve=vn.getUniforms(),Pn=Vt.uniforms;if(wt.useProgram(vn.program)&&(ns=!0,sn=!0,Xs=!0),H.id!==y&&(y=H.id,sn=!0),ns||v!==M){wt.buffers.depth.getReversed()?(lt.copy(M.projectionMatrix),Yf(lt),$f(lt),ve.setValue(A,"projectionMatrix",lt)):ve.setValue(A,"projectionMatrix",M.projectionMatrix),ve.setValue(A,"viewMatrix",M.matrixWorldInverse);let Jn=ve.map.cameraPosition;Jn!==void 0&&Jn.setValue(A,Nt.setFromMatrixPosition(M.matrixWorld)),Rt.logarithmicDepthBuffer&&ve.setValue(A,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&ve.setValue(A,"isOrthographic",M.isOrthographicCamera===!0),v!==M&&(v=M,sn=!0,Xs=!0)}if(N.isSkinnedMesh){ve.setOptional(A,N,"bindMatrix"),ve.setOptional(A,N,"bindMatrixInverse");let hn=N.skeleton;hn&&(hn.boneTexture===null&&hn.computeBoneTexture(),ve.setValue(A,"boneTexture",hn.boneTexture,T))}N.isBatchedMesh&&(ve.setOptional(A,N,"batchingTexture"),ve.setValue(A,"batchingTexture",N._matricesTexture,T),ve.setOptional(A,N,"batchingIdTexture"),ve.setValue(A,"batchingIdTexture",N._indirectTexture,T),ve.setOptional(A,N,"batchingColorTexture"),N._colorsTexture!==null&&ve.setValue(A,"batchingColorTexture",N._colorsTexture,T));let js=G.morphAttributes;if((js.position!==void 0||js.normal!==void 0||js.color!==void 0)&&mt.update(N,G,vn),(sn||Vt.receiveShadow!==N.receiveShadow)&&(Vt.receiveShadow=N.receiveShadow,ve.setValue(A,"receiveShadow",N.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(Pn.envMap.value=Lt,Pn.flipEnvMap.value=Lt.isCubeTexture&&Lt.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&C.environment!==null&&(Pn.envMapIntensity.value=C.environmentIntensity),sn&&(ve.setValue(A,"toneMappingExposure",_.toneMappingExposure),Vt.needsLights&&Zt(Pn,Xs),at&&H.fog===!0&&U.refreshFogUniforms(Pn,at),U.refreshMaterialUniforms(Pn,H,et,ht,f.state.transmissionRenderTarget[M.id]),Es.upload(A,ft(Vt),Pn,T)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Es.upload(A,ft(Vt),Pn,T),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&ve.setValue(A,"center",N.center),ve.setValue(A,"modelViewMatrix",N.modelViewMatrix),ve.setValue(A,"normalMatrix",N.normalMatrix),ve.setValue(A,"modelMatrix",N.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){let hn=H.uniformsGroups;for(let Jn=0,Zn=hn.length;Jn<Zn;Jn++){let ch=hn[Jn];I.update(ch,vn),I.bind(ch,vn)}}return vn}function Zt(M,C){M.ambientLightColor.needsUpdate=C,M.lightProbe.needsUpdate=C,M.directionalLights.needsUpdate=C,M.directionalLightShadows.needsUpdate=C,M.pointLights.needsUpdate=C,M.pointLightShadows.needsUpdate=C,M.spotLights.needsUpdate=C,M.spotLightShadows.needsUpdate=C,M.rectAreaLights.needsUpdate=C,M.hemisphereLights.needsUpdate=C}function Wt(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(M,C,G){Ot.get(M.texture).__webglTexture=C,Ot.get(M.depthTexture).__webglTexture=G;let H=Ot.get(M);H.__hasExternalTextures=!0,H.__autoAllocateDepthBuffer=G===void 0,H.__autoAllocateDepthBuffer||gt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),H.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(M,C){let G=Ot.get(M);G.__webglFramebuffer=C,G.__useDefaultFramebuffer=C===void 0},this.setRenderTarget=function(M,C=0,G=0){O=M,P=C,D=G;let H=!0,N=null,at=!1,yt=!1;if(M){let Lt=Ot.get(M);if(Lt.__useDefaultFramebuffer!==void 0)wt.bindFramebuffer(A.FRAMEBUFFER,null),H=!1;else if(Lt.__webglFramebuffer===void 0)T.setupRenderTarget(M);else if(Lt.__hasExternalTextures)T.rebindTextures(M,Ot.get(M.texture).__webglTexture,Ot.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Ht=M.depthTexture;if(Lt.__boundDepthTexture!==Ht){if(Ht!==null&&Ot.has(Ht)&&(M.width!==Ht.image.width||M.height!==Ht.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(M)}}let qt=M.texture;(qt.isData3DTexture||qt.isDataArrayTexture||qt.isCompressedArrayTexture)&&(yt=!0);let Qt=Ot.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Qt[C])?N=Qt[C][G]:N=Qt[C],at=!0):M.samples>0&&T.useMultisampledRTT(M)===!1?N=Ot.get(M).__webglMultisampledFramebuffer:Array.isArray(Qt)?N=Qt[G]:N=Qt,L.copy(M.viewport),Y.copy(M.scissor),W=M.scissorTest}else L.copy(Ft).multiplyScalar(et).floor(),Y.copy(Yt).multiplyScalar(et).floor(),W=se;if(wt.bindFramebuffer(A.FRAMEBUFFER,N)&&H&&wt.drawBuffers(M,N),wt.viewport(L),wt.scissor(Y),wt.setScissorTest(W),at){let Lt=Ot.get(M.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+C,Lt.__webglTexture,G)}else if(yt){let Lt=Ot.get(M.texture),qt=C||0;A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,Lt.__webglTexture,G||0,qt)}y=-1},this.readRenderTargetPixels=function(M,C,G,H,N,at,yt){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=Ot.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&yt!==void 0&&(Pt=Pt[yt]),Pt){wt.bindFramebuffer(A.FRAMEBUFFER,Pt);try{let Lt=M.texture,qt=Lt.format,Qt=Lt.type;if(!Rt.textureFormatReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Rt.textureTypeReadable(Qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}C>=0&&C<=M.width-H&&G>=0&&G<=M.height-N&&A.readPixels(C,G,H,N,$.convert(qt),$.convert(Qt),at)}finally{let Lt=O!==null?Ot.get(O).__webglFramebuffer:null;wt.bindFramebuffer(A.FRAMEBUFFER,Lt)}}},this.readRenderTargetPixelsAsync=async function(M,C,G,H,N,at,yt){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=Ot.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&yt!==void 0&&(Pt=Pt[yt]),Pt){let Lt=M.texture,qt=Lt.format,Qt=Lt.type;if(!Rt.textureFormatReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Rt.textureTypeReadable(Qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(C>=0&&C<=M.width-H&&G>=0&&G<=M.height-N){wt.bindFramebuffer(A.FRAMEBUFFER,Pt);let Ht=A.createBuffer();A.bindBuffer(A.PIXEL_PACK_BUFFER,Ht),A.bufferData(A.PIXEL_PACK_BUFFER,at.byteLength,A.STREAM_READ),A.readPixels(C,G,H,N,$.convert(qt),$.convert(Qt),0);let ee=O!==null?Ot.get(O).__webglFramebuffer:null;wt.bindFramebuffer(A.FRAMEBUFFER,ee);let ue=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),await Kf(A,ue,4),A.bindBuffer(A.PIXEL_PACK_BUFFER,Ht),A.getBufferSubData(A.PIXEL_PACK_BUFFER,0,at),A.deleteBuffer(Ht),A.deleteSync(ue),at}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(M,C=null,G=0){M.isTexture!==!0&&(er("WebGLRenderer: copyFramebufferToTexture function signature has changed."),C=arguments[0]||null,M=arguments[1]);let H=Math.pow(2,-G),N=Math.floor(M.image.width*H),at=Math.floor(M.image.height*H),yt=C!==null?C.x:0,Pt=C!==null?C.y:0;T.setTexture2D(M,0),A.copyTexSubImage2D(A.TEXTURE_2D,G,0,0,yt,Pt,N,at),wt.unbindTexture()},this.copyTextureToTexture=function(M,C,G=null,H=null,N=0){M.isTexture!==!0&&(er("WebGLRenderer: copyTextureToTexture function signature has changed."),H=arguments[0]||null,M=arguments[1],C=arguments[2],N=arguments[3]||0,G=null);let at,yt,Pt,Lt,qt,Qt,Ht,ee,ue,fe=M.isCompressedTexture?M.mipmaps[N]:M.image;G!==null?(at=G.max.x-G.min.x,yt=G.max.y-G.min.y,Pt=G.isBox3?G.max.z-G.min.z:1,Lt=G.min.x,qt=G.min.y,Qt=G.isBox3?G.min.z:0):(at=fe.width,yt=fe.height,Pt=fe.depth||1,Lt=0,qt=0,Qt=0),H!==null?(Ht=H.x,ee=H.y,ue=H.z):(Ht=0,ee=0,ue=0);let Ne=$.convert(C.format),ce=$.convert(C.type),Vt;C.isData3DTexture?(T.setTexture3D(C,0),Vt=A.TEXTURE_3D):C.isDataArrayTexture||C.isCompressedArrayTexture?(T.setTexture2DArray(C,0),Vt=A.TEXTURE_2D_ARRAY):(T.setTexture2D(C,0),Vt=A.TEXTURE_2D),A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,C.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,C.unpackAlignment);let Ze=A.getParameter(A.UNPACK_ROW_LENGTH),de=A.getParameter(A.UNPACK_IMAGE_HEIGHT),vn=A.getParameter(A.UNPACK_SKIP_PIXELS),ns=A.getParameter(A.UNPACK_SKIP_ROWS),sn=A.getParameter(A.UNPACK_SKIP_IMAGES);A.pixelStorei(A.UNPACK_ROW_LENGTH,fe.width),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,fe.height),A.pixelStorei(A.UNPACK_SKIP_PIXELS,Lt),A.pixelStorei(A.UNPACK_SKIP_ROWS,qt),A.pixelStorei(A.UNPACK_SKIP_IMAGES,Qt);let Xs=M.isDataArrayTexture||M.isData3DTexture,ve=C.isDataArrayTexture||C.isData3DTexture;if(M.isRenderTargetTexture||M.isDepthTexture){let Pn=Ot.get(M),js=Ot.get(C),hn=Ot.get(Pn.__renderTarget),Jn=Ot.get(js.__renderTarget);wt.bindFramebuffer(A.READ_FRAMEBUFFER,hn.__webglFramebuffer),wt.bindFramebuffer(A.DRAW_FRAMEBUFFER,Jn.__webglFramebuffer);for(let Zn=0;Zn<Pt;Zn++)Xs&&A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,Ot.get(M).__webglTexture,N,Qt+Zn),M.isDepthTexture?(ve&&A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,Ot.get(C).__webglTexture,N,ue+Zn),A.blitFramebuffer(Lt,qt,at,yt,Ht,ee,at,yt,A.DEPTH_BUFFER_BIT,A.NEAREST)):ve?A.copyTexSubImage3D(Vt,N,Ht,ee,ue+Zn,Lt,qt,at,yt):A.copyTexSubImage2D(Vt,N,Ht,ee,ue+Zn,Lt,qt,at,yt);wt.bindFramebuffer(A.READ_FRAMEBUFFER,null),wt.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else ve?M.isDataTexture||M.isData3DTexture?A.texSubImage3D(Vt,N,Ht,ee,ue,at,yt,Pt,Ne,ce,fe.data):C.isCompressedArrayTexture?A.compressedTexSubImage3D(Vt,N,Ht,ee,ue,at,yt,Pt,Ne,fe.data):A.texSubImage3D(Vt,N,Ht,ee,ue,at,yt,Pt,Ne,ce,fe):M.isDataTexture?A.texSubImage2D(A.TEXTURE_2D,N,Ht,ee,at,yt,Ne,ce,fe.data):M.isCompressedTexture?A.compressedTexSubImage2D(A.TEXTURE_2D,N,Ht,ee,fe.width,fe.height,Ne,fe.data):A.texSubImage2D(A.TEXTURE_2D,N,Ht,ee,at,yt,Ne,ce,fe);A.pixelStorei(A.UNPACK_ROW_LENGTH,Ze),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,de),A.pixelStorei(A.UNPACK_SKIP_PIXELS,vn),A.pixelStorei(A.UNPACK_SKIP_ROWS,ns),A.pixelStorei(A.UNPACK_SKIP_IMAGES,sn),N===0&&C.generateMipmaps&&A.generateMipmap(Vt),wt.unbindTexture()},this.copyTextureToTexture3D=function(M,C,G=null,H=null,N=0){return M.isTexture!==!0&&(er("WebGLRenderer: copyTextureToTexture3D function signature has changed."),G=arguments[0]||null,H=arguments[1]||null,M=arguments[2],C=arguments[3],N=arguments[4]||0),er('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(M,C,G,H,N)},this.initRenderTarget=function(M){Ot.get(M).__webglFramebuffer===void 0&&T.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?T.setTextureCube(M,0):M.isData3DTexture?T.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?T.setTexture2DArray(M,0):T.setTexture2D(M,0),wt.unbindTexture()},this.resetState=function(){P=0,D=0,O=null,wt.reset(),Dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=le._getDrawingBufferColorSpace(t),e.unpackColorSpace=le._getUnpackColorSpace()}};var Oi=class extends gn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Kn,this.environmentIntensity=1,this.environmentRotation=new Kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Ls=class extends tn{constructor(t=null,e=1,i=1,s,r,a,o,c,l=We,h=We,d,u){super(null,a,o,c,l,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Dn=class extends Me{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},bs=new ge,uu=new ge,$r=[],du=new Tn,j0=new ge,Zs=new ye,Qs=new ui,Ea=class extends ye{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Dn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,j0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Tn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,bs),du.copy(t.boundingBox).applyMatrix4(bs),this.boundingBox.union(du)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ui),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,bs),Qs.copy(t.boundingSphere).applyMatrix4(bs),this.boundingSphere.union(Qs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Zs.geometry=this.geometry,Zs.material=this.material,Zs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qs.copy(this.boundingSphere),Qs.applyMatrix4(i),t.ray.intersectsSphere(Qs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,bs),uu.multiplyMatrices(i,bs),Zs.matrixWorld=uu,Zs.raycast(t,$r);for(let a=0,o=$r.length;a<o;a++){let c=$r[a];c.instanceId=r,c.object=this,e.push(c)}$r.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Dn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ls(new Float32Array(s*this.count),s,this.count,Fs,pn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<i.length;l++)a+=i[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;r[c]=o,r.set(i,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var fr=class extends ki{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new ae(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Ta=new B,Aa=new B,fu=new ge,tr=new Ni,Jr=new ui,Go=new B,pu=new B,Kc=class extends gn{constructor(t=new Be,e=new fr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)Ta.fromBufferAttribute(e,s-1),Aa.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Ta.distanceTo(Aa);t.setAttribute("lineDistance",new Te(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Jr.copy(i.boundingSphere),Jr.applyMatrix4(s),Jr.radius+=r,t.ray.intersectsSphere(Jr)===!1)return;fu.copy(s).invert(),tr.copy(t.ray).applyMatrix4(fu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=i.index,u=i.attributes.position;if(h!==null){let p=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let b=p,m=g-1;b<m;b+=l){let f=h.getX(b),E=h.getX(b+1),S=Zr(this,t,tr,c,f,E);S&&e.push(S)}if(this.isLineLoop){let b=h.getX(g-1),m=h.getX(p),f=Zr(this,t,tr,c,b,m);f&&e.push(f)}}else{let p=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let b=p,m=g-1;b<m;b+=l){let f=Zr(this,t,tr,c,b,b+1);f&&e.push(f)}if(this.isLineLoop){let b=Zr(this,t,tr,c,g-1,p);b&&e.push(b)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Zr(n,t,e,i,s,r){let a=n.geometry.attributes.position;if(Ta.fromBufferAttribute(a,s),Aa.fromBufferAttribute(a,r),e.distanceSqToSegment(Ta,Aa,Go,pu)>i)return;Go.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Go);if(!(c<t.near||c>t.far))return{distance:c,point:pu.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}var mu=new B,gu=new B,Ra=class extends Kc{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)mu.fromBufferAttribute(e,s),gu.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+mu.distanceTo(gu);t.setAttribute("lineDistance",new Te(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ca=class extends tn{constructor(t,e,i,s,r,a,o,c,l){super(t,e,i,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},bn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=i[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===a)return s/(r-1);let h=i[s],u=i[s+1]-h,p=(a-h)/u;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new Ct:new B);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new B,s=[],r=[],a=[],o=new B,c=new ge;for(let p=0;p<=t;p++){let g=p/t;s[p]=this.getTangentAt(g,new B)}r[0]=new B,a[0]=new B;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),d<=l&&(l=d,i.set(0,1,0)),u<=l&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Ie(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(o,g))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(Ie(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],p*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},pr=class extends bn{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new Ct){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=c-this.aX,p=l-this.aY;c=u*h-p*d+this.aX,l=u*d+p*h+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Yc=class extends pr{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function El(){let n=0,t=0,e=0,i=0;function s(r,a,o,c){n=r,t=o,e=-3*r+3*a-2*o-c,i=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,d){let u=(a-r)/l-(o-r)/(l+h)+(o-a)/h,p=(o-a)/h-(c-a)/(h+d)+(c-o)/d;u*=h,p*=h,s(a,o,u,p)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var Qr=new B,Wo=new El,qo=new El,Xo=new El,$c=class extends bn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new B){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(Qr.subVectors(s[0],s[1]).add(s[0]),l=Qr);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Qr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Qr),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(d),p),b=Math.pow(d.distanceToSquared(u),p),m=Math.pow(u.distanceToSquared(h),p);b<1e-4&&(b=1),g<1e-4&&(g=b),m<1e-4&&(m=b),Wo.initNonuniformCatmullRom(l.x,d.x,u.x,h.x,g,b,m),qo.initNonuniformCatmullRom(l.y,d.y,u.y,h.y,g,b,m),Xo.initNonuniformCatmullRom(l.z,d.z,u.z,h.z,g,b,m)}else this.curveType==="catmullrom"&&(Wo.initCatmullRom(l.x,d.x,u.x,h.x,this.tension),qo.initCatmullRom(l.y,d.y,u.y,h.y,this.tension),Xo.initCatmullRom(l.z,d.z,u.z,h.z,this.tension));return i.set(Wo.calc(c),qo.calc(c),Xo.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new B().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function bu(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,c=n*o;return(2*e-2*i+r+a)*c+(-3*e+3*i-2*r-a)*o+r*n+e}function K0(n,t){let e=1-n;return e*e*t}function Y0(n,t){return 2*(1-n)*n*t}function $0(n,t){return n*n*t}function rr(n,t,e,i){return K0(n,t)+Y0(n,e)+$0(n,i)}function J0(n,t){let e=1-n;return e*e*e*t}function Z0(n,t){let e=1-n;return 3*e*e*n*t}function Q0(n,t){return 3*(1-n)*n*n*t}function tx(n,t){return n*n*n*t}function ar(n,t,e,i,s){return J0(n,t)+Z0(n,e)+Q0(n,i)+tx(n,s)}var Pa=class extends bn{constructor(t=new Ct,e=new Ct,i=new Ct,s=new Ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Ct){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ar(t,s.x,r.x,a.x,o.x),ar(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Jc=class extends bn{constructor(t=new B,e=new B,i=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new B){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ar(t,s.x,r.x,a.x,o.x),ar(t,s.y,r.y,a.y,o.y),ar(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ia=class extends bn{constructor(t=new Ct,e=new Ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ct){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ct){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Zc=class extends bn{constructor(t=new B,e=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new B){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new B){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},La=class extends bn{constructor(t=new Ct,e=new Ct,i=new Ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Ct){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(rr(t,s.x,r.x,a.x),rr(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Qc=class extends bn{constructor(t=new B,e=new B,i=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new B){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(rr(t,s.x,r.x,a.x),rr(t,s.y,r.y,a.y),rr(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Da=class extends bn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ct){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return i.set(bu(o,c.x,l.x,h.x,d.x),bu(o,c.y,l.y,h.y,d.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new Ct().fromArray(s))}return this}},tl=Object.freeze({__proto__:null,ArcCurve:Yc,CatmullRomCurve3:$c,CubicBezierCurve:Pa,CubicBezierCurve3:Jc,EllipseCurve:pr,LineCurve:Ia,LineCurve3:Zc,QuadraticBezierCurve:La,QuadraticBezierCurve3:Qc,SplineCurve:Da}),el=class extends bn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new tl[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new tl[s.type]().fromJSON(s))}return this}},Ua=class extends el{constructor(t){super(),this.type="Path",this.currentPoint=new Ct,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Ia(this.currentPoint.clone(),new Ct(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new La(this.currentPoint.clone(),new Ct(t,e),new Ct(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){let o=new Pa(this.currentPoint.clone(),new Ct(t,e),new Ct(i,s),new Ct(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Da(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,i,s,r,a,o,c),this}absellipse(t,e,i,s,r,a,o,c){let l=new pr(t,e,i,s,r,a,o,c);if(this.curves.length>0){let d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var ta=new B,ea=new B,jo=new B,na=new oi,Fa=class extends Be{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(Ss*e),a=t.getIndex(),o=t.getAttribute("position"),c=a?a.count:o.count,l=[0,0,0],h=["a","b","c"],d=new Array(3),u={},p=[];for(let g=0;g<c;g+=3){a?(l[0]=a.getX(g),l[1]=a.getX(g+1),l[2]=a.getX(g+2)):(l[0]=g,l[1]=g+1,l[2]=g+2);let{a:b,b:m,c:f}=na;if(b.fromBufferAttribute(o,l[0]),m.fromBufferAttribute(o,l[1]),f.fromBufferAttribute(o,l[2]),na.getNormal(jo),d[0]=`${Math.round(b.x*s)},${Math.round(b.y*s)},${Math.round(b.z*s)}`,d[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,d[2]=`${Math.round(f.x*s)},${Math.round(f.y*s)},${Math.round(f.z*s)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let E=0;E<3;E++){let S=(E+1)%3,_=d[E],k=d[S],P=na[h[E]],D=na[h[S]],O=`${_}_${k}`,y=`${k}_${_}`;y in u&&u[y]?(jo.dot(u[y].normal)<=r&&(p.push(P.x,P.y,P.z),p.push(D.x,D.y,D.z)),u[y]=null):O in u||(u[O]={index0:l[E],index1:l[S],normal:jo.clone()})}}for(let g in u)if(u[g]){let{index0:b,index1:m}=u[g];ta.fromBufferAttribute(o,b),ea.fromBufferAttribute(o,m),p.push(ta.x,ta.y,ta.z),p.push(ea.x,ea.y,ea.z)}this.setAttribute("position",new Te(p,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},Ds=class extends Ua{constructor(t){super(t),this.uuid=Wi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Ua().fromJSON(s))}return this}},ex={triangulate:function(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Yu(n,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l,h,d,u,p;if(i&&(r=ax(n,t,r,e)),n.length>80*e){o=l=n[0],c=h=n[1];for(let g=e;g<s;g+=e)d=n[g],u=n[g+1],d<o&&(o=d),u<c&&(c=u),d>l&&(l=d),u>h&&(h=u);p=Math.max(l-o,h-c),p=p!==0?32767/p:0}return mr(r,a,e,o,c,p,0),a}};function Yu(n,t,e,i,s){let r,a;if(s===bx(n,t,e,i)>0)for(r=t;r<e;r+=i)a=xu(r,n[r],n[r+1],a);else for(r=e-i;r>=t;r-=i)a=xu(r,n[r],n[r+1],a);return a&&Wa(a,a.next)&&(br(a),a=a.next),a}function Bi(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Wa(e,e.next)||Ee(e.prev,e,e.next)===0)){if(br(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function mr(n,t,e,i,s,r,a){if(!n)return;!a&&r&&ux(n,i,s,r);let o=n,c,l;for(;n.prev!==n.next;){if(c=n.prev,l=n.next,r?ix(n,i,s,r):nx(n)){t.push(c.i/e|0),t.push(n.i/e|0),t.push(l.i/e|0),br(n),n=l.next,o=l.next;continue}if(n=l,n===o){a?a===1?(n=sx(Bi(n),t,e),mr(n,t,e,i,s,r,2)):a===2&&rx(n,t,e,i,s,r):mr(Bi(n),t,e,i,s,r,1);break}}}function nx(n){let t=n.prev,e=n,i=n.next;if(Ee(t,e,i)>=0)return!1;let s=t.x,r=e.x,a=i.x,o=t.y,c=e.y,l=i.y,h=s<r?s<a?s:a:r<a?r:a,d=o<c?o<l?o:l:c<l?c:l,u=s>r?s>a?s:a:r>a?r:a,p=o>c?o>l?o:l:c>l?c:l,g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=u&&g.y>=d&&g.y<=p&&vs(s,o,r,c,a,l,g.x,g.y)&&Ee(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function ix(n,t,e,i){let s=n.prev,r=n,a=n.next;if(Ee(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,d=r.y,u=a.y,p=o<c?o<l?o:l:c<l?c:l,g=h<d?h<u?h:u:d<u?d:u,b=o>c?o>l?o:l:c>l?c:l,m=h>d?h>u?h:u:d>u?d:u,f=nl(p,g,t,e,i),E=nl(b,m,t,e,i),S=n.prevZ,_=n.nextZ;for(;S&&S.z>=f&&_&&_.z<=E;){if(S.x>=p&&S.x<=b&&S.y>=g&&S.y<=m&&S!==s&&S!==a&&vs(o,h,c,d,l,u,S.x,S.y)&&Ee(S.prev,S,S.next)>=0||(S=S.prevZ,_.x>=p&&_.x<=b&&_.y>=g&&_.y<=m&&_!==s&&_!==a&&vs(o,h,c,d,l,u,_.x,_.y)&&Ee(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;S&&S.z>=f;){if(S.x>=p&&S.x<=b&&S.y>=g&&S.y<=m&&S!==s&&S!==a&&vs(o,h,c,d,l,u,S.x,S.y)&&Ee(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;_&&_.z<=E;){if(_.x>=p&&_.x<=b&&_.y>=g&&_.y<=m&&_!==s&&_!==a&&vs(o,h,c,d,l,u,_.x,_.y)&&Ee(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function sx(n,t,e){let i=n;do{let s=i.prev,r=i.next.next;!Wa(s,r)&&$u(s,i,i.next,r)&&gr(s,r)&&gr(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),br(i),br(i.next),i=n=r),i=i.next}while(i!==n);return Bi(i)}function rx(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&px(a,o)){let c=Ju(a,o);a=Bi(a,a.next),c=Bi(c,c.next),mr(a,t,e,i,s,r,0),mr(c,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function ax(n,t,e,i){let s=[],r,a,o,c,l;for(r=0,a=t.length;r<a;r++)o=t[r]*i,c=r<a-1?t[r+1]*i:n.length,l=Yu(n,o,c,i,!1),l===l.next&&(l.steiner=!0),s.push(fx(l));for(s.sort(ox),r=0;r<s.length;r++)e=cx(s[r],e);return e}function ox(n,t){return n.x-t.x}function cx(n,t){let e=lx(n,t);if(!e)return t;let i=Ju(e,n);return Bi(i,i.next),Bi(e,e.next)}function lx(n,t){let e=t,i=-1/0,s,r=n.x,a=n.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){let u=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=r&&u>i&&(i=u,s=e.x<e.next.x?e:e.next,u===r))return s}e=e.next}while(e!==t);if(!s)return null;let o=s,c=s.x,l=s.y,h=1/0,d;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&vs(a<l?r:i,a,c,l,a<l?i:r,a,e.x,e.y)&&(d=Math.abs(a-e.y)/(r-e.x),gr(e,n)&&(d<h||d===h&&(e.x>s.x||e.x===s.x&&hx(s,e)))&&(s=e,h=d)),e=e.next;while(e!==o);return s}function hx(n,t){return Ee(n.prev,n,t.prev)<0&&Ee(t.next,n,n.next)<0}function ux(n,t,e,i){let s=n;do s.z===0&&(s.z=nl(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,dx(s)}function dx(n){let t,e,i,s,r,a,o,c,l=1;do{for(e=n,n=null,r=null,a=0;e;){for(a++,i=e,o=0,t=0;t<l&&(o++,i=i.nextZ,!!i);t++);for(c=l;o>0||c>0&&i;)o!==0&&(c===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,o--):(s=i,i=i.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,l*=2}while(a>1);return n}function nl(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function fx(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function vs(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function px(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!mx(n,t)&&(gr(n,t)&&gr(t,n)&&gx(n,t)&&(Ee(n.prev,n,t.prev)||Ee(n,t.prev,t))||Wa(n,t)&&Ee(n.prev,n,n.next)>0&&Ee(t.prev,t,t.next)>0)}function Ee(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Wa(n,t){return n.x===t.x&&n.y===t.y}function $u(n,t,e,i){let s=sa(Ee(n,t,e)),r=sa(Ee(n,t,i)),a=sa(Ee(e,i,n)),o=sa(Ee(e,i,t));return!!(s!==r&&a!==o||s===0&&ia(n,e,t)||r===0&&ia(n,i,t)||a===0&&ia(e,n,i)||o===0&&ia(e,t,i))}function ia(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function sa(n){return n>0?1:n<0?-1:0}function mx(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&$u(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function gr(n,t){return Ee(n.prev,n,n.next)<0?Ee(n,t,n.next)>=0&&Ee(n,n.prev,t)>=0:Ee(n,t,n.prev)<0||Ee(n,n.next,t)<0}function gx(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Ju(n,t){let e=new il(n.i,n.x,n.y),i=new il(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function xu(n,t,e,i){let s=new il(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function br(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function il(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function bx(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var Ln=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];_u(t),vu(i,t);let a=t.length;e.forEach(_u);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,vu(i,e[c]);let o=ex.triangulate(i,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function _u(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function vu(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Na=class n extends Be{constructor(t=new Ds([new Ct(.5,.5),new Ct(-.5,.5),new Ct(-.5,-.5),new Ct(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let o=0,c=t.length;o<c;o++){let l=t[o];a(l)}this.setAttribute("position",new Te(s,3)),this.setAttribute("uv",new Te(r,2)),this.computeVertexNormals();function a(o){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:p-.1,b=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,f=e.extrudePath,E=e.UVGenerator!==void 0?e.UVGenerator:xx,S,_=!1,k,P,D,O;f&&(S=f.getSpacedPoints(h),_=!0,u=!1,k=f.computeFrenetFrames(h,!1),P=new B,D=new B,O=new B),u||(m=0,p=0,g=0,b=0);let y=o.extractPoints(l),v=y.shape,L=y.holes;if(!Ln.isClockWise(v)){v=v.reverse();for(let rt=0,xt=L.length;rt<xt;rt++){let A=L[rt];Ln.isClockWise(A)&&(L[rt]=A.reverse())}}let W=Ln.triangulateShape(v,L),Q=v;for(let rt=0,xt=L.length;rt<xt;rt++){let A=L[rt];v=v.concat(A)}function ot(rt,xt,A){return xt||console.error("THREE.ExtrudeGeometry: vec does not exist"),rt.clone().addScaledVector(xt,A)}let Z=v.length,ht=W.length;function et(rt,xt,A){let Bt,gt,Rt,wt=rt.x-xt.x,Xt=rt.y-xt.y,Ot=A.x-rt.x,T=A.y-rt.y,w=wt*wt+Xt*Xt,X=wt*T-Xt*Ot;if(Math.abs(X)>Number.EPSILON){let ct=Math.sqrt(w),x=Math.sqrt(Ot*Ot+T*T),R=xt.x-Xt/ct,F=xt.y+wt/ct,U=A.x-T/x,tt=A.y+Ot/x,nt=((U-R)*T-(tt-F)*Ot)/(wt*T-Xt*Ot);Bt=R+wt*nt-rt.x,gt=F+Xt*nt-rt.y;let q=Bt*Bt+gt*gt;if(q<=2)return new Ct(Bt,gt);Rt=Math.sqrt(q/2)}else{let ct=!1;wt>Number.EPSILON?Ot>Number.EPSILON&&(ct=!0):wt<-Number.EPSILON?Ot<-Number.EPSILON&&(ct=!0):Math.sign(Xt)===Math.sign(T)&&(ct=!0),ct?(Bt=-Xt,gt=wt,Rt=Math.sqrt(w)):(Bt=wt,gt=Xt,Rt=Math.sqrt(w/2))}return new Ct(Bt/Rt,gt/Rt)}let It=[];for(let rt=0,xt=Q.length,A=xt-1,Bt=rt+1;rt<xt;rt++,A++,Bt++)A===xt&&(A=0),Bt===xt&&(Bt=0),It[rt]=et(Q[rt],Q[A],Q[Bt]);let Ut=[],Ft,Yt=It.concat();for(let rt=0,xt=L.length;rt<xt;rt++){let A=L[rt];Ft=[];for(let Bt=0,gt=A.length,Rt=gt-1,wt=Bt+1;Bt<gt;Bt++,Rt++,wt++)Rt===gt&&(Rt=0),wt===gt&&(wt=0),Ft[Bt]=et(A[Bt],A[Rt],A[wt]);Ut.push(Ft),Yt=Yt.concat(Ft)}for(let rt=0;rt<m;rt++){let xt=rt/m,A=p*Math.cos(xt*Math.PI/2),Bt=g*Math.sin(xt*Math.PI/2)+b;for(let gt=0,Rt=Q.length;gt<Rt;gt++){let wt=ot(Q[gt],It[gt],Bt);lt(wt.x,wt.y,-A)}for(let gt=0,Rt=L.length;gt<Rt;gt++){let wt=L[gt];Ft=Ut[gt];for(let Xt=0,Ot=wt.length;Xt<Ot;Xt++){let T=ot(wt[Xt],Ft[Xt],Bt);lt(T.x,T.y,-A)}}}let se=g+b;for(let rt=0;rt<Z;rt++){let xt=u?ot(v[rt],Yt[rt],se):v[rt];_?(D.copy(k.normals[0]).multiplyScalar(xt.x),P.copy(k.binormals[0]).multiplyScalar(xt.y),O.copy(S[0]).add(D).add(P),lt(O.x,O.y,O.z)):lt(xt.x,xt.y,0)}for(let rt=1;rt<=h;rt++)for(let xt=0;xt<Z;xt++){let A=u?ot(v[xt],Yt[xt],se):v[xt];_?(D.copy(k.normals[rt]).multiplyScalar(A.x),P.copy(k.binormals[rt]).multiplyScalar(A.y),O.copy(S[rt]).add(D).add(P),lt(O.x,O.y,O.z)):lt(A.x,A.y,d/h*rt)}for(let rt=m-1;rt>=0;rt--){let xt=rt/m,A=p*Math.cos(xt*Math.PI/2),Bt=g*Math.sin(xt*Math.PI/2)+b;for(let gt=0,Rt=Q.length;gt<Rt;gt++){let wt=ot(Q[gt],It[gt],Bt);lt(wt.x,wt.y,d+A)}for(let gt=0,Rt=L.length;gt<Rt;gt++){let wt=L[gt];Ft=Ut[gt];for(let Xt=0,Ot=wt.length;Xt<Ot;Xt++){let T=ot(wt[Xt],Ft[Xt],Bt);_?lt(T.x,T.y+S[h-1].y,S[h-1].x+A):lt(T.x,T.y,d+A)}}}st(),j();function st(){let rt=s.length/3;if(u){let xt=0,A=Z*xt;for(let Bt=0;Bt<ht;Bt++){let gt=W[Bt];St(gt[2]+A,gt[1]+A,gt[0]+A)}xt=h+m*2,A=Z*xt;for(let Bt=0;Bt<ht;Bt++){let gt=W[Bt];St(gt[0]+A,gt[1]+A,gt[2]+A)}}else{for(let xt=0;xt<ht;xt++){let A=W[xt];St(A[2],A[1],A[0])}for(let xt=0;xt<ht;xt++){let A=W[xt];St(A[0]+Z*h,A[1]+Z*h,A[2]+Z*h)}}i.addGroup(rt,s.length/3-rt,0)}function j(){let rt=s.length/3,xt=0;it(Q,xt),xt+=Q.length;for(let A=0,Bt=L.length;A<Bt;A++){let gt=L[A];it(gt,xt),xt+=gt.length}i.addGroup(rt,s.length/3-rt,1)}function it(rt,xt){let A=rt.length;for(;--A>=0;){let Bt=A,gt=A-1;gt<0&&(gt=rt.length-1);for(let Rt=0,wt=h+m*2;Rt<wt;Rt++){let Xt=Z*Rt,Ot=Z*(Rt+1),T=xt+Bt+Xt,w=xt+gt+Xt,X=xt+gt+Ot,ct=xt+Bt+Ot;Nt(T,w,X,ct)}}}function lt(rt,xt,A){c.push(rt),c.push(xt),c.push(A)}function St(rt,xt,A){vt(rt),vt(xt),vt(A);let Bt=s.length/3,gt=E.generateTopUV(i,s,Bt-3,Bt-2,Bt-1);zt(gt[0]),zt(gt[1]),zt(gt[2])}function Nt(rt,xt,A,Bt){vt(rt),vt(xt),vt(Bt),vt(xt),vt(A),vt(Bt);let gt=s.length/3,Rt=E.generateSideWallUV(i,s,gt-6,gt-3,gt-2,gt-1);zt(Rt[0]),zt(Rt[1]),zt(Rt[3]),zt(Rt[1]),zt(Rt[2]),zt(Rt[3])}function vt(rt){s.push(c[rt*3+0]),s.push(c[rt*3+1]),s.push(c[rt*3+2])}function zt(rt){r.push(rt.x),r.push(rt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return _x(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new tl[s.type]().fromJSON(s)),new n(i,t.options)}},xx={generateTopUV:function(n,t,e,i,s){let r=t[e*3],a=t[e*3+1],o=t[i*3],c=t[i*3+1],l=t[s*3],h=t[s*3+1];return[new Ct(r,a),new Ct(o,c),new Ct(l,h)]},generateSideWallUV:function(n,t,e,i,s,r){let a=t[e*3],o=t[e*3+1],c=t[e*3+2],l=t[i*3],h=t[i*3+1],d=t[i*3+2],u=t[s*3],p=t[s*3+1],g=t[s*3+2],b=t[r*3],m=t[r*3+1],f=t[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new Ct(a,1-c),new Ct(l,1-d),new Ct(u,1-g),new Ct(b,1-f)]:[new Ct(o,1-c),new Ct(h,1-d),new Ct(p,1-g),new Ct(m,1-f)]}};function _x(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ka=class n extends Be{constructor(t=new Ds([new Ct(0,.5),new Ct(-.5,-.5),new Ct(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],a=[],o=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(o,c,h),o+=c,c=0;this.setIndex(i),this.setAttribute("position",new Te(s,3)),this.setAttribute("normal",new Te(r,3)),this.setAttribute("uv",new Te(a,2));function l(h){let d=s.length/3,u=h.extractPoints(e),p=u.shape,g=u.holes;Ln.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,f=g.length;m<f;m++){let E=g[m];Ln.isClockWise(E)===!0&&(g[m]=E.reverse())}let b=Ln.triangulateShape(p,g);for(let m=0,f=g.length;m<f;m++){let E=g[m];p=p.concat(E)}for(let m=0,f=p.length;m<f;m++){let E=p[m];s.push(E.x,E.y,0),r.push(0,0,1),a.push(E.x,E.y)}for(let m=0,f=b.length;m<f;m++){let E=b[m],S=E[0]+d,_=E[1]+d,k=E[2]+d;i.push(S,_,k),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return vx(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];i.push(a)}return new n(i,t.curveSegments)}};function vx(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}function ra(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function yx(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Us=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},sl=class extends Us{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ph,endingEnd:ph}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case mh:r=t,o=2*e-i;break;case gh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case mh:a=t,c=2*i-e;break;case gh:a=1,c=i+s[1]-s[0];break;default:a=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,g=(i-e)/(s-e),b=g*g,m=b*g,f=-u*m+2*u*b-u*g,E=(1+u)*m+(-1.5-2*u)*b+(-.5+u)*g+1,S=(-1-p)*m+(1.5+p)*b+.5*g,_=p*m-p*b;for(let k=0;k!==o;++k)r[k]=f*a[h+k]+E*a[l+k]+S*a[c+k]+_*a[d+k];return r}},rl=class extends Us{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(i-e)/(s-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[l+u]*d+a[c+u]*h;return r}},al=class extends Us{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},An=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ra(e,this.TimeBufferType),this.values=ra(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:ra(t.times,Array),values:ra(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new al(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new rl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new sl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ua:e=this.InterpolantFactoryMethodDiscrete;break;case Lc:e=this.InterpolantFactoryMethodLinear;break;case go:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ua;case this.InterpolantFactoryMethodLinear:return Lc;case this.InterpolantFactoryMethodSmooth:return go}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&yx(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===go,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let d=o*i,u=d-i,p=d+i;for(let g=0;g!==i;++g){let b=e[d+g];if(b!==e[u+g]||b!==e[p+g]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let d=o*i,u=a*i;for(let p=0;p!==i;++p)e[u+p]=e[d+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};An.prototype.TimeBufferType=Float32Array;An.prototype.ValueBufferType=Float32Array;An.prototype.DefaultInterpolation=Lc;var zi=class extends An{constructor(t,e,i){super(t,e,i)}};zi.prototype.ValueTypeName="bool";zi.prototype.ValueBufferType=Array;zi.prototype.DefaultInterpolation=ua;zi.prototype.InterpolantFactoryMethodLinear=void 0;zi.prototype.InterpolantFactoryMethodSmooth=void 0;var ol=class extends An{};ol.prototype.ValueTypeName="color";var cl=class extends An{};cl.prototype.ValueTypeName="number";var ll=class extends Us{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)En.slerpFlat(r,0,a,l-o,a,l,c);return r}},Oa=class extends An{InterpolantFactoryMethodLinear(t){return new ll(this.times,this.values,this.getValueSize(),t)}};Oa.prototype.ValueTypeName="quaternion";Oa.prototype.InterpolantFactoryMethodSmooth=void 0;var Hi=class extends An{constructor(t,e,i){super(t,e,i)}};Hi.prototype.ValueTypeName="string";Hi.prototype.ValueBufferType=Array;Hi.prototype.DefaultInterpolation=ua;Hi.prototype.InterpolantFactoryMethodLinear=void 0;Hi.prototype.InterpolantFactoryMethodSmooth=void 0;var hl=class extends An{};hl.prototype.ValueTypeName="vector";var ul=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=l.length;d<u;d+=2){let p=l[d],g=l[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},Mx=new ul,dl=class{constructor(t){this.manager=t!==void 0?t:Mx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};dl.DEFAULT_MATERIAL_NAME="__DEFAULT";var xr=class extends Be{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Tl="\\[\\]\\.:\\/",Sx=new RegExp("["+Tl+"]","g"),Al="[^"+Tl+"]",wx="[^"+Tl.replace("\\.","")+"]",Ex=/((?:WC+[\/:])*)/.source.replace("WC",Al),Tx=/(WCOD+)?/.source.replace("WCOD",wx),Ax=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Al),Rx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Al),Cx=new RegExp("^"+Ex+Tx+Ax+Rx+"$"),Px=["material","materials","bones","map"],fl=class{constructor(t,e,i){let s=i||Se.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Se=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Sx,"")}static parseTrackName(t){let e=Cx.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Px.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=i(o.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Se.Composite=fl;Se.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Se.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Se.prototype.GetterByBindingType=[Se.prototype._getValue_direct,Se.prototype._getValue_array,Se.prototype._getValue_arrayElement,Se.prototype._getValue_toArray];Se.prototype.SetterByBindingTypeAndVersioning=[[Se.prototype._setValue_direct,Se.prototype._setValue_direct_setNeedsUpdate,Se.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_array,Se.prototype._setValue_array_setNeedsUpdate,Se.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_arrayElement,Se.prototype._setValue_arrayElement_setNeedsUpdate,Se.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_fromArray,Se.prototype._setValue_fromArray_setNeedsUpdate,Se.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var U_=new Float32Array(1);var yu=new ge,Ba=class{constructor(t,e,i=0,s=1/0){this.ray=new Ni(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new ur,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return yu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(yu),this}intersectObject(t,e=!0,i=[]){return pl(t,this,i,e),i.sort(Mu),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)pl(t[s],this,i,e);return i.sort(Mu),i}};function Mu(n,t){return n.distance-t.distance}function pl(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)pl(r[a],t,e,!0)}}var Vi=class{constructor(t=1,e=0,i=0){return this.radius=t,this.phi=e,this.theta=i,this}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(Ie(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var za=class extends jn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var qa=(function(){var n="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",t="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",e=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),i=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(e)?o(t):o(n),r,a=WebAssembly.instantiate(s,{}).then(function(f){r=f.instance,r.exports.__wasm_call_ctors()});function o(f){for(var E=new Uint8Array(f.length),S=0;S<f.length;++S){var _=f.charCodeAt(S);E[S]=_>96?_-97:_>64?_-39:_+4}for(var k=0,S=0;S<f.length;++S)E[k++]=E[S]<60?i[E[S]]:(E[S]-60)*64+E[++S];return E.buffer.slice(0,k)}function c(f,E,S,_,k,P,D){var O=f.exports.sbrk,y=_+3&-4,v=O(y*k),L=O(P.length),Y=new Uint8Array(f.exports.memory.buffer);Y.set(P,L);var W=E(v,_,k,L,P.length);if(W==0&&D&&D(v,y,k),S.set(Y.subarray(v,v+_*k)),O(v-O(0)),W!=0)throw new Error("Malformed buffer data: "+W)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},d=[],u=0;function p(f){var E={object:new Worker(f),pending:0,requests:{}};return E.object.onmessage=function(S){var _=S.data;E.pending-=_.count,E.requests[_.id][_.action](_.value),delete E.requests[_.id]},E}function g(f){for(var E="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+m.name+";"+c.toString()+m.toString(),S=new Blob([E],{type:"text/javascript"}),_=URL.createObjectURL(S),k=d.length;k<f;++k)d[k]=p(_);for(var k=f;k<d.length;++k)d[k].object.postMessage({});d.length=f,URL.revokeObjectURL(_)}function b(f,E,S,_,k){for(var P=d[0],D=1;D<d.length;++D)d[D].pending<P.pending&&(P=d[D]);return new Promise(function(O,y){var v=new Uint8Array(S),L=++u;P.pending+=f,P.requests[L]={resolve:O,reject:y},P.object.postMessage({id:L,count:f,size:E,source:v,mode:_,filter:k},[v.buffer])})}function m(f){var E=f.data;self.ready.then(function(S){if(!E.id)return self.close();try{var _=new Uint8Array(E.count*E.size);c(S,S.exports[E.mode],_,E.count,E.size,E.source,S.exports[E.filter]),self.postMessage({id:E.id,count:E.count,action:"resolve",value:_},[_.buffer])}catch(k){self.postMessage({id:E.id,count:E.count,action:"reject",value:k})}})}return{ready:a,supported:!0,useWorkers:function(f){g(f)},decodeVertexBuffer:function(f,E,S,_,k){c(r,r.exports.meshopt_decodeVertexBuffer,f,E,S,_,r.exports[l[k]])},decodeIndexBuffer:function(f,E,S,_){c(r,r.exports.meshopt_decodeIndexBuffer,f,E,S,_)},decodeIndexSequence:function(f,E,S,_){c(r,r.exports.meshopt_decodeIndexSequence,f,E,S,_)},decodeGltfBuffer:function(f,E,S,_,k,P){c(r,r.exports[h[k]],f,E,S,_,r.exports[l[P]])},decodeGltfBufferAsync:function(f,E,S,_,k){return d.length>0?b(f,E,S,h[_],l[k]):a.then(function(){var P=new Uint8Array(f*E);return c(r,r.exports[h[_]],P,f,E,S,r.exports[l[k]]),P})}}})();var Ue=1.55,_e={dim:{value:1},shade:{value:null},shadeOn:{value:0},size:{value:new Ct(1,1)},sim:{value:0},ramp:{value:null},heat0:{value:null},heat1:{value:null}},Ix=n=>new ae().setStyle(n,pi);async function Xa(n){let t=await fetch(n);if(!t.ok)throw Error(n);await qa.ready;let e=new Uint8Array(await new Response(t.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),i=new DataView(e.buffer).getUint32(0,!0),s=JSON.parse(new TextDecoder().decode(e.subarray(4,4+i))),r=e.subarray(4+i);return s.bytes=([a,o])=>r.subarray(a,a+o),s.vb=([a,o,c,l])=>{let h=new Uint8Array(c*l);return qa.decodeVertexBuffer(h,c,l,r.subarray(a,a+o)),h.buffer},s.ib=([a,o,c])=>{let l=new Uint8Array(c*4);return qa.decodeIndexBuffer(l,c,4,r.subarray(a,a+o)),new Uint32Array(l.buffer)},s.geo={},s}var ks=new Be;ks.setAttribute("position",new Te([0,0,0,1,0,0,1,0,1,0,0,1],3));ks.setAttribute("normal",new Te([0,1,0,0,1,0,0,1,0,0,1,0],3));ks.setIndex([0,2,1,0,3,2]);function ed(n,t,e){let i=new xr;return i.index=ks.index,i.attributes.position=ks.attributes.position,i.attributes.normal=ks.attributes.normal,i.setAttribute("seg",new Dn(n,4)),i.setAttribute("wid",new Dn(t,1)),i.setAttribute("net",new Dn(e,1)),i.instanceCount=t.length,i}function nd(n,t,e){let i=new Be,s=new Float32Array(n.length);for(let r=1;r<s.length;r+=3)s[r]=1;return i.setAttribute("position",new Me(n,3)),i.setAttribute("normal",new Me(s,3)),i.setAttribute("net",new Me(t,1)),i.setIndex(new Me(e,1)),i}function Qu(n,t){let e=new Uint16Array(n.vb(t)),i=t[2],s=new Float32Array(i*4),r=new Float32Array(i),a=new Float32Array(i),o=n.q/65535;for(let c=0;c<i;c++){for(let l=0;l<4;l++)s[c*4+l]=e[c*6+l]*o-2;r[c]=e[c*6+4]/1e3,a[c]=e[c*6+5]}return ed(s,r,a)}function Lx(n,t){let e=n.bytes(t.p),i=e.length/4,s=new Uint32Array(n.vb(t.r)),r=new Uint16Array(n.vb(t.a)),a=n.q/65535,o=E=>{let S=e[E]|e[E+2*i]<<8;return S&1?-(S+1)/2:S/2},c=[],l=0,h=0,d=0;for(let E=0;E<s.length;E+=2){let S=s[E],_=[];for(let P=0,D=0,O=0;P<S;P++,l++)_.push(new Ct(D+=o(l),O+=o(l+i)));let k=Ln.triangulateShape(_.slice(),[]);c.push([_,k,s[E+1]]),h+=S*s[E+1],d+=k.length*3*s[E+1]}let u=new Float32Array(h*3),p=new Float32Array(h),g=new Uint32Array(d),b=0,m=0,f=0;for(let[E,S,_]of c)for(let k=0;k<_;k++,f+=4){let P=r[f]*a-2,D=r[f+1]*a-2,O=b;for(let y of E)u[b*3]=y.x*a+P,u[b*3+2]=y.y*a+D,p[b++]=r[f+2];for(let[y,v,L]of S)g[m++]=y+O,g[m++]=v+O,g[m++]=L+O}return nd(u,p,g)}function _r(n,t){return n.geo[t]??=t=="holes"?{s:Qu(n,n.holes)}:(e=>e?{s:e.s&&Qu(n,e.s),p:e.p&&Lx(n,e)}:{})(n.layers[t])}var id=n=>{let t=new Ds;return n.o.forEach(([e,i],s)=>s?t.lineTo(e,i):t.moveTo(e,i)),t},Rl=n=>n.geo.face??=(()=>{let t=new ka(id(n));t.rotateX(Math.PI/2);let e=t.attributes.normal;for(let i=0;i<e.count;i++)e.setXYZ(i,0,1,0);return t.setAttribute("net",new Me(new Float32Array(e.count),1)),t})(),Cl=(n,t,e)=>{let i=new Na(id(n),{depth:e-t,bevelEnabled:!1});return i.rotateX(Math.PI/2),i.translate(0,e,0),i.setAttribute("net",new Me(new Float32Array(i.attributes.position.count),1)),i};function Dx(n){let t=_r(n,"holes").s,e=t.attributes.seg.array,i=t.attributes.wid.array,s=1.25,r=Math.ceil((n.w+2)/s),a=Math.ceil((n.h+2)/s),o=Array.from({length:r*a},()=>[]),c=(b,m)=>Math.max(0,Math.min(m-1,Math.floor((b+1)/s)));for(let b=0;b<i.length;b++){let m=i[b]/2+.25,f=e.subarray(b*4,b*4+4);for(let E=c(Math.min(f[1],f[3])-m,a);E<=c(Math.max(f[1],f[3])+m,a);E++)for(let S=c(Math.min(f[0],f[2])-m,r);S<=c(Math.max(f[0],f[2])+m,r);S++)o[E*r+S].push(b)}let l=new Float32Array(r*a*4),h=256,d=Math.max(1,Math.ceil(o.reduce((b,m)=>b+m.length,0)*2/h)),u=new Float32Array(h*d*4),p=0;o.forEach((b,m)=>{l[m*4]=p,l[m*4+1]=b.length;for(let f of b)u.set(e.subarray(f*4,f*4+4),p*8),u[p*8+4]=i[f]/2,p++});let g=(b,m,f)=>{let E=new Ls(b,m,f,Qe,pn);return E.needsUpdate=!0,{value:E}};return{hg:g(l,r,a),hi:g(u,h,d),hc:{value:s}}}var Ux=`uniform highp sampler2D hg,hi; uniform float hc; varying vec2 vB;
float cut(){ ivec2 c=ivec2(floor((vB+1.)/hc)),z=textureSize(hg,0); if(c.x<0||c.y<0||c.x>=z.x||c.y>=z.y) return 1.; vec4 g=texelFetch(hg,c,0); float m=1e3; for(int i=0;i<int(g.y);i++){ int k=(int(g.x)+i)*2; vec4 s=texelFetch(hi,ivec2(k%256,k/256),0); float r=texelFetch(hi,ivec2(k%256+1,k/256),0).x; vec2 u=s.zw-s.xy,p=vB-s.xy; m=min(m,length(p-u*clamp(dot(p,u)/max(dot(u,u),1e-9),0.,1.))-r); } return clamp(.5+m/max(length(fwidth(vB))*.7,1e-6),0.,1.); }`,sd=`
uniform float dim,shadeOn; uniform sampler2D shade; uniform vec2 size;
vec3 light(vec3 c,vec3 n,vec3 w,float gloss,float shine,float occ){ vec3 v=normalize(cameraPosition-w); if(dot(n,v)<0.) n=-n; float d=max(dot(n,normalize(vec3(-.45,.85,.35))),0.)+.35*max(dot(n,normalize(vec3(.3,-.9,-.3))),0.); vec3 r=reflect(-v,n); float s=pow(max(dot(r,normalize(vec3(-.35,.75,-.55))),0.),gloss)+.5*pow(max(dot(r,normalize(vec3(.6,.7,.1))),0.),gloss*1.6); return c*(.42+.66*d)*occ+shine*s*occ*mix(vec3(1.),c*1.6,.55); }`,Fx=`uniform float sim,role; uniform sampler2D ramp,heat0,heat1;
vec3 paint(vec3 c,float k,vec2 b,float up){ if(role>1.5) return c; float l=dot(c,vec3(.3,.55,.15)); if(sim>1.5) return vec3(l*.34+.02); float t=(up>0.?texture2D(heat1,b/size):texture2D(heat0,b/size)).r; return texture2D(ramp,vec2(t*.996+.002,.5)).rgb*(.76+.5*l); }`,Nx="float occ(vec2 b){ return mix(1.,texture2D(shade,b/size).r,shadeOn); }";function Os(n,t,{stroke:e=!1,lit:i=1,gloss:s=30,shine:r=.1,top:a=0,op:o={value:1},hot:c={value:-1},write:l=0,only:h=0,not:d=0,solid:u=!1,role:p=0}={}){n.hu??=Dx(n);let g=new Pe({side:2,transparent:!u,depthWrite:u,uniforms:{color:{value:Ix(t)},lit:{value:i},gloss:{value:s},shine:{value:r},top:{value:a},role:{value:p},op:o,hot:c,...n.hu,..._e},vertexShader:e?"attribute vec4 seg; attribute float wid,net; varying vec2 vB,vP; varying float vK,vL,vR; varying vec3 vN,vW; void main(){ vK=net; vec2 a=seg.xy,b=seg.zw,d=b-a; float L=length(d); vec2 u=L>1e-5?d/L:vec2(1.,0.); vR=wid*.5; vL=L; float e=vR*1.06+.004,x=position.x<.5?-e:L+e,y=(position.z-.5)*2.*e; vP=vec2(x,y); vec2 p=a+u*x+vec2(-u.y,u.x)*y; vB=p; vN=mat3(modelMatrix)*vec3(0.,1.,0.); vec4 w=modelMatrix*vec4(p.x,0.,p.y,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }":"attribute float net; varying vec2 vB; varying float vK; varying vec3 vN,vW; void main(){ vK=net; vB=position.xz; vN=mat3(modelMatrix)*normal; vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:`uniform vec3 color; uniform float lit,gloss,shine,top,op,hot; varying float vK; varying vec3 vN,vW; ${e?"varying vec2 vP; varying float vL,vR;":""} ${Ux} ${sd} ${Nx} ${Fx}
      void main(){ float al=1.; ${e?"float q=length(vec2(vP.x-clamp(vP.x,0.,vL),vP.y))-vR; al=clamp(.5-q/max(fwidth(q),1e-5),0.,1.);":""} al*=cut(); if(al<.02) discard; vec3 c=color; float o=top>.5?occ(vB):1.; bool h=hot>.5&&abs(vK-hot)<.5; if(h) c=mix(c,vec3(1.),.6); if(lit>.5) c=light(c,normalize(vN),vW,gloss,shine,o); if(sim>.5){ c=paint(c,vK,vB,vN.y); if(h) c=mix(c,vec3(1.),.5); } gl_FragColor=vec4(c*dim,al*op); }`});return u&&(g.alphaToCoverage=!0),l&&(g.stencilWrite=!0,g.stencilRef=l,g.stencilZPass=Fu),(h||d)&&(g.stencilWrite=!0,g.stencilRef=h||d,g.stencilFunc=h?Nu:ku),g}function qi(n,t,e,i,s={}){let r=new Oe,a=_r(n,t);for(let o of["p","s"])if(a[o]){let c=new ye(a[o],Os(n,e,{...s,stroke:o=="s"}));c.frustumCulled=!1,c.renderOrder=i,r.add(c)}return r}function rd(n,t,e){let i=new xr,s=18,r=[],a=[],o=_r(n,"holes").s;for(let l=0;l<=s;l++){let h=l/s*2*Math.PI;r.push(Math.cos(h),0,Math.sin(h),Math.cos(h),1,Math.sin(h)),l<s&&a.push(2*l,2*l+1,2*l+2,2*l+1,2*l+3,2*l+2)}i.setAttribute("position",new Te(r,3)),i.setIndex(a);for(let l of["seg","wid","net"])i.setAttribute(l,o.attributes[l]);i.instanceCount=o.instanceCount;let c=new ye(i,new Pe({side:2,transparent:!0,uniforms:{span:t,op:e,..._e},vertexShader:"attribute vec4 seg; attribute float wid,net; uniform vec2 span; varying vec3 vN,vW; varying float vK; void main(){ vK=net; vec2 u=seg.zw-seg.xy,q=position.xz,c=dot(q,u)>0.?seg.zw:seg.xy,p=c+q*wid*.5; vN=vec3(-q.x,0.,-q.y); float y=mix(span.x,span.y,position.y); if(vK<.5&&span.y-span.x>3.) p=vec2(-1e4); vec4 w=modelMatrix*vec4(p.x,y,p.y,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:`uniform float op; varying vec3 vN,vW; varying float vK; uniform float sim; ${sd} void main(){ vec3 c=vK>.5?vec3(.78,.76,.70):vec3(.55,.52,.36); c=light(c,normalize(vN),vW,20.,.25,.8); if(sim>.5) c=vec3(dot(c,vec3(.33))*.4); gl_FragColor=vec4(c*dim,op); }`}));return c.frustumCulled=!1,c}var kx=([n,t,e])=>{let i=Math.max(n,t,e)/255,s=i?1-Math.min(n,t,e)/255/i:0;return s>.38&&s<.85&&i>.8&&i<.9&&n>t&&t>e&&t>.6*n||s<.17&&i>.5&&i<.9?1:0},Ox=`
float soft(vec2 p,vec2 c,vec2 h,float b){ vec2 q=(h-abs(p-c))/b; return smoothstep(-1.,1.,q.x)*smoothstep(-1.,1.,q.y); }
vec3 room(vec3 r,float b){ float s=mix(.10,.62,smoothstep(-.7,.95,r.y)); if(r.y>.02){ vec2 p=r.xz/r.y; s+=1.45*soft(p,vec2(-.55,-.75),vec2(.55,.8),b)*smoothstep(.02,.25,r.y); s+=.9*soft(p,vec2(1.5,.3),vec2(.35,1.4),b)*smoothstep(.02,.25,r.y); } float a=atan(r.x,r.z); s+=.55*soft(vec2(a,r.y),vec2(-.9,.12),vec2(.42,.5),b*.6)+.35*soft(vec2(a,r.y),vec2(1.7,.1),vec2(.3,.45),b*.6); return s*mix(vec3(.94,.97,1.05),vec3(1.05,1.,.94),smoothstep(-.4,.9,r.y)); }`;function Bx(){return new Pe({side:2,transparent:!1,uniforms:{..._e},vertexShader:"attribute float hl,tv; attribute vec4 color; varying vec4 vC; varying float vH,vT; varying vec3 vN,vW; void main(){ vH=hl; vT=tv; vC=color; vec4 w=modelMatrix*instanceMatrix*vec4(position,1.); vW=w.xyz; vN=mat3(modelMatrix)*mat3(instanceMatrix)*normal; vec4 q=viewMatrix*w; q.xyz*=1.-dot(sqrt(color.rgb),vec3(.3,.55,.15))*.05/max(1.,length(q.xyz)); gl_Position=projectionMatrix*q; }",fragmentShader:`uniform float dim,shadeOn; uniform sampler2D shade; uniform vec2 size; uniform float sim; uniform sampler2D ramp; varying vec4 vC; varying float vH,vT; varying vec3 vN,vW; ${Ox}
      void main(){ vec3 n=normalize(vN),v=normalize(cameraPosition-vW); if(dot(n,v)<0.) n=-n;
        if(sim>.5){ float d=.42+.45*max(dot(n,normalize(vec3(-.42,.8,.42))),0.)+.2*max(dot(n,normalize(vec3(.7,.25,.55))),0.),r=pow(1.-max(dot(n,v),0.),3.); vec3 b=texture2D(ramp,vec2(vT*.996+.002,.5)).rgb*(.42+.68*d)+r*.07; gl_FragColor=vec4(b*mix(dim,1.,min(vH*2.,1.))+vH*(.07+.16*max(n.y,0.)),1.); return; }
        float m=vC.a,rough=mix(.42,.2,m),nv=max(dot(n,v),0.); vec3 c=vC.rgb,f0=mix(vec3(.045),c,m);
        float up=smoothstep(.5,.9,n.y),o=texture2D(shade,(vW.xz+size*.5+n.xz*.4*(1.-up))/size).r; o=mix(1.,mix(mix(o,1.,smoothstep(0.,4.5,abs(vW.y-.8)-.8)),o,up),shadeOn);
        vec3 d=mix(vec3(.20,.21,.23),vec3(.72,.72,.70),n.y*.5+.5)+vec3(1.02,1.,.95)*max(dot(n,normalize(vec3(-.42,.8,.42))),0.)+.28*max(dot(n,normalize(vec3(.7,.25,.55))),0.);
        vec3 f=f0+(1.-f0)*pow(1.-nv,5.)*(1.-rough)*.8; vec3 e=c*d*(1.-m*.82)*o+room(reflect(-v,n),rough)*f*mix(.35,1.,o);
        e*=mix(dim,1.,min(vH*2.,1.)); float g=dot(e,vec3(.3,.55,.15)); e=mix(e,vec3(.30+.62*g/(g+.35)+.12*max(n.y,0.)),vH*.92); e=(e*(2.51*e+.03))/(e*(2.43*e+.59)+.14); gl_FragColor=vec4(pow(clamp(e,0.,1.),vec3(1./2.2)),1.); }`})}var zx=new di(1,1,1);function Hx(n,t){let e=n.protos[t],i=n.vb(e.v),s=e.v[2],r=new Uint16Array(i),a=new Int8Array(i),o=new Float32Array(s*3),c=new Int8Array(s*4),l=new Uint8Array(s*4),h=n.lin??=n.pal.map(u=>[...new ae(u[0]/255,u[1]/255,u[2]/255).convertSRGBToLinear().toArray().map(p=>Math.round(Math.min(1,p)*255)),kx(u)*255]);for(let u=0;u<s;u++){for(let p=0;p<3;p++)o[u*3+p]=r[u*6+p]/65535*e.s+e.lo[p],c[u*4+p]=a[u*12+8+p];l.set(h[r[u*6+3]],u*4)}let d=new Be;return d.setAttribute("position",new Me(o,3)),d.setAttribute("normal",new Me(c,4,!0)),d.setAttribute("color",new Me(l,4,!0)),d.setIndex(new Me(n.ib(e.i),1)),d}function ad(n){let t=new Oe,e=Bx(),i=new Map,s=new Map,r=(c,l)=>{let h=new Dn(new Float32Array(l.length),1);c.setAttribute("hl",h);let d=new Dn(new Float32Array(l.length),1);c.setAttribute("tv",d),l.forEach(([p],g)=>{p>=0&&(s.get(p)??s.set(p,[]).get(p)).push([d,g])});let u=new Ea(c,e,l.length);l.forEach(([p,g],b)=>{u.setMatrixAt(b,g),p>=0&&(i.get(p)??i.set(p,[]).get(p)).push([h,b])}),u.computeBoundingSphere(),t.add(u)};n.protos.forEach((c,l)=>r(Hx(n,l),c.at.map(h=>[h[0],new ge().set(h[1],h[4],h[7],h[10],h[2],h[5],h[8],h[11],h[3],h[6],h[9],h[12],0,0,0,1)])));let a=n.parts.map((c,l)=>[c,l]).filter(([c])=>!c[10]&&c[9]-c[8]>.1);if(a.length){let c=zx.clone(),l=c.attributes.position.count,h=new Float32Array(l*4).fill(.022);for(let d=3;d<h.length;d+=4)h[d]=0;c.setAttribute("color",new Me(h,4)),r(c,a.map(([d,u])=>[u,new ge().makeScale(d[6]-d[4],d[9]-d[8],d[7]-d[5]).setPosition((d[4]+d[6])/2,(d[8]+d[9])/2,(d[5]+d[7])/2)]))}let o=new Map;return t.light=c=>{for(let[l,h]of o)if(c.get(l)!==h)for(let[d,u]of i.get(l)??[])d.setX(u,0),d.needsUpdate=!0;for(let[l,h]of c)if(o.get(l)!==h)for(let[d,u]of i.get(l)??[])d.setX(u,h),d.needsUpdate=!0;o=c},t.warm=c=>{for(let[l,h]of s)for(let[d,u]of h)d.setX(u,c(l)),d.needsUpdate=!0},t}function od(n,t){let e=n.parts.filter(g=>g[0][0]=="U"&&g[2]&&(g[6]-g[4])*(g[7]-g[5])>10&&g[10]),i=[...new Set(e.map(g=>g[2]))],s=48,r=768,a=document.createElement("canvas");if(!e.length)return new Oe;a.width=r,a.height=s*i.length;let o=a.getContext("2d");o.font='400 34px "Roboto Mono",monospace',o.textAlign="center",o.textBaseline="middle",o.fillStyle="#fff";let c=i.map((g,b)=>(o.fillText(g,r/2,(b+.5)*s,r-8),Math.min(o.measureText(g).width+8,r))),l=new Ca(a);l.anisotropy=t;let h=[],d=[],u=[];for(let g of e){let b=i.indexOf(g[2]),m=g[6]-g[4],f=g[7]-g[5],E=f>m*1.05,S=E?m:f,_=Math.min(S*.7/c[b],S*.2/s),k=c[b]*_/2,P=s*_/2,D=(g[4]+g[6])/2,O=(g[5]+g[7])/2,y=g[9]+.012,v=h.length/3;for(let[L,Y]of[[-1,1],[1,1],[1,-1],[-1,-1]])h.push(D+(E?Y*P:L*k),y,O+(E?-L*k:Y*P)),d.push(.5+L*c[b]/r/2,1-(b+.5+Y*.5)/i.length);u.push(v,v+1,v+2,v,v+2,v+3)}let p=new Be;return p.setAttribute("position",new Te(h,3)),p.setAttribute("uv",new Te(d,2)),p.setIndex(u),new ye(p,new Pe({transparent:!0,depthWrite:!1,side:2,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4,uniforms:{map:{value:l},dim:_e.dim},vertexShader:"varying vec2 vU; void main(){ vU=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"uniform sampler2D map; uniform float dim; varying vec2 vU; void main(){ float a=texture2D(map,vU).a; if(a<.02) discard; gl_FragColor=vec4(vec3(.72)*dim,a*.8); }"}))}function cd(n,t,e,i){let s=Math.min(9,1024/Math.max(t.w,t.h)),r=Math.round(t.w*s),a=Math.round(t.h*s),o=Math.max(...t.parts.map(_=>_[9]))+1,c={depthBuffer:!0,minFilter:$e,magFilter:$e},l=new mn(r,a,{...c,minFilter:We,magFilter:We}),h=new mn(r,a,{...c,depthBuffer:!1}),d=new dr(0,t.w,-t.h,0,0,o+5),u=new Oi,p=e.parent;d.position.set(t.e[0],o+2,t.e[1]),d.rotation.set(-Math.PI/2,0,0),d.updateMatrixWorld();let g=[n.getRenderTarget(),n.getClearColor(new ae),n.getClearAlpha()];u.overrideMaterial=new Pe({side:2,uniforms:{hi:{value:o}},vertexShader:`varying float vY; void main(){ vec4 p=vec4(position,1.);
#ifdef USE_INSTANCING
p=instanceMatrix*p;
#endif
vY=p.y; gl_Position=projectionMatrix*viewMatrix*p; }`,fragmentShader:"uniform float hi; varying float vY; void main(){ float h=clamp((vY-1.6)/hi,0.,.999)*255.; gl_FragColor=vec4(floor(h)/255.,fract(h),0.,1.); }"}),u.add(e),n.setRenderTarget(l),n.setClearColor(0,1),n.clear(),n.render(u,d),p.add(e);let b=new ye(new fi(2,2),new Pe({depthTest:!1,depthWrite:!1,uniforms:{t:{value:l.texture},hi:{value:o},mm:{value:new Ct(1/t.w,1/t.h)}},vertexShader:"varying vec2 vU; void main(){ vU=uv; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:`uniform sampler2D t; uniform float hi; uniform vec2 mm; varying vec2 vU; float h(vec2 u){ vec2 c=texture2D(t,u).rg; return (c.r*255.+c.g)/255.*hi; }
    void main(){ float h0=h(vU),s=0.,n=0.,j=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453); for(int i=0;i<20;i++){ float a=(float(i)+j)*.31416,m=0.; vec2 v=vec2(cos(a),sin(a)); for(int k=1;k<=9;k++){ float r=.16*pow(1.62,float(k)+j-1.); vec2 u=vU+v*r*mm; if(u.x<0.||u.y<0.||u.x>1.||u.y>1.) break; m=max(m,(h(u)-h0)/r); } float w=1.+.7*dot(v,normalize(vec2(-.6,.45))); s+=w*(1.-m/sqrt(1.+m*m)); n+=w; } gl_FragColor=vec4(vec3(mix(.12,1.,pow(s/n,1.15))),1.); }`})),m=new Oi;m.add(b),b.frustumCulled=!1,h.scissorTest=!0,n.setRenderTarget(h),n.setClearColor(16777215,1),h.scissor.set(0,0,r,a),n.clear(),n.setRenderTarget(g[0]),n.setClearColor(g[1],g[2]);let f=12,E=0,S=()=>{let _=Math.floor(a*E/f),k=Math.floor(a*(E+1)/f);h.scissor.set(0,_,r,k-_);let P=n.getRenderTarget(),D=n.autoClear;n.autoClear=!1,n.setRenderTarget(h),n.render(m,d),n.setRenderTarget(P),n.autoClear=D,++E<f?requestAnimationFrame(S):(l.dispose(),b.material.dispose(),i())};h.texture.flipY=!1,_e.shade.value=h.texture,_e.size.value.set(t.w,t.h),requestAnimationFrame(S)}function ld(n,t,e,i,s){let r=_r(n,t),a=s,o=0;if(r.s){let c=r.s.attributes.seg.array,l=r.s.attributes.wid.array,h=r.s.attributes.net.array;for(let d=0,u=0;d<l.length;d++,u+=4){let p=l[d]/2+a,g=c[u],b=c[u+1],m=c[u+2],f=c[u+3];if(e<Math.min(g,m)-p||e>Math.max(g,m)+p||i<Math.min(b,f)-p||i>Math.max(b,f)+p)continue;let E=m-g,S=f-b,_=E*E+S*S,k=_?Math.max(0,Math.min(1,((e-g)*E+(i-b)*S)/_)):0,P=Math.hypot(e-g-k*E,i-b-k*S)-l[d]/2;if(P<a&&(a=P,o=h[d],P<=0))return o}}if(r.p){let c=r.p.attributes.position.array,l=r.p.attributes.net.array,h=r.p.index.array;for(let d=0;d<h.length;d+=3){let u=h[d]*3,p=h[d+1]*3,g=h[d+2]*3,b=c[u],m=c[p],f=c[g];if(b<e&&m<e&&f<e||b>e&&m>e&&f>e)continue;let E=c[u+2],S=c[p+2],_=c[g+2],k=(m-b)*(i-E)-(S-E)*(e-b),P=(f-m)*(i-S)-(_-S)*(e-m),D=(b-f)*(i-_)-(E-_)*(e-f);if(k>=0&&P>=0&&D>=0||k<=0&&P<=0&&D<=0)return l[h[d]]}}return o}function Pl(n,t,e){let i=_r(n,t),s={length:0,area:0};if(i.s){let r=i.s.attributes.seg.array,a=i.s.attributes.wid.array,o=i.s.attributes.net.array,c=[],l=[],h=[];for(let d=0;d<a.length;d++)if(e.has(o[d])){let u=r.subarray(d*4,d*4+4),p=Math.hypot(u[2]-u[0],u[3]-u[1]);c.push(...u),l.push(a[d]),h.push(o[d]),s.length+=p}l.length&&(s.s=ed(new Float32Array(c),new Float32Array(l),new Float32Array(h)))}if(i.p){let r=i.p.attributes.position.array,a=i.p.attributes.net.array,o=i.p.index.array,c=[];for(let l=0;l<o.length;l+=3)if(e.has(a[o[l]])){let[h,d,u]=[o[l]*3,o[l+1]*3,o[l+2]*3];s.area+=Math.abs((r[d]-r[h])*(r[u+2]-r[h+2])-(r[u]-r[h])*(r[d+2]-r[h+2]))/2,c.push(o[l],o[l+1],o[l+2])}if(c.length){let l=new Map,h=[],d=[],u=new Uint32Array(c.length);c.forEach((p,g)=>{let b=l.get(p);b==null&&(l.set(p,b=d.length),h.push(r[p*3],0,r[p*3+2]),d.push(a[p])),u[g]=b}),s.p=nd(new Float32Array(h),new Float32Array(d),u)}}return s}var ja=n=>{n&&(n.isInstancedBufferGeometry&&(n.index=null,delete n.attributes.position,delete n.attributes.normal),n.dispose())},Vx={heat:["#1b0c2e","#4a1259","#8c1f5c","#c93b45","#f0702c","#fbb041","#fdf3b0"],emi:["#10142e","#22377c","#2b68bb","#3fa6dc","#8fdfee","#f2fdff"]},td=n=>[1,3,5].map(t=>parseInt(n.slice(t,t+2),16)),Il=(n,t)=>{let e=Vx[n],i=Math.min(1,Math.max(0,t))*(e.length-1),s=Math.min(e.length-2,Math.floor(i)),r=td(e[s]),a=td(e[s+1]);return r.map((o,c)=>Math.round(o+(a[c]-o)*(i-s)))},hd=(n,t,e,i)=>{let s=new Ls(n,t,e,i);return s.minFilter=s.magFilter=$e,s.unpackAlignment=1,s.needsUpdate=!0,s},Ll=n=>hd(new Uint8Array(Array.from({length:256},(t,e)=>[...Il(n,e/255),255]).flat()),256,1,Qe),Dl=(n,t,e)=>hd(n,t,e,Fs);function Gx(n,t){let e=n.length,i=1,s=t.nx,r=t.nx*t.ny,a=Float32Array.from({length:t.nz},(u,p)=>{let g=t.z0+(p+.5)*t.d,b=Math.max(g-Ue,-g);return Math.min(1,Math.max(0,(b-1.2)/2.5))}),o=Float32Array.from(n),c=new Float32Array(e);for(let u=0;u<2;u++)for(let p of[i,s]){for(let g=0;g<e;g++){let b=a[g/r|0],m=p==1?g%s:g%r/s|0,f=p==1?t.nx:t.ny;c[g]=!b||!m||m==f-1?o[g]:o[g]*(1-b/2)+(o[g-p]+o[g+p])*b/4}[o,c]=[c,o]}let l=new Uint16Array(e),h=Vu.toHalfFloat,d=Wx??=Uint16Array.from({length:4081},(u,p)=>h(p/4080));for(let u=0;u<e;u++)l[u]=d[Math.round(o[u]*16)];return l}var Wx=null;function ud(n){let t={vol:{value:null},lo:{value:new B},sz:{value:new B(1,1,1)},bd:{value:new we},steps:{value:7},ramp:_e.ramp,op:{value:1}},e=new ye(new di(1,1,1),new Pe({side:Ge,transparent:!0,depthTest:!1,depthWrite:!1,uniforms:t,vertexShader:"varying vec3 vW; void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:`precision highp sampler3D; uniform sampler3D vol; uniform sampler2D ramp; uniform vec3 lo,sz; uniform vec4 bd; uniform float steps,op; varying vec3 vW;
    float F(vec3 w){ vec3 q=(w-lo)/sz; return texture(vol,q.xzy).r; } vec3 C(float s){ return texture2D(ramp,vec2(s*.996+.002,.5)).rgb; }
    void main(){ vec3 o=cameraPosition,r=normalize(vW-o),a=(lo-o)/r,b=(lo+sz-o)/r,p=min(a,b),q=max(a,b); float t0=max(max(p.x,p.y),max(p.z,0.)),t1=min(q.x,min(q.y,q.z)); if(t1<=t0) discard;
      for(int i=0;i<2;i++){ float y=i==0?${Ue}:0.; if((i==0)==(r.y<0.)){ float t=(y-o.y)/r.y; vec2 g=(o+r*t).xz; if(t>t0&&t<t1&&g.x>bd.x&&g.y>bd.y&&g.x<bd.z&&g.y<bd.w)t1=t; } }
      const int N=110; float dt=(t1-t0)/float(N),was=F(o+r*t0),A=0.; vec3 c=vec3(0.);
      for(int i=1;i<=N;i++){ float t=t0+dt*float(i),s=F(o+r*t),n0=floor(min(was,s)*steps),n1=floor(max(was,s)*steps);
        if(n1>n0){ vec3 w=o+r*(t-dt*.5),g=vec3(F(w+vec3(1.,0.,0.))-F(w-vec3(1.,0.,0.)),F(w+vec3(0.,1.,0.))-F(w-vec3(0.,1.,0.)),F(w+vec3(0.,0.,1.))-F(w-vec3(0.,0.,1.))); g=normalize(g+1e-6); float f=1.-abs(dot(g,r)),k=n1/steps,e=min(min(min(w.x-lo.x,lo.x+sz.x-w.x),min(w.z-lo.z,lo.z+sz.z-w.z)),min(w.y-lo.y,lo.y+sz.y-w.y)),al=(.05+.34*f*f)*(.55+.75*k)*smoothstep(0.,5.,e); c+=(1.-A)*al*(C(k)*(.8+.5*max(-g.y,0.))+.06); A+=(1.-A)*al; if(A>.97) break; }
        was=s; }
      if(A<.004) discard; gl_FragColor=vec4(c/A,A*op); }`}));e.frustumCulled=!1,e.renderOrder=600,e.visible=!1;let i=null;return e.fill=(s,r,a,o)=>{s=Gx(s,r),i||(i=new hr(s,r.nx,r.ny,r.nz),i.format=Fs,i.type=Gi,i.minFilter=i.magFilter=$e,i.unpackAlignment=1,t.vol.value=i),i.image.data=s,i.needsUpdate=!0,t.steps.value=o,t.lo.value.set(r.x0+a.x,r.z0,r.y0+a.z),t.sz.value.set(r.nx*r.d,r.nz*r.d,r.ny*r.d),t.bd.value.set(n.e[0]+a.x,n.e[1]+a.z,n.e[2]+a.x,n.e[3]+a.z),e.scale.copy(t.sz.value),e.position.copy(t.lo.value).addScaledVector(t.sz.value,.5)},e.u=t,e}var dd={type:"change"},Fl={type:"start"},pd={type:"end"},Ka=new Ni,fd=new wn,qx=Math.cos(70*Bu.DEG2RAD),Fe=new B,en=2*Math.PI,be={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ul=1e-6,Ya=class extends za{constructor(t,e=null){super(t,e),this.state=be.NONE,this.enabled=!0,this.target=new B,this.cursor=new B,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:cn.ROTATE,MIDDLE:cn.DOLLY,RIGHT:cn.PAN},this.touches={ONE:Rn.ROTATE,TWO:Rn.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new B,this._lastQuaternion=new En,this._lastTargetPosition=new B,this._quat=new En().setFromUnitVectors(t.up,new B(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Vi,this._sphericalDelta=new Vi,this._scale=1,this._panOffset=new B,this._rotateStart=new Ct,this._rotateEnd=new Ct,this._rotateDelta=new Ct,this._panStart=new Ct,this._panEnd=new Ct,this._panDelta=new Ct,this._dollyStart=new Ct,this._dollyEnd=new Ct,this._dollyDelta=new Ct,this._dollyDirection=new B,this._mouse=new Ct,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=jx.bind(this),this._onPointerDown=Xx.bind(this),this._onPointerUp=Kx.bind(this),this._onContextMenu=e_.bind(this),this._onMouseWheel=Jx.bind(this),this._onKeyDown=Zx.bind(this),this._onTouchStart=Qx.bind(this),this._onTouchMove=t_.bind(this),this._onMouseDown=Yx.bind(this),this._onMouseMove=$x.bind(this),this._interceptControlDown=n_.bind(this),this._interceptControlUp=i_.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(dd),this.update(),this.state=be.NONE}update(t=null){let e=this.object.position;Fe.copy(e).sub(this.target),Fe.applyQuaternion(this._quat),this._spherical.setFromVector3(Fe),this.autoRotate&&this.state===be.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=en:i>Math.PI&&(i-=en),s<-Math.PI?s+=en:s>Math.PI&&(s-=en),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Fe.setFromSpherical(this._spherical),Fe.applyQuaternion(this._quatInverse),e.copy(this.target).add(Fe),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=Fe.length();a=this._clampDistance(o*this._scale);let c=o-a;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let o=new B(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new B(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(o),this.object.updateMatrixWorld(),a=Fe.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Ka.origin.copy(this.object.position),Ka.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ka.direction))<qx?this.object.lookAt(this.target):(fd.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ka.intersectPlane(fd,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Ul||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ul||this._lastTargetPosition.distanceToSquared(this.target)>Ul?(this.dispatchEvent(dd),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?en/60*this.autoRotateSpeed*t:en/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Fe.setFromMatrixColumn(e,0),Fe.multiplyScalar(-t),this._panOffset.add(Fe)}_panUp(t,e){this.screenSpacePanning===!0?Fe.setFromMatrixColumn(e,1):(Fe.setFromMatrixColumn(e,0),Fe.crossVectors(this.object.up,Fe)),Fe.multiplyScalar(t),this._panOffset.add(Fe)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Fe.copy(s).sub(this.target);let r=Fe.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,a=i.width,o=i.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(en*this._rotateDelta.x/e.clientHeight),this._rotateUp(en*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(en*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-en*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(en*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-en*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(en*this._rotateDelta.x/e.clientHeight),this._rotateUp(en*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Ct,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function Xx(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function jx(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function Kx(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(pd),this.state=be.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Yx(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case cn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=be.DOLLY;break;case cn.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=be.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=be.ROTATE}break;case cn.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=be.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=be.PAN}break;default:this.state=be.NONE}this.state!==be.NONE&&this.dispatchEvent(Fl)}function $x(n){switch(this.state){case be.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case be.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case be.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function Jx(n){this.enabled===!1||this.enableZoom===!1||this.state!==be.NONE||(n.preventDefault(),this.dispatchEvent(Fl),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(pd))}function Zx(n){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(n)}function Qx(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Rn.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=be.TOUCH_ROTATE;break;case Rn.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=be.TOUCH_PAN;break;default:this.state=be.NONE}break;case 2:switch(this.touches.TWO){case Rn.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=be.TOUCH_DOLLY_PAN;break;case Rn.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=be.TOUCH_DOLLY_ROTATE;break;default:this.state=be.NONE}break;default:this.state=be.NONE}this.state!==be.NONE&&this.dispatchEvent(Fl)}function t_(n){switch(this._trackPointer(n),this.state){case be.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case be.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case be.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case be.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=be.NONE}}function e_(n){this.enabled!==!1&&n.preventDefault()}function n_(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function i_(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Ja={"F.Paste":"Top paste","F.Silkscreen":"Top silkscreen","F.Mask":"Top mask","F.Cu":"Top copper","In1.Cu":"Inner 1","In2.Cu":"Inner 2","B.Cu":"Bottom copper","B.Mask":"Bottom mask","B.Silkscreen":"Bottom silkscreen"},vr={"F.Cu":"#ff5a4a","In1.Cu":"#18b87c","In2.Cu":"#b57bec","B.Cu":"#4f7dff"},s_="#c9793f",r_="#c9c6bb",a_="#0d5a34",o_="#eceade",c_="#121314",$a=matchMedia("(prefers-reduced-motion: reduce)").matches,l_=n=>n<.5?4*n*n*n:1-(-2*n+2)**3/2,Xi=(n,t,e)=>n+(t-n)*e;function md(n,t,e){_e.size.value.set(t.w,t.h),_e.ramp.value??=Ll("heat"),_e.heat0.value??=_e.heat1.value??=Dl(new Uint8Array(1),1,1);let i=new wa({antialias:!0,stencil:!0,alpha:!0,powerPreference:"high-performance"}),s=i.domElement;n.prepend(s),i.setPixelRatio(Math.min(devicePixelRatio,2)),i.debug.checkShaderErrors=!1,i.autoClear=!0,i.setClearColor(0,0),i.sortObjects=!0;let r=new Oi,a=new Ye(26,1,1,9e3),o=new Ya(a,s);o.enableDamping=!$a,o.dampingFactor=.11,o.zoomToCursor=!0,o.minDistance=8,o.maxDistance=9e3,o.zoomSpeed=1.4;let c=new Oe;c.position.set(-t.e[0]-t.w/2,0,-t.e[1]-t.h/2),r.add(c);let l=new Oe;l.position.set(t.e[0],0,t.e[1]),c.add(l);let h=new Oe,d=ad(t);h.add(d),c.add(h);let u=null,p=()=>{u=od(t,i.capabilities.getMaxAnisotropy()),u.visible=!_e.sim.value,h.add(u),$t()},g=[["F.Paste",Ue,4.6,1],["F.Silkscreen",Ue,3.7,1],["F.Mask",Ue,2.8,1],["F.Cu",Ue,1.75,1],["In1.Cu",Ue-.22,.6,1],["In2.Cu",.22,-.6,1],["B.Cu",0,-1.75,-1],["B.Mask",0,-2.8,-1],["B.Silkscreen",0,-3.7,-1]].filter(z=>t.layers[z[0]]),b={value:-1},m={},f=new Oe;l.add(f);let E=new ye(Cl(t,0,Ue),Os(t,"#31402c",{gloss:8,shine:.02,solid:!0,top:0}));l.add(E);let S={span:{value:new Ct(0,Ue)},op:{value:1}},_=rd(t,S.span,S.op);l.add(_);let k=new Fa(Cl(t,0,.001),30);g.forEach(([z,ut,ft,At],bt)=>{let Zt=new Oe,Wt=new Oe,M={value:1},C=m[z]={l:z,y:ut,slot:ft,side:At,g:Zt,op:M,i:bt,lazy:[],key:bt+2};Zt.add(Wt),Wt.scale.y=At,Zt.position.y=ut,l.add(Zt);let G=(Pt,Lt)=>(Pt.position.y=Lt,Wt.add(Pt),Pt),H=z.endsWith(".Cu"),N=z.endsWith("Mask"),at=At>0&&!z.startsWith("In")?1:0,yt={op:M,top:at};C.f=Wt,C.back=G(new ye(Rl(t),Os(t,c_,{op:C.backOp={value:1},lit:0})),-.004),C.back.visible=!1,C.rim=new Ra(k,new fr({color:16777215,transparent:!0,opacity:.28,depthWrite:!1})),C.rim.visible=!1,Zt.add(C.rim),C.build=()=>{if(!C.ready){if(C.ready=!0,H){let Pt=t.layers[z[0]+".Mask"]&&!z.startsWith("In")?z[0]+".Mask":null;Pt&&G(qi(t,Pt,"#fff",1,{...yt,write:20+bt}),.004).children.forEach(qt=>qt.material.colorWrite=!1),G(qi(t,z,s_,2,{...yt,hot:b,role:1,gloss:26,shine:.5}),.006),Pt&&G(qi(t,z,r_,3,{...yt,hot:b,role:1,only:20+bt,gloss:16,shine:.55}),.008)}else if(N){G(qi(t,z,"#fff",1,{...yt,write:40+bt}),.01).children.forEach(qt=>qt.material.colorWrite=!1),C.film={value:1};let Lt=G(new ye(Rl(t),Os(t,a_,{op:C.film,top:at,not:40+bt,gloss:42,shine:.3})),.012);Lt.renderOrder=2}else z.endsWith("Paste")?G(qi(t,z,"#b9bcc0",2,{...yt,gloss:12,shine:.2}),.026):G(qi(t,z,o_,2,{...yt,gloss:8,shine:.03}),.022);D()}}});let P=!0,D=()=>{for(let z of Object.values(m)){let ut=10*(P?g.length-z.i:z.i+1);z.g.traverse(ft=>{(ft.isMesh||ft.isLine)&&(ft.renderOrder=ut+(ft.userData.o??=ft.renderOrder))})}_.renderOrder=5,u&&(u.renderOrder=200)};for(let z of["F.Cu","F.Mask","F.Silkscreen","B.Cu","B.Mask","B.Silkscreen"])m[z]?.build();let O=new ye(new fi(900,900),new Pe({transparent:!0,depthWrite:!1,uniforms:{op:{value:1}},vertexShader:"varying vec2 vP; void main(){ vP=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"uniform float op; varying vec2 vP; float g(float s){ vec2 q=abs(fract(vP/s-.5)-.5)/fwidth(vP/s); return clamp(1.1-min(q.x,q.y)*1.4,0.,1.); } void main(){ float r=length(vP),f=1.-smoothstep(60.,330.,r),sh=exp(-pow(length(max(abs(vP)-vec2(34.,42.),0.))/26.,2.))*.55; float a=max(g(10.)*.045,g(50.)*.1)*f; gl_FragColor=vec4(vec3(a),max(a,sh*.8))*op; }"}));O.material.blending=ml,O.material.blendSrc=gl,O.material.blendDst=or,O.rotation.x=-Math.PI/2,O.renderOrder=-5,r.add(O);let y={open:$a?0:.55,spread:1,layer:null,mode:"3d",back:!1},v={open:y.open,fade:{}},L=13,Y=[],W=(z,ut)=>{if($a||!Mt){ut(1),$t();return}let ft,At=0,bt={f:Zt=>{At++<2&&(ft=Zt);let Wt=Math.min(1,(Zt-ft)/z);return ut(l_(Math.max(0,Wt))),Wt<1}};return Y.push(bt),$t(),bt},Q=z=>y.layer?y.layer==z:!0;function ot(){let z=v.open,ut=z>.002,ft=y.layer;for(let Wt of Object.values(m)){let M=v.fade[Wt.l]??1,C=Wt.l.endsWith(".Cu"),G=Wt.l.startsWith("In"),H=Wt.l.endsWith("Paste"),N=ft?ut?!0:ft==Wt.l:ut||!G&&!H;Wt.g.visible=N&&M>.01,Wt.g.visible&&Wt.build(),Wt.g.position.y=Wt.y+(Wt.slot*L-(Wt.y-Ue/2))*z,Wt.op.value=M*(H&&!ft?Math.min(1,z*4):1);let at=ft==Wt.l;Wt.back.visible=at||C&&ut,Wt.backOp.value=at?1:M*Math.min(.62,z*3),Wt.rim.visible=ut||at,Wt.rim.material.opacity=(at?.5:.22)*(at?1:M)*(at&&!ut?1:Math.min(1,z*5)),Wt.film&&(Wt.film.value=M*(at&&!ut?.92:Xi(.76,.55,Math.min(1,z*3))))}let At=!ft&&v.open<.02||!ft&&!ut;E.visible=!ft&&!ut;let bt=v.fade.parts??1;h.visible=bt>.5,h.position.y=6.1*L*z,S.span.value.set(ut?m["B.Cu"].g.position.y:0,ut?m["F.Cu"].g.position.y:Ue),_.visible=!ft||ut,S.op.value=ut?ft?.12:.5:1,j&&U(j.m),_e.shadeOn.value=Ft*(1-Math.min(1,z*6))*(ft?0:1);let Zt=Math.min(...Object.values(m).map(Wt=>Wt.g.position.y));O.position.y=Math.min(-16,Zt-14),Z&&(Z.visible=_e.sim.value==2&&!ft&&!ut)}let Z=null,ht=null;function et(z,ut){let ft={heat:1,emi:2}[z]??0,At=_e.sim.value;if(_e.sim.value=ft,ft&&et.k!=z&&(_e.ramp.value.dispose(),_e.ramp.value=Ll(z),Z&&(Z.u.ramp.value=_e.ramp.value)),et.k=z,ft==1)for(let[bt,Zt]of[["heat1",ut.top],["heat0",ut.bottom]])_e[bt].value.dispose(),_e[bt].value=Dl(Zt,ut.nx,ut.ny);if(ft==2){let bt=ut.vox;ht={nx:bt.nx,ny:bt.ny,nz:bt.down+bt.up+bt.fill,d:bt.d,x0:t.e[0]+bt.x0-bt.d/2,y0:t.e[1]+bt.y0-bt.d/2,z0:-bt.near-(bt.down-.5)*bt.d},Z||(Z=ud(t),r.add(Z),Z.u.ramp.value=_e.ramp.value),Z.fill(ut.vol,ht,c.position,6)}return ft&&d.warm(bt=>ut.part(t.parts[bt][0])),u&&(u.visible=!ft),At!=ft&&ot(),$t(),At!=ft}function It(z,ut){if(!ht)return null;nt.setFromCamera(Et.set(z/vt*2-1,1-ut/zt*2),a);let ft=nt.ray.origin,At=nt.ray.direction,bt=[ht.x0+c.position.x,ht.z0,ht.y0+c.position.z],Zt=[bt[0]+ht.nx*ht.d,bt[1]+ht.nz*ht.d,bt[2]+ht.ny*ht.d],Wt=0,M=1e9;for(let[N,at]of["x","y","z"].entries()){let yt=(bt[N]-ft[at])/At[at],Pt=(Zt[N]-ft[at])/At[at];Wt=Math.max(Wt,Math.min(yt,Pt)),M=Math.min(M,Math.max(yt,Pt))}if(M<=Wt)return null;let C=((At.y<0?Ue:0)-ft.y)/At.y,G=N=>[ft.x+At.x*N+t.w/2,ft.z+At.z*N+t.h/2,ft.y+At.y*N],H=G(C);return C>Wt&&C<M&&H[0]>0&&H[1]>0&&H[0]<t.w&&H[1]<t.h&&(M=C),[G(Wt),G(M)]}function Ut(z,ut,ft=Ue){nt.setFromCamera(Et.set(z/vt*2-1,1-ut/zt*2),a);let At=nt.ray.origin,bt=nt.ray.direction,Zt=(ft-At.y)/bt.y;return Zt>0?[At.x+bt.x*Zt+t.w/2,At.z+bt.z*Zt+t.h/2,bt.y<0]:null}let Ft=0,Yt=!1,se=null,st=null,j=null,it=Math.PI/180,lt=new Vi,St=new B,Nt={l:0,r:0,t:0,b:0},vt=1,zt=1,rt=[];for(let z of t.parts)for(let ut of[4,6])for(let ft of[5,7])for(let At of[8,9])rt.push([z[ut]+c.position.x,z[At],z[ft]+c.position.z]);let xt=()=>{let z=t.w/2,ut=t.h/2,ft=y.open>.01?y.open:0,At=[];for(let bt of[-z,z])for(let Zt of[-ut,ut])At.push([bt,ft?-3.7*L*ft:0,Zt],[bt,ft?4.6*L*ft:Ue,Zt]);if(!y.layer)for(let bt of rt)At.push([bt[0],bt[1]+6.1*L*ft,bt[2]]);if(_e.sim.value==2&&ht&&!ft&&!y.layer)for(let bt of[-1,1])for(let Zt of[-1,1])At.push([bt*(z+12),Ue+6,Zt*(ut+12)]);return At};function A(z,ut,ft,At=xt(),bt=1.07){let Zt=new B().setFromSphericalCoords(1,Math.max(ut,1e-4),z),Wt=new B().crossVectors(new B(0,1,0),Zt).normalize(),M=new B().crossVectors(Zt,Wt),C=Math.tan(ft*it/2),G=y.open>.01&&vt>=340&&At.length>60?118:0,H=Math.max(80,vt-Nt.l-Nt.r-G)/zt,N=G&&vt<zt*1.4&&vt<900?34:0,at=Math.max(80,zt-Nt.t-Nt.b-N)/zt,yt=[1e9,1e9],Pt=[-1e9,-1e9],Lt=At.map(ee=>(St.set(...ee),[St.dot(Wt),St.dot(M),St.dot(Zt)]));for(let ee of Lt)yt=[Math.min(yt[0],ee[0]),Math.min(yt[1],ee[1])],Pt=[Math.max(Pt[0],ee[0]),Math.max(Pt[1],ee[1])];let qt=(yt[0]+Pt[0])/2,Qt=(yt[1]+Pt[1])/2,Ht=0;for(let ee=0;ee<6;ee++){let ue=1e9,fe=-1e9,Ne=1e9,ce=-1e9;Ht=0;for(let Vt of Lt)Ht=Math.max(Ht,Math.abs(Vt[0]-qt)*bt/(C*H)+Vt[2],Math.abs(Vt[1]-Qt)*bt/(C*at)+Vt[2]);for(let Vt of Lt){let Ze=1/(Ht-Vt[2]);ue=Math.min(ue,(Vt[0]-qt)*Ze),fe=Math.max(fe,(Vt[0]-qt)*Ze),Ne=Math.min(Ne,(Vt[1]-Qt)*Ze),ce=Math.max(ce,(Vt[1]-Qt)*Ze)}qt+=(ue+fe)/2*Ht,Qt+=(Ne+ce)/2*Ht}return qt+=G*Ht*C/zt,Qt+=N*Ht*C/zt,{theta:z,phi:ut,fov:ft,d:Ht,at:Wt.multiplyScalar(qt).add(M.multiplyScalar(Qt))}}let Bt=()=>(lt.setFromVector3(St.copy(a.position).sub(o.target)),{theta:lt.theta,phi:lt.phi,fov:a.fov,d:lt.radius,at:o.target.clone()}),gt=z=>{a.fov=z.fov,o.target.copy(z.at),a.position.setFromSphericalCoords(z.d,Math.min(Math.max(z.phi,1e-4),Math.PI-1e-4),z.theta).add(z.at),a.lookAt(z.at),a.updateProjectionMatrix()},Rt=null;function wt(z,ut=900){let ft=Bt(),At=(z.theta-ft.theta)%(2*Math.PI);At>Math.PI&&(At-=2*Math.PI),At<-Math.PI&&(At+=2*Math.PI);let bt=C=>C.d*Math.tan(C.fov*it/2),Zt=bt(ft),Wt=bt(z);Rt&&(Y=Y.filter(C=>C!=Rt)),o.enabled=!1,Rt=W(ut,C=>{let G=Xi(ft.fov,z.fov,C),H=Math.exp(Xi(Math.log(Zt),Math.log(Wt),C));gt({theta:ft.theta+At*C,phi:Xi(ft.phi,z.phi,C),fov:G,d:H/Math.tan(G*it/2),at:ft.at.clone().lerp(z.at,C)}),C>=1&&(Rt=null,o.enabled=!0,o.update())})}let Xt={"3d":[37,44,26],explode:[-38,66,20],flat:[0,0,2.2]},Ot=()=>{let[z,ut,ft]=Xt[y.mode];return y.back?[(y.mode=="flat"?180:180+z)*it,(180-ut)*it,ft]:[z*it,ut*it,ft]},T=(z=900)=>{vt&&wt(A(...Ot()),z)};function w(z){let ut=y.mode;y.mode=z;let ft=z=="flat";o.enableRotate=!ft,o.mouseButtons={LEFT:ft?cn.PAN:cn.ROTATE,MIDDLE:cn.DOLLY,RIGHT:ft?cn.ROTATE:cn.PAN},o.touches={ONE:ft?Rn.PAN:Rn.ROTATE,TWO:Rn.DOLLY_PAN},X(z=="explode"?y.spread:0),ut!=z&&T()}function X(z,ut=1100){y.open=z;let ft=v.open;if(Math.abs(ft-z)<1e-4){ot(),$t();return}W(ut,At=>{v.open=Xi(ft,z,At),ot()})}function ct(z){let ut=y.layer;y.layer=z,z&&y.mode=="3d"?(y.back=z[0]=="B",w("flat")):z&&y.mode=="flat"&&y.back!=(z[0]=="B")&&!z.startsWith("In")?(y.back=z[0]=="B",T()):!z&&ut&&y.mode=="flat"&&y.back&&(y.back=!1,T());let ft={...v.fade},At={};for(let bt of Object.keys(m))At[bt]=!z||bt==z?1:v.open>.01||y.mode=="explode"?.1:0;At.parts=z?0:1,W(420,bt=>{for(let Zt in At)v.fade[Zt]=Xi(ft[Zt]??1,At[Zt],bt);ot()}),R(se)}let x=new Map(t.parts.map((z,ut)=>[z[0],ut]));function R(z){se=z;let ut=new Map;if(z)for(let bt of z.parts??[])x.has(bt)&&ut.set(x.get(bt),z.nets?.length?.45:.9);if(st?.part){let bt=x.get(st.part);bt!=null&&ut.set(bt,1)}if(d.light(ut),j?.key!=(z?.nets?.join()??"")+y.layer){if(j){for(let bt of j.m)bt.parent?.remove(bt),ja(bt.geometry),bt.material.dispose();j=null}z?.nets?.length&&(j=F(z.nets))}let ft=z?z.nets?.length?.3:.42:1,At=_e.dim.value;Math.abs(At-ft)>.01&&W(260,bt=>{_e.dim.value=Xi(At,ft,bt)}),$t()}function F(z){let ut=new Set(z),ft=[];for(let At of Object.keys(vr)){if(!m[At]||y.layer&&y.layer!=At&&y.mode!="explode")continue;let bt=Pl(t,At,ut),Zt=m[At],Wt=At.startsWith("In");for(let M of["p","s"])if(bt[M]){let C=new ye(bt[M],Os(t,vr[At],{stroke:M=="s",lit:0,role:2}));C.material.depthTest=!1,C.material.uniforms.dim={value:1},C.frustumCulled=!1,C.renderOrder=400+(At=="F.Cu"?4:At=="B.Cu"?1:2),C.userData.o=9,C.userData.keep=1,C.material.uniforms.op={value:M=="p"&&Wt?.42:1},C.userData.at=Zt,f.add(C),ft.push(C)}}return U(ft),{key:z.join()+y.layer,m:ft}}let U=z=>{for(let ut of z)ut.position.y=ut.userData.at.g.position.y+.03*ut.userData.at.side},tt=z=>{let ut=st?.part??st?.net,ft=z?.part??z?.net;b.value=z?.net??-1,ut!==ft&&(st=z,R(se))},nt=new Ba,q=new Tn,pt=new B,Et=new Ct;function mt(z,ut){nt.setFromCamera(Et.set(z/vt*2-1,1-ut/zt*2),a);let ft=nt.ray.origin,At=c.position.x,bt=c.position.z,Zt=a.fov*it/zt*ft.distanceTo(o.target),Wt=1e9,M=null,C=y.layer,G=h.position.y;if(h.visible){for(let H of t.parts)if(q.min.set(H[4]+At,Math.min(H[8],H[9]-.15)+G,H[5]+bt),q.max.set(H[6]+At,H[9]+G,H[7]+bt),nt.ray.intersectBox(q,pt)){let N=pt.distanceTo(ft);N<Wt&&(Wt=N,M={part:H[0]})}}for(let H of Object.values(m)){if(!H.g.visible||C&&C!=H.l)continue;let N=H.g.position.y,at=(N-ft.y)/nt.ray.direction.y;if(!(at>0)||at>=Wt||v.open<.01&&!C&&nt.ray.direction.y<0!=H.side>0)continue;let yt=ft.x+nt.ray.direction.x*at+t.w/2,Pt=ft.z+nt.ray.direction.z*at+t.h/2;if(!(yt<0||Pt<0||yt>t.w||Pt>t.h)&&H.l.endsWith(".Cu")){let Lt=ld(t,H.l,yt,Pt,Math.max(.02,Zt*3));if(Lt){Wt=at,M={net:Lt,layer:H.l};continue}v.open<.01&&!C&&(Wt=at,M=null)}}if(!M&&C&&!C.endsWith(".Cu")){let H=m[C].g.position.y,N=(H-ft.y)/nt.ray.direction.y,at=ft.x+nt.ray.direction.x*N-At,yt=ft.z+nt.ray.direction.z*N-bt,Pt=t.parts.filter(Lt=>Lt[3]==(C[0]=="B"?1:0)&&at>=Lt[4]&&at<=Lt[6]&&yt>=Lt[5]&&yt<=Lt[7]).sort((Lt,qt)=>(Lt[6]-Lt[4])*(Lt[7]-Lt[5])-(qt[6]-qt[4])*(qt[7]-qt[5]))[0];Pt&&(M={part:Pt[0]})}return M}function dt({parts:z=[],nets:ut=[]},ft=1e3){!Mt&&z.length&&(Dt=N=>dt({parts:z},N));let At=[];for(let N of z){let at=t.parts[x.get(N)];if(at)for(let yt of[4,6])for(let Pt of[5,7])for(let Lt of[8,9])At.push([at[yt]+c.position.x,at[Lt]+h.position.y*(y.open?1:0),at[Pt]+c.position.z])}if(!vt||!At.length||y.open>.01)return;let bt=[0,2].map(N=>[Math.min(...At.map(at=>at[N])),Math.max(...At.map(at=>at[N]))]),Zt=Math.max(3,16-.2*Math.max(bt[0][1]-bt[0][0],bt[1][1]-bt[1][0]));if(At.push([bt[0][0]-Zt,Ue,bt[1][0]-Zt],[bt[0][1]+Zt,Ue,bt[1][1]+Zt]),y.mode=="flat"){wt(A(...Ot(),At,1.1),ft);return}let Wt=Bt(),M=z.every(N=>t.parts[x.get(N)]?.[3]),C=M?Math.PI-46*it:Math.min(Math.max(Wt.phi>80*it?46*it:Wt.phi,20*it),56*it),G=null,H=1e9;for(let N of[0,25,-25,50,-50,80,-80,115,-115,150,-150,180])for(let at of M?[C]:[C,Math.min(C,34*it)]){let yt=A(Wt.theta+N*it,at,Xt["3d"][2],At,1.1),Pt=$(yt,z)*400+Math.abs(N)+(at==C?0:12);Pt<H&&(H=Pt,G=yt)}wt(G,ft)}let _t=t.parts.filter(z=>z[9]-Ue>5&&!z[3]);function $(z,ut){let ft=new B().setFromSphericalCoords(z.d,z.phi,z.theta).add(z.at),At=Math.max(1,Math.floor(ut.length/24)),bt=0,Zt=0;for(let Wt=0;Wt<ut.length;Wt+=At){let M=t.parts[x.get(ut[Wt])];if(!M)continue;Zt++;let C=new B((M[4]+M[6])/2+c.position.x,M[9],(M[5]+M[7])/2+c.position.z),G=C.distanceTo(ft);nt.ray.origin.copy(ft),nt.ray.direction.copy(C).sub(ft).normalize();for(let H of _t)if(H!=M&&(q.min.set(H[4]+c.position.x,H[8],H[5]+c.position.z),q.max.set(H[6]+c.position.x,H[9],H[7]+c.position.z),nt.ray.intersectBox(q,pt)&&pt.distanceTo(ft)<G-.3)){bt++;break}}return Zt?bt/Zt:0}let Dt=null,I=null,K=null,V=0,J=z=>[z.offsetX,z.offsetY];s.addEventListener("pointerdown",z=>{I=z.isPrimary?[...J(z),performance.now()]:null,K=null,e.hover(null),tt(null),Rt&&(Y=Y.filter(ut=>ut!=Rt),Rt=null,o.enabled=!0)}),s.addEventListener("pointermove",z=>{z.pointerType!="mouse"||z.buttons||(K=J(z),V||=requestAnimationFrame(()=>{if(V=0,!K||Rt)return;let ut=mt(...K);s.style.cursor=ut?"pointer":y.mode=="flat"?"move":"grab",tt(ut),e.hover(ut,K)}))}),s.addEventListener("pointerleave",()=>{K=null,tt(null),e.hover(null)}),s.addEventListener("webglcontextrestored",()=>location.reload()),s.addEventListener("pointerup",z=>{!I||!z.isPrimary||z.button||Math.hypot(z.offsetX-I[0],z.offsetY-I[1])>6||e.pick(mt(...J(z)),J(z))}),s.addEventListener("dblclick",()=>T());let Tt=0,Mt=!1,Gt=!1;function $t(){Gt||(Tt||=requestAnimationFrame(qs))}let he=0,re=16,Re=1,Xe=0,Rr=Math.min(devicePixelRatio,2),ts=z=>{z!=Re&&(Re=z,i.setPixelRatio(Rr*z))};function Fn(z){let ut=z-he;he=z,ut<400?re+=(ut-re)*.25:re=Math.min(re,24),re>36&&Re>.5&&(ts(Math.max(.5,Re*.8)),re=26),clearTimeout(Xe),Xe=0,Re<1&&(Xe=setTimeout(()=>{Xe=0;let ft=Re;ts(1),Mi(),ts.was=ft,he=0},180))}function qs(z){if(Tt=0,!vt){Y=Y.filter(ut=>ut.f(1e12));return}Fn(z),Y=Y.filter(ut=>ut.f(z)),Rt||o.update(),Mi(),Y.length&&$t()}function Mi(){if(!vt||!zt)return;let z=a.position.y>(y.open>.01?h.position.y*.1:0);if(z!=P&&(P=z,D()),v.open<=.002&&!y.layer)for(let At of Object.values(m))!At.l.startsWith("In")&&!At.l.endsWith("Paste")&&(At.g.visible=At.side>0==P);let ut=a.position.distanceTo(o.target),ft=190+o.target.length()+120*v.open;a.near=Math.max(ut-ft,ut*.02,.5),a.far=ut+ft+260,a.updateProjectionMatrix(),O.visible=y.mode!="flat"&&a.position.y>O.position.y+4&&!Rt?.flat,O.material.uniforms.op.value=Math.min(1,Math.max(0,(a.fov-3)/12)),i.render(r,a),e.frame?.()}o.addEventListener("change",$t);let Si=()=>{let z=n.clientWidth,ut=n.clientHeight;if(!z||!ut){vt=zt=0;return}let ft=!vt||!Mt,At=Math.abs(z/vt-1)>.04||Math.abs(ut/zt-1)>.04;vt=z,zt=ut,Nt=e.inset?.()??Nt,i.setSize(vt,zt),a.aspect=vt/zt,a.setViewOffset(vt,zt,(Nt.r-Nt.l)/2,(Nt.b-Nt.t)/2,vt,zt),a.updateProjectionMatrix(),(ft||At)&&(Rt&&(Y=Y.filter(bt=>bt!=Rt),Rt=null,o.enabled=!0),gt(A(...Ot())),o.update()),Mi()};new ResizeObserver(Si).observe(n);let es=()=>{if(v.open<.2||vt<340)return[];let z=new B,ut=Bt().theta,ft=[[1,1],[1,-1],[-1,1],[-1,-1]].map(([At,bt])=>[At*t.w/2,bt*t.h/2]).sort((At,bt)=>bt[0]*Math.cos(ut)-bt[1]*Math.sin(ut)-At[0]*Math.cos(ut)+At[1]*Math.sin(ut))[0];return Object.values(m).map(At=>(St.set(ft[0],At.g.position.y,ft[1]),St.project(a),{l:At.l,x:(St.x+1)/2*vt,y:(1-St.y)/2*zt,on:Q(At.l)}))};return D(),ot(),Si(),{idle:()=>!Tt&&!Xe&&!Y.length&&!Rt&&(Gt||Yt),draw:$t,paint:Mi,st:y,now:v,fly:wt,home:T,mode:w,show:ct,open:X,glow:R,pick:mt,goto:dt,labels:es,addMarks:p,sim:et,probe:Ut,sight:It,busy:()=>!!Rt||Y.length>0,R:i,S:r,cam:a,ctl:o,plates:m,size:Si,pause(z){Gt=z,z||(Si(),$t())},flip(){y.back=!y.back,T()},spread(z){y.spread=z,v.open=y.open=z,ot(),$t()},ready:()=>i.compileAsync(r,a).catch(()=>{}),start(){if(Mt=!0,!$a&&y.mode!="explode"){y.open=0;let z=A(...Ot());gt({...z,theta:z.theta-.55,phi:z.phi+.22,d:z.d*1.5}),X(0,1500),Dt?Dt(1700):wt(z,1700)}Dt=null,requestAnimationFrame(()=>cd(i,t,d,()=>{Yt=!0,W(500,z=>{Ft=z,ot()})}))},at(z){let ut=t.parts[x.get(z)];return St.set((ut[4]+ut[6])/2+c.position.x,(ut[3]?ut[8]:ut[9])+h.position.y,(ut[5]+ut[7])/2+c.position.z).project(a),[(St.x+1)/2*vt,(1-St.y)/2*zt]},lengths(z){let ut=new Set(z),ft={};for(let At of Object.keys(vr))if(m[At]){let bt=Pl(t,At,ut);(bt.length>.05||bt.area>12)&&(ft[At]=[bt.length,bt.area]),ja(bt.s),ja(bt.p)}return ft}}}var mi="#ffffff",yr={a:"#c4c4c4",b:"#171717",n:"#6b6b6b",f:"#b4b4b4",p:"#b4b4b4",r:"#ffffff",h:"#d8d8d8",l:"#d8d8d8",t:"#8f8f8f",d:"#5c5c5c",x:"#8f8f8f"},Mr={signal:"#18b87c",power:"#ff5a4a",gnd:"#6f6f6f",none:"#8f8f8f"},ji=(n,t,e)=>{let i=Math.min(1,Math.max(0,(e-n)/(t-n)));return i*i*(3-2*i)},gd=matchMedia("(prefers-reduced-motion: reduce)").matches,Za=1.36,Ki=.6001;function bd(n,t,e,i){let s=document.createElement("canvas"),r=s.getContext("2d",{alpha:!1});n.prepend(s);let a=0,o=0,c=1;function l(x,[R,F,U,tt],nt){let q=Math.min(U,tt)*.03,pt=x.text.filter(_t=>_t[6]=="p"&&_t[1]>R-5&&_t[1]<R+U+5&&_t[2]>F&&_t[2]<F+tt).map(_t=>{let $=_t[0].replace(/~\{(.*?)\}/g,"$1").length*_t[3]*Za*Ki;return[_t[4]?_t[1]-$:_t[1],_t[2]-_t[3]*1.4,_t[4]?_t[1]:_t[1]+$,_t[2]+_t[3]*.5]}),Et=[F+q,F+tt-q,...pt.flatMap(_t=>[_t[1],_t[3]])].sort((_t,$)=>_t-$),mt=null,dt=0;for(let _t=0;_t<Et.length;_t++)for(let $=_t+1;$<Et.length;$++){let Dt=R+q,I=R+U-q;for(let V of pt)V[3]>Et[_t]+1&&V[1]<Et[$]-1&&((V[0]+V[2])/2<R+U/2?Dt=Math.max(Dt,V[2]+150):I=Math.min(I,V[0]-150));let K=Math.min((I-Dt)/nt,Et[$]-Et[_t]);K>dt&&(dt=K,mt=[Dt,Et[_t],I-Dt,Et[$]-Et[_t]])}return mt??[R,F,U,tt]}let h=t.sheets.map((x,R)=>{let F=t.files[x.f],U=F.box;return{...x,i:R,F,w:U[2]-U[0],h:U[3]-U[1],kids:[],where:new Map}});for(let x of h){if(x.up<0)x.k=1,x.x=-x.F.box[0],x.y=-x.F.box[1],x.box2=[0,0,x.w,x.h];else{let R=h[x.up],F=R.F.boxes[x.box];R.kids.push(x);let U=l(R.F,F,x.w/x.h),tt=Math.min(U[2]/x.w,U[3]/x.h);x.k=R.k*tt,x.x=R.x+R.k*(U[0]+(U[2]-x.w*tt)/2)-x.k*x.F.box[0],x.y=R.y+R.k*(U[1]+(U[3]-x.h*tt)/2)-x.k*x.F.box[1],x.box2=[R.x+R.k*F[0],R.y+R.k*F[1],R.k*F[2],R.k*F[3]]}x.nets.forEach((R,F)=>{R>0&&(x.where.get(R)??x.where.set(R,new Set).get(R)).add(F)}),x.kind=x.nets.map(R=>R>0?e[R]:"none"),x.sym=new Map,x.refs.forEach((R,F)=>{R&&(x.sym.get(R)??x.sym.set(R,[]).get(R)).push(F)})}for(let x of t.files)d(x);function d(x){x.art.forEach(F=>{for(let U=8;U<F.length;U++)F[U]+=F[U-2]}),x.fill={},x.line={},x.tagArt=[],x.bySym=new Map;let R=x.boxes.map(()=>[]);x.pinArt=new Path2D,x.art.forEach((F,U)=>{let tt=new Path2D;tt.moveTo(F[6],F[7]);for(let nt=8;nt<F.length;nt+=2)tt.lineTo(F[nt],F[nt+1]);if(F[3]&&tt.closePath(),F.p=tt,F[4]>=0&&(x.bySym.get(F[4])??x.bySym.set(F[4],[]).get(F[4])).push(F),F[5]>=0){x.tagArt.push(F);return}F[1]&&(x.fill[F[1]]??=new Path2D).addPath(tt),F[0]&&((x.line[F[0]]??={})[F[2]]??=new Path2D).addPath(tt)}),x.boxOf=x.text.map(F=>x.boxes.findIndex(U=>F[8]>=0&&F[6]=="p"&&F[1]>=U[0]-5&&F[1]<=U[0]+U[2]+5&&F[2]>U[1]&&F[2]<U[1]+U[3])),x.names=x.boxes.map(F=>(x.text.find(U=>U[8]<0&&Math.abs(U[1]-F[0])<60&&Math.abs(U[2]-F[1])<160)?.[3]??0)*Za),x.artBox=x.tagArt.map(F=>x.boxes.findIndex(U=>F[6]>=U[0]-5&&F[6]<=U[0]+U[2]+5&&F[7]>=U[1]&&F[7]<=U[1]+U[3]))}for(let x of h){x.wire={};for(let[R,F,U,tt,nt]of x.F.wires){let q=x.wire[x.kind[R]]??=new Path2D;q.moveTo(F,U),q.lineTo(tt,nt)}x.dot={};for(let[R,F,U]of x.F.dots){let tt=x.dot[x.kind[R]]??=new Path2D;tt.moveTo(F+38,U),tt.arc(F,U,38,0,7)}}let u={x:h[0].w/2,y:h[0].h/2,k:.02},p={l:0,r:0,t:0,b:0},g=h[0],b=null,m=0,f=!0,E=x=>(x-u.x)*u.k+a/2,S=x=>(x-u.y)*u.k+o/2,_=x=>(x-a/2)/u.k+u.x,k=x=>(x-o/2)/u.k+u.y,P=([x,R,F,U],tt=1.06)=>{p=i.inset?.()??p;let nt=Math.max(60,a-p.l-p.r),q=Math.max(60,o-p.t-p.b),pt=Math.min(nt/F,q/U)/tt;return{x:x+F/2-(p.l-p.r)/2/pt,y:R+U/2-(p.t-p.b)/2/pt,k:pt}},D=x=>[x.x+x.k*x.F.box[0],x.y+x.k*x.F.box[1],x.k*x.w,x.k*x.h],O=()=>P(D(h[0])).k*.7,y=Math.min(...h.map(x=>x.k)),v=()=>.55/y;function L(x,R){if(gd||f||!a){u=x,b=null,ht();return}let F={...u},U=a/F.k,tt=a/x.k,nt=x.x-F.x,q=x.y-F.y,pt=nt*nt+q*q,Et=Math.sqrt(pt),mt=1.35,dt,_t;if(Et<1e-6*U){let I=Math.sign(tt-U)||1;dt=Math.abs(Math.log(tt/U))/mt,_t=K=>({x:F.x,y:F.y,k:a/(U*Math.exp(I*mt*K*dt))})}else{let I=(tt*tt-U*U+mt**4*pt)/(2*U*mt*mt*Et),K=(tt*tt-U*U-mt**4*pt)/(2*tt*mt*mt*Et),V=Math.log(Math.sqrt(I*I+1)-I);dt=(Math.log(Math.sqrt(K*K+1)-K)-V)/mt,_t=Tt=>{let Mt=Tt*dt,Gt=Math.cosh(V),$t=U/(mt*mt*Et)*(Gt*Math.tanh(mt*Mt+V)-Math.sinh(V));return{x:F.x+$t*nt,y:F.y+$t*q,k:a/(U*Gt/Math.cosh(mt*Mt+V))}}}let $=R??Math.min(1500,Math.max(350,Math.abs(dt)*420)),Dt=performance.now();b=I=>{let K=Math.min(1,(I-Dt)/$),V=K<.5?4*K**3:1-(-2*K+2)**3/2;return u=K>=1?{...x}:_t(V),K<1},ht()}let Y=(x,R)=>{g=h[x],i.sheet(x),L(P(D(h[x])),R)},W=null,Q=null,ot=null,Z=()=>W&&(W.nets?.length||W.parts?.length||W.sheets?.length);function ht(){f||(m||=requestAnimationFrame(x=>{m=0,b&&!b(x)&&(b=null),et(),b&&ht()}))}function et(){if(!a)return;r.setTransform(c,0,0,c,0,0),r.globalAlpha=1,r.fillStyle="#0a0a0a",r.fillRect(0,0,a,o),r.lineCap=r.lineJoin="round",It(),st(h[0],1);let x=vt(a/2+(p.l-p.r)/2,o/2,.5);x!=g&&!b&&(g=x,i.sheet(x.i))}function It(){let x=2540*u.k;for(;x<18;)x*=4;if(!(x>400)){r.fillStyle="#1b1b1b";for(let R=E(Math.ceil(_(0)/(x/u.k))*(x/u.k));R<a;R+=x)for(let F=S(Math.ceil(k(0)/(x/u.k))*(x/u.k));F<o;F+=x)r.fillRect(R,F,1,1)}}let Ut=x=>Math.max(x.k*x.w*u.k/(a-p.l-p.r),x.k*x.h*u.k/(o-p.t-p.b)),Ft=x=>ji(.45,.8,Ut(x)),Yt=x=>{let[R,F,U,tt]=x.up<0?D(x):x.box2;return E(R)<a&&E(R+U)>0&&S(F)<o&&S(F+tt)>0};function se(x){let R=x.k*u.k;return r.setTransform(c*R,0,0,c*R,c*E(x.x),c*S(x.y)),R}function st(x,R){if(!Yt(x))return;let F=x.F,U=se(x),tt=1/U,nt=$=>Math.min(Math.max($,tt*.9),tt*4),q=R,pt=x.kids.reduce(($,Dt)=>Math.max($,Yt(Dt)?ji(.72,1,Ut(Dt)):0),0);R*=1-.86*pt;let Et=Z()?.5:1;r.globalAlpha=R*Et;let mt=W?.sheets?.includes(x.i);mt&&(r.globalAlpha=R);for(let $ in F.fill)r.fillStyle=$=="b"?yr.b:yr[$],r.fill(F.fill[$]);for(let $ in F.line)for(let Dt in F.line[$])r.strokeStyle=yr[$],r.lineWidth=nt(+Dt*($=="a"?1:.9)),r.stroke(F.line[$][Dt]);if(ot){r.strokeStyle=r.fillStyle="#4a4a4a",r.lineWidth=nt(19);for(let $ in x.wire)r.stroke(x.wire[$]);for(let $ in x.dot)r.fill(x.dot[$])}else for(let $ in x.wire)r.strokeStyle=Mr[$],r.lineWidth=nt(19),r.stroke(x.wire[$]);if(!ot)for(let $ in x.dot)r.fillStyle=Mr[$],r.fill(x.dot[$]);if(ot)for(let[$,Dt]of x.sym){let I=ot.part($);if(!I)continue;r.strokeStyle=r.fillStyle=I;let K=r.globalAlpha;for(let V of Dt)for(let J of F.bySym.get(V)??[])J[1]&&(r.globalAlpha=K*.5,r.fill(J.p),r.globalAlpha=K),J[0]&&(r.lineWidth=nt(J[2]*1.4),r.stroke(J.p))}let dt=x.kids.map($=>[$.box,1-Ft($)]),_t=Object.fromEntries(dt);r.lineWidth=nt(15),F.tagArt.forEach(($,Dt)=>{let I=r.globalAlpha;F.artBox[Dt]>=0&&(r.globalAlpha*=_t[F.artBox[Dt]]??1),r.strokeStyle=ot?"#6b6b6b":Mr[x.kind[$[5]]],r.stroke($.p),r.globalAlpha=I}),Nt(x,U,R*(1-pt)*(mt?1:Et),_t,null);for(let $ of x.kids){let Dt=Ft($),I=$.k*Math.max($.w,$.h)*u.k,K=ji(30,90,I)*(.6+.4*Dt);K>.01&&st($,q*K)}if(j(x,q),se(x),W?.nets)for(let $ of W.nets)lt(x,$,1);if(Q?.net&&!W?.nets?.includes(Q.net)&&lt(x,Q.net,.85),W?.parts)for(let $ of W.parts)for(let Dt of x.sym.get($)??[])St(x,Dt,1);if(Q?.part&&!W?.parts?.includes(Q.part))for(let $ of x.sym.get(Q.part)??[])St(x,$,.7);if(Q?.sheet!=null&&h[Q.sheet].up==x.i){let $=F.boxes[h[Q.sheet].box];r.globalAlpha=1,r.strokeStyle=mi,r.lineWidth=2.5/U,r.strokeRect(...$)}if(W?.sheets){for(let $ of W.sheets)if(h[$].up==x.i){let Dt=F.boxes[h[$].box];r.globalAlpha=.9*(1-Ft(h[$])),r.strokeStyle=mi,r.lineWidth=2/U,r.strokeRect(...Dt)}}}function j(x,R){r.setTransform(c,0,0,c,0,0),r.textBaseline="middle",r.font='500 12px "Roboto Mono",monospace';for(let F of x.kids){let[U,tt,nt,q]=F.box2,pt=E(U),Et=S(tt),mt=nt*u.k,dt=q*u.k,_t=1-ji(6,7.5,x.F.names[F.box]*x.k*u.k||0),$=R*_t*(1-Ft(F))*ji(54,74,mt)*ji(16,26,dt)*(Z()&&!W.sheets?.includes(F.i)?.6:1);if($<.05||pt>a||Et>o||pt+mt<0||Et+dt<0)continue;let Dt=[];for(let V of F.name.split(" "))Dt.length&&(Dt.at(-1)+" "+V).length*7.3<mt-8?Dt[Dt.length-1]+=" "+V:Dt.push(V);let I=Math.max(...Dt.map(V=>V.length))*7.21,K=Dt.length*15;I>mt+14||K>dt+6||(r.globalAlpha=$*.8,r.fillStyle="#0a0a0a",r.fillRect(pt+(mt-I)/2-4,Et+(dt-K)/2-2,I+8,K+4),r.globalAlpha=$,r.fillStyle=mi,Dt.forEach((V,J)=>r.fillText(V,pt+(mt-V.length*7.21)/2,Et+(dt-K)/2+8+J*15)))}}let it=(x,R)=>x["p"+R]??=(()=>{let F=new Path2D,U=x["d"+R]=new Path2D,tt=x.where.get(R);for(let[nt,q,pt,Et,mt]of x.F.wires)tt.has(nt)&&(F.moveTo(q,pt),F.lineTo(Et,mt));for(let[nt,q,pt]of x.F.dots)tt.has(nt)&&(U.moveTo(q+42,pt),U.arc(q,pt,42,0,7));return F})();function lt(x,R,F){let U=x.where.get(R);if(!U)return;let tt=x.F,nt=x.k*u.k,q=it(x,R);r.globalAlpha=.28*F,r.strokeStyle=Mr[e[R]],r.lineWidth=Math.max(110,9/nt),r.stroke(q),r.globalAlpha=F,r.strokeStyle=mi,r.lineWidth=Math.max(26,2/nt),r.stroke(q),r.fillStyle=mi;for(let[pt,Et,mt]of tt.dots)U.has(pt)&&(r.beginPath(),r.arc(Et,mt,Math.max(45,3/nt),0,7),r.fill());r.lineWidth=Math.max(20,1.4/nt);for(let pt of tt.tagArt)U.has(pt[5])&&r.stroke(pt.p);tt.syms.forEach((pt,Et)=>{for(let mt of pt[5])U.has(mt[2])&&(r.beginPath(),r.arc(mt[3],mt[4],Math.max(38,2.4/nt),0,7),r.fill())}),Nt(x,nt,F,null,pt=>U.has(pt[8]))}function St(x,R,F){let U=x.F,tt=x.k*u.k,nt=U.syms[R];r.globalAlpha=F;for(let q of U.bySym.get(R)??[])q[1]&&(r.fillStyle=q[1]=="b"?"#3a3a3a":mi,r.fill(q.p));r.strokeStyle=mi;for(let q of U.bySym.get(R)??[])q[0]&&(r.lineWidth=Math.max(q[2]*1.35,1.7/tt),r.stroke(q.p));Nt(x,tt,F,null,(q,pt)=>q[7]==R||q[7]<0&&q[8]<0&&q[1]>nt[1]&&q[1]<nt[3]&&q[2]>nt[2]&&q[2]<nt[4])}function Nt(x,R,F,U,tt){let nt=x.F,q=(0-E(x.x))/R,pt=(a-E(x.x))/R,Et=(0-S(x.y))/R,mt=(o-S(x.y))/R,dt=0,_t="";r.textBaseline="alphabetic",r.textAlign="left",nt.text.forEach(($,Dt)=>{let I=$[3]*Za,K=I*R;if(K<3.6||tt&&!tt($,Dt)||$[1]<q-4e3||$[1]>pt+4e3||$[2]<Et-4e3||$[2]>mt+4e3)return;let V=F*ji(3.4,5.5,K);if(U&&nt.boxOf[Dt]>=0&&(V*=U[nt.boxOf[Dt]]??1),V<.02)return;let J=x.text?.[Dt]??$[0];if($[7]>=0&&(J=x.refs[$[7]]+J),!J)return;r.globalAlpha=V;let Tt=tt?mi:$[8]>=0&&"hlap".includes($[6])?ot||x.kind[$[8]]=="signal"||x.kind[$[8]]=="none"?yr[$[6]]:Mr[x.kind[$[8]]]:yr[$[6]];Tt!=_t&&(r.fillStyle=_t=Tt),I!=dt&&(r.font=`${$[6]=="r"?500:400} ${dt=I}px "Roboto Mono",monospace`);let Mt=J.includes("~{")?[J.indexOf("~{"),J.indexOf("}")-J.indexOf("~{")-2]:null;Mt&&(J=J.replace(/~\{(.*?)\}/g,"$1"));let Gt=J.length*I*Ki,$t=$[9]&&Gt>$[9]?$[9]/Gt:1,he=-$[4]/2*Gt*$t;$[5]||$t<1?(r.save(),r.translate($[1],$[2]),$[5]&&r.rotate($[5]*Math.PI/180),r.scale($t,1),r.fillText(J,he/$t,0),Mt&&r.fillRect(he/$t+Mt[0]*I*Ki,-I*.86,Mt[1]*I*Ki,I*.07),r.restore()):(r.fillText(J,$[1]+he,$[2]),Mt&&r.fillRect($[1]+he+Mt[0]*I*Ki,$[2]-I*.86,Mt[1]*I*Ki,I*.07))})}function vt(x,R,F=.45){let U=h[0];for(;;){let tt=U.kids.find(nt=>{let q=nt.box2;return Ft(nt)>F&&x>=E(q[0])&&x<=E(q[0]+q[2])&&R>=S(q[1])&&R<=S(q[1]+q[3])});if(!tt)return U;U=tt}}function zt(x,R){let F=vt(x,R),U=F.F,tt=F.k*u.k,nt=(x-E(F.x))/tt,q=(R-S(F.y))/tt,pt=6/tt,Et=K=>F.nets[K];if(tt*100<.25&&!F.kids.length)return null;let mt=pt,dt=null,_t=1e9;if(U.syms.forEach((K,V)=>{let J=Math.min(pt,60,K[0]?1e9:.2*Math.max(K[3]-K[1],K[4]-K[2]));K[5].forEach((Tt,Mt)=>{let Gt=Math.hypot(Tt[3]-nt,Tt[4]-q);Gt<J&&Gt<_t&&Et(Tt[2])>0&&(_t=Gt,dt={net:Et(Tt[2]),pin:K[0]?null:[F.refs[V],...F.pins?.[V]?.[Mt]??Tt]})})}),dt&&_t<1.5/tt)return dt;dt&&(mt=_t*.8),U.syms.some((K,V)=>!K[0]&&F.refs[V]&&nt>K[1]&&nt<K[3]&&q>K[2]&&q<K[4])&&(mt=Math.min(mt,12));for(let[K,V,J,Tt,Mt]of U.wires){let Gt=Tt-V,$t=Mt-J,he=Gt*Gt+$t*$t,re=he?Math.max(0,Math.min(1,((nt-V)*Gt+(q-J)*$t)/he)):0,Re=Math.hypot(nt-V-re*Gt,q-J-re*$t);Re<mt&&Et(K)>0&&(mt=Re,dt={net:Et(K)})}if(dt||(U.text.forEach((K,V)=>{if(K[8]<0||!(Et(K[8])>0))return;let J=(F.text?.[V]??K[0]).length*K[3]*Za*Ki,Tt=-K[4]/2*J,Mt=nt-K[1],Gt=q-K[2],[$t,he]=K[5]?[-Gt,Mt]:[Mt,Gt];$t>=Tt-20&&$t<=Tt+J+20&&he<=40&&he>=-K[3]*1.3&&(dt={net:Et(K[8])})}),dt))return dt;let Dt=1e18;if(U.syms.forEach((K,V)=>{let J=Math.max(0,5/tt-Math.min(K[3]-K[1],K[4]-K[2])/2);if(nt>=K[1]-J&&nt<=K[3]+J&&q>=K[2]-J&&q<=K[4]+J){let Tt=(K[3]-K[1])*(K[4]-K[2]);if(Tt<Dt)if(K[0]){let Mt=Et(K[5][0]?.[2]);Mt>0&&(dt={net:Mt},Dt=Tt)}else F.refs[V]&&(dt={part:F.refs[V]},Dt=Tt)}}),dt)return dt;let I=F.kids.find(K=>{let V=U.boxes[K.box];return nt>=V[0]&&nt<=V[0]+V[2]&&q>=V[1]&&q<=V[1]+V[3]});return I?{sheet:I.i}:null}let rt=new Map,xt=null,A=null,Bt=0,gt=[0,0],Rt=0,wt=(x,R,F)=>{let U=Math.min(v(),Math.max(O(),u.k*F)),tt=_(x),nt=k(R);u.k=U,u.x=tt-(x-a/2)/U,u.y=nt-(R-o/2)/U,ht()};s.addEventListener("pointerdown",x=>{s.setPointerCapture(x.pointerId),rt.set(x.pointerId,[x.offsetX,x.offsetY]),xt=rt.size==1?[x.offsetX,x.offsetY]:null,b=null,gt=[0,0]}),s.addEventListener("pointermove",x=>{let R=[x.offsetX,x.offsetY],F=rt.get(x.pointerId);if(F){let U=[...rt].find(([q])=>q!=x.pointerId)?.[1],tt=R[0]-F[0],nt=R[1]-F[1];if(U){let q=Math.hypot(F[0]-U[0],F[1]-U[1]),pt=Math.hypot(R[0]-U[0],R[1]-U[1]);u.x-=tt/2/u.k,u.y-=nt/2/u.k,q>1&&wt((R[0]+U[0])/2,(R[1]+U[1])/2,pt/q)}else(!xt||Math.hypot(R[0]-xt[0],R[1]-xt[1])>4)&&(u.x-=tt/u.k,u.y-=nt/u.k,gt=[gt[0]*.6+tt*.4,gt[1]*.6+nt*.4],Rt=performance.now(),i.hover(null),Q=null,ht());rt.set(x.pointerId,R);return}x.pointerType=="mouse"&&(A=R,Bt||=requestAnimationFrame(()=>{if(Bt=0,!A||b)return;let U=zt(...A);s.style.cursor=U?"pointer":"grab",T(U),i.hover(U,A)}))});let Xt=x=>{if(!rt.delete(x.pointerId))return;let R=performance.now()-Rt<60;if(xt&&Math.hypot(x.offsetX-xt[0],x.offsetY-xt[1])<6&&x.type=="pointerup"&&!x.button)i.pick(zt(x.offsetX,x.offsetY),[x.offsetX,x.offsetY]);else if(!rt.size&&R&&!gd&&Math.hypot(...gt)>2){let[F,U]=gt;b=()=>(u.x-=F/u.k,u.y-=U/u.k,F*=.92,U*=.92,Math.hypot(F,U)>.3),ht()}xt=null};s.addEventListener("pointerup",Xt),s.addEventListener("pointercancel",Xt),s.addEventListener("pointerleave",()=>{A=null,T(null),i.hover(null)}),s.addEventListener("wheel",x=>{if(x.preventDefault(),b=null,x.deltaMode==0&&!x.ctrlKey&&Math.abs(x.deltaX)>Math.abs(x.deltaY)){u.x+=x.deltaX/u.k,ht();return}wt(x.offsetX,x.offsetY,Math.exp(-x.deltaY*(x.ctrlKey?.01:x.deltaMode?.05:.0018)))},{passive:!1}),s.addEventListener("dblclick",x=>{let R=vt(x.offsetX,x.offsetY,.3);Y(R.i)});let Ot=(x,R)=>x?.part===R?.part&&x?.net===R?.net&&x?.sheet===R?.sheet,T=x=>{Ot(x,Q)||(Q=x,ht())},w=()=>{let x=n.clientWidth,R=n.clientHeight;if(!x||!R){a=0;return}let F=!a,U=[u.x,u.y];c=Math.min(devicePixelRatio,2.5),a=x,o=R,s.width=a*c,s.height=o*c,s.style.width=a+"px",s.style.height=o+"px",(F||!b)&&(p=i.inset?.()??p,(F||!w.w||Math.abs(w.w/x-1)>.04||Math.abs(w.h/R-1)>.04)&&(b=null,u=X?X():P(D(g)))),w.w=x,w.h=R,f||et()},X=null;new ResizeObserver(w).observe(n);function ct({parts:x=[],nets:R=[]},F){let U=null,tt=(mt,dt,_t,$,Dt)=>{let I=[mt.x+mt.k*dt,mt.y+mt.k*_t,mt.x+mt.k*$,mt.y+mt.k*Dt];U=U?[Math.min(U[0],I[0]),Math.min(U[1],I[1]),Math.max(U[2],I[2]),Math.max(U[3],I[3])]:I},nt=null;if(x.length)for(let mt of h)for(let dt of x)for(let _t of mt.sym.get(dt)??[])nt??=mt,nt==mt&&tt(mt,...mt.F.syms[_t].slice(1,5));if(!nt&&R.length){let mt=h.filter(dt=>R.some(_t=>dt.where.has(_t)));if(nt=mt.includes(F)?F:mt.sort((dt,_t)=>_t.i-dt.i)[0],nt)for(let[dt,_t,$,Dt,I]of nt.F.wires)R.includes(nt.nets[dt])&&tt(nt,Math.min(_t,Dt),Math.min($,I),Math.max(_t,Dt),Math.max($,I));nt&&!U&&(U=[...D(nt)].map((dt,_t,$)=>_t<2?dt:dt+$[_t-2]))}if(!nt)return null;let q=3400*nt.k,pt=Math.max(U[2]-U[0]+q*2,11e3*nt.k),Et=Math.max(U[3]-U[1]+q*2,7500*nt.k);return{n:nt,box:[(U[0]+U[2])/2-pt/2,(U[1]+U[3])/2-Et/2,pt,Et]}}return{idle:()=>f||!m&&!b,cv:s,nodes:h,paint:et,draw:ht,pick:zt,openSheet:Y,sheet:()=>g.i,fit:()=>Y(g.i),pause(x){f=x,x||(w(),ht())},up:()=>g.up>=0&&Y(g.up),view:()=>u,zoomBy:x=>{let R=[a/2+(p.l-p.r)/2,o/2],F={x:_(R[0]),y:k(R[1])},U=Math.min(v(),Math.max(O(),u.k*x));L({k:U,x:F.x-(R[0]-a/2)/U,y:F.y-(R[1]-o/2)/U},220)},glow(x){W=x,ht()},tint(x){ot=x,ht()},goto(x,R){let F=ct(x,g);if(!F)return;let U=()=>P(F.box,1);X=U,g=F.n,i.sheet(g.i),L(U(),R),X=null},screen:(x,R,F)=>{let U=h[x];return[E(U.x+U.k*R),S(U.y+U.k*F)]}}}var Kl={};lh(Kl,{SIMS:()=>Bs,bomRow:()=>zl,chartF:()=>Xl,chartTo:()=>jl,chartX:()=>Yi,emiLive:()=>Wl,emiPage:()=>Gl,emiWho:()=>ql,esc:()=>oe,guide:()=>kl,heatPage:()=>Vl,home:()=>Nl,hz:()=>Cn,link:()=>qe,net:()=>Bl,part:()=>Ol,simHead:()=>Hl,suggest:()=>to,times:()=>no,usd:()=>Sr});var oe=n=>String(n).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),_d=n=>oe(n).replace(/([_/])(?=.)/g,"$1<wbr>"),Sr=n=>"$"+n.toFixed(n<.01?4:2),qe=(n,t,e="")=>`<a${e&&` class="${e}"`} href="${oe(t)}" target="_blank" rel="noopener">${oe(n)}</a>`,Yn=(n,t,e)=>`<div class="tile"><b>${oe(n)}${t?`<small>${oe(t)}</small>`:""}</b><span>${oe(e)}</span></div>`,gi=(n,t,e="",i="")=>`<button class="row ${i}" ${e}><span>${n}</span><span class="n">${t}</span></button>`,to=(n,t,e)=>`${n.repo}/issues/new?title=${encodeURIComponent(t+": ")}&body=${encodeURIComponent(`

`+e)}`,Bs={heat:["Heat"],emi:["EMI"]};function Nl(n,t,e){let i=t.reduce((o,c)=>o+c.qty,0),s=t.reduce((o,c)=>o+c.qty*(c.price??0),0),r=o=>`${n.repo}/raw/main/outputs/${o}`,a=t.some(o=>!o.price)?"+":"";return`<p class="lead">${oe(n.what)}</p>${n.draft?`<p class="draft">${oe(n.draft)}</p>`:""}<div class="tiles">${n.highlights.map(o=>Yn(...o)).join("")}${Yn(i,"","parts")}${Yn("$"+s.toFixed(0)+a,"","in parts")}</div>
${n.guide.length?'<button class="btn primary" data-guide="0">Take the tour</button>':""}
${e?`<h2>Simulate</h2><div class="files">${Object.entries(Bs).map(([o,[c]])=>`<button class="btn" data-sim="${o}">${c}</button>`).join("")}</div>`:""}
${n.guide.length?"<h2>How it works</h2>":""}${n.guide.map((o,c)=>gi(`<i>${c+1}</i>${oe(o.title)}`,"\u2192",`data-guide="${c}"`)).join("")}
<h2>${n.draft?"Files":"Build it"}</h2><div class="files">${n.has["gerbers.zip"]?qe("Gerbers",r("gerbers.zip"),"btn"):""}${n.has.assembly?qe("Assembly",n.repo+"/tree/main/outputs/assembly","btn"):""}${n.draft&&n.has["schematic.pdf"]?qe("Schematic PDF",r("schematic.pdf"),"btn"):""}${qe("KiCad",n.repo+"/archive/refs/heads/main.zip","btn")}${n.has["3d-model.step"]?qe("3D model",r("3d-model.step"),"btn"):""}</div>${n.kit?qe(n.kit[0],n.kit[1],"btn"):""}
${Object.keys(n.specs).length?"<h2>Specs</h2>":""}<dl>${Object.entries(n.specs).map(([o,c])=>`<dt>${oe(o)}</dt><dd>${oe(c)}</dd>`).join("")}</dl>
<h2>Parts</h2><div id="bom">${t.map((o,c)=>gi(`${oe(o.mpn||o.value)}<small>\xD7${o.qty}</small>`,o.price?Sr(o.price*o.qty):"\u2013",`data-bom="${c}"`)).join("")}</div>
<p class="links">${qe("Suggest a change",to(n,n.name,n.view))}${qe("Discord","https://discord.gg/anHQrWH934")}${n.license?qe("License",n.repo+"/blob/main/license.md"):""}</p><p class="mark">Excessive Overkill</p>`}var eo=(n,t,e)=>`<div class="head"><button class="back" data-back aria-label="Back">\u2190</button><div><span class="label">${oe(n)}</span><h2 class="big">${_d(t)}</h2>${e?`<p>${oe(e)}</p>`:""}</div></div>`,kl=(n,t)=>{let e=n.guide[t];return`${eo(`${t+1} of ${n.guide.length}`,e.title)}<p class="lead">${oe(e.text)}</p><div class="step">${t?`<button class="btn" data-guide="${t-1}">Back</button>`:""}${t<n.guide.length-1?`<button class="btn primary" data-guide="${t+1}">Next: ${oe(n.guide[t+1].title)}</button>`:'<button class="btn primary" data-home>Done</button>'}</div>
<h2>Look closer</h2>${e.main.map(i=>{let s=n.parts.get(i);return gi(`${oe(s.kind||i)}<small>${oe(s.label)}</small>`,i,`data-part="${i}"`)}).join("")}${gi("Schematic","\u2192",`data-sheet="${e.at}"`)}<p class="count">${e.parts.length} part${e.parts.length>1?"s":""}</p>`},Ol=(n,t,e)=>{let i=t.row?t.row.refs.filter(r=>r!=t.ref&&n.parts.has(r)):[],s=t.pins.slice().sort((r,a)=>(+r.n||1e6)-(+a.n||1e6)||(r.n<a.n?-1:1));return`${eo(t.ref,t.label&&t.label!=t.kind?t.label:t.kind||t.value||t.ref,t.label?t.kind:"")}${t.desc?`<p class="desc">${oe(t.desc)}</p>`:""}
<div class="files">${t.ds?qe("Datasheet",t.ds,"btn"):""}${t.row?.lcsc?qe(t.row.price?Sr(t.row.price)+" at LCSC":"LCSC",`https://www.lcsc.com/product-detail/${t.row.lcsc}.html`,"btn"):""}<button class="btn" data-show="sch">Schematic</button>${t.on?'<button class="btn" data-show="board">Board</button>':""}</div>
${t.dnp?'<p class="count">Left empty on purpose</p>':t.on?"":'<p class="count">Not placed on the board yet</p>'}${t.group!=null?gi("Part of",oe(n.guide[t.group].title),`data-guide="${t.group}"`,"of"):""}
${s.length?`<h2>Pins</h2>${Qa(s.map(r=>`<button class="pin ${n.nets[r.net]?.kind??""}" data-net="${r.net}"><span>${oe(r.n)}</span><span>${oe(r.name)}</span><span>${_d(n.nets[r.net]?.kind=="none"?"\u2013":n.nets[r.net]?.short??"")}</span></button>`),48)}`:""}
${i.length?`<h2>Same part</h2><div class="chips">${Qa(i.map(r=>`<button data-part="${r}">${r}</button>`),24)}</div>`:""}<p class="links">${qe("Suggest a change",to(n.B,t.ref,e))}</p>`},Bl=(n,t,e,i,s,r)=>{let a=n.nets[t],o=c=>c<10?c.toFixed(1):Math.round(c).toLocaleString("en");return`${eo(a.kind=="gnd"?"Ground":a.kind=="power"?"Power":"Net",a.short,`${a.pins.length} pin${a.pins.length==1?"":"s"}`)}
${Object.keys(e).length?`<h2>Copper</h2>${Object.entries(e).map(([c,l])=>`<div class="len"><i style="background:${i[c]}"></i><span>${oe(s[c])}</span><b>${l[1]>12&&l[1]>l[0]?o(l[1])+"<small>mm\xB2</small>":o(l[0])+"<small>mm</small>"}</b></div>`).join("")}`:""}
<div class="files"><button class="btn" data-show="sch">Schematic</button><button class="btn" data-show="board">Board</button></div>
<h2>Connects</h2>${Qa(a.pins.map(([c,l])=>{let h=n.parts.get(c),d=h.pins.find(u=>u.n==l);return gi(`${c}<small>${oe(d?.name||h.label||h.kind)}</small>`,"pin "+oe(l),`data-part="${c}"`)}),40)}<p class="links">${qe("Suggest a change",to(n.B,a.short,r))}</p>`},zl=(n,t,e)=>`${eo(`\xD7${t.qty}`,t.mpn||t.value,t.mpn&&t.value!=t.mpn?t.value:"")}<div class="tiles">${Yn(t.price?Sr(t.price):"\u2013","","each")}${Yn(t.price?Sr(t.price*t.qty):"\u2013","","together")}</div><div class="files">${t.lcsc?qe("LCSC",`https://www.lcsc.com/product-detail/${t.lcsc}.html`,"btn"):""}</div><h2>Where</h2><div class="chips">${Qa(t.refs.filter(i=>n.parts.has(i)).map(i=>`<button data-part="${i}">${i}</button>`),60)}</div>`,Qa=(n,t)=>n.length<=t+5?n.join(""):n.slice(0,t).join("")+`<details class="more"><summary>${n.length-t} more</summary>${n.slice(t).join("")}</details>`,Cn=n=>n<999.5?[String(Math.round(n)),"MHz"]:[(n/1e3).toFixed(n<9995?2:1).replace(/0$/,""),"GHz"],no=n=>{let t=10**(Math.abs(n)/20);return(t<10?t.toFixed(1):String(Math.round(t)))+"\xD7"},Hl=(n,t)=>{let e=t.type.options,i=t.count.max;return`<div class="sim"><div class="seg fill" aria-label="Simulation">${Object.entries(Bs).map(([s,[r]])=>`<button data-sim="${s}" aria-pressed="${n.k==s}">${r}</button>`).join("")}<button data-sim="" aria-label="Close simulation">\xD7</button></div>
<h2>${oe(t.count.label)}</h2><div class="seg fill" id="count">${Array.from({length:i+1},(s,r)=>`<button data-n="${r}" aria-pressed="${r==n.n}">${r}</button>`).join("")}</div>
<h2>${oe(t.type.label)}</h2><div class="kinds" id="kinds">${Object.entries(e).map(([s,r])=>`<button class="btn" data-t="${s}" aria-pressed="${s==n.t}">${oe(r.name)}</button>`).join("")}</div><p class="note">${oe(e[n.t].note)}</p></div>`},vd=(n,t)=>`<div class="scale"><i style="background:linear-gradient(90deg,${n})"></i>${t.map(([e,i,s=""])=>`<span class="${s}" style="left:${(i*100).toFixed(1)}%">${oe(e)}</span>`).join("")}</div>`,yd=n=>`<p class="links">${qe("How it was solved",n+"/tree/main/outputs/sims")}</p>`;function Vl(n,t,e,i,s){let r=new Map;for(let l of t.order){let h=n.parts.get(l);if(!h?.on||h.dnp)continue;let d=h.row??l,u=r.get(d);u?u.n++:r.set(d,{x:l,q:h,n:1})}let a=[...r.values()].slice(0,5),o=({x:l,q:h,n:d})=>gi(`${oe(h.kind||l)}<small>${d>1?"\xD7"+d:l}</small>`,`${Math.round(t.at(l))}<small> / ${t.limit(l)} \xB0C</small>`,`data-part="${l}"`),c=n.parts.get(t.first);return`<div class="tiles">${Yn(Math.round(t.at(a[0].x)),"\xB0C","hottest part")}${Yn(t.safe,"\xB0C","hottest safe air")}</div>${vd(e,i)}<h2>Hottest / limit</h2>${a.map(o).join("")}<h2>First to reach its limit</h2>${o({x:t.first,q:c,n:1})}${yd(s)}`}var Gl=(n,t,e,i,s)=>`<div class="seg fill" id="range" aria-label="Range"><button data-r="full" aria-pressed="${!s}">Full spectrum</button><button data-r="some" aria-pressed="${s}">Filtered</button></div>${h_(n,t)}<div id="live"></div><h2>On the board</h2>${vd(e,[["Quiet",0,"a"],["Loud",1,"z"]])}<div id="who"></div><p class="note">Board alone at 3 m, no cables.${n.test<6e3?`<br>The law only tests this board to ${Cn(n.test).join(" ")}.`:""}<br>Above 1 GHz is a rough guide.</p>${yd(i)}`,Wl=n=>{let[t,e,i]=n.worst,[s,r]=Cn(t);return`<div class="tiles">${Yn((e<=n.y[0]+.01?">":"")+no(i),"",i>=0?"under the legal limit":"over the legal limit")}${Yn(s,r,"closest to the limit")}</div>`};function ql(n,t){let e=new Map;for(let i of t.rank()){let s=n.parts.get(i);if(!s?.on||s.dnp)continue;let r=s.row??i,a=e.get(r);if(a)a.n++;else{if(e.size==5)break;e.set(r,{x:i,q:s,n:1})}}return`<h2>Loudest parts</h2>${[...e.values()].map(({x:i,q:s,n:r})=>gi(`${oe(s.kind||i)}<small>${i}</small>`,Cn(t.at(i).f).join(" "),`data-part="${i}"`)).join("")}<h2>Comes from</h2>${t.sources.map((i,s)=>[i,t.share[s]]).sort((i,s)=>s[1]-i[1]).map(([i,s])=>`<div class="row share"><span>${oe(i)}</span><i style="width:${s.toFixed(1)}%"></i><span class="n">${s<1&&s>0?"<1":Math.round(s)} %</span></div>`).join("")}`}var xn={W:296,H:178,L:26,R:6,T:8,B:20},Md=n=>[Math.log(n.edges[0]),Math.log(n.edges.at(-1))],Yi=(n,t)=>{let[e,i]=Md(n);return(xn.L+(Math.log(t)-e)/(i-e)*(xn.W-xn.L-xn.R))/xn.W},Xl=(n,t)=>{let[e,i]=Md(n);return Math.exp(e+(t*xn.W-xn.L)/(xn.W-xn.L-xn.R)*(i-e))},xd=(n,t)=>`<button class="hand ${n}" data-h="${n}" role="slider" aria-label="${t}"></button>`;function h_(n,t){let{W:e,H:i,L:s,R:r,T:a,B:o}=xn,c=f=>Yi(n,f)*e,l=f=>a+(n.y[1]-f)/(n.y[1]-n.y[0])*(i-o-a),h=n.level.length,d=f=>s+f/h*(e-s-r),u=[];for(let f=Math.ceil(n.y[0]/20)*20;f<=n.y[1];f+=20)u.push(`<path class="grid" d="M${s} ${l(f).toFixed(1)}H${e-r}"/><text x="${s-5}" y="${(l(f)+4).toFixed(1)}" text-anchor="end">${f}</text>`);for(let[f,E,S]of[[30,"30 MHz","start"],[100,"100","middle"],[300,"300","middle"],[1e3,"1 GHz","middle"],[6e3,"6","end"]])u.push(`<text x="${c(f).toFixed(1)}" y="${i-4}" text-anchor="${S}">${E}</text>`);let p=n.edges[0],g=n.edges.at(-1),b=(f,E)=>n.limit.filter(S=>S[0]<E&&S[1]>f).map(([S,_,k],P)=>`${P?"V":"M"+c(Math.max(S,f)).toFixed(1)+" "}${l(k).toFixed(1)}H${c(Math.min(_,E)).toFixed(1)}`).join(""),m=n.level.map((f,E)=>`${E?"":"M"+s+" "}${E?"V":""}${l(Math.max(f,n.y[0])).toFixed(1)}H${d(E+1).toFixed(1)}`).join("");return`<div class="scope" id="spec"><div class="plot"><svg viewBox="0 0 ${e} ${i}" role="img" aria-label="Noise from 30 MHz to 6 GHz">${u.join("")}<path class="noise" d="${m}"/><path class="noise fill" d="${m}V${i-o}H${s}Z"/><path class="limit" d="${b(p,Math.min(g,n.test))}"/>${n.test<g?`<path class="limit off" d="${b(n.test,g)}"/>`:""}<text class="name" x="${s+6}" y="${a+13}">${oe(t.emi.limit_name)}</text><rect class="cut" id="cutlo" x="${s}" y="${a}" width="0" height="${i-o-a}"/><rect class="cut" id="cuthi" y="${a}" width="0" height="${i-o-a}"/><circle id="top" r="4"/><path class="head" id="specx" d="M0 ${a}V${i-o}" visibility="hidden"/></svg>${xd("lo","Cut below")}${xd("hi","Cut above")}</div><output></output></div>`}function jl(n,t){let{W:e,H:i,L:s,R:r,T:a,B:o}=xn,c=Yi(n,n.lo),l=Yi(n,n.hi),h=p=>t.querySelector(p),[d,u]=n.worst;h("#cutlo").setAttribute("width",(c*e-s).toFixed(1)),h("#cuthi").setAttribute("x",(l*e).toFixed(1)),h("#cuthi").setAttribute("width",Math.max(0,e-r-l*e).toFixed(1)),h("#top").setAttribute("cx",(Yi(n,d)*e).toFixed(1)),h("#top").setAttribute("cy",(a+(n.y[1]-u)/(n.y[1]-n.y[0])*(i-o-a)).toFixed(1));for(let[p,g,b,m,f]of[[".lo",c,n.lo,n.edges[0],n.hi],[".hi",l,n.hi,n.lo,n.edges.at(-1)]]){let E=h(p);E.style.left=(g*100).toFixed(2)+"%",E.setAttribute("aria-valuenow",Math.round(b)),E.setAttribute("aria-valuemin",Math.round(m)),E.setAttribute("aria-valuemax",Math.round(f)),E.setAttribute("aria-valuetext",Cn(b).join(" "))}}var Zl={};lh(Zl,{emi:()=>d_,heat:()=>u_});var io=new Map,Jl=n=>(io.has(n)||io.set(n,Xa(`sims/${n}.bin`).catch(t=>{throw io.delete(n),t})),io.get(n)),bi=(n,[t,e],i)=>{let s=n.bytes([t,e*i.BYTES_PER_ELEMENT]);return new i(s.slice().buffer)},zs=(n,t,e)=>{for(let i=t;i<n.length;i++)i%e>=t&&(n[i]+=n[i-t]);return n};async function u_(n,t){let e=await Jl("heat-"+n),i=e.cases[t],s=c=>i["_"+c]??=zs(zs(bi(e,i[c],Uint8Array),e.nx,1e9),1,e.nx),r=i.t??=bi(e,i.parts,Uint16Array);e.ix??=new Map(e.parts.map((c,l)=>[c,l]));let a=c=>e.ix.has(c)?r[e.ix.get(c)]/65535*e.hi+e.air:null,o=[...e.parts.keys()].sort((c,l)=>r[l]-r[c]).map(c=>e.parts[c]);return{nx:e.nx,ny:e.ny,air:e.air,hi:e.hi+e.air,top:s("top"),bottom:s("bottom"),at:a,part:c=>e.ix.has(c)?r[e.ix.get(c)]/65535:0,order:o,limit:c=>e.limit[e.ix.get(c)]??null,safe:i.safe,first:i.first,spot(c,l,h){let d=Math.floor(c/e.cell),u=Math.floor(l/e.cell);return d<0||u<0||d>=e.nx||u>=e.ny?null:s(h?"top":"bottom")[u*e.nx+d]/255*e.hi+e.air}}}var Yl=n=>10*Math.log10(n),$l=n=>10**(n/10);async function d_(n,t,e){let[i,s]=await Promise.all([Jl("emi"),Jl("emi-"+n)]),r=i.shapes,a=s.edges.length-1,o=s.lines,c=s.parts.length,l=s.share.length,h=i.vox,d=h.down+h.up,u=h.nx*h.ny,p=h.fill=Math.max(1,Math.round((1.6+2*h.near)/h.d)-1);if(!i.v){let y=Float32Array.from({length:256},(v,L)=>L?$l((L/255-1)*i.decibels):0);i.v=i.vol.map(v=>Float32Array.from(zs(zs(bi(i,v,Uint8Array),h.nx,u),1,h.nx),L=>y[L]))}s.ix??=new Map(s.parts.map((y,v)=>[y,v])),s.lo??=zs(zs(bi(s,s.loud,Uint8Array),l,l*a),1,l),s.lv??=bi(s,s.level,Uint16Array),s.la??=bi(s,s.at,Uint16Array),s.pk??=bi(s,s.peak,Uint16Array),s.mx??=Float32Array.from(bi(s,s.mix,Uint16Array),y=>y?$l(y/200-100):0);let g=s.lift,b=y=>s.f0+y*s.df,m=Array.from(s.lv.subarray(t*o,t*o+o),y=>s.y[0]+y/65535*(s.y[1]-s.y[0])),f=s.la.subarray(t*o,t*o+o),E=s.edges[0],S=s.edges.at(-1),_=y=>(s.limit.find(v=>y>=v[0]&&y<v[1])??s.limit.at(-1))[2],k=(y,v)=>s.lo[(y*a+v)*l+t]/1.5-20,P=(y,v,L)=>{let[Y,W]=s.tiles,Q=Math.min(Y-1,Math.max(0,Math.floor(y/s.tile))),ot=Math.min(W-1,Math.max(0,Math.floor(v/s.tile)));return(L?0:Y*W)+ot*Y+Q},D=(y,v)=>b(s.first[y]+s.pk[(t*a+y)*s.tiles[0]*s.tiles[1]*2+v]),O={edges:s.edges,level:m,y:s.y,limit:s.limit,sources:s.sources,near:s.near,test:s.test,vox:h,parts:s.parts};return{...O,range(y,v){let L=Array.from({length:a},(j,it)=>Math.max(0,Math.log(Math.min(v,s.edges[it+1])/Math.max(y,s.edges[it]))/Math.log(s.edges[it+1]/s.edges[it]))).map(j=>j>.999?1:j),Y=[...L.keys()].filter(j=>L[j]>0),W=new Float32Array(r);for(let j of Y)for(let it=0;it<r;it++)W[it]+=L[j]*$l(g[j])*s.mx[(t*a+j)*r+it];let Q=h.nx*h.ny*d,ot=i.sum??=new Float32Array(Q),Z=i.out??=new Float32Array(Q+p*u);ot.fill(0);for(let j=0;j<r;j++){let it=i.v[j],lt=W[j];if(lt>0)for(let St=0;St<Q;St++)ot[St]+=it[St]*lt}let ht=i.top,et=h.down*u;for(let j=0;j<Q;j++){let it=ot[j]>0?255*(1+(Yl(ot[j])-ht)/i.span):0;Z[j<et?j:j+p*u]=it<0?0:it>255?255:it}for(let j=0;j<p;j++){let it=et+j*u,lt=et-u,St=et+p*u,Nt=(j+.5)/p;for(let vt=0;vt<u;vt++)Z[it+vt]=Nt<.5?Z[lt+vt]:Nt>.5?Z[St+vt]:Math.max(Z[lt+vt],Z[St+vt])}let It=(j,it)=>{let lt=-1e9,St=Y[0];for(let Nt of[!0,!1]){for(let vt of Y){if(Nt&&L[vt]<1){let rt=D(vt,it);if(rt<y||rt>v)continue}let zt=j(vt)+g[vt];zt>lt&&(lt=zt,St=vt)}if(lt>-1e9)break}return St},Ut=Float32Array.from(s.parts,(j,it)=>{let lt=-1e9;for(let St of Y)lt=Math.max(lt,k(it,St)+g[St]+Yl(Math.max(L[St],.001)));return lt}),Ft=null,Yt=s.sources.map(()=>0);for(let j=0;j<o;j++){let it=b(f[j]);if(it<y||it>v||it>s.test&&y<s.test)continue;let lt=_(it)-m[j];(!Ft||lt<Ft[2])&&(Ft=[it,m[j],lt])}Ft??=[y,s.y[0],_(y)-s.y[0]];for(let j of Y)s.share[t][j].forEach((it,lt)=>Yt[lt]+=it*L[j]);let se=Yt.reduce((j,it)=>j+it,0)||1,st=(j,it,lt)=>{let St=Math.round((j-h.x0)/h.d),Nt=Math.round((it-h.y0)/h.d),vt=lt>.8,zt=vt?h.down+Math.min(h.up-1,Math.max(0,Math.round((lt-1.55-h.near)/h.d))):h.down-1-Math.min(h.down-1,Math.max(0,Math.round((-lt-h.near)/h.d)));if(St<0||Nt<0||St>=h.nx||Nt>=h.ny)return null;let rt=zt*u+Nt*h.nx+St,xt=gt=>{let Rt=0;for(let wt=0;wt<r;wt++)Rt+=i.v[wt][rt]*s.mx[(t*a+gt)*r+wt];return Yl(Rt+1e-12)},A=P(j,it,vt),Bt=It(xt,A);return{f:Math.min(v,Math.max(y,D(Bt,A))),v:xt(Bt)}};return{...O,lo:y,hi:v,all:y<=E*1.001&&v>=S*.999,vol:Z,worst:Ft,share:Yt.map(j=>j/se*100),spot:st,part:j=>{let it=s.ix.get(j);return it==null?0:Math.min(1,Math.max(0,1+(Ut[it]-s.top)/60))},rank:()=>[...s.parts.keys()].sort((j,it)=>Ut[it]-Ut[j]).map(j=>s.parts[j]),at:(j,it,lt,St)=>{let Nt=s.ix.get(j);if(Nt==null)return null;it==null&&([it,lt,St]=e(j));let vt=P(it,lt,St),zt=It(rt=>k(Nt,rt),vt);return{f:Math.min(v,Math.max(y,D(zt,vt))),v:k(Nt,zt)}},along(j,it){let lt=40,St=null;for(let Nt=0;Nt<=90;Nt++){let vt=Nt/90,zt=j[0]+(it[0]-j[0])*vt,rt=j[1]+(it[1]-j[1])*vt,xt=j[2]+(it[2]-j[2])*vt,A=Math.round((zt-h.x0)/h.d),Bt=Math.round((rt-h.y0)/h.d),gt=Math.round((xt+h.near+(h.down-1)*h.d)/h.d);if(A<0||Bt<0||gt<0||A>=h.nx||Bt>=h.ny||gt>=d+p)continue;let Rt=Z[gt*u+Bt*h.nx+A];Rt>lt&&(lt=Rt,St=[zt,rt,xt])}return St&&st(...St)}}}}}var te=n=>document.querySelector(n),Vs=n=>[...document.querySelectorAll(n)],{esc:Gs}=Kl,Tr=te("#body"),f_=te("#panel"),$n=te("#tip"),p_=async()=>{let[n,t]=await Promise.all([Xa("board.bin"),fetch("schematic.bin").then(e=>{if(!e.ok)throw Error("schematic");return new Response(e.body.pipeThrough(new DecompressionStream("gzip"))).json()})]);return{D:n,X:t}},{D:ln,X:nn}=await p_().catch(n=>{throw te("#load").innerHTML="Couldn\u2019t load. Refresh to try again.",n});await Promise.all(["400","500"].map(n=>document.fonts?.load(n+' 12px "Roboto Mono"'))).catch(()=>{});var m_=n=>n.startsWith("unconnected-")?"Not connected":n.startsWith("Net-(")?n.slice(5,-1).replace(/-(?:Pad)?([^-]+)$/," $1"):(n[0]=="/"?n.split("/").slice(n.endsWith("/")?-2:-1).join("/"):n).replace(/~\{(.*?)\}/g,"$1").replace(/\{slash\}/g,"/"),g_=n=>!n||n.startsWith("unconnected-")?"none":/^\/?GND/.test(n)?"gnd":/^\+/.test(n)?"power":"signal",pe={B:rn,guide:rn.guide,nets:ln.nets.map(n=>({name:n,short:m_(n),kind:g_(n),pins:[]})),parts:new Map,bom:Qn};{let n=new Map(ln.parts.map(s=>[s[0],s])),t=new Map((ln.off??[]).map(s=>[s[0],s])),e=new Map(Qn.flatMap(s=>s.refs.map(r=>[r,s])));for(let[s,[r,a,o,c,l,h]]of Object.entries(nn.parts)){let d=n.get(s),u=d??t.get(s);pe.parts.set(s,{ref:s,value:r,desc:a.replace(/, /g,", "),ds:o,maker:c,sheet:l,dnp:h,kind:u?.[1]??"",label:u?.[2]||(/^(~|Conn_|Jumper_|D_)/.test(r)?"":r),row:e.get(s),pins:[],on:!!d})}for(let s of nn.sheets)nn.files[s.f].syms.forEach((r,a)=>{let o=pe.parts.get(s.refs[a]);o&&r[5].forEach((c,l)=>{let[h,d]=s.pins?.[a]?.[l]??c,u=s.nets[c[2]];o.pins.some(p=>p.n==h)||(o.pins.push({n:h,name:d.replace(/~\{(.*?)\}/g,"$1"),net:u}),u>0&&pe.nets[u].pins.push([o.ref,h]))})});let i=(s,r)=>s.endsWith("*")?r.startsWith(s.slice(0,-1)):s==r;rn.guide.forEach((s,r)=>{s.ids=nn.sheets.flatMap((a,o)=>s.sheets.some(c=>i(c,a.name))?[o]:[]),s.at=s.ids[0],s.parts??=[...pe.parts.values()].filter(a=>s.ids.includes(a.sheet)&&(a.on||rn.draft)).map(a=>a.ref);for(let a of s.parts){let o=pe.parts.get(a);o&&(o.group=r)}})}var xe={view:"board",sel:null},Zi=matchMedia("(orientation:landscape)"),Td=n=>{let t=n.getBoundingClientRect(),e={l:0,r:0,t:0,b:0};if(n.id=="board"){let i=te("#rail").getBoundingClientRect();Zi.matches?xe.view=="split"?e.t=40:e.l=i.right-t.left:(e.b=t.bottom-i.top,e.t=48)}else e.t=44;return n.id=="board"&&(e.b=Math.max(e.b,Zi.matches?52:e.b)),e},Je=()=>{},b_={glow:Je,goto:Je,home:Je,mode:Je,sim:Je,probe:Je,busy:Je,show:Je,pause:Je,size:Je,flip:Je,spread:Je,addMarks:Je,start:Je,ready:Je,labels:()=>[],lengths:()=>({}),idle:()=>!0,plates:{},st:{mode:"3d",layer:null}},Kt,Ae,Ad=!0;try{Kt=md(te("#board"),ln,{inset:()=>Td(te("#board")),hover:(n,t)=>Rd(n,t,te("#board")),pick:n=>{n?.part?ze({part:n.part},"board"):n?.net?ze({net:n.net},"board"):ze(null,"board")},frame:()=>Kt&&A_()})}catch(n){console.warn(n),Kt=b_,Ad=!1,te("#views").hidden=!0,document.body.classList.add("no3d")}Ae=bd(te("#sch"),nn,pe.nets.map(n=>n.kind),{inset:()=>Td(te("#sch")),hover:(n,t)=>Rd(n,t,te("#sch")),sheet:n=>Ae&&Nd(n),pick:n=>{n?.sheet!=null?Ae.openSheet(n.sheet):n?.part?ze({part:n.part},"sch"):n?.net?ze({net:n.net},"sch"):ze(null,"sch")}});function Rd(n,t,e){let i=t&&E_(n,t,e);if(!n&&!i){$n.hidden=!0,lo(null);return}let s,r;if(!n)s=i[0],r=i[1]??"";else if(n.pin)s=`${n.pin[0]} pin ${n.pin[1]}${n.pin[2]?"  "+n.pin[2].replace(/~\{(.*?)\}/g,"$1"):""}`,r=pe.nets[n.net].short;else if(n.net)s=pe.nets[n.net].short,r=pe.nets[n.net].pins.length+" pins";else if(n.part){let h=pe.parts.get(n.part);if(!h){$n.hidden=!0;return}s=h.kind||h.label,r=[h.label!=s&&h.label,h.ref].filter(Boolean).join("  ")}else s=nn.sheets[n.sheet].name,r="Open";n&&i&&(i[1]?(r=[i[1],n.part||n.net?s:""].filter(Boolean).join(`
`),s=i[0]):r=i[0]+(r?`
`+r:"")),$n.innerHTML=`<b>${Gs(s)}</b>${Gs(r)}`,$n.hidden=!1;let a=te("#stage").getBoundingClientRect(),o=e.getBoundingClientRect(),c=o.left-a.left+t[0],l=o.top-a.top+t[1];$n.style.transform=`translate(${Math.round(Math.max(6,Math.min(c+16,a.width-$n.offsetWidth-6)))}px,${Math.round(l>$n.offsetHeight+24?l-$n.offsetHeight-14:l+20)}px)`}var rh=n=>n?n.part?{parts:[n.part]}:n.net?{nets:[n.net],parts:[...new Set(pe.nets[n.net].pins.map(t=>t[0]))]}:n.guide!=null?{parts:pe.guide[n.guide].parts,sheets:pe.guide[n.guide].ids}:n.bom!=null?{parts:Qn[n.bom].refs}:null:null,co={},Sd=()=>location.href.split("#")[0]+Qi();function ze(n,t,{push:e=!0,stay:i=!1}={}){let s=xe.sel;if(!n&&!s)return;n&&s&&JSON.stringify(n)==JSON.stringify(s)&&t!="panel"&&(n=null),xe.sel=n;let r=rh(n),a=n?.net?{nets:r.nets}:r;if(Kt.glow(r),Ae.glow(r?{...r,parts:n?.net?[]:r.parts}:null),Ws(),e&&history.pushState(null,"",Qi()),!r||i){co={};return}let o=()=>Kt.goto(r),c=()=>{n.guide!=null?Ae.openSheet(pe.guide[n.guide].at):Ae.goto(n.bom!=null?{parts:[Qn[n.bom].refs[0]]}:a)};co={board:t=="board"?null:o,sch:t=="sch"?null:c},Cd()}function Cd(){for(let n of xe.view=="split"?["board","sch"]:[xe.view])co[n]?.(),co[n]=null}function Ws(){let n=xe.sel,t=Jt.k?Hl(Jt,un):"";Tr.innerHTML=t+(!n&&Jt.k?v_():n?n.part?Ol(pe,pe.parts.get(n.part),Sd()):n.net?Bl(pe,n.net,Kt.lengths([n.net]),vr,Ja,Sd()):n.guide!=null?kl(pe,n.guide):zl(pe,Qn[n.bom]):Nl(rn,Qn,un)),Jt.k&&(n&&M_(n),S_()),Ql||(f_.scrollTop=0),document.body.classList.toggle("picked",!!n)}Tr.addEventListener("click",n=>{let t=n.target.closest("button");if(!t)return;let e=t.dataset;if("sim"in e)Ji(e.sim||null);else if(e.n)sh({n:+e.n});else if(e.t)sh({t:e.t});else if(e.part)ze({part:e.part},"panel");else if(e.net)+e.net>0&&pe.nets[e.net].kind!="none"&&ze({net:+e.net},"panel");else if(e.guide!=null)Kt.st.layer&&Ar(null),ze({guide:+e.guide},"panel");else if(e.bom!=null)ze({bom:+e.bom},"panel");else if("back"in e)history.state?.n>0||fo>0?history.back():ze(null);else if("home"in e)ze(null),Kt.home();else if(e.sheet)Un(xe.view=="board"?Zi.matches?"split":"sch":xe.view),Ae.openSheet(+e.sheet);else if(e.show){let i=xe.sel,s=rh(i);xe.view!=e.show&&xe.view!="split"&&Un(e.show),e.show=="sch"?Ae.goto(i.net?{nets:s.nets}:s):Kt.goto(s)}});Tr.addEventListener("pointerover",n=>{if(n.pointerType!="mouse")return;let t=n.target.closest("[data-part],[data-net],[data-guide],[data-bom]"),e=t?t.dataset.part?{part:t.dataset.part}:+t.dataset.net>0?{net:+t.dataset.net}:t.dataset.guide!=null&&!t.classList.contains("btn")?{guide:+t.dataset.guide}:t.dataset.bom!=null?{bom:+t.dataset.bom}:null:null;Pd(e)});Tr.addEventListener("pointerleave",()=>Pd(null));var wd=null;function Pd(n){let t=JSON.stringify(n);if(t==wd)return;wd=t;let e=rh(n??xe.sel);Kt.glow(e),Ae.glow(e?{...e,parts:(n??xe.sel).net?[]:e.parts}:null)}var Jt={k:null,n:un?.count.start,t:un?.type.start,range:null},jt=null,yi=null,Ql=!1,th=0,Id=null,$i=0,Ld=(n,t)=>`rgb(${Il(n,t)})`,Ed=n=>Array.from({length:12},(t,e)=>Ld(n,e/11)).join(),x_=matchMedia("(prefers-reduced-motion:reduce)"),__=()=>{let n=[];for(let t=Math.ceil(jt.air/10)*10;t<jt.hi-4;t+=20)t>jt.air+8&&n.push([t+"",(t-jt.air)/(jt.hi-jt.air)]);return[[jt.air+" \xB0C",0,"a"],...n,[Math.round(jt.hi)+"",1,"z"]]},v_=()=>jt?Jt.k=="heat"?Vl(pe,jt,Ed("heat"),__(),rn.repo):Gl(jt,un,Ed("emi"),rn.repo,!!Jt.range):'<div class="spin"></div>',y_=n=>{let t=ln.parts.find(e=>e[0]==n);return[(t[4]+t[6])/2-ln.e[0],(t[5]+t[7])/2-ln.e[1],!t[3]]};function M_(n){let t=n.part;if(!jt||!t)return;let e=jt.at(t);if(e==null)return;let i=(s,r,a)=>`<div class="tile"><b>${s}<small>${r}</small></b><span>${a}</span></div>`;te("#body .head").insertAdjacentHTML("afterend",`<div class="facts">${Jt.k=="heat"?i(Math.round(e),"\xB0C","now")+i(jt.limit(t),"\xB0C","limit"):i(...Cn(e.f),"loudest at")+i(Math.round(e.v),"dB\xB5A/m",`${jt.near} mm above`)}</div>`)}function Dd(){let n=te("#spec");if(!(Jt.k!="emi"||!jt||!n)){te("#live").innerHTML=Wl(jt),te("#who").innerHTML=ql(pe,jt),jl(jt,n);for(let t of Vs("#range button"))t.setAttribute("aria-pressed",t.dataset.r=="some"==!!Jt.range);n.busy||wr(n)}}var wr=n=>{n.querySelector("output").textContent=Jt.range?`${Cn(jt.lo).join(" ")} to ${Cn(jt.hi).join(" ")}`:"dB\xB5V/m"};function lo(n){let t=te("#specx");!t||!jt?.edges||(t.setAttribute("visibility",n?"visible":"hidden"),n&&t.setAttribute("transform",`translate(${(Yi(jt,n)*296).toFixed(1)})`))}var xi=1.06,_i=()=>[yi.edges[0],yi.edges.at(-1)],eh=()=>Jt.range??_i();function so(n,t,e=!0){let[i,s]=_i();n=Math.max(i,Math.min(n,s/xi)),t=Math.min(s,Math.max(t,n*xi)),Jt.range=n<=i*1.001&&t>=s*.999?null:[n,t],ao(n,t),e&&nh()}function ao(n,t){jt=yi.range(n,t),Kt.sim("emi",jt),Dd()}function nh(){Jt.range&&(Id=Jt.range),Fd(),ho()}function ih(n){cancelAnimationFrame($i);let t=[jt.lo,jt.hi],e=n??_i(),i=performance.now();if(Jt.range=n,x_.matches){ao(...e),nh();return}let s=r=>{if(Jt.k!="emi"||!yi)return;let a=Math.min(1,Math.max(0,(r-i)/380)),o=1-(1-a)**3,c=l=>t[l]*(e[l]/t[l])**o;ao(c(0),c(1)),a<1?$i=requestAnimationFrame(s):(ao(...e),nh())};$i=requestAnimationFrame(s)}var Ud=n=>{let[t,e]=_i();return[Math.max(t,n/1.5),Math.min(e,n*1.5)]};Tr.addEventListener("click",n=>{let t=n.target.closest("#range button");!t||!jt||(t.dataset.r=="full"?Jt.range&&ih(null):Jt.range||ih(Id??Ud(jt.worst[0])))});function S_(){let n=te("#spec");if(!n||!jt)return;Dd();let t=n.firstChild,e=n.querySelector("output"),i=jt.level.length,s=h=>{let d=t.getBoundingClientRect();return Xl(jt,(h.clientX-d.left)/d.width)},r=h=>{let[d,u]=_i();return Math.min(u,Math.max(d,h))},a=null,o=0,c=null,l=(h,d)=>{c=[h,d],o||=requestAnimationFrame(()=>{o=0,c&&so(...c,!1)})};t.onpointerdown=h=>{if(h.button||!h.isPrimary)return;h.preventDefault(),cancelAnimationFrame($i);let d=s(h),[u,p]=eh(),g=h.target.dataset?.h;t.setPointerCapture(h.pointerId);let b=g;!b&&Jt.range&&(b=d>u&&d<p?"pan":d<=u?"lo":"hi",b!="pan"&&l(b=="lo"?r(d):u,b=="hi"?r(d):p)),a={k:b??"new",f:d,lo:u,hi:p,x:h.clientX,moved:!1,off:g?(g=="lo"?u:p)/d:1},g&&h.target.focus({preventScroll:!0}),n.busy=!0,wr(n)},t.onpointermove=h=>{let d=s(h);if(a){if(Math.abs(h.clientX-a.x)>3&&(a.moved=!0),!a.moved)return;let b=r(d*a.off),[m,f]=_i();if(a.k=="lo")l(Math.min(b,a.hi/xi),a.hi);else if(a.k=="hi")l(a.lo,Math.max(b,a.lo*xi));else if(a.k=="pan"){let E=Math.min(f/a.hi,Math.max(m/a.lo,d/a.f));l(a.lo*E,a.hi*E)}else l(Math.min(r(a.f),r(d)),Math.max(r(a.f),r(d)));wr(n);return}if(h.pointerType!="mouse")return;let u=Math.floor(Math.log(d/jt.edges[0])/Math.log(jt.edges.at(-1)/jt.edges[0])*i);if(u<0||u>=i||h.target.dataset?.h)return t.onpointerleave();let p=jt.limit.find(b=>d>=b[0]&&d<b[1])[2],g=jt.level[u];n.busy=!0,lo(d),e.textContent=`${Cn(d).join(" ")}  ${g<=jt.y[0]?"< "+jt.y[0]:Math.round(g)} dB\xB5V/m  ${no(p-g)} ${g>p?"over":"under"}`},t.onpointerleave=()=>{a||(lo(null),n.busy=!1,wr(n))},t.onpointerup=t.onpointercancel=h=>{if(!a)return;let{k:d,moved:u,f:p}=a;if(a=null,n.busy=!1,cancelAnimationFrame(o),o=0,d=="new"&&!u){h.type=="pointerup"&&ih(Ud(r(p))),c=null;return}c?so(...c):wr(n),c=null},t.onkeydown=h=>{let d=h.target.dataset?.h;if(!d)return;let u={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1,PageUp:6,PageDown:-6}[h.key],[p,g]=eh(),[b,m]=_i(),f=h.key=="Home"?b:h.key=="End"?m:null;if(!u&&f==null)return;h.preventDefault(),h.stopPropagation(),cancelAnimationFrame($i);let E=f??(d=="lo"?p:g)*2**(u/12);d=="lo"?so(Math.min(E,g/xi),g):so(p,Math.max(E,p*xi))}}var Fd=()=>{if(!Jt.k||!jt)return;let n=jt,t=Jt.k;Ae.tint({part:e=>{let i=!pe.parts.get(e)?.dnp&&n.part(e);return i?Ld(t,i):null}})};async function ah(){let n=++th,t=Jt.k;if(!t)return;let e=await Zl[t](Jt.t,Jt.n,y_).catch(r=>(console.warn(r),null));if(n!=th)return;if(!e){te("#body .spin")?.replaceWith("Couldn\u2019t load. Try again.");return}cancelAnimationFrame($i);let i=document.activeElement?.dataset?.h;if(t=="emi"){yi=e;let[r,a]=_i();Jt.range&&(Jt.range[0]>=a/xi||Jt.range[1]<=r*xi)&&(Jt.range=null),jt=yi.range(...eh())}else jt=e;let s=Kt.sim(t,jt);Fd(),Ql=!0,Ws(),Ql=!1,i&&te(`.hand.${i}`)?.focus(),s&&!xe.sel&&!Kt.st.layer&&Kt.st.mode!="explode"&&Kt.home()}var w_=()=>{for(let n of Vs("#sims button"))n.setAttribute("aria-pressed",n.dataset.sim==Jt.k)},ho=()=>history.replaceState(history.state,"",Qi());function sh(n){Object.assign(Jt,n);for(let[t,e]of[["#count button","n"],["#kinds button","t"]])for(let i of Vs(t))i.setAttribute("aria-pressed",i.dataset[e]==Jt[e]);te(".sim .note").textContent=un.type.options[Jt.t].note,ah(),ho()}function Ji(n,t){if((!un||n&&!Bs[n])&&(n=null),n==Jt.k){if(t)return;n=null}if(Jt.k=n,jt=yi=null,cancelAnimationFrame($i),w_(),document.body.classList.toggle("simming",!!n),!n){th++,Kt.sim(null),Ae.tint(null),Ws(),t||ho();return}!t&&xe.view=="sch"&&Un("board"),Ws(),ah(),ho()}te("#sims")?.addEventListener("click",n=>{let t=n.target.closest("button");t&&Ji(t.dataset.sim)});function E_(n,t,e){if(!Jt.k||!jt)return null;let i=e.id=="board"?Kt.probe(...t):null;if(Jt.k=="heat"){let o=n?.part?jt.at(n.part):i&&jt.spot(...i);return o==null?null:[Math.round(o)+" \xB0C"]}let s=i&&i[0]>=0&&i[1]>=0&&i[0]<=ln.w&&i[1]<=ln.h,r=!n?.part&&!s&&e.id=="board"&&Kt.st.mode!="explode"&&!Kt.st.layer&&Kt.sight(...t),a=n?.part?s?jt.at(n.part,...i):jt.at(n.part):s?jt.spot(i[0],i[1],i[2]?2:-1):r&&jt.along(...r);return lo(a?.f),a?[Cn(a.f).join(" "),Math.round(a.v)+" dB\xB5A/m"]:null}function Un(n,t){Ad||(n="sch"),xe.view=n,document.body.dataset.view=n;for(let e of Vs("#views button"))e.setAttribute("aria-pressed",e.dataset.view==n);$n.hidden=!0,Kt.pause(n=="sch"),Ae.pause(n=="board"),n!="board"&&Nd(Ae.sheet()),t||(Cd(),history.replaceState(history.state,"",Qi()))}te("#views").onclick=n=>{let t=n.target.closest("button");t&&Un(t.dataset.view)};te("#rail").innerHTML='<button data-l="">All layers</button>'+Object.entries(Ja).filter(([n])=>ln.layers[n]).map(([n,t])=>`<button data-l="${n}">${t}</button>`).join("");var oh=()=>{for(let n of Vs("#rail button"))n.setAttribute("aria-pressed",n.dataset.l==(Kt.st.layer??""));for(let n of Vs("#modes [data-m]"))n.setAttribute("aria-pressed",n.dataset.m==Kt.st.mode);te("#spread").hidden=Kt.st.mode!="explode",te("#rail [aria-pressed=true]").scrollIntoView({block:"nearest",inline:"center"})},oo=!1,Ar=n=>{n&&Kt.st.mode=="3d"&&(oo=!0),Kt.show(n||null),!n&&oo&&(oo=!1,Kt.mode("3d")),oh(),history.replaceState(history.state,"",Qi())},uo=n=>{oo=!1,n=="3d"&&Kt.st.layer&&Kt.show(null),Kt.mode(n),oh(),history.replaceState(history.state,"",Qi())};te("#rail").onclick=n=>{let t=n.target.closest("button");t&&Ar(t.dataset.l)};te("#modes").onclick=n=>{let t=n.target.closest("button");t&&(t.dataset.m?uo(t.dataset.m):t.dataset.do=="flip"?Kt.flip():Kt.home())};te("#spread").oninput=n=>Kt.spread(+n.target.value);var T_=Object.fromEntries(Object.keys(Kt.plates).map(n=>{let t=document.createElement("button");return t.className="tag",t.textContent=Ja[n],t.onclick=()=>Ar(Kt.st.layer==n?null:n),te("#tags").append(t),[n,t]}));function A_(){let n=Kt.labels();te("#tags").hidden=!n.length;let t=-99;for(let e of n.sort((i,s)=>i.y-s.y)){let i=T_[e.l],s=e.y-t>15;i.hidden=!s,s&&(t=e.y,i.classList.toggle("dim",!e.on),i.style.transform=`translate(${Math.round(e.x+8)}px,${Math.round(e.y-9)}px)`)}}function Nd(n){let t=[];for(let e=n;e>=0;e=nn.sheets[e].up)t.unshift(e);te("#crumbs").innerHTML=t.map(e=>`<button data-s="${e}" ${e==n?'aria-current="page"':""}>${Gs(nn.sheets[e].name)}</button>`).join("<i>/</i>"),te("#crumbs").scrollLeft=1e4,te("#sheets").value=n,xe.view!="board"&&history.replaceState(history.state,"",Qi())}te("#crumbs").onclick=n=>{let t=n.target.closest("button");t&&Ae.openSheet(+t.dataset.s)};var kd=n=>nn.sheets[n].up<0?0:1+kd(nn.sheets[n].up);te("#sheets").innerHTML=nn.sheets.map((n,t)=>`<option value="${t}">${"\u2003".repeat(kd(t))}${Gs(n.name)}</option>`).join("");te("#sheets").onchange=n=>Ae.openSheet(+n.target.value);te("#zoom").onclick=n=>{let t=n.target.closest("button")?.dataset.z;t=="0"?Ae.fit():t&&Ae.zoomBy(+t)};var _n=te("#find input"),vi=te("#hits"),Er=0,Hs=[],R_=[...pe.parts.values()].map(n=>({z:{part:n.ref},a:n.ref,b:[n.kind,n.label].filter(Boolean).join("  "),k:[n.ref,n.label,n.value,n.kind,n.row?.mpn].join(" ").toLowerCase()})).concat(pe.nets.flatMap((n,t)=>t&&n.kind!="none"&&!n.name.startsWith("Net-(")?[{z:{net:t},a:n.short,b:n.pins.length+" pins",k:n.name.toLowerCase(),t:"net"}]:[]),rn.guide.map((n,t)=>({z:{guide:t},a:n.title,b:"How it works",k:n.title.toLowerCase(),t:"guide"})),nn.sheets.map((n,t)=>({sheet:t,a:n.name,b:"Sheet",k:n.name.toLowerCase(),t:"sheet"})));function Od(){let n=_n.value.trim().toLowerCase();if(Er=0,!n){vi.hidden=!0;return}let t=n.split(/\s+/);Hs=R_.map(e=>{if(!t.every(s=>e.k.includes(s)))return null;let i=e.a.toLowerCase();return[e,i==n||i.replace(/^\+/,"")==n?0:i.startsWith(n)?1+i.length/99:e.k.includes(" "+n)?3:4+(e.t=="net"?.5:0)]}).filter(Boolean).sort((e,i)=>e[1]-i[1]||e[0].a.localeCompare(i[0].a,"en",{numeric:!0})).slice(0,12).map(e=>e[0]),vi.innerHTML=Hs.length?Hs.map((e,i)=>`<button data-i="${i}" ${i?"":'class="on"'}><b>${Gs(e.a)}</b><span>${Gs(e.b)}</span></button>`).join(""):"<p>Nothing found</p>",vi.hidden=!1}var Bd=n=>{let t=Hs[n];t&&(_n.value="",vi.hidden=!0,_n.blur(),document.body.classList.remove("finding"),t.sheet!=null?(xe.view=="board"&&Un(Zi.matches?"split":"sch"),Ae.openSheet(t.sheet)):ze(t.z,"panel"))};_n.oninput=Od;_n.onfocus=Od;_n.onkeydown=n=>{n.key=="Enter"?Bd(Er):n.key=="ArrowDown"||n.key=="ArrowUp"?(n.preventDefault(),Er=(Er+(n.key=="ArrowDown"?1:-1)+Hs.length)%Math.max(1,Hs.length),[...vi.children].forEach((t,e)=>t.classList.toggle("on",e==Er))):n.key=="Escape"&&(_n.value="",vi.hidden=!0,_n.blur(),document.body.classList.remove("finding")),n.stopPropagation()};vi.onpointerdown=n=>{let t=n.target.closest("button");t&&(n.preventDefault(),Bd(+t.dataset.i))};_n.onblur=()=>{vi.hidden=!0,_n.value||document.body.classList.remove("finding")};te("#seek").onclick=()=>{document.body.classList.add("finding"),_n.focus()};addEventListener("keydown",n=>{if(n.ctrlKey||n.metaKey||n.altKey||/^(INPUT|SELECT|TEXTAREA)$/.test(n.target.tagName))return;let t=n.key;if(t=="/")n.preventDefault(),document.body.classList.add("finding"),_n.focus();else if(t=="1")Un("board");else if(t=="2")Un("split");else if(t=="3")Un("sch");else if(t=="e")uo(Kt.st.mode=="explode"?"3d":"explode");else if(t=="f")uo(Kt.st.mode=="flat"?"3d":"flat");else if(t=="h")Ji("heat");else if(t=="m")Ji("emi");else if(t=="Escape")xe.sel?ze(null):Jt.k?Ji(null):(Kt.st.layer&&Ar(null),Kt.home());else if(xe.sel?.guide!=null&&(t=="ArrowRight"||t=="ArrowLeft")){let e=xe.sel.guide+(t=="ArrowRight"?1:-1);rn.guide[e]&&ze({guide:e},"panel")}});te("#grip").onclick=()=>{document.body.classList.toggle("low")};var fo=0;function Qi(){let n=[],t=xe.sel;return(xe.view!="board"||rn.draft&&Zi.matches)&&n.push("view="+xe.view),Kt.st.layer?n.push("layer="+Kt.st.layer):Kt.st.mode!="3d"&&n.push("mode="+Kt.st.mode),xe.view!="board"&&Ae.sheet()&&n.push("sheet="+Ae.sheet()),Jt.k&&(n.push("sim="+Jt.k,"n="+Jt.n,"type="+Jt.t),Jt.k=="emi"&&Jt.range&&n.push("lo="+Math.round(Jt.range[0]),"hi="+Math.round(Jt.range[1]))),t?.part&&n.push("part="+t.part),t?.net&&n.push("net="+encodeURIComponent(pe.nets[t.net].name)),t?.guide!=null&&n.push("tour="+(t.guide+1)),t?.bom!=null&&n.push("bom="+t.bom),n.length?"#"+n.join("&"):location.pathname+location.search}function po(n){let t=location.hash.slice(1),e=decodeURIComponent(t).split("/"),i=new URLSearchParams(ln.layers[e[0]]?"layer="+e[0]:e[0]=="Schematic"?"view=sch&sheet="+(e[1]??0):t.replace(/\+/g,"%2B")),s=pe.nets.findIndex(h=>h.name&&h.name==i.get("net")),r=+i.get("tour")-1,a=i.get("bom"),o=pe.parts.has(i.get("part"))?{part:i.get("part")}:s>0?{net:s}:rn.guide[r]?{guide:r}:Qn[a]&&a!=null?{bom:+a}:null,c=i.get("layer"),l=i.get("mode");{let h=i.get("sim");if(["field","magnetic","electric"].includes(h)&&(h="emi"),un&&Bs[h]){let d=parseInt(i.get("n")),u=parseInt(i.get("band"))-1,p=parseFloat(i.get("lo"))||30,g=parseFloat(i.get("hi"))||6e3,b=m=>30*(500/30)**(m/8);d>=0&&d<=un.count.max&&(Jt.n=d),un.type.options[i.get("type")]&&(Jt.t=i.get("type")),Jt.range=u>=0&&u<8?[b(u),b(u+1)]:g>p&&(p>30||g<6e3)?[Math.max(30,p),Math.min(6e3,g)]:null,ro=h}else ro=null}n&&(Un(["split","sch"].includes(i.get("view"))?i.get("view"):i.get("view")=="board"||!rn.draft||!Zi.matches?"board":"split",!0),ln.layers[c]?Kt.show(c):(l=="explode"||l=="flat")&&Kt.mode(l),oh()),xe.sel=null,Kt.glow(null),Ae.glow(null),o?ze(o,"panel",{push:!1}):(Ws(),n||Kt.home()),n&&!o&&Ae.openSheet(nn.sheets[i.get("sheet")]?+i.get("sheet"):0,0),ro!=Jt.k?Ji(ro,!0):Jt.k&&(ah(),Ws())}var ro=null,C_=history.pushState.bind(history);history.pushState=(n,t,e)=>{fo++,C_({n:fo},t,e)};addEventListener("popstate",()=>{fo=history.state?.n??0,po(!1)});addEventListener("hashchange",()=>{history.state||po(!0)});Zi.addEventListener("change",()=>{Kt.size()});po(!0);await Kt.ready();Kt.start();te("#load").remove();document.body.classList.add("ready");setTimeout(()=>Kt.addMarks(),60);Object.assign(window,{V:{D:ln,X:nn,M:pe,SIM:un,s:xe,sim:Jt,simTo:Ji,set:sh,get R(){return jt},get src(){return yi},board:Kt,sch:Ae,select:ze,view:Un,layerTo:Ar,modeTo:uo,route:po},ready:!0});
