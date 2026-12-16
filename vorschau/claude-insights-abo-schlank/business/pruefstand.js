// Prüfstand der Business-Seite: nur mit ?pruefstand=<seed> in der Adresse (index.html lädt die Datei sonst nie).
// Macht die Seite reproduzierbar, damit zwei Builds Bild für Bild verglichen werden können (werkzeug/pruefen/paritaet.mjs):
//   · Zufall: Math.random und crypto.getRandomValues aus dem Seed, je virtuellem Bild neu gesät (Seed, Bildnummer). Echte
//     Ereignisse zwischen zwei Bildern und ein Zufallsaufruf mehr oder weniger verschieben so höchstens dieses eine Bild.
//   · Uhr: performance.now, Date, setTimeout/-Interval, requestAnimationFrame und requestIdleCallback laufen auf einer
//     virtuellen Uhr, die steht, bis jemand sie weiterdreht. Web- und CSS-Animationen folgen ihr (playState meldet weiter
//     „running“), Intersection- und ResizeObserver liefern zu Beginn des nächsten virtuellen Bilds, Videos bleiben auf
//     ihrem ersten Bild, Scrollen springt statt zu gleiten.
//   · &t=<sekunden>: dreht die Uhr nach dem Laden selbst bis t und bleibt dort stehen (html[data-pruefstand="steht"]).
//   · window.__pruefstand: { seed, jetzt(), lauf(ms), bilderFertig(), offen() } für Prüfskripte. lauf(ms) dreht Bild für Bild (1/60 s),
//     wartet je Bild auf ein echtes Bild des Browsers, auf Worker-Antworten und, wenn ein Prüfskript __pruefstandNetz
//     bereitstellt (Zahl offener Anfragen), auf das Netz.
(() => {
  const such = new URLSearchParams(location.search);
  const seed = such.get("pruefstand");
  if (seed === null) return;
  const html = document.documentElement;
  html.dataset.pruefstand = "laeuft";

  /* ── Zufall ── */
  let s = 0;
  const saeen = (teil) => {
    s = 2166136261;
    for (const z of `${seed}|${teil}`) s = Math.imul(s ^ z.charCodeAt(0), 16777619);
  };
  const zufall = () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  saeen("start");
  Math.random = zufall;
  if (globalThis.crypto) {
    crypto.getRandomValues = (feld) => {
      const max = 2 ** (8 * feld.BYTES_PER_ELEMENT);
      for (let i = 0; i < feld.length; i++) feld[i] = typeof feld[i] === "bigint" ? BigInt(Math.floor(zufall() * 2 ** 32)) : Math.floor(zufall() * max);
      return feld;
    };
    crypto.randomUUID = () => "10000000-1000-4000-8000-100000000000".replace(/[018]/g, (c) => (+c ^ (Math.floor(zufall() * 16) >> (+c / 4))).toString(16));
  }

  /* ── Uhr ── */
  const BILD = 1000 / 60;
  const EPOCHE = Date.UTC(2026, 11, 16, 9, 0, 0);
  const echt = { raf: requestAnimationFrame.bind(window), st: setTimeout.bind(window), now: performance.now.bind(performance) };
  let jetzt = 0;
  let bildNr = 0;
  let id = 1;
  let reihe = 0;
  let tiefe = 0;
  const timer = new Map();
  let bilder = new Map();
  let post = [];

  performance.now = () => jetzt;
  const D = Date;
  function VDate(...a) {
    if (!new.target) return new D(EPOCHE + jetzt).toString();
    return a.length ? new D(...a) : new D(EPOCHE + jetzt);
  }
  VDate.prototype = D.prototype;
  Object.setPrototypeOf(VDate, D);
  VDate.now = () => EPOCHE + jetzt;
  window.Date = VDate;

  const plane = (fn, ms, args, intervall) => {
    const nr = id++;
    const dauer = Math.max(tiefe >= 5 ? 4 : 0, Number(ms) || 0);
    timer.set(nr, { zeit: jetzt + dauer, fn: typeof fn === "function" ? fn : new Function(String(fn)), args, intervall: intervall ? Math.max(4, dauer) : null, reihe: reihe++, tiefe: tiefe + 1 });
    return nr;
  };
  window.setTimeout = (fn, ms, ...args) => plane(fn, ms, args, false);
  window.setInterval = (fn, ms, ...args) => plane(fn, ms, args, true);
  window.clearTimeout = window.clearInterval = (nr) => void timer.delete(nr);
  window.requestAnimationFrame = (fn) => {
    const nr = id++;
    bilder.set(nr, fn);
    return nr;
  };
  window.cancelAnimationFrame = (nr) => void bilder.delete(nr);
  window.requestIdleCallback = (fn) => plane(() => fn({ didTimeout: false, timeRemaining: () => 50 }), 1, [], false);
  window.cancelIdleCallback = window.clearTimeout;

  /* Beobachter liefern zu Beginn des nächsten virtuellen Bilds (nicht im echten Bildtakt des Browsers) */
  for (const name of ["IntersectionObserver", "ResizeObserver"]) {
    const Ur = window[name];
    if (!Ur) continue;
    window[name] = class extends Ur {
      constructor(fn, o) {
        const halter = {};
        super((eintraege) => post.push(() => fn.call(halter.selbst, eintraege, halter.selbst)), o);
        halter.selbst = this;
      }
    };
  }

  /* Asynchrone Dienste des Browsers (Dekodieren, Bitmaps, Fetch, Blobs, Schriften) zählen als offen; ihr Ergebnis kommt zu
     Beginn des nächsten virtuellen Bilds an, nie mitten zwischen zwei Bildern in echter Zeit */
  let arbeit = 0;
  const offen = new Set();
  const verzoegere = (p) => {
    const op = { seit: echt.now() };
    offen.add(op);
    return new Promise((ja, nein) =>
      p.then(
        (v) => (offen.delete(op), post.push(() => ja(v))),
        (e) => (offen.delete(op), post.push(() => nein(e))),
      ),
    );
  };
  const umhuelle = (obj, name) => {
    const alt = obj?.[name];
    if (typeof alt === "function") obj[name] = function (...a) { return verzoegere(alt.apply(this, a)); };
  };
  const dekodiere = HTMLImageElement.prototype.decode;
  umhuelle(window, "fetch");
  umhuelle(window, "createImageBitmap");
  umhuelle(HTMLImageElement.prototype, "decode");
  for (const n of ["json", "text", "blob", "arrayBuffer"]) umhuelle(Response.prototype, n);
  for (const n of ["text", "arrayBuffer"]) umhuelle(Blob.prototype, n);
  umhuelle(window.OffscreenCanvas?.prototype, "convertToBlob");
  umhuelle(window.FontFace?.prototype, "load");
  umhuelle(document.fonts, "load");
  const toBlob = HTMLCanvasElement.prototype.toBlob;
  HTMLCanvasElement.prototype.toBlob = function (fn, ...a) {
    verzoegere(new Promise((r) => toBlob.call(this, r, ...a))).then(fn);
  };

  /* Worker-Antworten zählen wie offene Anfragen */
  const W = window.Worker;
  if (W) {
    window.Worker = class extends W {
      constructor(...a) {
        super(...a);
        this.offen = 0;
        this.addEventListener("message", () => {
          if (this.offen > 0) (this.offen--, arbeit--);
        });
      }
      postMessage(...a) {
        this.offen++;
        arbeit++;
        return super.postMessage(...a);
      }
      terminate() {
        arbeit -= this.offen;
        this.offen = 0;
        return super.terminate();
      }
    };
  }

  /* Scrollen springt (gleitendes Scrollen liefe in echter Zeit) */
  const hart = (o) => (o && typeof o === "object" && o.behavior === "smooth" ? { ...o, behavior: "instant" } : o);
  for (const [ziel, namen] of [[window, ["scrollTo", "scroll", "scrollBy"]], [Element.prototype, ["scrollTo", "scroll", "scrollBy", "scrollIntoView"]]]) {
    for (const n of namen) {
      const alt = ziel[n];
      if (typeof alt === "function") ziel[n] = function (a, ...r) { return alt.call(this, hart(a), ...r); };
    }
  }
  const stil = document.createElement("style");
  stil.textContent = "html,body,*{scroll-behavior:auto!important}";
  (document.head ?? html).append(stil);

  /* Videos bleiben auf dem ersten Bild */
  HTMLMediaElement.prototype.play = function () {
    return Promise.resolve();
  };
  const videosAnhalten = () => {
    for (const v of document.querySelectorAll("video")) {
      if (!v.paused) {
        HTMLMediaElement.prototype.pause.call(v);
        v.currentTime = 0;
      }
    }
  };

  /* Animationen (CSS und Web Animations) folgen der virtuellen Uhr: intern angehalten, Zeit je Bild gesetzt.
     Lokale Zeit = basis + (jetzt − ab) × rate, solange sie läuft. */
  const AP = Animation.prototype;
  const ur = { play: AP.play, pause: AP.pause, finish: AP.finish, reverse: AP.reverse, cancel: AP.cancel, upr: AP.updatePlaybackRate };
  const zeitDesc = Object.getOwnPropertyDescriptor(AP, "currentTime");
  const rateDesc = Object.getOwnPropertyDescriptor(AP, "playbackRate");
  const zustandDesc = Object.getOwnPropertyDescriptor(AP, "playState");
  const lage = new WeakMap();
  const zeitVon = (a) => zeitDesc.get.call(a);
  const zustandVon = (a) => zustandDesc.get.call(a);
  const kenne = (a) => {
    let z = lage.get(a);
    if (!z) {
      const zu = zustandVon(a);
      z = { basis: a.pending ? zeitVon(a) ?? 0 : 0, ab: jetzt + (a.pending ? BILD : 0), rate: rateDesc.get.call(a), lief: zu === "running", fertig: zu === "finished" };
      lage.set(a, z);
      if (z.lief) ur.pause.call(a);
    }
    return z;
  };
  const halte = (a, z) => {
    z.basis = zeitVon(a) ?? 0;
    z.ab = jetzt;
  };
  const laufe = (a, z) => {
    halte(a, z);
    z.lief = true;
    z.fertig = false;
    ur.pause.call(a);
  };
  AP.play = function () {
    const z = kenne(this);
    ur.play.call(this);
    laufe(this, z);
  };
  AP.pause = function () {
    const z = kenne(this);
    ur.pause.call(this);
    z.lief = false;
    halte(this, z);
  };
  AP.reverse = function () {
    const z = kenne(this);
    ur.reverse.call(this);
    z.rate = rateDesc.get.call(this);
    laufe(this, z);
  };
  AP.finish = function () {
    kenne(this).fertig = true;
    ur.finish.call(this);
  };
  AP.cancel = function () {
    lage.delete(this);
    ur.cancel.call(this);
  };
  AP.updatePlaybackRate = function (r) {
    kenne(this).rate = r;
    ur.upr.call(this, r);
  };
  const eigenschaft = (name, desc, get, set) => Object.defineProperty(AP, name, { configurable: true, enumerable: desc.enumerable, get, set });
  eigenschaft("currentTime", zeitDesc, function () {
    return zeitVon(this);
  }, function (v) {
    const z = kenne(this);
    zeitDesc.set.call(this, v);
    halte(this, z);
    z.fertig = false;
  });
  eigenschaft("playbackRate", rateDesc, function () {
    return rateDesc.get.call(this);
  }, function (v) {
    kenne(this).rate = v;
    rateDesc.set.call(this, v);
  });
  eigenschaft("playState", zustandDesc, function () {
    const z = lage.get(this);
    const wirklich = zustandVon(this);
    return z?.lief && !z.fertig && wirklich === "paused" ? "running" : wirklich;
  });
  function animationen() {
    for (const a of document.getAnimations()) {
      if (a.timeline !== document.timeline || zustandVon(a) === "idle") continue;
      const z = kenne(a);
      if (!z.lief && !z.fertig && zustandVon(a) === "running") laufe(a, z);
      if (!z.lief || z.fertig) continue;
      const lokal = z.basis + Math.max(0, jetzt - z.ab) * z.rate;
      const ende = a.effect?.getComputedTiming().endTime ?? Infinity;
      if ((z.rate > 0 && lokal >= ende) || (z.rate < 0 && lokal <= 0)) {
        z.fertig = true;
        ur.finish.call(a);
      } else zeitDesc.set.call(a, lokal);
    }
  }

  /* Wache in jedem echten Bild, vor Stil, Layout und Beobachtern: neue Animationen (etwa nach einem Klick oder Hover des
     Prüfskripts) stehen sofort auf der virtuellen Uhr, bevor jemand einen Zwischenstand misst */
  const wache = () => {
    animationen();
    echt.raf(wache);
  };
  echt.raf(wache);

  /* ── Ein Bild weiterdrehen: Beobachter, fällige Timer (nach Zeit), Animationen, Bild-Rückrufe ── */
  const melde = (e) => (window.reportError ? reportError(e) : console.error(e));
  async function rufe(fn, args, t) {
    const vorher = tiefe;
    tiefe = t;
    try {
      fn(...args);
    } catch (e) {
      melde(e);
    } finally {
      tiefe = vorher;
    }
    for (let i = 0; i < 8; i++) await null;
  }
  async function bild() {
    const ziel = ++bildNr * BILD;
    saeen(bildNr);
    const meldungen = post;
    post = [];
    for (const f of meldungen) await rufe(f, [], 0);
    for (;;) {
      let k = null;
      let t = null;
      for (const [n, v] of timer) if (v.zeit <= ziel && (!t || v.zeit < t.zeit || (v.zeit === t.zeit && v.reihe < t.reihe))) (k = n), (t = v);
      if (!t) break;
      jetzt = Math.max(jetzt, t.zeit);
      if (t.intervall !== null) {
        t.zeit += t.intervall;
        t.reihe = reihe++;
      } else timer.delete(k);
      await rufe(t.fn, t.args ?? [], t.tiefe);
    }
    jetzt = ziel;
    animationen();
    const jetztBilder = bilder;
    bilder = new Map();
    for (const fn of jetztBilder.values()) await rufe(fn, [jetzt], 0);
    animationen();
    videosAnhalten();
    saeen(`nach ${bildNr}`);
  }
  const echtesBild = () => new Promise((r) => echt.raf(() => echt.st(r, 0)));
  const ruhig = async () => {
    const netz = typeof window.__pruefstandNetz === "function" ? window.__pruefstandNetz : async () => 0;
    const wartet = async () => arbeit > 0 || [...offen].some((op) => echt.now() - op.seit < 4000) || (await netz()) > 0;
    // ruhig erst, wenn nach dem letzten Abruf auch ein echtes Bild lang nichts Neues startet (Module laden ihre Abhängigkeiten nach)
    let gewartet = false;
    for (let i = 0; i < 800; i++) {
      if (await wartet()) {
        gewartet = true;
        await new Promise((r) => echt.st(r, 10));
      } else if (!gewartet) return;
      else {
        await echtesBild();
        if (!(await wartet())) return;
      }
    }
  };
  let kette = Promise.resolve();
  const lauf = (ms) =>
    (kette = kette.then(async () => {
      await echtesBild();
      await echtesBild();
      animationen();
      for (let n = Math.round(ms / BILD); n > 0; n--) {
        await ruhig();
        await bild();
        await echtesBild();
      }
      await ruhig();
      await echtesBild();
      return jetzt;
    }));
  const bilderFertig = () => Promise.all([...document.images].filter((i) => i.complete && i.naturalWidth).map((i) => dekodiere.call(i).catch(() => {})));
  window.__pruefstand = { seed, jetzt: () => jetzt, lauf, bilderFertig, offen: () => ({ timer: timer.size, bilder: bilder.size, arbeit, dienste: offen.size }) };

  const t = such.get("t");
  if (t !== null) {
    const los = () => document.fonts.ready.then(() => lauf(Math.max(0, +t || 0) * 1000)).then(() => (html.dataset.pruefstand = "steht"));
    if (document.readyState === "complete") los();
    else addEventListener("load", () => echt.st(los, 0), { once: true });
  }
})();
