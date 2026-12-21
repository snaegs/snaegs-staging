// Game Arena (A, 06.11.2026, Nachricht 10 Punkt 1b): „Das Game steht jetzt nur als Teaser da. Es wird im Januar
// erscheinen. […] Oben im Hero … einen Hinweis auf das Game … einen Download-App-Button für Android und Apple, …
// haptisch erreichbar, aber nicht funktional … die Gewinne kannst du schon mit aufführen.“ (Zitat gekürzt: die
// Wettkampf-Teile von damals gelten seit 02.12.2026 nicht mehr, siehe unten)
//
// | # | Sektion  | Frage                    | Format                                         | Grund   | Farbe          | Interaktion                          | Klecks spielt                                    |
// | H | Game     | „Was ist das?“           | Teaser von G (Handy unter der Decke, Versus)   | Papier  | Violett, Cyan  | Decke, Reiter, App-Knöpfe ab Januar  | sitzt neben dem Handy, reagiert aufs Spiel (K);  |
// |   |          |                          | + zwei App-Knöpfe, die erst im Januar gehen    |         |                |                                      | App-Knopf: ungeduldig tippen, zeigt auf den Platz|
// | 1 | Woche    | „Was kann ich gewinnen?“ | drei Schritte, 50 echte Winner Boxen n. Stufen | Schwarz | Gold           | Stufe antippen: Boxen hüpfen         | Kinnlade über die 50 Boxen; tippt den Hauptgewinn|
// | 2 | Punkte   | „Und die Punkte?“        | schräger Spielzettel „Heute“, Münzen           | Papier  | Violett, Gold  | Games antippen, neuer Tag            | hakt jedes Game ab, Jubel nach dem vierten       |
// | 3 | Doppelt  | „Was bringt das Zocken?“ | Fortschritt „Deine Wochenchallenge“ (Beispiel) | Papier  | Violett, Gold  | Nochmal                              | stupst den Balken an, hakt „geschafft“ ab        |
// | 4 | Brand    | „Was gibt es noch?“      | Brand Games: zwei Beispielkarten, Eckdaten,    | Schwarz | Violett (Stars)| –                                    | Sternaugen, zeigt auf die Sterne, die sich füllen|
// |   |          |                          | Platz „Die ersten Brand Games kommen.“         |         |                |                                      | Nachspiel: drückt der qualifizierten Karte Daumen|
// | 5 | Stars    | „Wie sammle ich Stars?“  | Beispielkarte mit Ablauf, drei Schritte        | Papier  | Violett        | Nochmal                              | stupst die Karte an, hakt „Geschafft!“ ab        |
// | 6 | Einladung| „Jetzt?“                 | One-Message-Shot: Satz, Klecks, Knopf          | Papier  | –              | Knopf                                | Kopfband, strecken, winkt bis Januar             |
// Wochenchallenge 23.11.2026 (Christian Scholz, docs/verlaeufe/2026-11-23-christian-wochenchallenge-website.md §11, §12,
// §17–§20): Aus dem früheren dunklen Abschnitt wird „Jede Woche. 50 Winner Boxen.“ (Klägs-Kern und -Nachspiel bleiben,
// jetzt an den Boxen), dazu „Zocken lohnt sich jetzt doppelt.“. Bausteine in site/arena/woche.js (auch auf Gewinnspiele).
// Brand Games 02.12.2026 (Christian Scholz, docs/verlaeufe/2026-12-02-brand-games/, Community-Briefing §5–§10): bei SNÄGS gibt
// es keine Wettkampf-Events mehr. An ihrer früheren Stelle stehen die Brand Games (#brand-games), die Erklärung
// „So sammelst du Brand Stars“ steht im Fenster #brand-stars; Bausteine in site/arena/brand.js, Daten in brand-games.json.
// Gestrichen gegenüber W-B2: Tintenfang-Probe mit Markenfrage (falsche Aussage „Fragen von Marken bringen im Spiel
// zusätzliche Punkte“; richtig: jedes beendete Game 5 Punkte, bis 4 am Tag, auch bei Niederlage), Raumkacheln, Podest und
// Gastgeber-Plakat.
// Regie R (site/KLECKS-REGIE.md): Headset nur, wenn Klecks wirklich spielt; nie über Text. Die Reaktionen auf das Spiel
// liefert K (site/v2/klecks/spiel.js, spielReaktionen), diese Seite verbindet sie, sobald die Datei da ist.

import { seite, imBild, brumm, hakeAb, hakenSofort, PRIO, naht, feld } from "../v2/start.js";
import { fliegeMuenzen, glanz } from "../../src/snaegs-survey/muenze.js";
import { zeichne, markiere, bereit as strichBereit } from "../v2/strich/index.js";
import { stift } from "../../src/stift/stift.js";
import { muenzfest } from "./muenzfest.js";
import { challengeHandy, setzeStand } from "../v2/challenge/handy.js";
import { kachel } from "../v2/challenge/schirme.js";
import { founderAktiv, LAUNCH_TEXT } from "../founder.js";
import { elemente } from "../v2/klecks/element.js";
import { verteilung, fortschritt, motive } from "./woche.js";
import { sterne, fuelle, liste, fenster, vorschau, buehne, zeichen, REGELN } from "./brand.js";

const $ = (q, r = document) => r.querySelector(q);
const $$ = (q, r = document) => [...r.querySelectorAll(q)];
const REDUZIERT = matchMedia("(prefers-reduced-motion: reduce)").matches;
const warte = (ms) => new Promise((r) => setTimeout(r, REDUZIERT ? 0 : ms));
const mitte = (el) => {
  const r = el.getBoundingClientRect();
  return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
};

const s = seite({ seite: "arena", stimmung: "froh", R: 30, geburt: "[data-geburt]", immerScharf: [".ar-apps__knoepfe", "[data-app-weiter]"] });
window.__ar = { s, app: 0, games: 0 };
// Klägs XL auf den Seiten (Seiten-Konzept 16.11., KONZEPT 5 Arena): jede Handlung an einem Element, Budget in element.js.
// Die Arena lädt Klägs XL erst, seit spiel.js den Zuschauer ohne Gaming-Gag kennt (xl: true).
const E = elemente(s, { seite: "arena", xl: true });
window.__ar.E = E;
for (const k of $$("[data-hauptknopf], [data-vorreg]")) s.tippbar(k, { art: "knopf" });

/* ── H · Daily Challenge (Christian Scholz, Daily-Challenge-Briefing 12/2026 §10.1): ein Handy mit vier Challenge-Kacheln und
   Tagesfortschritt (site/v2/challenge) statt des Game-Trailers mit Blöcken, VS und Kombos. Beim Einscrollen hakt sich die
   dritte Challenge ab. Klägs zeigt beim Eintritt aufs Handy (G1: Kern sofort). ──────────────────────────────────────────── */
const held = $("#game");
feld($("[data-feld]", held), "violett");
const teaserHost = $("[data-teaser]", held);
try {
  challengeHandy(teaserHost, { schirm: "tag", label: "Beispiel: die SNÄGS Daily Challenge in der App. Heute vier Challenges: Snack Memory und Snackdetektiv abgeschlossen, Snack Puzzle und Snack-Suche offen. 2 von 4 Challenges abgeschlossen." });
} catch (e) {
  console.warn("[daily-challenge] Handy", e);
}
s.klecks.then((api) => {
  if (!api) return;
  E.kern("game", teaserHost, { gefuehl: "entschlossen", ersatz: "aufgeregt", bezug: "zeigen", dauer: 1200 });
});

/* ── 10.2 · Jeden Tag etwas Neues: vier Formate, je ein kleines Spielfeld mit echten Produktmotiven ───────────────────── */
const formate = $("#challenges");
if (formate) {
  for (const host of $$("[data-format-bild]", formate)) host.innerHTML = kachel(host.dataset.formatBild);
  imBild(
    formate,
    () =>
      strichBereit.then(() => {
        for (const m of $$("[data-bereich-motiv]", formate)) zeichne(m, m.dataset.bereichMotiv, { groesse: (m.clientWidth || 30) * 0.94, art: "filz", ms: 640, start: "sofort" });
      }),
    { rand: "0px 0px 20% 0px" },
  );
  // Klägs als Gastgeber (§17): Kern beim Eintritt, er zeigt auf das erste Format; beim Verweilen tippt er das Puzzle an
  E.kern("challenges", $("[data-format]", formate) ?? formate, { gefuehl: "aufgeregt", bezug: "zeigen", dauer: 1200 });
  const puzzleKarte = $('[data-format="puzzle"]', formate);
  if (puzzleKarte) E.nachspiel("challenges", puzzleKarte, { gefuehl: "heureka", ersatz: "aha", bezug: "tippen", dauer: 1600 });
}

/* ── V3B 07.11. (CEO 3): „Coming January 2027“ landet als Stempel auf dem Trailer, sobald das Handy im Bild ist ─── */
const arStempel = $("[data-ar-stempel]", held);
if (arStempel) {
  imBild(
    arStempel,
    () => {
      arStempel.classList.add("ist-da");
      brumm(14);
      strichBereit.then(() => {
        const r = $(".ar-stempel__rahmen", arStempel);
        zeichne(r, "stempel", { groesse: r.clientWidth, art: "filz", ms: 520, farbe: "cyan", start: "sofort", warte: REDUZIERT ? 0 : 180 });
      });
    },
    { rand: "0px" },
  );
}

/* ── App-Knöpfe: tippbar, mit Druck, Stempel „ab Januar“ und Federn; sie führen noch nirgends hin ───────────── */
const apps = $(".ar-apps", held);
const appKnoepfe = $$("[data-app]", apps);
const bis = $("[data-app-bis]", apps);
const weiter = $("[data-app-weiter]", apps);
const ansage = $("[data-app-ansage]", apps);
strichBereit.then(() => {
  for (const b of appKnoepfe) {
    const zeichen = $(".ar-app__zeichen", b);
    zeichne(zeichen, `app-${b.dataset.app}`, { groesse: 22, ton: "papier", art: "filz", ms: 640, start: "sicht", warte: b.dataset.app === "android" ? 160 : 0 });
    const st = $(".ar-app__stempel", b);
    zeichne(st, "stempel-januar", { groesse: 112, ton: "papier", farbe: "cyan", art: "sofort", start: "sofort" });
  }
});
const neuStarten = (el, klasse) => {
  el.classList.remove(klasse);
  void el.offsetWidth;
  el.classList.add(klasse);
};
const loslassen = (b) => b.classList.remove("ist-gedrueckt");
for (const b of appKnoepfe) {
  b.addEventListener("pointerdown", () => {
    b.classList.add("ist-gedrueckt");
    brumm(8);
  });
  for (const art of ["pointerup", "pointercancel", "pointerleave"]) b.addEventListener(art, () => loslassen(b));
  b.addEventListener("click", () => tippeApp(b));
}
const stempelUhr = new Map();
let platzUhr = 0;
const appGetippt = new Set();
function tippeApp(b) {
  window.__ar.app++;
  loslassen(b);
  b.classList.remove("ist-verblasst");
  neuStarten(b, "ist-gestempelt");
  // zwei kurze Stöße wie ein „noch nicht“ (vorab.js unterdrückt Vibration bis zur ersten Berührung)
  setTimeout(() => brumm([14, 60, 10]), REDUZIERT ? 0 : 110);
  clearTimeout(stempelUhr.get(b));
  stempelUhr.set(
    b,
    setTimeout(() => {
      b.classList.add("ist-verblasst");
      setTimeout(() => b.classList.remove("ist-gestempelt", "ist-verblasst"), 560);
    }, 2400),
  );
  const geraet = b.dataset.app === "iphone" ? "iPhone" : "Android";
  ansage.textContent = "";
  const bisDahin = founderAktiv() ? "Bis dahin kannst du dich kostenlos voranmelden und als Founder 150 Punkte sichern." : "Bis dahin kannst du dich kostenlos voranmelden.";
  setTimeout(() => (ansage.textContent = `Die App für ${geraet} startet ${LAUNCH_TEXT}. ${bisDahin}`), 60);
  const neu = bis.hidden;
  bis.hidden = false;
  // Klecks kommt herüber, neben den Satz über dem Knopf, der jetzt schon geht (eigene Spalte, nie auf Text);
  // nach dem Moment gibt die Seite ihn wieder frei
  const f = s.api?.fuehrung;
  if (f?.platz) {
    requestAnimationFrame(() => f.platz($("[data-app-sitz]", bis)));
    clearTimeout(platzUhr);
    platzUhr = setTimeout(() => f.platz(null), REDUZIERT ? 2500 : 5600);
  }
  // Seiten-Konzept 16.11.: der gesperrte Knopf wird zum Weg. Kurzes Ups (höchstens 700 ms), dann zeigt Klägs auf
  // „Jetzt voranmelden“ und zwinkert; je Knopf einmal, danach nur eine kleine Quittung mit Blick
  if (!appGetippt.has(b)) {
    appGetippt.add(b);
    E.antwort(weiter, { gefuehl: "ups", bezug: "zeigen", dauer: 1200, danach: { gefuehl: "zwinkern" } });
  } else E.antwort(b, { gefuehl: "nicken", bezug: "blick" });
  if (neu && innerWidth < 900) {
    // der Weg erscheint unter den Knöpfen: so weit scrollen, dass er ganz im Bild ist
    requestAnimationFrame(() => {
      const r = bis.getBoundingClientRect();
      const ueber = r.bottom - (innerHeight - 76);
      if (ueber > 0) scrollBy({ top: ueber, behavior: REDUZIERT ? "auto" : "smooth" });
    });
  }
}
s.tippbar(weiter, { art: "knopf" });
// Die App-Knöpfe sind der Aufruf oben: solange sie im Bild sind, steht keine Daumenleiste über ihnen
s.rahmen.then((r) => {
  const daumen = r?.api?.daumen;
  if (!daumen?.verberge) return;
  const io = new IntersectionObserver((es) => daumen.verberge("apps", es[es.length - 1].isIntersecting), { rootMargin: "-56px 0px 0px 0px" });
  io.observe($(".ar-apps__knoepfe", held));
});

/* ── 1 · Wochenchallenge (Nacht, Christian §11): drei Schritte und die 50 Winner Boxen nach Stufen ─────────────── */
const woche = $("#wochenchallenge");
motive(woche);
const boxenEl = $("[data-wc-verteilung]", woche);
const boxen = verteilung(boxenEl, { s });
window.__ar.woche = boxen;
// Kern beim Eintritt (Bestand aus dem früheren dunklen Abschnitt, Seiten-Konzept 16.11./KR 17.11.): Staunen mit großen Augen, ohne
// Arm, jetzt über die 50 Winner Boxen statt über den vollen Raum (#game davor zeigt, #punkte danach tippt). Am Handy liegt
// die Verteilung beim Eintritt noch unter dem Bild: element.js nimmt dann die Überschrift, bis die Boxen da sind.
E.kern("wochenchallenge", boxenEl ?? $(".wc-unter", woche), { gefuehl: "kinnlade", ersatz: "aufgeregt", bezug: "blick", dauer: 1300 });
// sobald die Boxen im Bild sind, streicht sein Blick über sie, während sie Stufe für Stufe auftreten (Aufmerksamkeit)
let boxenGesehen = false;
if (boxenEl)
  imBild(
    boxenEl,
    () =>
      setTimeout(() => {
        if (boxenGesehen) return;
        boxenGesehen = true;
        s.api?.klecks?.aufmerksamkeit?.streiche?.(boxenEl, 1400);
      }, REDUZIERT ? 0 : 100),
    { rand: "0px 0px -10% 0px" },
  );
// Nachspiel (Bestand: „er tippt die oberste Zeile an und funkelt“): jetzt der erste Hauptgewinn, die Premium Winner Box 50 €
const hauptgewinn = $("[data-wc-stufe]", woche);
E.nachspiel("wochenchallenge", hauptgewinn, { gefuehl: "funkeln", ersatz: "stolz", bezug: "tippen", dauer: 2000 });
// Antippen einer Stufe: die Boxen hüpfen (woche.js), Klägs drückt bei den Hauptgewinnen die Daumen, sonst freut er sich mit
for (const st of boxen?.stufen ?? []) {
  st.addEventListener("click", () => {
    const haupt = st.classList.contains("wc-preis");
    E.antwort(st, haupt ? { gefuehl: "daumen-druecken", ersatz: "vorfreude", bezug: "blick" } : { gefuehl: "aufgeregt", bezug: "blick" });
  });
}

/* ── 10.3 · Punkte: „Deine heutigen Challenges“ (Briefing §10.3). Zwei sind schon abgeschlossen, die offenen hakt man
   selbst ab; das kleine Handy daneben zählt mit (2 → 3 → 4 von 4). Punkte ohne Werte je Challenge (Tageslimit im Wiki). ── */
const punkte = $("#punkte");
const zeilen = $$("[data-zeile]", punkte);
const summeEl = $("[data-summe]", punkte);
const fuss = $("[data-zettel-fuss]", punkte);
const neuerTag = $("[data-neuer-tag]", punkte);
const FUSS = fuss.textContent;
let summe = 0;
let tag = 0;
/** Zeilen, die beim Laden schon abgeschlossen sind (data-fertig): Haken steht, gezählt, ohne Münzflug */
for (const z of zeilen.filter((z) => z.hasAttribute("data-fertig"))) {
  z.classList.add("ist-gezaehlt");
  z.setAttribute("aria-pressed", "true");
  const k = $("[data-kasten]", z);
  imBild(z, () => hakenSofort(k), { rand: "0px" });
  summe++;
}
summeEl.textContent = String(summe);
const fertigIds = () => zeilen.filter((z) => z.classList.contains("ist-gezaehlt")).map((z) => z.dataset.dcId);
/** Seiten-Konzept 16.11. (#punkte): nach dem Haken (Klägs hakt das Game ab) je Zeile eine kleine Quittung „verstanden“;
 *  nach dem vierten Game sitzt der Lohn am Zähler: punkte-rausch (Ersatz jubel), Gold nur hier (E.zahl) */
function quittiere(z, i) {
  if (i < zeilen.length - 1) return E.serie(`games-${tag}`, i, zeilen.length, { gefuehl: "verstanden", bezug: "blick", el: z }, null);
  return E.zahl(summeEl, { von: summe - 1, auf: summe }, { gefuehl: "punkte-rausch", ersatz: "jubel", bezug: "blick" });
}
// KS 17.11. (Chris: „Beginne die Action grundsätzlich schneller; Menschen scrollen nicht in Slowmo“): eigener Kern beim
// Eintritt (vorher keiner; die erste Handlung war „Punktekonto markern“, 1,8 s nach dem Eintritt, wenn der Satz im Lesebereich
// stand): neugierig, er zeigt auf das erste Game des Spielzettels (wie Rewards #punkte auf die erste Quelle)
E.kern("punkte", zeilen[0] ?? punkte, { gefuehl: "heureka", ersatz: "aha", bezug: "tippen", dauer: 1200 }); // 17.11.: XL, „Punkte auch fürs Verlieren“; KR 17.11. abends (Chris: „Vieles sieht einfach identisch aus“): eigener Bezug je Sektion, Nachbarn nicht gleich: tippt die erste Zeile an
const zaehle = () => zeilen.filter((z) => z.classList.contains("ist-gezaehlt")).length;
for (const z of zeilen) {
  s.tippbar(z, { art: "chip" });
  z.addEventListener("click", async () => {
    // schon gezählt: kleine Quittung mit Blick (KONZEPT 3: Antwort auf jeden Tipp, Blick/Mimik sofort)
    if (z.classList.contains("ist-gezaehlt")) return void E.antwort(z, { gefuehl: "nicken", bezug: "blick" });
    z.classList.add("ist-gezaehlt");
    z.setAttribute("aria-pressed", "true");
    window.__ar.games = zaehle();
    const wie = $(".ar-zeile__wie", z);
    if (wie) wie.textContent = "abgeschlossen";
    if (spielHandy) setzeStand(spielHandy, fertigIds());
    brumm(12);
    const kasten = $("[data-kasten]", z);
    const i = zaehle() - 1;
    let quittiert = false;
    const quittung = () => {
      if (quittiert) return;
      quittiert = true;
      if (i < zeilen.length - 1) quittiere(z, i);
      else if (summe >= zeilen.length) quittiere(z, i);
      else quittiert = false;
    };
    hakeAb(s, kasten, { art: "haken", prio: PRIO.nutzer, nachher: async () => void setTimeout(quittung, 0) });
    // kommt Klägs nicht zum Haken (beschäftigt), quittiert er trotzdem
    setTimeout(quittung, REDUZIERT ? 400 : 2600);
    // UB: gezählt = Tinte mit gezogener Gold-Unterstreichung (Asset-Datenbank), statt Gold als Schrift auf Papier
    const plusEl = $("[data-plus]", z);
    let strich = $(".ar-zeile__strich", plusEl);
    if (!strich) {
      strich = document.createElement("span");
      strich.className = "ar-zeile__strich";
      strich.setAttribute("aria-hidden", "true");
      plusEl.append(strich);
    }
    strichBereit.then(() => zeichne(strich, "unterstreichung", { groesse: strich.clientWidth, farbe: "gold", art: "filz", ms: 420, start: "sofort", warte: 380 }));
    const von = mitte($("[data-plus]", z));
    glanz(von.x, von.y);
    await fliegeMuenzen({ von, nach: mitte(summeEl), anzahl: 2, abstand: 70, onLand: () => brumm(6) });
    summe += 1;
    summeEl.textContent = String(summe);
    if (zaehle() === zeilen.length && neuerTag.hidden) {
      fuss.textContent = "Alle vier geschafft. Morgen warten vier neue Challenges.";
      neuerTag.hidden = false;
    }
  });
}
/* ── 10.3b · das kleine Handy mit der Tagesübersicht spielt mit: jeder Haken am Zettel hakt dort dieselbe Challenge ab ── */
const handyHost = $("[data-punkte-handy]", punkte);
let spielHandy = null;
if (handyHost) {
  try {
    spielHandy = challengeHandy(handyHost, { schirm: "tag", bsp: false, abhaken: false, label: "Beispiel: die Tagesübersicht der Daily Challenge, sie zählt mit dem Zettel mit." });
  } catch (e) {
    console.warn("[daily-challenge] Handy am Zettel", e);
  }
}

/* ── 2c · 08.11. (Chris): „Diesen Teil bitte highlighten. Lass da doch mal auch gerne den Klägs drüber fliegen und das
   Text markern.“ Klägs wird zum Strich (Malen-Modus, Träger „klecks“) und fliegt Zeile für Zeile über den Satz zum
   Punktekonto; der goldene Textmarker der Strich-Engine folgt ihm genau dort, wo er gerade ist (die Tinte des Stifts
   bleibt unsichtbar, wie bei „Klägs zeichnet“). Danach widmet er sich wieder dem Spielzettel. ─────────────────────── */
const kontoSatz = $(".ar-punkte__box", punkte);
let kontoMarker = null;
if (kontoSatz)
  imBild(
    kontoSatz,
    () =>
      strichBereit.then(() => {
        kontoMarker = markiere(kontoSatz, "gold", { start: REDUZIERT ? "sofort" : false, hoehe: 0.52 });
        if (REDUZIERT) return;
        // Rückfall: fliegt er nicht binnen 4 s los (Regie belegt, kein Klägs), läuft der Marker allein
        const allein = setTimeout(() => kontoMarker?.fahre && laufAllein(kontoMarker), 4000);
        s.tu(
          async ({ klecks: k, signal }) => {
            if (!k?.da || signal?.aborted) return false;
            clearTimeout(allein);
            const host = kontoSatz.offsetParent ?? kontoSatz.parentElement;
            const hb = host.getBoundingClientRect();
            const range = document.createRange();
            range.selectNodeContents(kontoSatz);
            const zeilenR = [...range.getClientRects()].filter((q) => q.width > 4);
            if (!zeilenR.length) return false;
            const striche = zeilenR.map((q) => {
              const y = q.top - hb.top + q.height * 0.56;
              const x0 = q.left - hb.left - 2;
              const x1 = q.right - hb.left + 4;
              const pts = [];
              for (let x = x0; x <= x1; x += 6) pts.push([x, y + Math.sin(x / 37) * 0.8]);
              return { pts, r: 1.6, vmax: 2.2, schwung: true };
            });
            k.ausflug = true;
            const h = stift.zeichne(host, striche, { traeger: "klecks", spur: "regie", stimmung: "froh", pad: 8, sammeln: 220, formen: 460 });
            if (h.spur?.canvas) h.spur.canvas.style.visibility = "hidden";
            let ende = false;
            // M2 08.11. (Handy): Scrollt man weiter, bevor er durch ist, hing Klägs als Stiftspitze am oberen Rand über
            // fremdem Text (der Satz war schon aus dem Bild) und kam zu spät zum Münzfest. Abbruch der Regie (z. B. die
            // Bühne darunter ruft ihn) oder Satz aus dem Bild → Flug sofort beenden, der Marker läuft im finally zu Ende.
            let abgebrochen = false;
            const abbrechen = () => !ende && ((abgebrochen = true), h.entferne());
            signal?.addEventListener("abort", abbrechen, { once: true });
            const ausDemBild = () => {
              const q = kontoSatz.getBoundingClientRect();
              if (q.bottom < 64 || q.top > innerHeight) abbrechen();
            };
            addEventListener("scroll", ausDemBild, { passive: true });
            const n = striche.length;
            const takt = () => {
              if (ende) return;
              const a = stift.auf;
              const p = stift.prog;
              if (a && a.spur === h.spur && p && p.si >= 0 && p.st?.samples?.length) kontoMarker.fahre((a.si + p.si / Math.max(1, p.st.samples.length - 1)) / n);
              requestAnimationFrame(takt);
            };
            requestAnimationFrame(takt);
            try {
              await h.fertig;
            } finally {
              ende = true;
              removeEventListener("scroll", ausDemBild);
              signal?.removeEventListener("abort", abbrechen);
              kontoMarker.fahre(1);
              h.spur?.entferne?.();
              k.ausflug = false;
            }
            if (abgebrochen) return false;
            k.fuehle?.("zufrieden");
            // danach wieder der Spielzettel: Blick auf das erste offene Game
            const offen = zeilen.find((z) => !z.classList.contains("ist-gezaehlt"));
            if (offen) setTimeout(() => s.api?.fuehrung?.ziel?.(offen, 1), 900);
            return true;
          },
          { prio: PRIO.seite, name: "Punktekonto markern", verfall: 8000 },
        );
      }),
    { rand: "-22% 0px -22% 0px" },
  );
/** Marker ohne Klägs: Zeile für Zeile in 1,4 s */
function laufAllein(m) {
  const t0 = performance.now();
  const bild = (now) => {
    const u = Math.max(0, Math.min(1, (now - t0) / 1400)); // nie negativ (rAF-Zeitstempel unter Last vor t0)
    m.fahre(u);
    if (u < 1) requestAnimationFrame(bild);
  };
  requestAnimationFrame(bild);
}

s.tippbar(neuerTag, { art: "knopf" });
neuerTag.addEventListener("click", () => {
  brumm(10);
  // Seiten-Konzept 16.11.: ein neuer Tag beginnt, er streckt sich
  E.antwort(neuerTag, { gefuehl: "strecken", bezug: "blick" });
  tag++;
  summe = 0;
  summeEl.textContent = "0";
  window.__ar.games = 0;
  if (spielHandy) setzeStand(spielHandy, []);
  for (const z of zeilen) {
    z.classList.remove("ist-gezaehlt");
    z.removeAttribute("aria-pressed");
    const wie = $(".ar-zeile__wie", z);
    if (wie) wie.textContent = "offen";
    const k = $("[data-kasten]", z);
    delete k.dataset.gehakt;
    k.classList.remove("ist-css-haken");
    k.querySelectorAll("canvas, .stift-spur").forEach((c) => c.remove());
    $(".ar-zeile__strich", z)?.remove();
  }
  fuss.textContent = "Ein neuer Tag, vier neue Challenges. " + FUSS;
  neuerTag.hidden = true;
  zeilen[0].focus({ preventScroll: true });
});
// Pfeile der Wege aus der Asset-Datenbank, gezogen, sobald sie im Bild sind
for (const el of $$(".ar-weg [data-motiv]")) {
  const ton = el.closest(".v2-nacht") ? "papier" : "tinte";
  imBild(el, () => strichBereit.then(() => zeichne(el, el.dataset.motiv, { groesse: el.clientWidth, ton, art: "filz", ms: 420, start: "sofort" })), { rand: "0px" });
}
s.zeichner.then(() => naht(punkte, "violett"));

/* ── 10.4 · Deine täglichen Challenges. Deine wöchentlichen Gewinnchancen. (Briefing §10.4): Fortschritt als Beispiel ── */
// Kern beim Eintritt: er stupst den Balken an (eigener Bezug, #punkte davor tippt), der Balken füllt sich in Fünferschritten
// bis 125; dann hakt er „Wochenchallenge geschafft!“ ab und freut sich am Zähler (woche.js)
const doppelt = $("#doppelt");
feld($("[data-feld]", doppelt), "gold");
window.__ar.fortschritt = fortschritt($("[data-wc-fortschritt]", doppelt), {
  s,
  E,
  sektion: "doppelt",
  kern: { gefuehl: "daumen-druecken", ersatz: "vorfreude", bezug: "stupsen", dauer: 1200 },
});

/* ── 4 · Brand Games (02.12.2026, Briefing §7–§9, §18): EINE kurze Sektion (Chris 02.12. abends, dritte Runde: „Pack bitte
   diese Sektion irgendwie hinter ein Modalfenster … darüber ein prominenter Button“): Kopf, Reihe dreier Marken, Knopf
   „So sammelst du Brand Stars“, Kennzeichnung. Der Schritt-Selektor mit Handy steht im Fenster #brand-stars ─── */
const brand = $("#brand-challenges");
const brandFenster = $("#brand-stars");
motive(brand);
motive(brandFenster);
// Platz: heute die Kennzeichnung der Beispiele; sobald brand-games.json Kampagnen trägt, stehen dort ihre Karten und die
// fiktiven Beispiele der Reihe treten zurück (das Fenster bleibt Erklärung)
if (liste($("[data-bg-liste]", brand)).length) $("[data-bg-reihe]", brand)?.setAttribute("hidden", "");
// nur Staging und lokal (?brand=zustaende): alle Zustände der Kampagnenkarte aus §18 mit Beispieldaten
vorschau(brand);
// Beispielkarten (nüssje auf der Bühne, sprüdje und Beerle als Mini-Karten [data-bg-reihe]): zehn Brand Stars je Karte als 3D-Token
// in der Farbe der Marke (03.12., site/v2/standbild/brand-star/, offen = geprägte Mulde); die nüssje-Karte sammelt beim Eintritt 5
// ein (Stand im Game), dann springt in der Schleife Game → Stars der sechste als Token aus dem Handy in Platz 6 (brand.js buehne;
// reduzierte Bewegung: steht auf 6)
const beispielA = $("[data-bg-fuellen]", brand);
const sterneA = sterne(beispielA, 0);
const zahlA = beispielA?.closest(".bg-karte")?.querySelector("[data-bg-zahl]");
const zielA = 5;
if (zahlA) zahlA.textContent = "0";
for (const el of $$("[data-bg-reihe] [data-bg-sterne]:not([data-bg-fuellen])", brand)) sterne(el);
// Konto über der nüssje-Karte: Brand-Star-Token in nüssje-Rot neben der 3D-Münze, zwei gerenderte Stücke (Chris 03.12.)
for (const el of $$("[data-bg-zeichen]", brand)) zeichen(el);
window.__ar.brand = { sterneA, regeln: REGELN, buehne: buehne($(".bg-buehne", brand), { st: sterneA, zahl: zahlA }) };
// Kern beim Eintritt (G1, Briefing §8): Sternaugen, er schaut von seinem Sitz über der nüssje-Karte (data-sitz brand) auf ihre
// Sterne, die sich gleichzeitig füllen. Nur der Blick, kein Hinhüpfen: Beim Zeigen wählte platzAn (cta-boost.js, prüft nur
// Schrift und Tap-Ziele) einen Platz an den Sternen und er stand auf ihnen (live 02.12., 390 px) bzw. auf der Kartenecke (1440)
E.kern("brand-games", beispielA ?? brand, { gefuehl: "aufgeregt", bezug: "blick", dauer: 1300 });
if (beispielA) imBild(beispielA, () => setTimeout(() => sterneA.stand === 0 && fuelle(sterneA, zielA, { zahl: zahlA }), REDUZIERT ? 0 : 260), { rand: "0px 0px -8% 0px" });
// Nachspiel beim Verweilen: er liebäugelt mit dem Knopf „So sammelst du Brand Stars“ (Chris: „Ein bisschen einladend.“), mit
// funkelnden Augen von seinem Sitz aus (Blick, kein Platzwechsel an Karte oder Knopf)
const brandKnopf = $("[data-bg-fenster-auf]", brand);
if (brandKnopf) E.nachspiel("brand-games", brandKnopf, { gefuehl: "funkeln", ersatz: "stolz", bezug: "blick", dauer: 1500 });
// Fenster mit dem Schritt-Selektor (§8, G27): eigenes Handy, eigene nüssje-Karte; beim Öffnen ein Durchlauf
// beim Öffnen ruht die Bühne dahinter (ein laufender Flug endet sauber im Endzustand)
window.__ar.fenster = fenster(brandFenster, { knoepfe: [brandKnopf].filter(Boolean), sektion: brand, beimOeffnen: () => window.__ar.brand?.buehne?.ruhe?.() });
window.__ar.demo = window.__ar.fenster?.demo ?? null;

// Alte Sprungmarken (Sonderturniere, Brand Games: Wiki, Labor, Lesezeichen, geteilte Links) landen bei den Brand Challenges
if (location.hash === "#sonderturniere" || location.hash === "#brand-games") {
  history.replaceState(history.state, "", location.pathname + location.search + "#brand-challenges");
  requestAnimationFrame(() => brand?.scrollIntoView({ block: "start" }));
}

/* ── 5 · Schluss: Klägs' Münzfest (08.11., Chris), seine einzige Animation hier, jedes Mal beim Hineinscrollen ─── */
// Münzregen sofort → er holt sie, reibt sich die Hände → wirft sie hoch, Jubelsprung → zeigt auf die Reward Box, die
// Münzen fliegen hinein, die Box hüpft und blitzt → verliebt (arena/muenzfest.js)
window.__ar.fest = muenzfest($("#einladung"), s);
