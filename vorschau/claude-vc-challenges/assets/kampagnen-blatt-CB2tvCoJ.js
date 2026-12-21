const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/client-Ck89t4sB.js","assets/client-CRpwMjvW.js","assets/rolldown-runtime-CNC7AqOf.js","assets/react-Augu_vA3.js","assets/react-C8md04RF.js","assets/copy-v2-DNc3YmKF.js","assets/copy-v2-DnTj1DxG.js","assets/facts-BbsfPfBq.js","assets/Konfigurator-DoMIKN9X.js","assets/jsx-runtime-CTknu7_t.js","assets/useIsNarrow-CuGbisuw.js","assets/setup-B9sl1unS.js","assets/vb-icon-Dl13Xgk0.js","assets/preload-helper-BbKozgSS.js","assets/Konfigurator-DZltMisx.css","assets/KampagnenSwitcher-DFJY0e4D.js","assets/setup-BNZ5SOON.js","assets/zeichen-De2sB6U1.js"])))=>i.map(i=>d[i]);
import{a as e}from"./rolldown-runtime-CNC7AqOf.js";import{t}from"./preload-helper-BbKozgSS.js";import{i as n,r}from"./kontakt-CyGAHh_3.js";import{n as i}from"./brand-game-CN17-3CS.js";import{a,i as o,n as s,o as c,p as l,r as u,t as d}from"./vb-texte-CEFRTRmt.js";import{t as f}from"./vb-handy-veMXcQT7.js";/* empty css                 */var p=`<span class="b2b-motiv vb-ablauf__pfeil" data-motiv="pfeil-kurz" data-faktor="1" aria-hidden="true"></span>`,m=s.titel,h=(e,t=document)=>t.querySelector(e),g=(e,t=document)=>[...t.querySelectorAll(e)],_=(e,t)=>`<span class="b2b-motiv ${t}" data-motiv="${e}" data-faktor="1" aria-hidden="true"></span>`,v=e=>e.length?`<dl class="vb-zahlen">${e.map(e=>`<div><dt>${e.dt}</dt><dd>${e.vor?`<span class="vb-kmp-vor">${e.vor}</span>`:``}${e.dd}</dd></div>`).join(``)}</dl>`:``,y=(e,t=``)=>`<div class="vb-vergleich ${t}" role="table" aria-label="${e.spalten.join(` und `)} im Vergleich">
        <div class="vb-vergleich__zeile vb-vergleich__kopf" role="row"><span role="columnheader"></span>${e.spalten.map(e=>`<span role="columnheader">${e}</span>`).join(``)}</div>
        ${e.zeilen.map(([e,t,n])=>`<div class="vb-vergleich__zeile" role="row"><span role="rowheader">${e}</span><span role="cell">${t}</span><span role="cell">${n}</span></div>`).join(``)}
      </div>`,b=(e,t)=>`<article class="vb-karte vb-kmp-paket" aria-labelledby="vb-kmp-p-${e.id}">
        <h4 class="vb-kmp-paket__name" id="vb-kmp-p-${e.id}">${e.name}</h4>
        <p class="vb-kmp-paket__preis"><b>${e.preis.replace(` `,`&nbsp;`)}</b> <span>${e.preisZusatz}</span></p>
        <ul class="vb-haken vb-kmp-paket__liste">${e.punkte.map(e=>`<li>${_(`haken`,`vb-haken__zeichen`)}<span>${e}</span></li>`).join(``)}</ul>
        ${e.gesamt?`<p class="vb-kmp-paket__gesamt">${e.gesamt}</p>`:``}
        ${e.neu?`<div class="vb-kmp-paket__neu"><p class="vb-kmp-paket__neu-titel"><span class="mg2-preis" data-preis="inklusive">${t}</span></p><p>${e.neu}</p></div>`:``}
        ${e.fuss?`<p class="vb-kmp-paket__fuss">${e.fuss}</p>`:``}
      </article>`,x=`<span class="b2b-motiv mg2-bonus__pfeil" data-motiv="pfeil-kurz" data-dreh="90" data-faktor="1" aria-hidden="true"></span>`,S=null,C=matchMedia(`(prefers-reduced-motion: reduce)`),w=null,T=null;function E(e){T={art:e,setup:!0},w&&(w.artSetzen(e),T.art=null)}function D(){!T?.setup||!S||(T=null,setTimeout(()=>S?.container.querySelector(`.vb-kmp-setup`)?.scrollIntoView({block:`start`}),80))}async function O(e,t){let n=s.experience,r=s.pakete,i=s.launch;e.classList.add(`vb-blatt`,`vb-kampagnen`),e.innerHTML=`
    <div class="vb-kmp__oben">
      <header class="vb-kopf">
        <p class="vb-kicker">${s.kicker}</p>
        <h2 class="b2b-blatt__h2">${s.h2}</h2>
        <p class="b2b-blatt__lead">${s.lead}</p>
      </header>
      <div class="vb-kmp__bild">
        <figure class="vb-kmp-test">
          <div class="vb-kmp-test__geraet" data-vb-survey></div>
          ${v(s.kopf.zahlen).replace(`class="vb-zahlen"`,`class="vb-zahlen vb-kmp-test__zahlen"`)}
          <figcaption class="vb-fein">${s.kopf.unter}</figcaption>
        </figure>
      </div>
    </div>

    <section class="vb-teil vb-kmp-pakete" aria-labelledby="vb-kmp-pak-h">
      <h3 class="vb-h3" id="vb-kmp-pak-h">${r.h3}</h3>
      <div class="vb-kmp-pakete__reihe">
        ${r.liste.map(e=>b(e,r.neuTitel)).join(``)}
        <aside class="mg2-bonus vb-kmp-launch" aria-labelledby="vb-kmp-launch-h">
          <p class="mg2-bonus__ueber">${x}<span>${i.ueber}</span>${x}</p>
          <p class="mg2-bonus__titel"><span class="mg2-bonus__stern" aria-hidden="true"></span>${i.titel}</p>
          <h4 class="vb-kmp-launch__h" id="vb-kmp-launch-h">${i.h}</h4>
          ${i.saetze.map(e=>`<p class="vb-kmp-launch__satz">${e}</p>`).join(``)}
          <button type="button" class="b2b-weiter vb-weiter vb-kmp-launch__weiter" data-vb-blatt="${i.weiter.blatt}"><span>${i.weiter.text}</span></button>
        </aside>
      </div>
    </section>

    ${s.paketvergleich?`<section class="vb-teil" aria-labelledby="vb-kmp-pvgl-h">
      <h3 class="vb-h3" id="vb-kmp-pvgl-h">${s.paketvergleich.h3}</h3>
      ${y(s.paketvergleich,`vb-kmp-pvgl`)}
    </section>`:``}

    <div class="vb-teil vb-kmp-switch" data-vb-switch></div>

    <section class="vb-kmp-format" data-format="experience" aria-labelledby="vb-kmp-exp-h">
      <h3 class="vb-h3" id="vb-kmp-exp-h">${n.h3}</h3>
      ${n.satz?`<p class="vb-satz">${n.satz}</p>`:``}
      <ol class="vb-ablauf vb-kmp-ablauf" aria-label="${n.ablaufAria}">
        ${n.ablauf.map((e,t)=>`<li class="vb-ablauf__schritt">${_(e.motiv,`vb-ablauf__motiv`)}<div><h4>${e.t}</h4>${e.x?`<p>${e.x}</p>`:``}</div>${t<n.ablauf.length-1?p:``}</li>`).join(``)}
      </ol>
      <button type="button" class="b2b-weiter vb-weiter" data-vb-blatt="${n.auswertung.blatt}"><span>${n.auswertung.text}</span></button>
    </section>

    <section class="vb-kmp-format" data-format="tournament" aria-labelledby="vb-kmp-bg-h" hidden>
      <h3 class="vb-h3" id="vb-kmp-bg-h">${s.brandGame.h3}</h3>
      ${s.brandGame.satz?`<p class="vb-satz">${s.brandGame.satz}</p>`:``}
      <figure class="vb-kmp-game">
        <div class="vb-kmp-game__geraet" data-vb-geraet></div>
        <figcaption class="vb-fein">${s.brandGame.zeile}</figcaption>
      </figure>
      ${v(d.zahlen).replace(`class="vb-zahlen"`,`class="vb-zahlen vb-kmp-bg__zahlen"`)}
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
      ${y(s.vergleich)}
    </section>

    <div class="vb-kontakt" data-b2b-kontakt="kampagnen" data-knopf="${s.kontakt.knopf}" data-knopf-kurz="${s.kontakt.kurz}" data-satz="${s.kontakt.satz}"></div>`,S={container:e,b2b:t,wurzeln:[],setup:{z:null},geraet:null,survey:null},S.survey=A(e);for(let n of g(`[data-vb-blatt]`,e))n.addEventListener(`click`,()=>t?.blatt?.(n.dataset.vbBlatt));k().catch(e=>console.warn(`[vb] Konfigurator`,e))}async function k(){if(!S||S.wurzeln.length)return;let[{createRoot:n},r,{RUNDE_1007:i}]=await Promise.all([t(()=>import(`./client-Ck89t4sB.js`).then(t=>e(t.default,1)),__vite__mapDeps([0,1,2,3])),t(()=>import(`./react-C8md04RF.js`).then(t=>e(t.default,1)),__vite__mapDeps([4,3,2])),t(()=>import(`./copy-v2-DNc3YmKF.js`),__vite__mapDeps([5,6,7]))]);i.konfigurator.__snaegs||(Object.assign(i.konfigurator,u,{__snaegs:!0}),i.kampagnen.switcher={...i.kampagnen.switcher,...c},i.gespraech.themen.individuell=o,i.setup.anzahl=e=>e===1?`1 Leistung`:`${e} Leistungen`,i.setup.notiz=a);let[{default:s},{default:l},d]=await Promise.all([t(()=>import(`./Konfigurator-DoMIKN9X.js`),__vite__mapDeps([8,2,3,9,6,7,10,11,12,13,14])),t(()=>import(`./KampagnenSwitcher-DFJY0e4D.js`),__vite__mapDeps([15,2,3,9,6,7,11])),t(()=>import(`./setup-BNZ5SOON.js`),__vite__mapDeps([16,11,2,3,6,7]))]);if(!S||S.wurzeln.length)return;w=d,T?.art&&(d.artSetzen(T.art),T.art=null);let f=r.createElement;function p(){let e=d.useArt();return r.useEffect(()=>{let t=new Set(d.paketeAus(e));t.size||t.add(`experience`);for(let e of g(`[data-format]`,S?.container))e.hidden=!t.has(e.dataset.format);t.has(`tournament`)&&j(),S?.b2b?.zeichneMotive?.(S.container)},[e]),f(l)}function m(){return S.setup.z=d.useSetup(),null}let _=()=>{let e=S?.setup.z,t=e&&d.anzahl(e)?i.setup.notiz(d.setupName(e),d.gewaehlteLeistungen(e).map(e=>e.label)):``;t&&document.addEventListener(`b2b:kontakt`,e=>{if(e.detail?.bereich!==`kampagnen`)return;let n=h(`#kontakt-formular [name='nachricht']`);n&&(!n.value.trim()||n.dataset.vbNotiz===`1`)&&(n.value=t,n.dataset.vbNotiz=`1`,n.dispatchEvent(new Event(`input`,{bubbles:!0})))},{once:!0}),S?.b2b?.zumFormular?.(`kampagnen`)},v=n(h(`[data-vb-switch]`,S.container));v.render(f(p));let y=n(h(`[data-vb-konfig]`,S.container));y.render(f(r.Fragment,null,f(m),f(s,{onClose:_}))),S.wurzeln.push(v,y),requestAnimationFrame(D)}function A(e){let t=h(`[data-vb-survey]`,e);if(!t)return null;let n=f(t,{aria:s.kopf.aria});n.schirm.innerHTML=`<video class="vb-handy__bild" muted loop playsinline preload="metadata" poster="${l.poster}" aria-hidden="true">
      <source src="${l.webm}" type="video/webm" /><source src="${l.mp4}" type="video/mp4" /></video>`;let r=h(`video`,n.schirm);if(C.matches)return{h:n,io:null};let i=new IntersectionObserver(e=>e.forEach(e=>e.isIntersecting&&S?.container.isConnected?r.play().catch(()=>{}):r.pause()));return i.observe(r),{h:n,io:i}}function j(){if(!S||S.geraet)return;let e=h(`[data-vb-geraet]`,S.container);e&&(e.innerHTML=i(`handy-stern`,{sizes:`(min-width: 900px) 250px, 60vw`,alt:s.brandGame.alt}),S.geraet={weg:()=>e.replaceChildren()})}function M(){if(S){S.geraet?.weg(),S.geraet=null,S.container.querySelector(`[data-vb-survey] video`)?.pause();for(let e of S.wurzeln)try{e.unmount()}catch(e){console.warn(`[vb] unmount`,e)}S.wurzeln=[]}}document.addEventListener(`b2b:blatt`,e=>{!S||e.detail?.id!==`kampagnen`||!e.detail.offen||S.wurzeln.length||(h(`[data-vb-switch]`,S.container)?.replaceChildren(),h(`[data-vb-konfig]`,S.container)?.replaceChildren(),k())});function N(e){for(let i of g(`.vb-kontakt`,e)){r(i);let e=h(`.b2b-kz__knopf`,i);if(e){if(!e.querySelector(`.zeichen-db`)){let r=new MutationObserver(()=>(n(e),e.querySelector(`.zeichen-db`)&&r.disconnect()));r.observe(e,{childList:!0}),t(()=>import(`./zeichen-De2sB6U1.js`).then(e=>e.zeichenAusDatenbank(i)),__vite__mapDeps([17,13])).catch(e=>console.warn(`[vb] Zeichen`,e))}requestAnimationFrame(()=>n(e))}}}document.addEventListener(`b2b:blatt`,e=>{S&&e.detail?.id===`kampagnen`&&e.detail.offen&&N(S.container)});export{O as rendere,m as titel,E as waehleFormat,M as zu};