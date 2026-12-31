import{c as e,s as t}from"./emotion-uztvslfK.js";import{A as n,I as r,J as i,O as a,U as o,_ as s,a as c,at as l,h as u,k as d,o as f,ot as p,p as m,q as h,st as g,u as _,v}from"./three.module-CvNTLSAH.js";import{a as y,d as b,g as x,i as S,n as ee,o as C,r as w,u as T}from"./kleid3d-xnp24j0R.js";var E=/vec3 kC = kA \* mix\(mix\(0\.7, 0\.88, kS1\), 1\.0, kS2\);/;function D(e,{schatten:t=.72}={}){if(!e?.userData?.kleid||e.userData.comic)return e;e.userData.comic=!0;let n=e.onBeforeCompile,r=e.customProgramCacheKey.call(e);return e.onBeforeCompile=function(e,r){n.call(this,e,r),e.fragmentShader=e.fragmentShader.replace(E,`vec3 kC = kA * mix(${t.toFixed(3)}, 1.0, kS1);`)},e.customProgramCacheKey=()=>`${r}|comic-${t.toFixed(2)}`,e.needsUpdate=!0,e}var O=(e,t=24)=>Math.floor(e*t)/t,k=`#0e0f1c`,A=`#f7f6f2`,j=`#e2a514`,M=`#44d9ff`,N=56,P={ruhe:{braueH:0,braueW:0,auge:1,froh:0,mund:0,arme:0,frost:0,schreck:0,lehne:0},fokus:{braueH:-.05,braueW:.45,auge:.72,froh:0,mund:4,arme:0,frost:0,schreck:0,lehne:.06},freude:{braueH:.12,braueW:-.1,auge:1,froh:1,mund:1,arme:.45,frost:0,schreck:0,lehne:0},jubel:{braueH:.2,braueW:-.2,auge:1,froh:1,mund:1,arme:1,frost:0,schreck:0,lehne:0},lachen:{braueH:.06,braueW:.18,auge:1,froh:1,mund:1,arme:.2,frost:0,schreck:0,lehne:-.04},getroffen:{braueH:.16,braueW:-.5,auge:1.12,froh:0,mund:2,arme:0,frost:0,schreck:1,lehne:-.05},frieren:{braueH:.05,braueW:-.35,auge:.7,froh:0,mund:3,arme:0,frost:1,schreck:0,lehne:0},sieg:{braueH:.24,braueW:-.25,auge:1,froh:1,mund:1,arme:1,frost:0,schreck:0,lehne:0}},F=[`braueH`,`braueW`,`auge`,`froh`,`arme`,`frost`,`schreck`,`lehne`],te=class{constructor({groesse:e=256,motive:t=null}={}){this.c=document.createElement(`canvas`),this.c.width=this.c.height=e,this.g=this.c.getContext(`2d`),this.S=e,this.motive=t,this.name=`ruhe`,this.bis=1/0,this.v={...P.ruhe,bx:0,by:0},this.blickZ={x:0,y:0},this.hop=null,this.zuckAm=-9,this.blinzelAm=1.6,this.letzt=-1,this.tAlt=0}stimmung(e,t,n=1/0){P[e]&&(this.name=e,this.seit=t,this.bis=t+n,(e===`jubel`||e===`sieg`)&&this.hopp(t,e===`sieg`?1.25:1),e===`freude`&&this.hopp(t,.55),e===`getroffen`&&this.zuck(t))}blick(e,t){this.blickZ.x=Math.max(-1,Math.min(1,e)),this.blickZ.y=Math.max(-1,Math.min(1,t))}hopp(e,t=1){this.hop={t0:e,h:t}}zuck(e){this.zuckAm=e}male(e){let t=Math.min(.1,Math.max(0,e-this.tAlt));this.tAlt=e,e>this.bis&&(this.name=`ruhe`,this.bis=1/0);let n=P[this.name],r=1-Math.exp(-t*14);for(let e of F)this.v[e]+=(n[e]-this.v[e])*r;return this.v.mund=n.mund,this.v.bx+=(this.blickZ.x-this.v.bx)*(1-Math.exp(-t*10)),this.v.by+=(this.blickZ.y-this.v.by)*(1-Math.exp(-t*10)),e-this.letzt<1/30&&e>=this.letzt?!1:(this.letzt=e,this.zeichne(e),!0)}zeichne(e){let{g:t,S:n,v:r}=this;t.clearRect(0,0,n,n);let i=n*.25,a=n*.93,o=0,s=0;if(this.hop){let t=(e-this.hop.t0)/.62;if(t>=1.25)this.hop=null;else if(t<.12)s=.16*Math.sin(t/.12*Math.PI*.5)*this.hop.h;else if(t<.86){let e=(t-.12)/.74;o=Math.sin(e*Math.PI)*i*.62*this.hop.h,s=-.1*Math.sin(e*Math.PI)*this.hop.h}else s=.14*Math.sin((t-.86)/.39*Math.PI)*this.hop.h*(1-(t-.86)/.39)}let c=e-this.zuckAm,l=0;if(c>=0&&c<.55){let e=1-c/.55;l=Math.sin(c*48)*e*e*i*.16,s+=.18*e*e}let u=Math.sin(e*2.3)*.022,d=r.frost>.05?Math.sin(e*61)*i*.035*r.frost:0,f=this.name===`lachen`?Math.sin(e*9)*.05:0,p=1+u-s,m=1-u*.6+s*.9,h=r.lehne+f+(c>=0&&c<.55?Math.sin(c*30)*.06*(1-c/.55):0),g=n*.5+l+d,_=a-i*p-o,v=1-Math.min(1,o/(i*.8))*.5;if(t.fillStyle=`rgba(85,83,74,${.24*v})`,t.beginPath(),t.ellipse(n*.5+l*.4,a+i*.03,i*.92*m*v,i*.11*v,0,0,Math.PI*2),t.fill(),r.arme>.04){t.fillStyle=k;for(let n of[-1,1]){let a=Math.sin(e*13+(n>0?0:1.4))*.18*r.arme,o=-Math.PI/2+n*(.55+(1-r.arme)*1.1+a),s=g+n*i*.82*m,c=_+i*.02,l=i*(.62+.36*r.arme),u=s+Math.cos(o)*l,d=c+Math.sin(o)*l;T(t,s,c,u,d,i*.2,i*.1),t.beginPath(),t.arc(u,d,i*.12,0,Math.PI*2),t.fill()}}let b=[],x=Math.cos(h),S=Math.sin(h);for(let e=0;e<N;e++){let t=e/N*Math.PI*2,n=1+.08*Math.sin(t),r=Math.cos(t)*i*m*n*(1+.03*Math.sin(t)),s=Math.sin(t)*i*p*n;o<1&&(s=Math.min(s,a-_));let c=r,l=s-(a-_);r=c*x-l*S,s=c*S+l*x+(a-_),b.push(g+r,_+s)}let ee=()=>{t.beginPath();for(let e=0;e<N;e++){let n=2*((e+N-1)%N),r=2*e,i=2*((e+1)%N),a=2*((e+2)%N);e===0&&t.moveTo(b[r],b[r+1]),t.bezierCurveTo(b[r]+(b[i]-b[n])/6,b[r+1]+(b[i+1]-b[n+1])/6,b[i]-(b[a]-b[r])/6,b[i+1]-(b[a+1]-b[r+1])/6,b[i],b[i+1])}t.closePath()},C=t.createRadialGradient(g-i*.38,_-i*.5,i*.1,g,_,i*1.25);if(C.addColorStop(0,`#30324a`),C.addColorStop(.55,`#15172a`),C.addColorStop(1,k),ee(),t.fillStyle=C,t.fill(),r.frost>.03){t.save(),ee(),t.clip(),t.globalAlpha=.55*r.frost,t.fillStyle=M,t.beginPath(),t.ellipse(g,_-i*.95,i*1.2,i*.55,0,0,Math.PI*2),t.fill(),t.globalAlpha=.8*r.frost,t.strokeStyle=A,t.lineWidth=i*.05,t.lineCap=`round`;for(let e=-2;e<=2;e++)t.beginPath(),t.moveTo(g+e*i*.3,_-i*.55),t.lineTo(g+e*i*.3+i*.04,_-i*.38-(e%2?0:i*.1)),t.stroke();t.restore()}t.save(),t.strokeStyle=`rgba(247,246,242,0.32)`,t.lineWidth=i*.07,t.lineCap=`round`,t.beginPath(),t.ellipse(g,_,i*m*.8,i*p*.8,h,Math.PI*1.08,Math.PI*1.36),t.stroke(),t.restore();let w=g+Math.sin(h)*i*.3,E=_+i*.02;this.augen(t,w,E,i,e),this.mund(t,w+i*.06,E+i*.33,i,e);let D=o>0?Math.min(i*.12,o*.18):0;this.brauen(t,w,_-i*p*1.06-i*.12-r.braueH*i+D,i),r.mund===2&&r.schreck>.3&&this.schweiss(t,g+i*1.02,_-i*.62,i*.2),(this.name===`jubel`||this.name===`sieg`)&&this.emanata(t,g,_-i*p-i*.36,i,e),this.name===`sieg`&&this.sterne(t,g,_-i*.2,i,e),r.frost>.4&&this.motive?.eiskristall&&(t.save(),t.globalAlpha=r.frost,y(t,this.motive.eiskristall,{x:g+i*1.15,y:_-i*.95,groesse:i*.62,linie:i*.07,farbe:`cyan`}),t.restore())}augen(e,t,n,r,i){let{v:a}=this,o=1,s=i-this.blinzelAm;s>0&&s<.16&&(o=Math.abs(s/.08-1)),s>.16&&(this.blinzelAm=i+2.6+(Math.sin(i*12.9898)*43758.5453%1+1)%1*2.2);let c=r*.4,l=r*.58*Math.max(.06,a.auge*o)*(1+a.schreck*.1);for(let i of[-1,1]){let o=t+i*r*.34,s=n-r*.08;if(e.save(),e.translate(o,s),e.rotate(i*4*Math.PI/180),a.froh>.5){e.strokeStyle=A,e.lineWidth=r*.12,e.lineCap=`round`,e.beginPath(),e.moveTo(-c*.48,l*.1),e.quadraticCurveTo(0,-l*.62,c*.48,l*.1),e.stroke(),e.restore();continue}let u=()=>{e.beginPath();for(let t=0;t<=40;t++){let n=t/40*Math.PI*2,r=Math.cos(n),i=Math.sin(n),a=c/2*Math.sign(r)*Math.abs(r)**(2/2.6),o=l/2*Math.sign(i)*Math.abs(i)**(2/2.6);t?e.lineTo(a,o):e.moveTo(a,o)}e.closePath()};if(u(),e.fillStyle=A,e.fill(),l>r*.08){e.save(),u(),e.clip();let t=c*.37*(1-a.schreck*.42),n=-i*c*.1+a.bx*c*.2,r=l*.12+a.by*l*.16;e.fillStyle=k,e.beginPath(),e.arc(n,r,t,0,Math.PI*2),e.fill(),e.fillStyle=A,e.beginPath(),e.arc(n-t*.36,r-t*.4,t*.27,0,Math.PI*2),e.fill(),e.beginPath(),e.arc(n+t*.3,r+t*.28,t*.12,0,Math.PI*2),e.fill(),e.restore()}e.restore()}}mund(e,t,n,r,i){let{v:a}=this;if(e.save(),e.strokeStyle=A,e.fillStyle=A,e.lineCap=`round`,e.lineJoin=`round`,e.lineWidth=r*.065,a.mund===1){let a=r*(.2+.03*Math.sin(i*9));e.beginPath(),e.moveTo(t-a,n-r*.03),e.quadraticCurveTo(t,n+r*.32,t+a,n-r*.03),e.closePath(),e.fill(),e.fillStyle=`rgba(14,15,28,0.55)`,e.beginPath(),e.ellipse(t,n+r*.1,a*.45,r*.06,0,0,Math.PI*2),e.fill()}else if(a.mund===2)e.beginPath(),e.ellipse(t,n+r*.03,r*.085,r*.11,0,0,Math.PI*2),e.fill(),e.fillStyle=`rgba(14,15,28,0.5)`,e.beginPath(),e.ellipse(t,n+r*.06,r*.045,r*.055,0,0,Math.PI*2),e.fill();else if(a.mund===3){e.beginPath();for(let a=0;a<=5;a++){let o=t-r*.16+a/5*r*.32,s=n+(a%2?r*.05:-r*.02)+Math.sin(i*50+a)*r*.01;a?e.lineTo(o,s):e.moveTo(o,s)}e.stroke()}else a.mund===4?(e.beginPath(),e.moveTo(t-r*.12,n+r*.02),e.lineTo(t+r*.1,n-r*.01),e.stroke()):(e.beginPath(),e.moveTo(t-r*.14,n-r*.01),e.quadraticCurveTo(t-r*.01,n+r*.09,t+r*.12,n-r*.01),e.lineTo(t+r*.16,n-r*.06),e.stroke());e.restore()}brauen(e,t,n,r){let{v:i}=this;e.fillStyle=k;for(let a of[-1,1]){let o=t+a*r*.13,s=t+a*r*.5,c=n+i.braueW*r*.16,l=n-i.braueW*r*.07-r*.02,u=r*.13;e.beginPath(),e.moveTo(o,c-u*.5),e.quadraticCurveTo((o+s)/2,(c+l)/2-r*.09,s,l),e.quadraticCurveTo((o+s)/2,(c+l)/2+r*.02,o,c+u*.5),e.quadraticCurveTo(o-a*u*.35,c,o,c-u*.5),e.fill()}}schweiss(e,t,n,r){e.save(),e.fillStyle=`rgba(68,217,255,0.7)`,e.strokeStyle=k,e.lineWidth=r*.16,e.beginPath(),e.moveTo(t,n-r*1.2),e.quadraticCurveTo(t+r*.9,n+r*.1,t,n+r*.6),e.quadraticCurveTo(t-r*.9,n+r*.1,t,n-r*1.2),e.fill(),e.stroke(),e.restore()}emanata(e,t,n,r,i){e.fillStyle=k;let a=.85+.15*Math.sin(i*10);for(let i of[-.62,0,.62]){let o=r*.2,s=r*(.48+.08*a),c=i-Math.PI/2;T(e,t+Math.cos(c)*o,n+Math.sin(c)*o,t+Math.cos(c)*s,n+Math.sin(c)*s,r*.08,r*.03)}}sterne(e,t,n,r,i){for(let a=0;a<3;a++){let o=i*1.6+a*Math.PI*2/3,s=t+Math.cos(o)*r*1.55,c=n+Math.sin(o)*r*.75-r*.35,l=r*(.2+.05*Math.sin(i*7+a));e.save(),e.translate(s,c),e.rotate(i*2+a),e.beginPath();for(let t=0;t<=64;t++){let n=t/64*Math.PI*2,r=Math.cos(n),i=Math.sin(n),a=(Math.abs(r)**.6+Math.abs(i)**.6)**(-1/.6);t?e.lineTo(r*a*l,i*a*l):e.moveTo(r*a*l,i*a*l)}e.closePath(),e.fillStyle=j,e.fill(),e.restore()}}},ne=`#f7f6f2`;function re(e,t){let n=document.createElement(`canvas`);return n.width=Math.round(e),n.height=Math.round(t),n}function ie(e){let t=new c(e);return t.colorSpace=o,t.anisotropy=4,t}function ae(e,t){let n=e=>e.map(([e,n])=>[e,n*t]);return{...e,h:e.h*t,kontur:(e.kontur??[]).map(e=>({...e,pts:n(e.pts)})),detail:(e.detail??[]).map(e=>({...e,pts:n(e.pts)})),farbe:(e.farbe??[]).map(n),schatten:[]}}function I(e,t){return{x:0,v:0,schritt(n){let r=n;for(;r>1e-5;){let n=Math.min(r,1/120);this.v+=(-e*this.x-t*this.v)*n,this.x+=this.v*n,r-=n}},ruhe(){this.x=this.v=0}}}function oe(e,{lokal:t,UPX:o,U:s,mitte:c,breite:f}){let p={geos:[],mats:[],tex:[]},g=new u;g.position.copy(t(c[0],c[1],.004)),e.add(g);let _=f*1.34,v=f*.96,x=re(_*2,v*2),T=re(_*2,v*2),E=ie(x),O=ie(T);p.tex.push(E,O);let k=new r(_*o,v*o),A=new d({map:E,transparent:!0,depthWrite:!1,toneMapped:!1,opacity:0});p.geos.push(k),p.mats.push(A);let j=new a(k,A);j.renderOrder=4,g.add(j);let M=.055,N=new u;N.position.z=M,g.add(N);let P=D(b(new n({color:ne,roughness:1,metalness:0}),s,{glanz:.35,schraffur:.22,korn:1}),{schatten:.8}),F=D(b(new n({color:3421999,roughness:1,metalness:0}),s,{schraffur:0,korn:.8}),{schatten:.62}),te=new h({uniforms:{uTinte:s.tinte,uPx:{value:3},uRes:{value:new l(1,1)},uTiefe:{value:.004},uAlpha:{value:1}},vertexShader:w,fragmentShader:ee,side:1});p.mats.push(P,F,te);let oe=null,L=null;function R(e){L=e;let t=ae(e.treffer,.72),n=e.versus;for(let[e,r]of[[x,!1],[T,!0]]){let i=e.getContext(`2d`);i.setTransform(2,0,0,2,0,0),i.clearRect(0,0,_,v);let a=_*.97/t.w,o=_/2-t.w*a/2,s=v/2-t.h*a/2;i.save(),i.fillStyle=r?ne:oe??S.erdbeere,i.globalAlpha=r?1:oe?.8:.5;for(let e of t.farbe)i.beginPath(),e.forEach(([e,t],n)=>n?i.lineTo(o+e*a,s+t*a):i.moveTo(o+e*a,s+t*a)),i.closePath(),i.fill();i.restore(),y(i,t,{x:_/2,y:v/2,groesse:_*.97,linie:5,farbe:r||oe?!1:`erdbeere`}),n&&y(i,{...n,kontur:[],farbe:[]},{x:_/2,y:v/2,groesse:f,linie:5.2,farbe:!1})}E.needsUpdate=O.needsUpdate=!0,A.opacity=1}function se(e){let t=f/e.w*o,n=new m(e.buchstaben.map(n=>{let r=n.slice(),a=r[0],o=r[r.length-1];return Math.hypot(a[0]-o[0],a[1]-o[1])<.01&&r.pop(),new i(r.map(([n,r])=>new l((n-e.w/2)*t,-(r-e.h/2)*t)))}),{depth:.07,bevelEnabled:!1,curveSegments:1,steps:1}),r=C([n]);p.geos.push(n,r);let s=new a(n,[P,F]);s.renderOrder=8;let c=new a(r,te);c.renderOrder=7,N.add(c,s)}let z=!1;function B(e){if(z||!e?.versus||!e?.treffer)return;let t=typeof e.versus==`function`?e.versus():e.versus;R({versus:t,treffer:typeof e.treffer==`function`?e.treffer():e.treffer}),se(t),z=!0}let V=I(210,12),H=I(330,13),U=I(170,10),W=I(150,11),G=-1,K=e=>{let t=e%1.45;return Math.exp(-(((t-.06)/.05)**2))+.55*Math.exp(-(((t-.27)/.055)**2))};function q(e,t,{ruhig:n=!1}={}){if(!z)return;t>.1||n?(V.ruhe(),H.ruhe(),U.ruhe(),W.ruhe()):(V.schritt(t),H.schritt(t),U.schritt(t),W.schritt(t));let r=n?0:K(e),i=1+.05*r+V.x,a=H.x;N.scale.set(i*(1+a),i*(1-.6*a),i*(1+.4*V.x)),N.rotation.set(0,(n?0:Math.sin(e*.8)*.06)+Math.max(-.1,Math.min(.1,U.x*.25)),U.x),N.position.z=M+Math.max(0,W.x);let o=1+.08*r+V.x*1.25;j.scale.set(o*(1+a*.5),o*(1-a*.3),1),j.rotation.z=(n?0:Math.sin(e*.7)*.035)+U.x*.7;let s=e<G;A.map===O!==s&&(A.map=s?O:E,A.needsUpdate=!0)}function J(e,t,n){V.v+=3.4*e,H.v+=6.5*e,U.v+=4.2*t*e,W.v+=.7*e,e>=.6&&(G=n+.075)}return{setze:B,update:q,stoss:J,haut(e){oe=e?.vs??null,L&&R(L)},gruppe:g,ausholen(){H.v-=4.5,V.v-=1.2},stelle({w:e,h:t,pr:n}){te.uniforms.uRes.value.set(e*n,t*n),te.uniforms.uPx.value=(e<520?2.4:2.8)*n},get fertig(){return z},dispose(){p.geos.forEach(e=>e.dispose()),p.mats.forEach(e=>e.dispose()),p.tex.forEach(e=>e.dispose())}}}var L={x:23,y:304,z:43,n:8},R={x:30,y:92,z:12,n:8},se={x:258,y:142,breite:186},z={pos:[[75,742],[195,742],[315,742]],z:21},B={x:108,y:274,w:228,h:18},V=x.screenW/390,H=[`#e2a514`,`#7c5cbf`,`#2fc4ee`,`#e24a62`],U=`#9a978c`,W={schuss:8150207,schussGegner:3816758,einschlagGegner:10131340,sieg:8150207,fleck:`#191d16`,spritzer:null,tinteAnteil:.5,kruemel:null,stein:10131340},G=`#191d16`,K=`#55534a`,q=`#f7f6f2`;function J(e,t,n=0,r=new p){return r.set((e/390-.5)*x.screenW,(.5-t/845)*x.screenH,x.screenZ+n)}var ce=(e,t,n)=>[e.x+(t+.5)*e.z,e.y+(n+.5)*e.z];function le(e,t){let n=document.createElement(`canvas`);return n.width=e,n.height=t,n}function ue(e){let t=new c(e);return t.colorSpace=o,t.anisotropy=4,t}function de(e){let t=e>>>0||1;return()=>(t=t*1664525+1013904223>>>0)/4294967296}function Y(e,t,n,r,i,{alpha:a=.32,breite:o=1,R:s=Math.random}={}){e.save(),e.strokeStyle=K,e.lineCap=`round`;for(let c=0;c<2;c++){e.globalAlpha=a*(c?.55:1),e.lineWidth=o*(c?.8:1);let l=(t+r)/2+(s()-.5)*1.6,u=(n+i)/2+(s()-.5)*1.6;e.beginPath(),e.moveTo(t+(s()-.5)*1.2,n+(s()-.5)*1.2),e.quadraticCurveTo(l,u,r+(s()-.5)*1.2,i+(s()-.5)*1.2),e.stroke()}e.restore()}function X(e,t,n,r=G){e.save(),e.strokeStyle=r,e.lineCap=`round`,e.lineJoin=`round`;let i=0,a=[0];for(let e=1;e<t.length;e++)a.push(i+=Math.hypot(t[e][0]-t[e-1][0],t[e][1]-t[e-1][1]));for(let r=1;r<t.length;r++){let o=a[r]/(i||1);e.lineWidth=n*Math.min(1,.35+.65*Math.min(1,o/.08),.35+.65*Math.min(1,(1-o)/.08)),e.beginPath(),e.moveTo(t[r-1][0],t[r-1][1]),e.lineTo(t[r][0],t[r][1]),e.stroke()}e.restore()}function fe(e,t,n,r,i,a,o,s){let c=[],l=(e,t,n)=>{for(let r=0;r<=6;r++){let i=n+r/6*(Math.PI/2);c.push([e+Math.cos(i)*a,t+Math.sin(i)*a])}};l(t+a,n+a,Math.PI),l(t+r-a,n+a,-Math.PI/2),l(t+r-a,n+i-a,0),l(t+a,n+i-a,Math.PI/2),c.push([t,n+a+6]);let u=[];for(let e=0;e<c.length-1;e++){let[t,n]=c[e],[r,i]=c[e+1],a=Math.max(1,Math.round(Math.hypot(r-t,i-n)/10));for(let e=0;e<a;e++)u.push([t+(r-t)*e/a+(s()-.5)*.7,n+(i-n)*e/a+(s()-.5)*.7])}u.push(c[c.length-1]),X(e,u,o)}function pe(n,r,i,a,o,{farbe:s=K,seed:c=7,breite:l=.085,mitte:u=!1}={}){u&&(i-=t(r,o,`hand`)/2),n.save(),n.strokeStyle=s,n.fillStyle=s,n.lineCap=`round`,n.lineJoin=`round`,n.lineWidth=o*l;for(let t of e(r,i,a,o,{schrift:`hand`,seed:c,neigung:.08})){if(t.pts.length<2){t.pts[0]&&(n.beginPath(),n.arc(t.pts[0][0],t.pts[0][1],o*l*.6,0,Math.PI*2),n.fill());continue}n.beginPath(),t.pts.forEach(([e,t],r)=>r?n.lineTo(e,t):n.moveTo(e,t)),n.stroke()}n.restore()}function me(e,t,n,r,i,{farbe:a=G,gewicht:o=820,ausrichtung:s=`left`,breite:c=`condensed`}={}){e.save(),e.fillStyle=a,e.textAlign=s,e.textBaseline=`alphabetic`,e.font=`${o} ${i}px "TikTok Sans", system-ui, sans-serif`;try{e.fontStretch=c}catch{}e.fillText(t,n,r);let l=e.measureText(t).width;return e.restore(),l}function he(e,t,n,r,i,a,o,s=.5){e.save(),e.fillStyle=a;for(let a=0;a<4;a++){e.globalAlpha=s*(a===0?.35:.16),e.beginPath();for(let s=0;s<=18;s++){let c=s/18*Math.PI*2,l=r/2+(o()-.5)*r*.08,u=i/2+(o()-.5)*i*.14,d=t+r/2+Math.cos(c)*l+(a-1.5)*1.5,f=n+i/2+Math.sin(c)*u+(a-1.5)*.8;s?e.lineTo(d,f):e.moveTo(d,f)}e.closePath(),e.fill()}e.restore()}function ge(e,t,n){let r=typeof t==`function`?t():t;if(!r)return;if(typeof n.farbe!=`string`||!n.farbe.startsWith(`#`))return y(e,r,n);let i=n.groesse/r.w,a=n.x-r.w*i/2,o=n.y-r.h*i/2;e.save(),e.globalAlpha=n.deckung??.78,e.fillStyle=n.farbe;for(let t of r.farbe??[])t.length<3||(e.beginPath(),t.forEach(([t,r],s)=>s?e.lineTo(a+t*i+n.groesse*.028,o+r*i+n.groesse*.02):e.moveTo(a+t*i+n.groesse*.028,o+r*i+n.groesse*.02)),e.closePath(),e.fill());e.restore(),y(e,r,{...n,farbe:!1})}function _e(e,t,n,r,i=q){let a=le(128,128),o=a.getContext(`2d`),s=o.createImageData(128,128);for(let e=0;e<16384;e++){let t=236+(r()-.5)*22;s.data[e*4]=t+11,s.data[e*4+1]=t+10,s.data[e*4+2]=t+6,s.data[e*4+3]=255}o.putImageData(s,0,0),e.save(),e.fillStyle=i,e.fillRect(0,0,t,n),e.globalAlpha=.35,e.fillStyle=e.createPattern(a,`repeat`),e.fillRect(0,0,t,n),e.restore()}var Z=`
float h12(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float rausch(vec2 p){ vec2 i = floor(p), f = fract(p); vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(h12(i), h12(i + vec2(1.0, 0.0)), u.x), mix(h12(i + vec2(0.0, 1.0)), h12(i + vec2(1.0, 1.0)), u.x), u.y); }
float sdBox(vec2 p, vec2 b, float r){ vec2 q = abs(p) - b + r; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }
`,ve=`
attribute vec4 aLage;  // x, y (Telefon-Einheiten), Größe, Drehung
attribute vec4 aFarbe; // rgb, Art (0 Farbe, 1 Stein, 2 Vorschau, 3 aus)
attribute vec4 aZust;  // auflösen, eis, glut, blitz
attribute vec4 aExtra; // Saat, Deckkraft, Quetschen x, y
uniform float uZ;
varying vec2 vP;
varying vec4 vFarbe;
varying vec4 vZust;
varying vec2 vExtra;
void main() {
  vFarbe = aFarbe;
  vZust = aZust;
  vExtra = aExtra.xy;
  float c = cos(aLage.w), s = sin(aLage.w);
  vec2 q = mat2(c, s, -s, c) * (position.xy * aExtra.zw) * aLage.z * 1.3;
  vP = position.xy * 2.6;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(aLage.xy + q, uZ, 1.0);
}`,ye=`
uniform vec3 uTinte;
uniform vec3 uPapier;
uniform vec3 uStein;
uniform vec3 uGold;
uniform float uT;
uniform float uMuster; // 0 CI (ohne Muster), 1 Markenhaut: Muster je Farbe
uniform vec3 uM1; // Musterfarben der Haut (hell, dunkel, Akzent)
uniform vec3 uM2;
uniform vec3 uM3;
uniform vec4 uArt; // Muster je Farbindex (03.12.): 0 Kerne, 1 Creme-Tropfen, 2 Boden und Soße, 3 Krumen, 4 Perlen,
                   // 5 Scheibe, 6 Blatt, 7 Flocken, 8 Beere mit Reif; Standard (0, 1, 2, 3) wie nüssje
varying vec2 vP;
varying vec4 vFarbe;
varying vec4 vZust;
varying vec2 vExtra;
${Z}
/** runde Krumen auf einem verwackelten Raster: a = Deckung (Anteil an belegten Zellen) */
vec4 krumen(vec2 q, float s, float anteil) {
  vec2 i = floor(q);
  vec2 f = fract(q) - 0.5;
  vec2 jit = vec2(h12(i + s), h12(i + s + 7.1)) - 0.5;
  float r = 0.1 + 0.12 * h12(i * 1.3 + s);
  float an = step(1.0 - anteil, h12(i + s * 1.9 + 3.3));
  float d = length(f - jit * 0.4);
  return vec4(0.0, 0.0, 0.0, an * (1.0 - smoothstep(r - 0.03, r + 0.03, d)));
}
/** Muster der Markenhaut je Farbindex (Kachelraum etwa −0,86 … 0,86): Rückgabe rgb + Deckung */
vec4 muster(vec2 p, float idx, float seed, bool stein) {
  if (stein) {
    // Brocken mit Zuckerkruste: runde helle und farbige Krumen
    vec4 k = krumen(p * 2.4, seed * 5.0, 0.6);
    vec4 k2 = krumen(p * 3.1 + 1.7, seed * 2.0, 0.4);
    return vec4(mix(uM1, uM3, step(0.5, k2.a)), max(k.a, k2.a) * 0.9);
  }
  float art = idx < 0.5 ? uArt.x : idx < 1.5 ? uArt.y : idx < 2.5 ? uArt.z : uArt.w;
  if (art > 3.5) {
    float r = length(p);
    if (art < 4.5) {
      // Perlen (Bläschen): Ringe auf einem verwackelten Raster, je ein Glanzpunkt
      vec2 q = p * 2.5;
      vec2 i = floor(q);
      vec2 f = fract(q) - 0.5 - (vec2(h12(i + seed), h12(i + seed + 4.3)) - 0.5) * 0.35;
      float rr = 0.12 + 0.13 * h12(i * 1.7 + seed);
      float an = step(0.4, h12(i + seed * 2.3 + 1.1));
      float ring = 1.0 - smoothstep(0.025, 0.055, abs(length(f) - rr));
      float glanz = 1.0 - smoothstep(0.02, 0.05, length(f + vec2(rr * 0.45, -rr * 0.45)));
      return vec4(uM1, max(ring, glanz) * an * 0.9);
    }
    if (art < 5.5) {
      // Scheibe (Zitrone): Segmente vom Kern aus, heller Schalenring
      float a = atan(p.y, p.x) / 6.2832 * 8.0 + seed;
      float grenze = smoothstep(0.82, 0.95, abs(fract(a) - 0.5) * 2.0) * step(0.1, r) * (1.0 - smoothstep(0.56, 0.62, r));
      float schale = 1.0 - smoothstep(0.03, 0.06, abs(r - 0.68));
      return vec4(uM1, max(grenze, schale) * 0.88);
    }
    if (art < 6.5) {
      // Blatt (Minze): Mittelrippe schräg, Seitenadern
      float mitte = abs(p.y + p.x * 0.55 - 0.05 * sin(p.x * 5.0 + seed * 4.0));
      vec2 q = vec2(p.x - p.y * 0.4, p.y + p.x * 0.55);
      float seite = abs(fract(q.x * 2.4 + seed) - 0.5);
      float ader = (1.0 - smoothstep(0.035, 0.07, mitte)) + (1.0 - smoothstep(0.04, 0.08, seite)) * (1.0 - smoothstep(0.35, 0.6, mitte)) * 0.75;
      return vec4(uM2, min(1.0, ader) * 0.8);
    }
    if (art < 7.5) {
      // Flocken (Hafer): längliche Flocken, verstreut
      vec4 k = krumen(p * vec2(2.0, 3.2), seed * 3.0, 0.6);
      vec4 k2 = krumen(p * vec2(2.6, 1.9) + 0.9, seed * 1.7, 0.4);
      return vec4(mix(uM2, uM1, step(0.5, k2.a)), max(k.a, k2.a) * 0.8);
    }
    // Beere: Reif oben links, Krönchen unten rechts
    float reif = 1.0 - smoothstep(0.15, 0.62, length(p - vec2(-0.28, 0.3)));
    vec2 kq = p - vec2(0.24, -0.24);
    float kw = atan(kq.y, kq.x) * 5.0 / 6.2832;
    float krone = 1.0 - smoothstep(0.1 + 0.05 * abs(fract(kw) - 0.5), 0.14 + 0.05 * abs(fract(kw) - 0.5), length(kq));
    return vec4(mix(uM1, uM2, krone), max(reif * 0.5, krone * 0.9));
  }
  if (idx < 0.5) {
    // Erdbeere: Kerne in Reihen, versetzt, leicht gekippt
    vec2 q = p * vec2(2.6, 2.9);
    q.x += 0.5 * step(1.0, mod(floor(q.y), 2.0));
    vec2 f = fract(q) - 0.5;
    float kern = 1.0 - smoothstep(0.08, 0.13, length(f * vec2(1.6, 1.0)));
    return vec4(uM1, kern * 0.9);
  }
  if (idx < 1.5) {
    // Creme läuft von oben herab (Tropfen)
    float kante = 0.28 + 0.16 * sin(p.x * 6.5 + seed * 6.0) + 0.1 * sin(p.x * 13.0 + seed * 2.0);
    float c = smoothstep(-0.03, 0.03, p.y - kante);
    return vec4(uM1, c * 0.92);
  }
  if (idx < 2.5) {
    // Cheesecake: Keksboden unten mit Krümeln, oben ein Faden Erdbeersoße
    float boden = 1.0 - smoothstep(-0.03, 0.03, p.y + 0.36 + 0.05 * sin(p.x * 9.0 + seed * 4.0));
    float kr = krumen(p * 4.0, seed, 0.5).a * boden;
    float sosse = 1.0 - smoothstep(0.04, 0.08, abs(p.y - 0.5 - 0.07 * sin(p.x * 7.0 + seed * 5.0)));
    vec3 c = mix(uM2, uM2 * 0.72, kr);
    c = mix(c, uM3, sosse * (1.0 - boden));
    return vec4(c, max(boden, sosse * 0.85));
  }
  // Erdnuss: Zuckerkruste, runde helle Krumen
  vec4 k = krumen(p * 2.8, seed * 3.0, 0.55);
  return vec4(uM1, k.a * 0.85);
}
void main() {
  float art = vFarbe.w;
  float idx = art < 0.45 ? floor(art * 10.0 + 0.5) : (art > 1.95 && art < 2.45 ? floor((art - 2.0) * 10.0 + 0.5) : 0.0);
  if (art > 2.5 || vExtra.y < 0.004) discard;
  vec2 p = vP;
  float seed = vExtra.x;
  float aufl = vZust.x, eis = vZust.y, glut = vZust.z, blitz = vZust.w;
  bool stein = art > 0.5 && art < 1.5;
  bool vorschau = art > 1.5;
  // Kontur: abgerundetes Quadrat, gezeichnet (leicht gewellt, Steine kantiger)
  float wob = (rausch(p * 2.1 + seed * 13.1) - 0.5) * (stein ? 0.16 : 0.07) + (rausch(p * 6.0 + seed * 3.7) - 0.5) * 0.025;
  float d = sdBox(p, vec2(0.86), stein ? 0.1 : 0.22) + wob;
  float fw = max(fwidth(d), 1e-4);
  float innen = 1.0 - smoothstep(-fw, fw, d);
  float breite = (stein ? 0.16 : 0.14) * (0.8 + 0.4 * rausch(vec2(atan(p.y, p.x) * 1.4, seed * 7.0)));
  float linie = 1.0 - smoothstep(breite * 0.5 - fw, breite * 0.5 + fw, abs(d));
  vec3 col = vFarbe.rgb;
  vec3 c;
  float a;
  if (vorschau) {
    // Vorschau: gestrichelte Bleistiftkontur, ein Hauch der Farbe
    float w = atan(p.y, p.x);
    float strich = step(0.42, fract(w * 3.2 + seed));
    c = mix(uPapier, col, 0.5);
    a = innen * 0.22 + linie * strich * 0.7;
    c = mix(c, uTinte * 1.6, linie * strich);
    gl_FragColor = vec4(c, a * vExtra.y);
    #include <colorspace_fragment>
    return;
  }
  // Aquarell, leicht versetzt zur Kontur; Pigment sammelt sich am Rand
  vec2 pf = p - vec2(0.07, -0.06);
  float dF = sdBox(pf, vec2(0.8), 0.28) + (rausch(pf * 2.6 + seed * 5.3) - 0.5) * 0.14;
  float fuell = 1.0 - smoothstep(-fw, fw, dF);
  float pig = rausch(p * 1.5 + seed * 9.1);
  vec3 grund = stein ? uStein : col;
  vec3 wc = mix(uPapier, grund, (stein ? 0.62 : 0.74) + 0.2 * pig);
  wc = mix(wc, grund * 0.7, smoothstep(-0.24, 0.0, dF) * 0.55);
  wc *= 1.0 - 0.07 * rausch(p * 7.0 + seed);
  // Grafit-Schraffur rechts unten (ein Licht von links oben); Steine kreuzschraffiert
  float schatt = smoothstep(0.1, 1.0, (p.x - p.y) * 0.55 + 0.05);
  float l1 = abs(fract((p.x + p.y) * 4.2 + seed) - 0.5);
  float l2 = abs(fract((p.x - p.y) * 4.6 + seed * 2.0) - 0.5);
  float hatch = (1.0 - smoothstep(0.07, 0.15, l1)) * schatt;
  if (stein) hatch = max(hatch, (1.0 - smoothstep(0.07, 0.15, l2)) * (0.35 + schatt * 0.6));
  c = mix(uPapier, wc, fuell);
  if (uMuster > 0.5) {
    vec4 m = muster(p, idx, seed, stein);
    c = mix(c, m.rgb, m.a * fuell);
  }
  c = mix(c, uTinte, hatch * (stein ? 0.4 : 0.2) * innen);
  // Glanz: kurzer Papierstrich oben links (Gelstift)
  vec2 g = p - vec2(-0.5, 0.52);
  float glanz = (1.0 - smoothstep(0.05, 0.09, abs(g.y + g.x * 0.18))) * (1.0 - smoothstep(0.0, 0.08, abs(g.x) - 0.2));
  if (!stein) c = mix(c, uPapier * 1.04, glanz * 0.85 * fuell);
  // Riss im Stein
  if (stein) {
    float riss = abs(p.y - 0.35 * sin(p.x * 3.0 + seed * 6.0) - 0.1) ;
    c = mix(c, uTinte, (1.0 - smoothstep(0.03, 0.06, riss)) * step(abs(p.x + 0.1), 0.45) * 0.8);
  }
  c = mix(c, uTinte, linie);
  a = max(max(innen, fuell * 0.95), linie);
  // Eis: Frost breitet sich aus, Kristalllinien in Weiß, Kontur wird eisblau
  if (eis > 0.001) {
    float front = rausch(p * 1.7 + seed * 2.0);
    float bed = smoothstep(front - 0.18, front + 0.18, eis * 1.35 - 0.18);
    vec3 eisF = mix(vec3(0.84, 0.95, 1.0), vec3(0.18, 0.72, 0.93), 0.25 + 0.3 * rausch(p * 3.0 + 4.0));
    c = mix(c, eisF, bed * 0.8 * innen);
    // Kristall: ein Riss schräg durch die Kachel, zwei Äste, Glanz oben, Funkeln
    float k1 = abs(p.x - p.y * 0.55 - 0.12);
    float k2 = abs(p.y + p.x * 0.9 - 0.32) + step(p.x, 0.12) * 9.0 + step(0.62, p.x) * 9.0;
    float k3 = abs(p.y - 0.1 + p.x * 0.35) + step(-0.05, p.x) * 9.0 + step(p.x, -0.6) * 9.0;
    float kris = (1.0 - smoothstep(0.03, 0.06, min(min(k1, k2), k3))) * innen;
    c = mix(c, vec3(1.0), kris * bed * 0.85);
    c = mix(c, vec3(1.0), smoothstep(0.35, 0.8, p.y - p.x * 0.3) * innen * bed * 0.45);
    float funkel = step(0.93, h12(floor(p * 6.0) + seed * 3.0)) * innen;
    c = mix(c, vec3(1.0), funkel * bed * 0.7);
    c = mix(c, vec3(0.08, 0.36, 0.5), linie * bed * 0.75);
    float frost = step(0.86, h12(floor(p * 9.0) + seed)) * smoothstep(0.0, 0.25, d) * (1.0 - smoothstep(0.25, 0.5, d));
    a = max(a, frost * bed * 0.8);
    c = mix(c, vec3(0.9, 0.98, 1.0), frost * bed * (1.0 - innen));
  }
  // Glut: Goldsaum (diese Reihe löst sich gleich), pulsiert
  if (glut > 0.001) {
    float ring = 1.0 - smoothstep(0.04, 0.11, abs(d - 0.16));
    float puls = 0.65 + 0.35 * sin(uT * 12.0);
    c = mix(c, uGold, ring * glut * puls * (1.0 - innen));
    a = max(a, ring * glut * puls);
    c = mix(c, mix(c, uGold, 0.35), glut * innen * puls);
  }
  // Auflösen als Comic (G2): zwei klare Haltebilder mit hartem Schnitt statt weicher Tintenfront.
  //   1  Papier-Blitz: die Kachel wird weiß, die Kontur doppelt so dick (der Treffer-Stopp hält dieses Bild)
  //   2  Tintensilhouette: die Kachel ist ein Tintenabdruck mit Rissen in Papierweiß (der Würfel springt gerade heraus)
  //   3  weg
  if (aufl > 0.0) {
    float dick = 1.0 - smoothstep(breite * 1.05 - fw, breite * 1.05 + fw, abs(d));
    if (aufl < 0.2) {
      c = mix(uPapier * 1.05, uTinte, dick);
      a = max(innen, dick);
    } else if (aufl < 0.56) {
      float r = length(p);
      float w = atan(p.y, p.x) / 6.2832 * 4.0 + seed * 3.0 + (rausch(vec2(r * 5.0, seed * 11.0)) - 0.5) * 0.4;
      float riss = (1.0 - smoothstep(0.03, 0.055, abs(fract(w + 0.5) - 0.5) * r * 1.3)) * step(0.2, r) * innen;
      c = mix(uTinte, uPapier * 1.04, riss);
      a = max(innen, dick);
    } else {
      a = 0.0;
    }
  }
  c = mix(c, uPapier * 1.05, step(0.35, blitz));
  c *= 1.0 + (h12(gl_FragCoord.xy) - 0.5) * 0.035;
  gl_FragColor = vec4(c, a * vExtra.y);
  #include <colorspace_fragment>
}`,be=`
attribute vec4 aLage;  // x, y, Größe, Drehung
attribute vec4 aFarbe; // rgb, Deckkraft
attribute float aSaat;
uniform float uZ;
varying vec2 vP;
varying vec4 vFarbe;
varying float vSaat;
void main() {
  vFarbe = aFarbe;
  vSaat = aSaat;
  float c = cos(aLage.w), s = sin(aLage.w);
  vP = position.xy * 2.0;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(aLage.xy + mat2(c, s, -s, c) * position.xy * aLage.z, uZ, 1.0);
}`,xe=`
varying vec2 vP;
varying vec4 vFarbe;
varying float vSaat;
${Z}
void main() {
  if (vFarbe.a < 0.004) discard;
  float r = length(vP);
  float w = atan(vP.y, vP.x);
  float zacken = 0.36 + 0.12 * rausch(vec2(w * 2.2, vSaat * 9.0)) + 0.1 * pow(rausch(vec2(w * 5.0, vSaat * 3.0)), 3.0);
  float f = 1.0 - smoothstep(zacken - 0.02, zacken + 0.02, r);
  // Satelliten
  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    float a = h12(vec2(fi, vSaat)) * 6.283;
    float d = 0.5 + 0.38 * h12(vec2(vSaat, fi + 3.0));
    vec2 m = vec2(cos(a), sin(a)) * d;
    float rr = 0.025 + 0.05 * h12(vec2(fi * 7.0, vSaat));
    f = max(f, 1.0 - smoothstep(rr - 0.015, rr + 0.015, length(vP - m)));
  }
  vec3 c = vFarbe.rgb * (0.94 + 0.06 * rausch(vP * 4.0 + vSaat));
  // Comic: flache Farbe, Tintenrand um den Hauptfleck (bei Tintenflecken unsichtbar)
  float rand = (1.0 - smoothstep(0.035, 0.055, zacken - r)) * step(r, zacken + 0.02);
  c = mix(c, vec3(0.098, 0.114, 0.086), rand);
  gl_FragColor = vec4(c, f * vFarbe.a);
  #include <colorspace_fragment>
}`,Se=`
uniform float uFuell;
uniform float uVoll;
uniform float uT;
uniform vec2 uMass;
uniform vec3 uViolett;
uniform vec3 uGold;
uniform vec3 uPapier;
uniform vec3 uTinte;
varying vec2 vUv;
${Z}
void main() {
  vec2 p = (vUv - 0.5) * uMass;
  float d = sdBox(p, uMass * 0.5 - vec2(3.0), uMass.y * 0.5 - 3.0);
  float drin = 1.0 - smoothstep(-0.8, 0.8, d);
  float kante = uFuell * (uMass.x - 4.0) + 2.0 - uMass.x * 0.5 + (rausch(vec2(p.y * 0.18, uT * 1.2)) - 0.5) * 5.0;
  float voll = 1.0 - smoothstep(kante - 1.2, kante + 1.2, p.x);
  float pig = rausch(p * 0.09 + uT * 0.05);
  vec3 c = mix(uPapier, uViolett, 0.62 + 0.3 * pig);
  c = mix(c, uViolett * 0.62, smoothstep(kante - 9.0, kante, p.x) * 0.6);
  c = mix(c, uGold, uVoll * (0.25 + 0.2 * sin(uT * 9.0)));
  float a = drin * voll * step(0.002, uFuell);
  float ring = (1.0 - smoothstep(0.6, 2.2, abs(d + 0.5 - 4.0 * (0.5 + 0.5 * sin(uT * 9.0))))) * uVoll;
  gl_FragColor = vec4(mix(c, uGold, ring), max(a, ring * 0.9));
  #include <colorspace_fragment>
}`,Ce={"kombo-2":{text:`Kombo ×2`,farbe:`#e2a514`,groesse:1},"kombo-3":{text:`Kombo ×3`,farbe:`#e2a514`,groesse:1.08},"kombo-4":{text:`Kombo ×4`,farbe:`#e2a514`,groesse:1.16},"kombo-5":{text:`Kombo ×5`,farbe:`#e2a514`,groesse:1.24},bereit:{text:`Angriff bereit`,farbe:`#7c5cbf`,groesse:.9,motiv:`tintenschuss`},eis:{text:`Eingefroren!`,farbe:`#2fc4ee`,groesse:.9,motiv:`eiskristall`},steine:{text:`3 Steine!`,farbe:`#8e8d86`,groesse:.9,motiv:`stein`},konter:{text:`Konter!`,farbe:`#8e8d86`,groesse:1},sieg:{text:`Sieg!`,farbe:`#e2a514`,groesse:1.35,motiv:`krone`,px:132}};function we(e,t,n=null){let r={...Ce[e],...n?.schilder?.[e]??n?.schilder?.[e.replace(/-\d$/,``)]??{}},i=le(640,200),a=i.getContext(`2d`),o=de(e.length*97+13),s=r.px??92;a.font=`820 ${s}px "TikTok Sans", system-ui, sans-serif`;try{a.fontStretch=`condensed`}catch{}let c=a.measureText(r.text).width,l=r.motiv?s/92*96:0,u=(640-c-l)/2+l;he(a,u-26-l,100-s*.6,c+l+52,s*1.28,r.farbe,o,.95),a.save(),a.lineJoin=`round`,a.strokeStyle=q,a.lineWidth=14,a.font=`820 ${s}px "TikTok Sans", system-ui, sans-serif`;try{a.fontStretch=`condensed`}catch{}let d=100+s*.37;return a.strokeText(r.text,u,d),a.fillStyle=G,a.fillText(r.text,u,d),a.restore(),r.motiv&&t?.[r.motiv]&&ge(a,t[r.motiv],{x:u-l/2-6,y:100,groesse:s/92*86,linie:7,farbe:r.motivFarbe??!0}),t?.unterstreichung&&y(a,t.unterstreichung,{x:u+c/2,y:Math.min(186,d+30),groesse:Math.min(420,c*.9),linie:9,farbe:!1}),{c:i,verh:640/200,groesse:r.groesse}}function Te(e,t=`#b8840c`){let n=le(320,120),r=n.getContext(`2d`),i=`+${e.toLocaleString(`de-DE`)}`;r.font=`760 64px "TikTok Sans", system-ui, sans-serif`;try{r.fontStretch=`condensed`}catch{}let a=r.measureText(i).width;return r.lineJoin=`round`,r.strokeStyle=q,r.lineWidth=10,r.strokeText(i,(320-a)/2,84),r.fillStyle=t,r.fillText(i,(320-a)/2,84),{c:n,verh:320/120,groesse:1}}var Ee=176,De=28;function Oe(e,{motive:t,schrift:n,onNeu:i,U:o}){let c={geos:[],mats:[],tex:[]},u=e.root,m=null,b=null,S=null,ee=le(390*2,845*2),C=ue(ee);c.tex.push(C);let w=new d({map:C,transparent:!0,toneMapped:!1});c.mats.push(w),e.screen.material?.dispose?.(),e.screen.material=w,e.screen.renderOrder=1;function T(){let e=ee.getContext(`2d`),t=de(2027);e.setTransform(2,0,0,2,0,0),e.clearRect(0,0,390,845);let n=x.radius/V;e.save(),e.beginPath(),e.roundRect(0,0,390,845,n),e.clip(),_e(e,390,845,t,b?.papier??q);let r=(n,r)=>{for(let i=0;i<n.n;i++)for(let a=0;a<n.n;a++){let o=n.x+a*n.z+n.z*.12,s=n.y+i*n.z+n.z*.12,c=n.z*.76;e.save(),e.globalAlpha=r,e.fillStyle=b?.feld??`#ecebe5`,e.fillRect(o,s,c,c),e.restore(),Y(e,o,s,o+c,s,{alpha:r*.9,breite:n.z>20?1:.7,R:t}),Y(e,o+c,s,o+c,s+c,{alpha:r*.9,breite:n.z>20?1:.7,R:t}),Y(e,o+c,s+c,o,s+c,{alpha:r*.9,breite:n.z>20?1:.7,R:t}),Y(e,o,s+c,o,s,{alpha:r*.9,breite:n.z>20?1:.7,R:t})}};r(R,.5),fe(e,R.x-3,R.y-3,R.n*R.z+6,R.n*R.z+6,6,2.2,t);let i=R.x+8,a=R.y-19;m?.kreis&&y(e,m.kreis,{x:i,y:a,groesse:22,linie:1.7,farbe:!1}),m?.spieler&&y(e,m.spieler,{x:i,y:a+1.5,groesse:12.5,linie:1.3,farbe:`grau`}),me(e,`Gegner`,i+15,a+7.5,21,{farbe:K,gewicht:760}),Y(e,24,214,150,212,{alpha:.4,breite:1,R:t}),fe(e,B.x,B.y,B.w,B.h,B.h/2,2,t),m?.tintenschuss&&y(e,m.tintenschuss,{x:B.x+B.w+18,y:B.y+B.h/2,groesse:30,linie:2.2,farbe:!0}),r(L,.62),fe(e,L.x-4,L.y-4,L.n*L.z+8,L.n*L.z+8,9,3,t);for(let[n,r]of z.pos)Y(e,n-40,r+50,n+40,r+50,{alpha:.28,breite:1,R:t});if(b&&S?.complete&&S.naturalWidth){let t=104*S.naturalHeight/S.naturalWidth;e.drawImage(S,300-104/2,50-t/2,104,t)}Y(e,140,826,250,826,{alpha:.45,breite:2.4,R:t}),e.restore(),C.needsUpdate=!0}let E=new r(1,1),D=new v;D.index=E.index,D.setAttribute(`position`,E.getAttribute(`position`));let O=new s(new Float32Array(Ee*4),4).setUsage(_),k=new s(new Float32Array(Ee*4),4).setUsage(_),A=new s(new Float32Array(Ee*4),4).setUsage(_),j=new s(new Float32Array(Ee*4),4).setUsage(_);D.setAttribute(`aLage`,O),D.setAttribute(`aFarbe`,k),D.setAttribute(`aZust`,A),D.setAttribute(`aExtra`,j),D.instanceCount=0,c.geos.push(D,E);let M=e=>new f(e),N=new h({uniforms:{uTinte:{value:M(G)},uPapier:{value:M(q)},uStein:{value:M(U)},uGold:{value:M(`#e2a514`)},uT:{value:0},uZ:{value:x.screenZ+.0016},uMuster:{value:0},uM1:{value:M(q)},uM2:{value:M(K)},uM3:{value:M(`#e24a62`)},uArt:{value:new g(0,1,2,3)}},vertexShader:ve,fragmentShader:ye,transparent:!0,depthWrite:!1});c.mats.push(N);let P=new a(D,N);P.frustumCulled=!1,P.renderOrder=3,u.add(P);let F=H.map(e=>new f(e)),ne=new f(U),re=[...H],ie={...W},ae=0,I=new p;function ce(e,t,n,r,i={}){if(ae>=Ee)return;J(e,t,0,I);let a=ae++;O.array.set([I.x,I.y,n*V*(i.hoch??1),i.dreh??0],a*4);let o=r===4?ne:F[r]??F[0],s=r>=0&&r<4?r*.1:0;k.array.set([o.r,o.g,o.b,(i.art??+(r===4))+(r===4?0:s)],a*4),A.array.set([i.aufl??0,i.eis??0,i.glut??0,i.blitz??0],a*4),j.array.set([i.saat??(e*.37+t*.11)%1,i.alpha??1,i.quetsch?.[0]??1,i.quetsch?.[1]??1],a*4)}let X=new v;X.index=E.index,X.setAttribute(`position`,E.getAttribute(`position`));let pe=new s(new Float32Array(De*4),4).setUsage(_),he=new s(new Float32Array(De*4),4).setUsage(_),Z=new s(new Float32Array(De),1).setUsage(_);X.setAttribute(`aLage`,pe),X.setAttribute(`aFarbe`,he),X.setAttribute(`aSaat`,Z),X.instanceCount=0,c.geos.push(X);let Oe=new h({uniforms:{uZ:{value:x.screenZ+.0012}},vertexShader:be,fragmentShader:xe,transparent:!0,depthWrite:!1});c.mats.push(Oe);let ke=new a(X,Oe);ke.frustumCulled=!1,ke.renderOrder=2,u.add(ke);let Ae=[],je=new r(B.w*V,B.h*V);c.geos.push(je);let Q=new h({uniforms:{uFuell:{value:0},uVoll:{value:0},uT:{value:0},uMass:{value:new l(B.w,B.h)},uViolett:{value:M(`#7c5cbf`)},uGold:{value:M(`#e2a514`)},uPapier:{value:M(q)},uTinte:{value:M(G)}},vertexShader:`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:Se,transparent:!0,depthWrite:!1});c.mats.push(Q);let Me=new a(je,Q);Me.position.copy(J(B.x+B.w/2,B.y+B.h/2,.0014)),Me.renderOrder=2,u.add(Me);function Ne(e,t,n,i,o,s,{z:l=.002,ordnung:f=4}={}){let p=le(o,s),m=ue(p),h=new r(n*V,i*V),g=new d({map:m,transparent:!0,depthWrite:!1,toneMapped:!1});c.tex.push(m),c.geos.push(h),c.mats.push(g);let _=new a(h,g);return _.position.copy(J(e+n/2,t+i/2,l)),_.renderOrder=f,u.add(_),{c:p,g:p.getContext(`2d`),t:m,m:_,mat:g,x:e,y:t,w:n,h:i}}let Pe=Ne(104,228,268,40,268*2,80),Fe=oe(u,{lokal:J,UPX:V,U:o,mitte:[se.x,se.y],breite:se.breite}),Ie=new te({groesse:256}),Le=ue(Ie.c);c.tex.push(Le);let Re=new r(104*V,104*V),ze=new d({map:Le,transparent:!0,depthWrite:!1,toneMapped:!1});c.geos.push(Re),c.mats.push(ze);let Be=new a(Re,ze);Be.position.copy(J(57,L.y-4-104*.43000000000000005,.0024)),Be.renderOrder=5,u.add(Be);let $=Ne(0,0,46,46,128,128,{z:.03,ordnung:7});$.m.visible=!1;let Ve=new r(x.screenW,x.screenH),He=new d({color:16777215,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1});c.geos.push(Ve),c.mats.push(He);let Ue=new a(Ve,He);Ue.position.set(0,0,x.screenZ+.0035),Ue.renderOrder=6,Ue.visible=!1,u.add(Ue);let We=new Map,Ge=new r(1,1);c.geos.push(Ge);let Ke=Array.from({length:5},()=>{let e=new d({transparent:!0,depthWrite:!1,depthTest:!1,toneMapped:!1,opacity:0});e.userData.karteSpaeter=!0,c.mats.push(e);let t=new a(Ge,e);return t.visible=!1,t.renderOrder=30,u.add(t),{m:t,mat:e,t0:0,dauer:0,x:0,y:0,breite:0,verh:1,flug:0,an:!1}}),qe=!1;function Je(){for(let e of Object.keys(Ce)){let t=we(e,m,b),n=We.get(e);if(n){n.t.image=t.c,n.t.needsUpdate=!0,n.groesse=t.groesse;continue}let r=ue(t.c);c.tex.push(r),We.set(e,{t:r,verh:t.verh,groesse:t.groesse})}for(let e of[...We.keys()])e.startsWith(`plus:`)&&We.delete(e)}let Ye=Promise.all([t,n.catch(()=>{})]).then(([e])=>{if(m=e,Ie.motive=e,T(),Fe.setze(e),Je(),e.tippen){let t=$.g;t.clearRect(0,0,128,128),y(t,e.tippen,{x:64,y:64,groesse:112,linie:7,farbe:!1}),$.t.needsUpdate=!0}qe=!0,Xe=``,i?.()}),Xe=``;function Ze(e,t){let n=`${e}|${t}`;if(n===Xe||!qe)return;Xe=n;let{g:r,c:i,t:a}=Pe;r.setTransform(2,0,0,2,0,0),r.clearRect(0,0,i.width,i.height);let o=me(r,`Kombo`,4,30,25,{farbe:K,gewicht:700});me(r,`×${e}`,4+o+6,31,30);let s=me(r,t.toLocaleString(`de-DE`),264,30,25,{ausrichtung:`right`,gewicht:760}),c=b?b.punkteZeichen:`muenze`;c&&m?.[c]&&ge(r,m[c],{x:264-s-16,y:21,groesse:22,linie:1.8,farbe:b?.punkteFarbe??!0}),a.needsUpdate=!0}function Qe(e,t,n,{dauer:r=1.15,breite:i=210,flug:a=.5,t:o}={}){let s=We.get(e);if(!s&&e.startsWith(`plus:`)){let t=Te(Number(e.slice(5)),b?.plusFarbe),n=ue(t.c);c.tex.push(n),s={t:n,verh:t.verh,groesse:t.groesse},We.set(e,s)}if(!s)return;let l=Ke.find(e=>!e.an)??Ke.reduce((e,t)=>e.t0<t.t0?e:t);l.mat.map=s.t,l.mat.needsUpdate=!0,Object.assign(l,{an:!0,t0:o,dauer:r,x:t,y:n,breite:i*s.groesse,verh:s.verh,flug:a}),l.m.visible=!0}function $e(e,t,n,r,i,{alpha:a=.85}={}){Ae.length>=De&&Ae.shift(),Ae.push({x:e,y:t,groesse:n,col:new f(r),t0:i,alpha:a,dreh:Math.random()*6.28,saat:Math.random()})}let et=0;function tt(e,t=16777215){et=Math.max(et,e),He.color.set(t)}function nt(e,t,n){ae=0,e.kacheln(ce),D.instanceCount=ae,O.needsUpdate=k.needsUpdate=A.needsUpdate=j.needsUpdate=!0,N.uniforms.uT.value=t;let r=0;for(let e=Ae.length-1;e>=0;e--){let n=Ae[e],i=t-n.t0,a=n.alpha*(1-Math.max(0,Math.min(1,(i-1.6)/1.4)));if(a<=.004||i<0){a<=.004&&Ae.splice(e,1);continue}let o=1-Math.exp(-i*18);J(n.x,n.y,0,I),pe.array.set([I.x,I.y,n.groesse*V*(.55+.45*o),n.dreh],r*4),he.array.set([n.col.r,n.col.g,n.col.b,a],r*4),Z.array[r]=n.saat,r++}if(X.instanceCount=r,pe.needsUpdate=he.needsUpdate=Z.needsUpdate=!0,Q.uniforms.uFuell.value=e.ladung,Q.uniforms.uVoll.value=+!!e.voll,Q.uniforms.uT.value=t,Ze(e.kombo,e.punkte),Fe.update(t,n,{ruhig:!!e.ruhig}),Ie.male(t)&&(Le.needsUpdate=!0),e.finger&&e.finger.a>.01){$.m.visible=!0,$.mat.opacity=e.finger.a;let t=1-.14*e.finger.druck;$.m.scale.setScalar(t),$.m.position.copy(J(e.finger.x+10,e.finger.y+16,.03+.05*(1-e.finger.druck)))}else $.m.visible=!1;et*=Math.exp(-n*11),He.opacity=Math.min(.8,Math.floor(et*5)/5),Ue.visible=He.opacity>.01;for(let e of Ke){if(!e.an)continue;let n=(t-e.t0)/e.dauer;if(n>=1||n<-.5){e.an=!1,e.m.visible=!1;continue}if(n<0){e.m.visible=!1;continue}e.m.visible=!0;let r=Math.min(1,n/.16),i=1+Math.sin(r*Math.PI)*.22*(1-r)+(r<1?-(1-r)*.6:0),a=Math.max(0,(n-.72)/.28),o=e.breite*V*Math.max(.05,i)*(1+a*.15);e.m.scale.set(o,o/e.verh,1),J(e.x,e.y-n*26*e.flug,.04+n*.45*e.flug,I),e.m.position.copy(I),e.m.rotation.z=Math.sin(e.t0*7)*.05,e.mat.opacity=Math.min(1,r*1.5)*(1-a)}}function rt(e){b=e??null,re=b?.steine?[...b.steine]:[...H],re.forEach((e,t)=>F[t]?.set(e)),ne.set(b?.stein??U);let t=N.uniforms;t.uStein.value.set(b?.stein??U),t.uGold.value.set(b?.glut??`#e2a514`),t.uMuster.value=+!!b?.muster,b?.muster&&[t.uM1,t.uM2,t.uM3].forEach((e,t)=>e.value.set(b.muster[t])),t.uArt.value.set(...b?.musterArt??[0,1,2,3]),Q.uniforms.uViolett.value.set(b?.ladung??`#7c5cbf`),Q.uniforms.uGold.value.set(b?.ladungSaum??`#e2a514`),Object.assign(ie,W,b?.thema??{}),Fe.haut?.(b);let n=Promise.resolve();if(S=null,b?.logo){let e=new Image;e.decoding=`async`,n=new Promise(t=>{e.onload=e.onerror=()=>t()}),e.src=b.logo,S=e}return Promise.all([n,Ye]).then(()=>{T(),Je(),Xe=``,i?.()})}return{bereit:Ye,haut:rt,get farben(){return re},thema:ie,ebene:Ne,klecks:Ie,klecksMesh:Be,vs:Fe,stelle:e=>Fe.stelle(e),update:nt,schild:Qe,fleck:$e,blitz:tt,_schilder:Ke,schilderAus(){for(let e of Ke)e.an=!1,e.m.visible=!1},get fertig(){return qe},dispose(){Fe.dispose(),c.geos.forEach(e=>e.dispose()),c.mats.forEach(e=>e.dispose()),c.tex.forEach(e=>e.dispose())}}}export{B as a,ge as c,J as d,me as f,O as h,R as i,pe as l,D as m,L as n,W as o,ce as p,H as r,Oe as s,z as t,he as u};