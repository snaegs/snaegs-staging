const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/client-Ck89t4sB.js","assets/client-CRpwMjvW.js","assets/rolldown-runtime-CNC7AqOf.js","assets/react-Augu_vA3.js","assets/react-C8md04RF.js","assets/copy-v2-DNc3YmKF.js","assets/copy-v2-DnTj1DxG.js","assets/facts-BbsfPfBq.js","assets/Konfigurator-DbQffHOB.js","assets/jsx-runtime-CTknu7_t.js","assets/useIsNarrow-CuGbisuw.js","assets/setup-B9sl1unS.js","assets/vb-icon-Crfu0RpS.js","assets/preload-helper-C1zfmkNX.js","assets/Konfigurator-DZltMisx.css","assets/KampagnenSwitcher-DFJY0e4D.js","assets/setup-BNZ5SOON.js","assets/zeichen-CCrNqJwz.js"])))=>i.map(i=>d[i]);
import{a as e}from"./rolldown-runtime-CNC7AqOf.js";import{t}from"./preload-helper-C1zfmkNX.js";import{i as n,r}from"./kontakt-DTLKWnH6.js";import{n as i}from"./brand-game-BQmk_t21.js";import{a,i as o,n as s,o as c,p as l,r as u,t as d}from"./vb-texte-D6tA0pzv.js";import{t as f}from"./vb-handy-BFpS5fes.js";/* empty css                 */import{n as p}from"./vb-ablauf-DEzfZeDa.js";var m=s.titel,h=`insights-jaehrlich`,g=(e,t=document)=>t.querySelector(e),_=(e,t=document)=>[...t.querySelectorAll(e)],v=(e,t)=>`<span class="b2b-motiv ${t}" data-motiv="${e}" data-faktor="1" aria-hidden="true"></span>`,y=e=>e.length?`<dl class="vb-zahlen">${e.map(e=>`<div><dt>${e.dt}</dt><dd>${e.vor?`<span class="vb-kmp-vor">${e.vor}</span>`:``}${e.dd}</dd></div>`).join(``)}</dl>`:``,b=(e,t=``)=>`<div class="vb-vergleich ${t}" role="table" aria-label="${e.spalten.join(` und `)} im Vergleich">
        <div class="vb-vergleich__zeile vb-vergleich__kopf" role="row"><span role="columnheader"></span>${e.spalten.map(e=>`<span role="columnheader">${e}</span>`).join(``)}</div>
        ${e.zeilen.map(([e,t,n])=>`<div class="vb-vergleich__zeile" role="row"><span role="rowheader">${e}</span><span role="cell">${t}</span><span role="cell">${n}</span></div>`).join(``)}
      </div>`,x=e=>`<article class="vb-karte vb-kmp-paket" aria-labelledby="vb-kmp-p-${e.id}">
        <h4 class="vb-kmp-paket__name" id="vb-kmp-p-${e.id}">${e.name}</h4>
        <p class="vb-kmp-paket__preis"><b>${e.preis}</b> <span>${e.preisZusatz}</span></p>
        <ul class="vb-haken vb-kmp-paket__liste">${e.punkte.map(e=>`<li>${v(`haken`,`vb-haken__zeichen`)}<span>${e}</span></li>`).join(``)}</ul>
        ${e.fuss?`<p class="vb-kmp-paket__fuss">${e.fuss}</p>`:``}
      </article>`,S=e=>`<div class="vb-kmp-kosten">
          <ul class="vb-kmp-kosten__liste" aria-label="${e.aria}">${e.zeilen.map(e=>`<li><b>${e.plus?`<span aria-hidden="true">+ </span><span class="b2b-unsichtbar">zusätzlich </span>`:``}${e.betrag}</b><span>${e.text}</span></li>`).join(``)}</ul>
          <p>${e.satz}</p>
        </div>`;function C(e){let t=Object.fromEntries(e.teile.map(e=>[e.id,e])),n=e=>e.teile.reduce((e,n)=>e+t[n].n,0),r=Math.max(...e.balken.map(n)),i=e=>`${e.vor?`${e.vor} `:``}${e.wert} ${e.name}`;return`<figure class="vb-kmp-antworten">
        <figcaption>${e.titel}</figcaption>
        <ul class="vb-kmp-antworten__balken">${e.balken.map(e=>`<li><p><span>${e.name}</span><b>${e.summe}</b></p><span class="vb-kmp-antworten__spur" style="width: ${(n(e)/r*100).toFixed(2)}%" aria-hidden="true">${e.teile.map(e=>`<i data-teil="${e}" style="flex-grow: ${t[e].n}"></i>`).join(``)}</span></li>`).join(``)}</ul>
        <ul class="vb-kmp-antworten__legende">${e.teile.map(e=>`<li data-teil="${e.id}"><i aria-hidden="true"></i><span>${i(e).replace(e.wert,`<b>${e.wert}</b>`)}</span></li>`).join(``)}</ul>
        <p class="vb-fein">${e.fein}</p>
      </figure>`}var w=`<span class="b2b-motiv mg2-bonus__pfeil" data-motiv="pfeil-kurz" data-dreh="90" data-faktor="1" aria-hidden="true"></span>`,T=null,E=matchMedia(`(prefers-reduced-motion: reduce)`),D=null,O=null,k={"ablauf-produkttest":`experience`};function A({fertig:e=!1}={}){let t=O&&T?g(`#${O}`,T.container):null;t&&(D?.artSetzen(k[O]),t.hidden=!1,t.scrollIntoView({block:`start`}),e&&(O=null))}async function j(e,t){let n=s.experience,r=s.pakete,i=s.launch,a=s.untersuchung,o=s.zahlweise;e.classList.add(`vb-blatt`,`vb-kampagnen`),e.innerHTML=`
    <div class="vb-kmp__oben">
      <header class="vb-kopf">
        <p class="vb-kicker">${s.kicker}</p>
        <h2 class="b2b-blatt__h2">${s.h2}</h2>
        <p class="b2b-blatt__lead">${s.lead}</p>
        ${S(s.kosten)}
      </header>
      <div class="vb-kmp__bild">
        <figure class="vb-kmp-test">
          <div class="vb-kmp-test__geraet" data-vb-survey></div>
          ${y(s.kopf.zahlen).replace(`class="vb-zahlen"`,`class="vb-zahlen vb-kmp-test__zahlen"`)}
          <figcaption class="vb-fein">${s.kopf.unter}</figcaption>
        </figure>
      </div>
    </div>

    <section class="vb-teil vb-kmp-unter" aria-labelledby="vb-kmp-unter-h">
      <h3 class="vb-h3" id="vb-kmp-unter-h">${a.h3}</h3>
      <p class="vb-satz">${a.satz}</p>
      <div class="vb-kmp-unter__gruppen">
        ${a.gruppen.map(e=>`<div class="vb-kmp-unter__gruppe">${v(e.motiv,`vb-kmp-unter__motiv`)}<h4>${e.t}</h4><ul>${e.punkte.map(e=>`<li>${e}</li>`).join(``)}</ul></div>`).join(``)}
      </div>
      <p class="vb-fein vb-kmp-unter__auswahl">${a.auswahl}</p>
    </section>

    <section class="vb-teil vb-kmp-pakete" aria-labelledby="vb-kmp-pak-h">
      <h3 class="vb-h3" id="vb-kmp-pak-h">${r.h3}</h3>
      <div class="vb-kmp-pakete__reihe">
        ${r.liste.map(x).join(``)}
        <aside class="mg2-bonus vb-kmp-launch" aria-labelledby="vb-kmp-launch-h">
          <p class="mg2-bonus__ueber">${w}<span>${i.ueber}</span>${w}</p>
          <p class="mg2-bonus__titel"><span class="mg2-bonus__stern" aria-hidden="true"></span>${i.titel}</p>
          <h4 class="vb-kmp-launch__h" id="vb-kmp-launch-h">${i.h}</h4>
          ${i.saetze.map(e=>`<p class="vb-kmp-launch__satz">${e}</p>`).join(``)}
          <button type="button" class="b2b-weiter vb-weiter vb-kmp-launch__weiter" data-vb-blatt="${i.weiter.blatt}"><span>${i.weiter.text}</span></button>
        </aside>
      </div>
    </section>

    <section class="vb-teil" aria-labelledby="vb-kmp-pvgl-h">
      <h3 class="vb-h3" id="vb-kmp-pvgl-h">${o.h3}</h3>
      ${C(o.antworten)}
      ${b(o,`vb-kmp-pvgl`)}
      <button type="button" class="b2b-weiter vb-weiter" data-b2b-blatt="${o.weiter.blatt}" data-mv-start="${o.weiter.start}"><span>${o.weiter.text}</span></button>
    </section>

    <div class="vb-teil vb-kmp-switch" data-vb-switch></div>

    <section class="vb-kmp-format" id="ablauf-produkttest" data-format="experience" aria-labelledby="vb-kmp-exp-h">
      <h3 class="vb-h3" id="vb-kmp-exp-h">${n.h3}</h3>
      <p class="vb-satz">${n.satz}</p>
      <ol class="vb-ablauf vb-kmp-ablauf" aria-label="${n.ablaufAria}">
        ${n.ablauf.map((e,t)=>`<li class="vb-ablauf__schritt">${v(e.motiv,`vb-ablauf__motiv`)}<div><h4>${e.t}</h4>${e.x?`<p>${e.x}</p>`:``}</div>${t<n.ablauf.length-1?p:``}</li>`).join(``)}
      </ol>
      <button type="button" class="b2b-weiter vb-weiter" data-vb-blatt="${n.auswertung.blatt}"><span>${n.auswertung.text}</span></button>
    </section>

    <section class="vb-kmp-format" data-format="tournament" aria-labelledby="vb-kmp-bg-h" hidden>
      <h3 class="vb-h3" id="vb-kmp-bg-h">${s.brandGame.h3}</h3>
      <figure class="vb-kmp-game">
        <div class="vb-kmp-game__geraet" data-vb-geraet></div>
        <figcaption class="vb-fein">${s.brandGame.zeile}</figcaption>
      </figure>
      ${y(d.zahlen).replace(`class="vb-zahlen"`,`class="vb-zahlen vb-kmp-bg__zahlen"`)}
      <button type="button" class="b2b-weiter vb-weiter" data-vb-blatt="${s.brandGame.weiter.blatt}"><span>${s.brandGame.weiter.text}</span></button>
    </section>

    <section class="vb-teil vb-kmp-setup" aria-labelledby="vb-kmp-setup-h">
      <h3 class="vb-h3" id="vb-kmp-setup-h">${s.setup.h3}</h3>
      <p class="vb-satz">${s.setup.satz}</p>
      <div class="vb-kmp-konfig" data-vb-konfig><p class="b2b-blatt__laden">Einen Moment …</p></div>
    </section>

    <section class="vb-teil" aria-labelledby="vb-kmp-doku-h">
      <h3 class="vb-h3" id="vb-kmp-doku-h">${s.doku.h3}</h3>
      <ul class="b2b-liste vb-liste vb-kmp-doku">${s.doku.punkte.map(e=>`<li>${e}</li>`).join(``)}</ul>
    </section>

    <section class="vb-teil" aria-labelledby="vb-kmp-vgl-h">
      <h3 class="vb-h3" id="vb-kmp-vgl-h">${s.vergleich.h3}</h3>
      ${b(s.vergleich)}
    </section>

    <div class="vb-kontakt" data-b2b-kontakt="${h}" data-knopf="${s.kontakt.knopf}" data-knopf-kurz="${s.kontakt.kurz}" data-satz="${s.kontakt.satz}"></div>`,T={container:e,b2b:t,wurzeln:[],setup:{z:null},geraet:null,survey:null},T.survey=N(e);for(let n of _(`[data-vb-blatt]`,e))n.addEventListener(`click`,()=>t?.blatt?.(n.dataset.vbBlatt));M().catch(e=>console.warn(`[vb] Konfigurator`,e))}async function M(){if(!T||T.wurzeln.length)return;let[{createRoot:n},r,{RUNDE_1007:i}]=await Promise.all([t(()=>import(`./client-Ck89t4sB.js`).then(t=>e(t.default,1)),__vite__mapDeps([0,1,2,3])),t(()=>import(`./react-C8md04RF.js`).then(t=>e(t.default,1)),__vite__mapDeps([4,3,2])),t(()=>import(`./copy-v2-DNc3YmKF.js`),__vite__mapDeps([5,6,7]))]);i.konfigurator.__snaegs||(Object.assign(i.konfigurator,u,{__snaegs:!0}),i.kampagnen.switcher={...i.kampagnen.switcher,...c},i.gespraech.themen.individuell=o,i.setup.anzahl=e=>e===1?`1 Leistung`:`${e} Leistungen`,i.setup.notiz=a);let[{default:s},{default:l},d]=await Promise.all([t(()=>import(`./Konfigurator-DbQffHOB.js`),__vite__mapDeps([8,2,3,9,6,7,10,11,12,13,14])),t(()=>import(`./KampagnenSwitcher-DFJY0e4D.js`),__vite__mapDeps([15,2,3,9,6,7,11])),t(()=>import(`./setup-BNZ5SOON.js`),__vite__mapDeps([16,11,2,3,6,7]))]);if(!T||T.wurzeln.length)return;D=d;let f=r.createElement;function p(){let e=d.useArt();return r.useEffect(()=>{let t=new Set(d.paketeAus(e));t.size||t.add(`experience`);for(let e of _(`[data-format]`,T?.container))e.hidden=!t.has(e.dataset.format);t.has(`tournament`)&&P(),T?.b2b?.zeichneMotive?.(T.container)},[e]),f(l)}function m(){return T.setup.z=d.useSetup(),null}let v=()=>{let e=T?.setup.z,t=e&&d.anzahl(e)?i.setup.notiz(d.setupName(e),d.gewaehlteLeistungen(e).map(e=>e.label)):``;t&&document.addEventListener(`b2b:kontakt`,e=>{if(e.detail?.bereich!==h)return;let n=g(`#kontakt-formular [name='nachricht']`);n&&(!n.value.trim()||n.dataset.vbNotiz===`1`)&&(n.value=t,n.dataset.vbNotiz=`1`,n.dispatchEvent(new Event(`input`,{bubbles:!0})))},{once:!0}),T?.b2b?.zumFormular?.(h)},y=n(g(`[data-vb-switch]`,T.container));y.render(f(p));let b=n(g(`[data-vb-konfig]`,T.container));b.render(f(r.Fragment,null,f(m),f(s,{onClose:v}))),T.wurzeln.push(y,b),requestAnimationFrame(()=>A({fertig:!0}))}function N(e){let t=g(`[data-vb-survey]`,e);if(!t)return null;let n=f(t,{aria:s.kopf.aria});n.schirm.innerHTML=`<video class="vb-handy__bild" muted loop playsinline preload="metadata" poster="${l.poster}" aria-hidden="true">
      <source src="${l.webm}" type="video/webm" /><source src="${l.mp4}" type="video/mp4" /></video>`;let r=g(`video`,n.schirm);if(E.matches)return{h:n,io:null};let i=new IntersectionObserver(e=>e.forEach(e=>e.isIntersecting&&T?.container.isConnected?r.play().catch(()=>{}):r.pause()));return i.observe(r),{h:n,io:i}}function P(){if(!T||T.geraet)return;let e=g(`[data-vb-geraet]`,T.container);e&&(e.innerHTML=i(`handy-stern`,{sizes:`(min-width: 900px) 250px, 60vw`,alt:s.brandGame.alt}),T.geraet={weg:()=>e.replaceChildren()})}function F(){if(T){T.geraet?.weg(),T.geraet=null,T.container.querySelector(`[data-vb-survey] video`)?.pause();for(let e of T.wurzeln)try{e.unmount()}catch(e){console.warn(`[vb] unmount`,e)}T.wurzeln=[]}}document.addEventListener(`b2b:blatt`,e=>{if(!T||e.detail?.id!==`kampagnen`||!e.detail.offen)return;let t=e.detail.von?.dataset?.blattZiel;O=t in k?t:null,A({fertig:T.wurzeln.length>0}),!T.wurzeln.length&&(g(`[data-vb-switch]`,T.container)?.replaceChildren(),g(`[data-vb-konfig]`,T.container)?.replaceChildren(),M())});function I(e){for(let i of _(`.vb-kontakt`,e)){r(i);let e=g(`.b2b-kz__knopf`,i);if(e){if(!e.querySelector(`.zeichen-db`)){let r=new MutationObserver(()=>(n(e),e.querySelector(`.zeichen-db`)&&r.disconnect()));r.observe(e,{childList:!0}),t(()=>import(`./zeichen-CCrNqJwz.js`).then(e=>e.zeichenAusDatenbank(i)),__vite__mapDeps([17,13])).catch(e=>console.warn(`[vb] Zeichen`,e))}requestAnimationFrame(()=>n(e))}}}document.addEventListener(`b2b:blatt`,e=>{T&&e.detail?.id===`kampagnen`&&e.detail.offen&&I(T.container)});export{j as rendere,m as titel,F as zu};