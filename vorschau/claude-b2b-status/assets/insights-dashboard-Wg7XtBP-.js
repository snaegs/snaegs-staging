var e=[`Jan`,`Feb`,`Mär`,`Apr`,`Mai`,`Jun`,`Jul`,`Aug`,`Sep`,`Okt`,`Nov`,`Dez`],t=[41,44,48,47,53,61],n={titel:`Marken-Dashboard`,marke:`nüssje · Monat 6 von 12`,beispiel:`Beispieldaten`,kpi:[{wert:`5.000`,text:`Antworten im Juni`,art:`tinte`},{wert:`30.000`,text:`von 60.000 im Jahr`,art:`jahr`,anteil:.5},{wert:`+31.420`,text:`aus der Brand Challenge`,art:`gold`}],kurve:{titel:`Weiterempfehlung`,plus:`+8 Punkte zum Mai`},fragen:{titel:`Fragen im Juni`,stand:`5 von 5`},befund:{text:`Kaufabsicht`,wert:72},aria:`Vorschau des Marken-Dashboards mit Beispieldaten von nüssje: im Juni 5.000 Antworten, 30.000 von 60.000 im Jahr, 31.420 zusätzliche Antworten aus der Brand Challenge, Weiterempfehlung von 41 auf 61 Prozent gestiegen.`},r=e=>String(e);function i(){let n=e=>4+e*168/11,r=e=>62-(e-30)/40*62,i=t.map((e,t)=>`${n(t).toFixed(1)},${r(e).toFixed(1)}`).join(` `),a=t.map((e,i)=>`<circle cx="${n(i).toFixed(1)}" cy="${r(e).toFixed(1)}" r="${i===t.length-1?3.4:2.2}" class="${i===t.length-1?`ins-db__jetzt`:`ins-db__punkt`}"/>`).join(``),o=e.slice(t.length).map((e,r)=>`<line x1="${n(t.length+r).toFixed(1)}" x2="${n(t.length+r).toFixed(1)}" y1="58" y2="62" class="ins-db__offen"/>`).join(``),s=e.map((e,r)=>r%2==0||r===t.length-1?`<text x="${n(r).toFixed(1)}" y="73" class="ins-db__monat${r===t.length-1?` ins-db__monat--jetzt`:``}">${e}</text>`:``).join(``);return`<svg class="ins-db__kurve" viewBox="0 0 176 76" width="176" height="76" aria-hidden="true">
    <line x1="0" x2="176" y1="62" y2="62" class="ins-db__achse"/>
    <line x1="0" x2="176" y1="${r(50).toFixed(1)}" y2="${r(50).toFixed(1)}" class="ins-db__hilfe"/>
    <polyline points="${i}" class="ins-db__linie"/>${a}${o}${s}
  </svg>`}function a(){let e=n.kpi.map(e=>`<span class="ins-db__kpi ins-db__kpi--${e.art}"><b>${e.wert}</b><span>${e.text}</span>${e.anteil?`<i class="ins-db__balken"><i style="width:${e.anteil*100}%"></i></i>`:``}</span>`).join(``),a=Array.from({length:5},()=>`<i class="ins-db__frage"></i>`).join(``);return`
    <span class="ins-db__flaeche" style="width:320px;height:236px">
      <span class="ins-db__kopf">
        <span class="ins-db__marke"><b>SNÄGS</b> Insights</span>
        <span class="ins-db__titel">${n.titel}</span>
        <span class="ins-db__beispiel">${n.beispiel}</span>
      </span>
      <span class="ins-db__unter">${n.marke}</span>
      <span class="ins-db__kpis">${e}</span>
      <span class="ins-db__unten">
        <span class="ins-db__karte ins-db__karte--kurve">
          <span class="ins-db__ktitel">${n.kurve.titel} <em>${t[t.length-1]} %</em></span>
          ${i()}
          <span class="ins-db__plus">${n.kurve.plus}</span>
        </span>
        <span class="ins-db__karte ins-db__karte--fragen">
          <span class="ins-db__ktitel">${n.fragen.titel}</span>
          <span class="ins-db__fragen">${a}</span>
          <span class="ins-db__stand">${n.fragen.stand}</span>
          <span class="ins-db__befund"><span>${n.befund.text}</span><b>${r(n.befund.wert)} %</b></span>
          <i class="ins-db__balken ins-db__balken--produkt"><i style="width:${n.befund.wert}%"></i></i>
        </span>
      </span>
    </span>`}function o(e){e.classList.add(`ins-db`),e.innerHTML=a(),e.setAttribute(`aria-label`,`${n.aria} Premium-Reporting im Vollbild ansehen.`);let t=e.querySelector(`.ins-db__flaeche`),r=()=>{let n=e.clientWidth/320;n>0&&(t.style.transform=`scale(${n})`)};r();let i=new ResizeObserver(r);return i.observe(e),{weg(){i.disconnect(),e.innerHTML=``,e.classList.remove(`ins-db`)}}}export{o as dashboard};