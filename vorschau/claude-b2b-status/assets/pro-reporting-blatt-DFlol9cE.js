import{n as e,t}from"./angebote-zu1QJEuX.js";import{i as n,n as r,o as i,r as a,t as o}from"./pro-reporting-grafik-gHMtbZaL.js";var s=`Pro-Reporting`,c=e=>e.toLocaleString(`de-DE`),l={marke:`Reporting · Beispiel nüssje`,h2:`So antwortet Ihre Zielgruppe auf Ihre Fragen.`,lead:`Dieses Reporting gehört zur kostenlosen Produktpartnerschaft. Die Zahlen sind Beispieldaten, keine echte nüssje-Befragung.`,steckbrief:`Umfang des Reportings`,umfang:[[`Eigene Fragen`,c(t.fragen)],[`Befragte je Frage`,c(t.befragte)],[`Antworten`,e.monat],[`Zeitraum`,`30 Tage`]],premium:`Mehr Daten, tiefere Analysen und Dashboards gehören zum <span class='pror-fest'>Premium-Reporting</span> von SNÄGS Insights.`,premiumWeg:`Premium-Reporting ansehen`},u=e=>`/snaegs-staging/vorschau/claude-b2b-status/`+e,d=e=>e?`<img class="pror-frage__bild pror-frage__bild--${e.art}" src="${u(e.src)}" alt="${e.alt}" width="${e.w}" height="${e.h}" loading="lazy" decoding="async">`:``;async function f(e,t){e.classList.add(`pror`,`pror-blatt`),e.innerHTML=`
    <header class="pror-kopf">
      <div class="pror-kopf__text">
        <p class="pror-marke"><span class="b2b-pro">Pro</span> ${l.marke}</p>
        <h2 class="b2b-blatt__h2">${l.h2}</h2>
        <p class="b2b-blatt__lead">${l.lead}</p>
      </div>
      <div class="pror-steckbrief">
        ${o()}
        <dl aria-label="${l.steckbrief}">${l.umfang.map(([e,t])=>`<div><dt>${e}</dt><dd>${t}</dd></div>`).join(``)}</dl>
        <span class="b2b-motiv pror-stempel" data-motiv="stempel-beispiel" data-dreh="-6" aria-label="Beispiel"></span>
      </div>
    </header>

    <div class="pror-fragen">
      ${i.map((e,t)=>`<section class="pror-frage${e.gezeigt?` hat-bild`:``}" aria-labelledby="pror-h-${e.id}">
          <div class="pror-frage__kopf">
            <h3 class="pror-frage__h3" id="pror-h-${e.id}">${e.thema}</h3>
            <p class="pror-frage__wortlaut">Frage ${t+1}: „${e.wortlaut}“</p>
            ${d(e.gezeigt)}
          </div>
          ${e.regal?a(e):n(e)}
        </section>`).join(``)}
    </div>

    <footer class="pror-fuss">
      <p class="pror-fuss__premium">${l.premium}</p>
      <button type="button" class="b2b-weiter" data-b2b-blatt="auswertung"><span>${l.premiumWeg}</span></button>
      <div class="pror-fuss__kontakt" data-b2b-kontakt="sampling" data-knopf="Jetzt kostenlos einsteigen" data-knopf-kurz="Kostenlos einsteigen"></div>
    </footer>`,requestAnimationFrame(()=>e.querySelectorAll(`.pror-frage`).forEach(e=>r(e,t)))}export{f as rendere,s as titel};