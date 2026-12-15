/* empty css                       */import{i as e,r as t}from"./held11-trailer-DN5U5D8x.js";var n=`Vom Survey zum Brand Vibe`,r=[{name:`Ihre Fragen`,zeile:`Mitglieder ab 18 spielen sie im Survey und im Brand Game.`},{name:`Datenpunkte`,zeile:`Jede gespielte Antwort wird ein Datenpunkt und läuft live in Ihr Dashboard.`},{name:`Analytics`,zeile:`Premium-Reporting ordnet die Datenpunkte nach Zielgruppe, die Antwort-Landschaft zeigt den Sweet Spot.`},{name:`Brand Vibe`,zeile:`Alle Auswertungen münden laufend in einen Wert: wie Ihre Marke ankommt.`},{name:`Engagement und Shop`,zeile:`Punkte und Rewards fließen zur Community, Überzeugte klicken in Ihren Shop.`}],i=`Jetzt kostenlos Produktpartner werden`,a=matchMedia(`(prefers-reduced-motion: reduce)`).matches,o=!1;function s(n,s){n.classList.add(`abl-blatt`),n.innerHTML=`
    <figure class="h10 abl-kosmos" data-held aria-labelledby="abl-bild-titel">
      <div class="h10-buehne" data-h10-buehne>
        <div class="h10-welt-rahmen"><div class="h10-welt" data-h10-welt aria-hidden="true"></div></div>
      </div>
      <p class="h11t-hinweis" aria-hidden="true">Beispieldaten</p>
      <figcaption class="b2b-unsichtbar" id="abl-bild-titel">Der Weg eines Datenpunkts in fünf Schritten, vom Survey am Handy über Dashboard, Reporting und Antwort-Landschaft bis zum Brand Vibe und zurück zur Community. Alle Werte sind Beispieldaten.</figcaption>
    </figure>
    <ol class="abl-leiste">
      ${r.map((e,t)=>`<li><button type="button" class="abl-schritt" data-abl-schritt="${t}"><b aria-hidden="true">${t+1}</b><span>${e.name}</span></button></li>`).join(``)}
    </ol>
    <div class="abl-text" aria-live="polite">
      <h2 class="abl-name"></h2>
      <p class="abl-zeile"></p>
    </div>
    <div class="abl-fuss">
      <span class="abl-blaettern">
        <button type="button" class="abl-weg" data-abl-weg="-1">Zurück</button>
        <button type="button" class="abl-weg" data-abl-weg="1">Weiter</button>
      </span>
      <a class="v2-knopf abl-knopf" href="#produktpartner" data-knopf="${i}"><span class="b2b-knopf__text">${i}</span></a>
    </div>`;let c=n.querySelector(`[data-held]`),l=[...n.querySelectorAll(`[data-abl-schritt]`)],u=[...n.querySelectorAll(`[data-abl-weg]`)],d=n.querySelector(`.abl-name`),f=n.querySelector(`.abl-zeile`),p=null,m=0;function h(e){m=Math.max(0,Math.min(r.length-1,e)),l.forEach((e,t)=>{t===m?e.setAttribute(`aria-current`,`step`):e.removeAttribute(`aria-current`),e.classList.toggle(`ist-fertig`,t<=m)}),d.textContent=r[m].name,f.textContent=r[m].zeile,u[0].disabled=m===0,u[1].disabled=m===r.length-1,p?.geh(m)}l.forEach((e,t)=>{s?.tippbar?.(e,{art:`chip`}),e.addEventListener(`click`,()=>h(t))}),u.forEach(e=>{s?.tippbar?.(e,{art:`link`}),e.addEventListener(`click`,()=>{h(m+Number(e.dataset.ablWeg)),e.disabled&&u.find(e=>!e.disabled)?.focus({preventScroll:!0})})}),n.addEventListener(`keydown`,e=>{e.key!==`ArrowRight`&&e.key!==`ArrowLeft`||(e.preventDefault(),h(m+(e.key===`ArrowRight`?1:-1)))});let g=n.querySelector(`.abl-knopf`);s?.tippbar?.(g,{art:`knopf`}),g.addEventListener(`click`,e=>{let t=document.getElementById(`produktpartner`);!t||t.hidden||(e.preventDefault(),document.querySelector(`.b2b-blatt__zu`)?.click(),setTimeout(()=>t.scrollIntoView({behavior:a?`auto`:`smooth`,block:`start`}),a?60:340))}),h(0);let _=(n=0)=>{if(o)return;if(!c.isConnected||!c.clientWidth){n<600&&requestAnimationFrame(()=>_(n+1));return}o=!0;let r=t(c,{b2b:s,blatt:!0});p=e(c,r),window.__ablauf={szene:r,story:p,zeige:h},r.vorladen(),p.geh(m),p.los()};requestAnimationFrame(()=>_())}export{s as rendere,n as titel};