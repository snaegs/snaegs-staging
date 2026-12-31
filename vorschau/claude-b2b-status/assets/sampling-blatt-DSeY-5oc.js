import{s as e}from"./vb-texte-LZxqtJ45.js";/* empty css                 */import{r as t,t as n}from"./vb-ablauf-DEzfZeDa.js";var r=e.titel,i=(e,t=document)=>t.querySelector(e),a=(e,t=document)=>[...t.querySelectorAll(e)],o=(e,t,n=``)=>`<span class="b2b-motiv ${t}" data-motiv="${e}" data-faktor="1" ${n} aria-hidden="true"></span>`;function s(){let t=e.weg.stationen.map((e,t)=>`<li class="vb-weg__station" data-station="${t+1}">
        ${e.motive?`<span class="vb-weg__boxen" aria-hidden="true">${e.motive.map(e=>o(e,`vb-weg__bild vb-weg__bild--box`)).join(``)}</span>`:o(e.motiv,`vb-weg__bild`)}
        <b>${e.titel}</b><span>${e.zeile}</span>
      </li>`).join(``);return`<figure class="vb-weg" data-vb-weg aria-label="${e.weg.aria}">
      <ol class="vb-weg__stationen">${t}</ol>
      ${[1,2,3,4].map(e=>`<span class="vb-weg__pfeil" data-vb-pfeil="${e}" aria-hidden="true"></span>`).join(``)}
    </figure>`}function c(){let t=e.leiter;return t.stufen.map((e,n)=>{let r=t.stufen.slice(0,n);return`<li class="vb-stufe vb-stufe--${n+1} vb-karte">
        <div class="vb-stufe__kopf">
          <p class="vb-stufe__name"><span>${e.name}</span><span class="vb-frei">${t.frei}</span></p>
          ${o(e.motiv,`vb-stufe__motiv`)}
        </div>
        <p class="vb-stufe__menge">${e.menge}<small>${e.einheit}</small></p>
        ${n>0?`<p class="vb-stufe__mit"><span class="vb-stufe__stapel" aria-hidden="true">${r.map(e=>o(e.motiv,`vb-stufe__klein`)).join(``)}</span><span>${t.mit}</span></p>`:``}
        <ul class="vb-haken">${e.punkte.map(e=>`<li>${o(`haken`,`vb-haken__zeichen`)}<span>${e}</span></li>`).join(``)}</ul>
      </li>`}).join(``)}function l(){return e.nutzen.punkte.map((e,t)=>`<li class="vb-auf__eintrag">
        <h4 class="vb-auf__frage"><button type="button" class="vb-auf__knopf" id="vb-smp-f${t}" aria-expanded="false" aria-controls="vb-smp-a${t}"><span>${e.t}</span><span class="vb-auf__pfeil" data-motiv="pfeil-kurz" data-dreh="90" data-faktor="1" aria-hidden="true"></span></button></h4>
        <div class="vb-auf__antwort" id="vb-smp-a${t}" role="region" aria-labelledby="vb-smp-f${t}" inert><div>
          <p>${e.x}</p>
          ${e.weiter?`<button type="button" class="b2b-weiter" data-vb-blatt="${e.weiter.blatt}"><span>${e.weiter.text}</span></button>`:``}
        </div></div>
      </li>`).join(``)}async function u(r,u){r.classList.add(`vb-blatt`,`vb-sampling`),r.innerHTML=`
    <div class="vb-smp__oben">
      <header class="vb-kopf">
        <p class="vb-kicker">${e.kicker}</p>
        <h2 class="b2b-blatt__h2">${e.h2}</h2>
        ${e.lead?`<p class="b2b-blatt__lead">${e.lead}</p>`:``}
      </header>
      <div class="vb-smp-weg">
        ${s()}
        <p class="vb-smp-weg__satz"><b>${e.weg.h3}</b>${e.weg.nutzen?` ${e.weg.nutzen}`:``}</p>
      </div>
    </div>

    <section class="vb-teil vb-smp-leiter" aria-labelledby="vb-smp-leiter-h">
      <h3 class="vb-h3" id="vb-smp-leiter-h">${e.leiter.h3}</h3>
      <ol class="vb-leiter">${c()}</ol>
      ${e.leiter.mehr?`<p class="vb-smp-mehr">${e.leiter.mehr}</p>`:``}
    </section>

    <section class="vb-teil" aria-labelledby="vb-smp-nutzen-h">
      <h3 class="vb-h3" id="vb-smp-nutzen-h">${e.nutzen.h3}</h3>
      <ul class="vb-auf">${l()}</ul>
    </section>

    <section class="vb-teil" aria-labelledby="vb-smp-bed-h">
      <h3 class="vb-h3" id="vb-smp-bed-h">${e.bedingungen.h3}</h3>
      <ul class="vb-bedingungen">${e.bedingungen.punkte.map(e=>`<li>${o(e.motiv,`vb-bedingungen__motiv`)}<div><b>${e.t}</b>${e.x?`<p>${e.x}</p>`:``}</div></li>`).join(``)}</ul>
      <p class="vb-abgrenzung">${e.abgrenzung} ${n(e.abgrenzungWeg)}</p>
    </section>

    <div class="vb-kontakt" data-b2b-kontakt="sampling" data-knopf="Jetzt kostenlos einsteigen" data-knopf-kurz="Kostenlos einsteigen"></div>`;let d=a(`.vb-auf__knopf`,r),p=(e,t)=>{e.setAttribute(`aria-expanded`,String(t)),e.closest(`.vb-auf__eintrag`).classList.toggle(`ist-offen`,t),document.getElementById(e.getAttribute(`aria-controls`)).inert=!t};d.forEach((e,t)=>{u?.tippbar?.(e,{art:`zeile`}),e.addEventListener(`click`,()=>p(e,e.getAttribute(`aria-expanded`)!==`true`)),e.addEventListener(`keydown`,e=>{let n={ArrowDown:t+1,ArrowUp:t-1,Home:0,End:d.length-1}[e.key];n!=null&&(e.preventDefault(),d[(n+d.length)%d.length].focus())})});for(let e of a(`[data-vb-blatt]`,r))e.addEventListener(`click`,()=>u?.blatt?.(e.dataset.vbBlatt));t(r,u),f(i(`[data-vb-weg]`,r),u)}function d(e){let t=e.getBoundingClientRect(),[n,r,a,o]=[1,2,3,4].map(n=>{let r=i(`[data-station="${n}"]`,e),a=i(`.vb-weg__bild, .vb-weg__boxen`,r).getBoundingClientRect(),o=r.getBoundingClientRect();return{l:a.left-t.left,r:a.right-t.left,o:a.top-t.top,u:a.bottom-t.top,cx:(a.left+a.right)/2-t.left,cy:(a.top+a.bottom)/2-t.top,su:o.bottom-t.top}}),s=(e,t,n)=>({x:Math.min(e+10,t-10),y:n-14,w:Math.abs(t-e-20),h:28}),c=(e,t,n)=>({x:e-14,y:Math.min(t,n)+6,w:28,h:Math.abs(n-t)-12});return[{...s(n.r,r.l,n.cy),dreh:0},{...c(r.cx,r.su,a.o),dreh:90},{...s(o.r,a.l,a.cy),dreh:180},{...c(n.cx,n.su,o.o),dreh:-90,farbe:`cyan`}]}function f(e,t){if(!e||!t)return;let n=[],r=0;async function i(i=!1){let o=await t.strich;for(let e of n)e.entferne?.();if(n=[],r=e.clientWidth,!r)return;let s=d(e);a(`[data-vb-pfeil]`,e).forEach((e,r)=>{let a=s[r];if(!a||a.w<16||a.h<16)return;Object.assign(e.style,{left:`${a.x}px`,top:`${a.y}px`,width:`${a.w}px`,height:`${a.h}px`});let c=Math.abs(a.dreh)===90?a.h:a.w;n.push(o.zeichne(e,`pfeil-kurz`,{groesse:Math.min(c,96),x:a.w/2,y:a.h/2,dreh:a.dreh,art:i?`sofort`:`filz`,ms:420,farbe:a.farbe??!1,blut:!1,start:`sofort`,warte:i?0:160+r*120,q:t.q}))})}t.imBild(e,()=>i(),{rand:`0px`});let o=0;new ResizeObserver(()=>{!n.length||Math.abs(e.clientWidth-r)<2||(clearTimeout(o),o=setTimeout(()=>i(!0),160))}).observe(e)}export{u as rendere,r as titel};