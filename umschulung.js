// ===================== Umschulung: Leiste unten, Heute, Lernen, Prüfungen, Nachschlagen =====================
// Baut auf app.js auf (Lernkartei, Lernkarten, Quiz). Stammdaten: daten/lernfelder.js, daten/pruefungen.js.
// Neue Inhalte: je Unterrichtsbaustein ein Fach (z. B. id "kwisit") mit bereich "Umschulung" und lf: <Lernfeld-Nr.>.

const VORKURS = "Vorbereitungskurs";
const TABS = { heute: () => heuteView, lernen: () => lernenView, pruefung: () => pruefungenView, nachschlagen: () => nachschlagenView };
const lfById = id => LERNFELDER.find(l => l.id === id);
const lfByNr = nr => LERNFELDER.find(l => l.nr === +nr);
const UMSCHULUNG = "Umschulung";
const umschulungsFaecher = () => FAECHER.filter(f => f.bereich === UMSCHULUNG);
// Bausteine (Fächer) eines Lernfelds und Lernfeld eines Bausteins
const lfFaecher = l => umschulungsFaecher().filter(f => [].concat(f.lf || []).includes(l.nr));
const lfFach = l => lfFaecher(l)[0];
const lfVonFach = f => lfByNr([].concat(f.lf || [])[0]);
const istUmschulung = m => (fachById(m.fach) || {}).bereich === UMSCHULUNG;
const fachLabel = fid => { const f = fachById(fid), l = f && lfVonFach(f); return f ? f.name + (l ? " · " + l.lfName : "") : ""; };
const pruefungById = id => [...PRUEFUNGEN, ...ZERTIFIKATE].find(p => p.id === id);
const heuteIso = () => today();

// Lernfelder, die ein Vorkurs-Modul laut seinem Rahmen-Feld berührt („FISI LF 2, LF 3 …“)
function lfAus(m) {
  if (m._lf) return m._lf;
  if (m.lf) return (m._lf = [].concat(m.lf).map(Number));
  return (m._lf = [...new Set([...(m.rahmen || "").matchAll(/LF\s*(\d{1,2})\s*b?/g)].map(x => +x[1]))]);
}
const vorkursModule = nr => MODULE.filter(m => !istUmschulung(m) && !m.extra && lfAus(m).includes(+nr));
const lfModule = l => MODULE.filter(m => lfFaecher(l).some(f => f.id === m.fach));
function lfFortschritt(l) {
  const eigene = lfModule(l).filter(m => !m.extra), alt = vorkursModule(l.nr);
  return { eigene: eigene.length, eigeneGelesen: eigene.filter(gelesen).length, alt: alt.length, altGelesen: alt.filter(gelesen).length };
}
// alle Module (Umschulung + passende Vorkurs-Module), die auf eine Prüfung einzahlen
function pruefungModule(p) {
  // Zertifikate: nur Lernkarten, die ausdrücklich zugeordnet sind (Feld zert im Modulkopf) – Lernfelder sind dafür zu grob
  if (p.gruppe === "Zertifikat") return MODULE.filter(m => [].concat(m.zert || []).includes(p.id));
  const set = new Set();
  (p.lf || []).forEach(nr => { const l = lfByNr(nr); if (l) lfModule(l).filter(m => !m.extra).forEach(m => set.add(m)); vorkursModule(nr).forEach(m => set.add(m)); });
  (p.vorkurs || []).forEach(fid => MODULE.filter(m => m.fach === fid && !m.extra).forEach(m => set.add(m)));
  return [...set];
}
function aktuellerBaustein() {
  const t = heuteIso();
  return BAUSTEINE.filter(b => b.von <= t && (!b.bis || b.bis >= t)).pop() || null;
}
const naechstesUmschulung = () => MODULE.filter(m => istUmschulung(m) && !m.extra).find(m => !gelesen(m)) || null;
// Unterrichtstage aller Bausteine der Umschulung, neuester zuerst
function unterrichtstage() {
  const tage = [];
  umschulungsFaecher().forEach(f => (f.bloecke || []).forEach((b, i) => tage.push({ l: lfVonFach(f), f, b, i })));
  return tage.sort((a, b) => (b.b.tag || "").localeCompare(a.b.tag || ""));
}

// ---------- kleine Bausteine ----------
const PR_FARBE = { "AP1": "t-ap1", "AP2-KA": "t-ap2", "AP2-NETZ": "t-ap2", "AP2-WISO": "t-wiso", "PROJEKT": "t-projekt" };
const chip = id => { const p = pruefungById(id); return p ? `<span class="chip ${PR_FARBE[id] || "t-zert"}" data-pr="${esc(id)}">${esc(p.kurz)}</span>` : ""; };
const lfBadge = l => `<div class="lf-badge${l.jahr > 1 ? " spaeter" : ""}"><small>LF</small>${l.nr}${l.lfName.endsWith("b") ? "<small>b</small>" : ""}</div>`;
function balken(a, b) { return `<div class="bar"><div class="fill" style="width:${pct(a, b)}%"></div></div>`; }
function modulListe(ms) {
  return ms.map(m => modulZeile(m).replace('class="row lese', `data-fach="${esc(m.fach)}" class="row lese`)).join("");
}
function modulKlicks(root = app) {
  root.querySelectorAll(".row.lese[data-fach]").forEach(el => el.onclick = e => {
    e.stopPropagation();
    go(kartenView, modulById(el.dataset.fach, el.dataset.nr));
  });
  root.querySelectorAll(".chip[data-pr]").forEach(el => el.onclick = e => { e.stopPropagation(); go(pruefungView, pruefungById(el.dataset.pr)); });
}

// ================= HEUTE =================
function heuteView() {
  setTitle("Umschulung FISI", "Heute");
  const AKT = ALL.filter(aktiv);
  const due = AKT.filter(isDue), weakQ = AKT.filter(isWrongLast), hyper = AKT.filter(isHyper);
  const s = stats(AKT);
  const bs = aktuellerBaustein(), bl = bs && lfByNr(bs.lf), bf = bs && fachById(bs.kuerzel.toLowerCase());
  const letzterTag = unterrichtstage()[0];
  // Fach mit Gliederung (lernpfad.js): „Weiter bei: <Thema>“ + „Thema wählen“ statt „Neu: <Tag>“ und „Weiterlesen“
  const wb = bf && lernpfad(bf) ? weiterBei(bf) : null;
  const nm = wb ? null : naechstesUmschulung();
  app.innerHTML = `
    <div class="card">
      <div class="stats">
        <div class="stat hl"><div class="num">${streak()}🔥</div><div class="lbl">Tage in Folge</div></div>
        <div class="stat"><div class="num">${state.days[today()] || 0}</div><div class="lbl">heute beantwortet</div></div>
        <div class="stat"><div class="num">${pct(s.mastered, s.total)}%</div><div class="lbl">sicher gelernt</div></div>
      </div>
    </div>

    ${bs ? `<div class="card unterricht">
      <h2>Im Unterricht</h2>
      <div class="row" id="baustein">${lfBadge(bl)}
        <div class="name"><b>${esc(bs.name)}</b>
          <div class="meta">${esc(bs.kuerzel)} · ${esc(bl.lfName)} ${esc(bl.kurz)}</div>
          <div>${bl.pruefung.map(chip).join("")}</div></div><div class="chev">›</div></div>
      ${bf && klausurAktiv(bf) ? `<button class="btn primary" id="uklausur">🎯 Klausur ${esc(bf.name)}: ${esc(bf.klausur.text)} <small>${tageText(bf)} · Klausur-Quiz und Spickzettel · nur die ${kernModule(bf).length} Klausur-Themen</small></button>` : ""}
      ${wb ? `<button class="btn primary" id="weiterbei">${ikonKlein(modulIkon(wb))} Weiter bei: ${esc(wb.titel)} <small>${esc(weiterInfo(wb))}</small></button>
        <button class="btn ghost" id="waehlen">📚 Thema wählen <small>alle Themen von ${esc(bf.name)} nach Bereichen</small></button>`
        : letzterTag ? `<button class="btn primary" id="tag">📖 Neu: ${esc(letzterTag.b.name)} <small>${esc(letzterTag.f.name)} · ${letzterTag.b.themen.length} Themen</small></button>`
        : `<p class="muted klein">Die Lernkarten zum Unterricht kommen hier hin, sobald das Material ausgewertet und geprüft ist.</p>`}
    </div>` : ""}

    ${nm ? `<div class="card"><button class="btn ${letzterTag ? "ghost" : "primary"}" id="neu" style="margin-top:0">${ikonKlein(modulIkon(nm))} Weiterlesen <small>${esc(fachLabel(nm.fach))} · ${esc(nm.titel)} · ca. ${minuten(nm)} Min.</small></button></div>` : ""}

    <div class="card" id="quizwahl"></div>

    <div class="card">
      <h2>Prüfungsziele</h2>
      <div class="ziel-leiste">${PRUEFUNGEN.map(p => `<button class="ziel" data-pr="${p.id}"><b>${esc(p.kurz)}</b><small>${esc(p.eckdaten.find(e => e[0] === "Gewicht")?.[1].replace(" der Gesamtnote", "") || "")}</small></button>`).join("")}
        ${ZERTIFIKATE.length ? `<button class="ziel zert" id="zerts"><b>${ZERTIFIKATE.length}</b><small>Zertifikate</small></button>` : ""}</div>
    </div>

    <details class="card group einstellungen">
      <summary><div class="name"><b>ℹ️ So funktioniert's · ⚙️ Einstellungen</b></div><div class="chev">›</div></summary>
      <p class="muted">1. <b>Lernkarten lesen</b> (ein Thema, ca. 10 Min.) – danach gleich das Quiz dazu.<br>
      2. <b>„Wiederholen“</b> – kurz und regelmäßig wirkt am stärksten. Richtig und sicher → die Frage kommt erst nach 1, 2, 4, 8, 16 Tagen wieder. Falsch → in derselben Runde nochmal, bis es sitzt.<br>
      3. Unten in der Leiste: <b>Lernen</b> (alle Lernfelder und der Vorkurs), <b>Prüfung</b> (IHK und Zertifikate), <b>Nachschlagen</b> (Suche, Shortcuts).</p>
      <label class="schalter"><input type="checkbox" id="pref-sicher" ${state.prefs.sicherheit ? "checked" : ""}> Vor der Auflösung fragen: „Wie sicher bist du?“</label>
      <label class="schalter"><input type="checkbox" id="pref-quellen" ${state.prefs.quellen ? "checked" : ""}> In Lernkarten Quellen anzeigen</label>
      <p class="muted klein" style="margin-top:22px">Gefahrenzone – löscht alles, was du gelernt hast:</p>
      <button class="btn ghost small danger" id="reset">Fortschritt zurücksetzen</button>
    </details>`;

  on("baustein", () => go(lfView, bl));
  on("tag", () => go(blockView, letzterTag.f, letzterTag.i));
  on("uklausur", () => go(klausurView, bf));
  on("weiterbei", () => go(kartenView, wb));
  on("waehlen", () => {
    go(lfView, bl);
    // gleich zur Gliederung (Bereiche) springen
    const el = app.querySelector(".lp-bereich"), kopf = document.querySelector("header.top");
    if (el) window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - (kopf ? kopf.offsetHeight : 0) - 10);
  });
  on("neu", () => go(kartenView, nm));
  quizWahl(document.getElementById("quizwahl"), bf);
  on("zerts", () => tab("pruefung"));
  app.querySelectorAll(".ziel[data-pr]").forEach(el => el.onclick = () => go(pruefungView, pruefungById(el.dataset.pr)));
  document.getElementById("pref-sicher").onchange = e => { state.prefs.sicherheit = e.target.checked; save(); };
  document.getElementById("pref-quellen").onchange = e => { state.prefs.quellen = e.target.checked; save(); };
  on("reset", () => {
    if (confirm("Wirklich den gesamten Lernfortschritt löschen?")) { state = { cards: {}, days: {}, read: {}, prefs: state.prefs }; save(); render(); }
  });
  modulKlicks();
}

// ---------- Quiz frei zusammenstellen (Startseite): Was · Welche Themen · Welche Fragen · Wie viele ----------
const QUIZ_ARTEN = [
  { id: "klug", name: "Gemischt", info: "Fehler und Fällige zuerst, dann Neue aus Gelesenem" },
  { id: "fehler", name: "Nur Fehler", info: "Fragen, die du zuletzt falsch hattest" },
  { id: "neu", name: "Nur neue", info: "Fragen, die du noch nie beantwortet hast" }
];
const QUIZ_ANZAHL = [10, 20, 30, 0]; // 0 = alle
// Umfang in Fächern mit Gliederung (lernpfad.js): alle Themen · Bereiche · Themenbereiche · einzelne Themen
const UMFANG = [{ id: "alle", name: "Alle Themen" }, { id: "bereiche", name: "Bereiche" }, { id: "tb", name: "Themenbereiche" }, { id: "themen", name: "Einzelne Themen" }];
function quizQuellen(aktFach) {
  // aktueller Baustein vorne, dann alle Bausteine der Umschulung, dann Vorkurs-Fächer
  const fs = umschulungsFaecher().filter(f => f !== aktFach);
  if (aktFach) fs.unshift(aktFach);
  return [
    // „Kommt später“-Themen (noch nicht im Unterricht) sind nicht voreingestellt
    { id: "alle", name: "Alles", fragen: () => ALL.filter(Q => aktiv(Q) && !istSpaeter(Q)) },
    ...fs.map(f => ({ id: f.id, name: f.name, jetzt: f === aktFach, fragen: () => fachFragen(f), fach: f })),
    ...FAECHER.filter(f => f.bereich === VORKURS).map(f => ({ id: f.id, name: f.name, vorkurs: true, fragen: () => fachFragen(f), fach: f }))
  ];
}
function quizAuswahl(pool, art, n) {
  const lim = n || Infinity; // 0 = alle
  const pick = {
    fehler: () => shuffle(pool.filter(isWrongLast)).sort((a, b) => isHyper(b) - isHyper(a)),
    neu: () => { const neu = shuffle(pool.filter(isNew)); return neu.filter(neuErlaubt).concat(neu.filter(Q => !neuErlaubt(Q))); },
    klug: () => {
      const rang = Q => isHyper(Q) ? 0 : isWrongLast(Q) ? 1 : isDue(Q) ? 2 : isNew(Q) ? (neuErlaubt(Q) ? 3 : 9) : 4;
      const liste = [0, 1, 2, 3, 4].flatMap(r => shuffle(pool.filter(Q => rang(Q) === r)));
      return liste.length >= lim ? liste : liste.concat(shuffle(pool.filter(Q => rang(Q) === 9)));
    }
  }[art]();
  return pick.slice(0, lim);
}
// gewählte Themen (Modulkennungen) eines Fachs mit Gliederung; u = { art, bereiche, tb, themen }
function umfangThemen(f, u) {
  const bs = lpBereiche(f), sp = lpSpaeter(f);
  if (u.art === "bereiche") return bs.filter(b => u.bereiche.includes(b.id)).flatMap(b => b.themenbereiche.flatMap(t => t.themen));
  if (u.art === "tb") return lpAlleTb(f).filter(x => u.tb.includes(x.tb.nr)).flatMap(x => x.tb.themen);
  if (u.art === "themen") return u.themen.slice();
  return bs.flatMap(b => b.themenbereiche.flatMap(t => t.themen)).filter(m => !sp.includes(m));
}
let umfangOffen = false; // Häkchen-Liste aufgeklappt lassen, während man ankreuzt
function quizWahl(box, aktFach) {
  const quellen = quizQuellen(aktFach);
  const w = state.prefs.quiz = Object.assign({ q: "alle", art: "klug", n: 20 }, state.prefs.quiz || {});
  if (!quellen.some(q => q.id === w.q)) w.q = "alle";
  if (!QUIZ_ARTEN.some(a => a.id === w.art)) w.art = "klug";
  if (!QUIZ_ANZAHL.includes(w.n)) w.n = 20;
  const zeichne = () => {
    // Scrollstand der Häkchen-Liste merken (sie wird bei jedem Häkchen neu gezeichnet)
    const altListe = box.querySelector("#umfang-liste > div"), listeScroll = altListe ? altListe.scrollTop : 0;
    const quelle = quellen.find(q => q.id === w.q), lf = quelle.fach && lernpfad(quelle.fach) ? quelle.fach : null;
    let basis = quelle.fragen(), u = null, umfangHtml = "", umfangName = "";
    if (lf) {
      w.u = w.u || {};
      u = w.u[lf.id] = Object.assign({ art: "alle", bereiche: [], tb: [], themen: [] }, w.u[lf.id] || {});
      const set = new Set(umfangThemen(lf, u));
      basis = basis.filter(Q => set.has(Q.m));
      const haken = (typ, wert, titel, an, meta) => `<label class="haken"><input type="checkbox" data-typ="${typ}" value="${esc(wert)}" ${an ? "checked" : ""}><span>${titel}${meta ? ` <span class="meta">${meta}</span>` : ""}</span></label>`;
      const anzahl = { bereiche: u.bereiche.length, tb: u.tb.length, themen: u.themen.length }[u.art];
      const liste = u.art === "bereiche" ? lpBereiche(lf).map(b => haken("bereiche", b.id, `<b>${esc(b.id)}</b> ${esc(b.titel)}`, u.bereiche.includes(b.id), esc(b.tag)))
        : u.art === "tb" ? lpAlleTb(lf).map(({ tb }) => haken("tb", tb.nr, `<b>${tb.nr}</b> ${esc(tb.titel)}`, u.tb.includes(tb.nr), esc(tb.tag)))
        : u.art === "themen" ? lpAlleTb(lf).map(({ tb }) => `<div class="haken-kopf">${tb.nr} ${esc(tb.titel)}</div>` +
            tb.themen.map(nr => modulById(lf.id, nr)).filter(Boolean).map(m => haken("themen", m.nr, esc(m.titel), u.themen.includes(m.nr))).join("")).concat(
            lpSpaeter(lf).length ? [`<div class="haken-kopf">Kommt später <span class="meta">· noch nicht im Unterricht</span></div>` +
              lpSpaeter(lf).map(nr => modulById(lf.id, nr)).filter(Boolean).map(m => haken("themen", m.nr, esc(m.titel), u.themen.includes(m.nr))).join("")] : [])
        : [];
      umfangName = u.art === "alle" ? "" : ` · ${anzahl} ${UMFANG.find(x => x.id === u.art).name}`.replace(/^ · 1 Bereiche$/, " · 1 Bereich").replace(/^ · 1 Themenbereiche$/, " · 1 Themenbereich").replace(/^ · 1 Einzelne Themen$/, " · 1 Thema").replace("Einzelne Themen", "Themen");
      umfangHtml = `<div class="wahl-titel">Welche Themen?</div>
        ${chips(UMFANG, "umfang", x => esc(x.name), u.art)}
        ${u.art !== "alle" ? `<details class="haken-liste" id="umfang-liste" ${umfangOffen || !anzahl ? "open" : ""}>
          <summary>${anzahl ? `${anzahl} ausgewählt` : "Noch nichts ausgewählt"} <span class="meta">· antippen zum Ändern</span></summary>
          <div>${liste.join("")}</div></details>` : `<p class="quiz-info umfang-hinweis" style="margin-top:6px">Alle Themen aus dem Unterricht – ohne „Kommt später“.</p>`}`;
    }
    const pool = basis;
    const zahl = { fehler: basis.filter(isWrongLast).length, neu: basis.filter(isNew).length };
    const runde = pool.length ? quizAuswahl(pool, w.art, w.n) : [];
    const leerText = lf && u.art !== "alle" && !umfangThemen(lf, u).length ? "Bitte oben mindestens ein Häkchen setzen."
      : "Hier gibt es noch keine Fragen – sie kommen mit den ersten ausgewerteten Unterrichtstagen.";
    box.innerHTML = `
      <h2>🧠 Quiz</h2>
      <div class="wahl-titel">Was möchtest du üben?</div>
      ${chips(quellen.filter(q => !q.vorkurs).map(q => Object.assign(q, { leer: !q.fragen().length })), "q", q => esc(q.name) + (q.jetzt ? " <small>jetzt</small>" : ""), w.q)}
      <div class="wahl-titel">Aus dem Vorkurs</div>
      ${chips(quellen.filter(q => q.vorkurs), "q", q => esc(q.name), w.q)}
      ${umfangHtml}
      <div class="wahl-titel">Welche Fragen?</div>
      ${chips(QUIZ_ARTEN, "art", a => esc(a.name) + (zahl[a.id] !== undefined ? ` <small>${zahl[a.id]}</small>` : ""), w.art)}
      <div class="wahl-titel">Wie viele Fragen?</div>
      ${chips(QUIZ_ANZAHL.map(n => ({ id: n })), "n", x => x.id ? String(x.id) : "Alle", w.n)}
      <p class="quiz-info" id="quiz-info">${pool.length ? `${esc(QUIZ_ARTEN.find(a => a.id === w.art).info)} · ${runde.length} von ${pool.length} Fragen` : leerText}</p>
      <button class="btn primary" id="quiz-start" ${runde.length ? "" : "disabled"}>Quiz starten <small>${runde.length ? runde.length + " Fragen · " + esc(quelle.name + umfangName) : "keine passenden Fragen – andere Auswahl probieren"}</small></button>
      ${quelle.fach && !lf ? `<button class="mehr-link" id="quiz-genau">Genauer wählen: nach Tag oder Thema in ${esc(quelle.name)} ›</button>` : ""}`;
    box.querySelectorAll("[data-q]").forEach(b => b.onclick = () => { w.q = b.dataset.q; save(); zeichne(); });
    box.querySelectorAll("[data-art]").forEach(b => b.onclick = () => { w.art = b.dataset.art; save(); zeichne(); });
    box.querySelectorAll("[data-n]").forEach(b => b.onclick = () => { w.n = +b.dataset.n; save(); zeichne(); });
    box.querySelectorAll("[data-umfang]").forEach(b => b.onclick = () => { u.art = b.dataset.umfang; umfangOffen = false; save(); zeichne(); });
    box.querySelectorAll("input[data-typ]").forEach(c => c.onchange = () => {
      const typ = c.dataset.typ, wert = typ === "tb" ? +c.value : c.value;
      u[typ] = c.checked ? [...new Set([...u[typ], wert])] : u[typ].filter(x => x !== wert);
      umfangOffen = true; save(); zeichne();
    });
    const liste = box.querySelector("#umfang-liste");
    if (liste) { liste.ontoggle = () => { umfangOffen = liste.open; }; liste.querySelector("div").scrollTop = listeScroll; }
    box.querySelector("#quiz-start").onclick = () => runde.length && startQuiz(quelle.name + umfangName + " · " + QUIZ_ARTEN.find(a => a.id === w.art).name, shuffle(runde));
    const genau = box.querySelector("#quiz-genau");
    if (genau) genau.onclick = () => go(uebenView, quelle.fach);
  };
  zeichne();
}
const chips = (liste, key, text, wert) => `<div class="chips">${liste.map(x => `<button data-${key}="${x.id}" class="${wert == x.id ? "an" : ""}${x.leer ? " leer" : ""}">${text(x)}</button>`).join("")}</div>`;
// Quiz zusammenstellen als eigene Seite (aus Lernen → Fach), Fach vorgewählt
function quizWahlView(f) {
  setTitle(f.name + " · Quiz", "Quiz zusammenstellen");
  state.prefs.quiz = Object.assign(state.prefs.quiz || {}, { q: f.id }); save();
  app.innerHTML = `<div class="card" id="quizwahl"></div>`;
  quizWahl(document.getElementById("quizwahl"), f);
}

// ================= LERNEN =================
let lernModus = "lf";
function lernenView() {
  setTitle("Umschulung FISI", "Lernen");
  const umschalter = `<div class="segment">
    <button class="${lernModus === "lf" ? "an" : ""}" data-modus="lf">Lernfelder</button>
    <button class="${lernModus === "datum" ? "an" : ""}" data-modus="datum">Nach Unterrichtstag</button></div>`;
  const bs = aktuellerBaustein();

  const lfZeile = l => {
    const fp = lfFortschritt(l), laeuft = bs && bs.lf === l.nr;
    const bausteine = [...new Set([...lfFaecher(l).map(f => f.name), ...(laeuft ? [bs.kuerzel] : [])])];
    const info = (bausteine.length ? bausteine.join(", ") + " · " : "") + (fp.eigene ? `${fp.eigeneGelesen}/${fp.eigene} Themen gelesen` : laeuft ? "läuft gerade im Unterricht" : "kommt später im Unterricht");
    return `<div class="row lf${laeuft ? " laeuft" : ""}" data-lf="${l.id}">${lfBadge(l)}
      <div class="name"><b>${esc(l.kurz)}</b>${laeuft ? ' <span class="pill jetzt">jetzt</span>' : ""}
        <div class="meta">${info}${fp.alt ? ` · ${fp.alt} aus dem Vorkurs` : ""}</div>
        <div>${l.pruefung.map(chip).join("")}</div>
        ${fp.eigene ? balken(fp.eigeneGelesen, fp.eigene) : ""}</div><div class="chev">›</div></div>`;
  };
  const vorkurs = FAECHER.filter(f => f.bereich === VORKURS);
  const archiv = `<details class="card group archiv" data-g="archiv-vorkurs" ${openGroups.has("archiv-vorkurs") ? "open" : ""}>
    <summary><div class="lf-badge archiv-badge">🗄</div><div class="name"><b>Archiv: Vorbereitungskurs</b>
      <div class="meta">Okt.–Dez. 2026 · ${vorkurs.map(f => f.name).join(", ")} · bleibt zum Wiederholen</div></div><div class="chev">›</div></summary>
    ${vorkurs.map(f => { const st = stats(fachFragen(f)); return `<div class="row" data-fach="${f.id}">
      <div class="badge">${esc(f.name.slice(0, 4))}</div>
      <div class="name"><b>${esc(f.name)}</b> <span class="meta">${esc(f.langname || "")}</span>
        <div class="meta">${MODULE.filter(m => m.fach === f.id).length ? MODULE.filter(m => m.fach === f.id).length + " Lernkarten-Themen · " : ""}${st.total} Fragen${st.due ? ` · <span class="hl">${st.due} fällig</span>` : ""}</div></div><div class="chev">›</div></div>`; }).join("")}
  </details>`;

  if (lernModus === "lf") {
    const jahre = [1, 2, 3].map(j => ({ j, ls: LERNFELDER.filter(l => l.jahr === j) }));
    app.innerHTML = umschalter + jahre.map(({ j, ls }) => `<div class="card">
      <h2>${j}. Ausbildungsjahr</h2>${ls.map(lfZeile).join("")}</div>`).join("") + archiv;
  } else {
    const tage = unterrichtstage();
    app.innerHTML = umschalter + `<div class="card"><h2>Unterrichtstage · neuester oben</h2>
      ${tage.length ? tage.map(t => { const bm = t.b.themen.map(d => modulZuThema(t.f, d)).filter(m => m && !m.extra); return `<div class="row" data-tag="${t.f.id}:${t.i}">${ikonHtml(tagIkon(t.b))}
        <div class="name"><b>${esc(t.b.name)}</b><div class="meta">${esc(t.b.datum || "")} · ${esc(t.f.name)}${t.l ? " · " + esc(t.l.lfName) : ""} · 📖 ${bm.filter(gelesen).length}/${bm.length} gelesen</div></div><div class="chev">›</div></div>`; }).join("")
        : `<p class="muted">Noch kein Unterrichtstag ausgewertet. Sobald der erste Tag geprüft ist, steht er hier – der neueste immer oben.</p>`}
    </div>` + archiv;
  }
  app.querySelectorAll("[data-modus]").forEach(el => el.onclick = () => { lernModus = el.dataset.modus; render(); });
  app.querySelectorAll(".row[data-lf]").forEach(el => el.onclick = () => go(lfView, lfById(el.dataset.lf)));
  app.querySelectorAll(".row[data-fach]").forEach(el => el.onclick = () => go(fachView, fachById(el.dataset.fach)));
  app.querySelectorAll(".row[data-tag]").forEach(el => el.onclick = () => { const [fid, i] = el.dataset.tag.split(":"); go(blockView, fachById(fid), +i); });
  app.querySelectorAll("details.group").forEach(el => el.ontoggle = () => { el.open ? openGroups.add(el.dataset.g) : openGroups.delete(el.dataset.g); });
  modulKlicks();
}

function lfView(l) {
  setTitle(l.lfName + " · " + l.jahr + ". Jahr", l.kurz);
  const fs = lfFaecher(l), f = fs[0], alt = vorkursModule(l.nr);
  const altNachFach = [...new Set(alt.map(m => m.fach))].map(fid => ({ f: fachById(fid), ms: alt.filter(m => m.fach === fid) }));
  // je Unterrichtsbaustein (z. B. KWISIT) ein eigener Abschnitt: Weiterlesen, Quiz, Lernkarten nach Unterrichtstag
  const baustein = bf => {
    const lp = lernpfad(bf), nm = lp ? weiterBei(bf) : MODULE.filter(m => m.fach === bf.id && !m.extra).find(m => !gelesen(m));
    return `<div class="card baustein-kopf">
      <div class="row" style="cursor:default"><div class="badge">${esc(bf.name.slice(0, 6))}</div>
        <div class="name"><b>${esc(bf.name)}</b><div class="meta">${esc(bf.langname || "")}</div></div></div>
      ${nm ? (lp ? `<button class="btn primary" data-weiter="${esc(bf.id)}:${esc(nm.nr)}">${ikonKlein(modulIkon(nm))} Weiter bei: ${esc(nm.titel)} <small>${esc(weiterInfo(nm))}</small></button>`
        : `<button class="btn primary" data-weiter="${esc(bf.id)}:${esc(nm.nr)}">${ikonKlein(modulIkon(nm))} Weiterlesen <small>${esc(nm.titel)} · ca. ${minuten(nm)} Min.</small></button>`) : ""}
      <button class="btn ${nm ? "ghost" : "dark"}" data-quiz="${esc(bf.id)}">🧠 Quiz zu ${esc(bf.name)} <small>${lp ? "Themen, Anzahl und Art wählen" : "nach Tag oder Thema wählen"}</small></button>
      ${lp ? `<button class="mehr-link" id="lp-tage">Ansicht nach Unterrichtstag ›</button>` : ""}
    </div>
    ${lernpfad(bf) ? lpListe(bf) : modulGruppen(bf).map((g, i) => `<details class="card group" data-g="${bf.id}-g${i}" ${i === 0 || openGroups.has(bf.id + "-g" + i) ? "open" : ""}>
      <summary>${g.ikon ? ikonHtml(g.ikon) : ""}<div class="name"><b>${esc(g.name)}</b><div class="meta">${esc(g.datum || "")} · ${g.module.length} Themen</div></div><div class="chev">›</div></summary>
      ${modulListe(g.module)}${g.extra.length ? extraBlock(g.extra).replace(/class="row lese/g, 'data-fach="' + bf.id + '" class="row lese') : ""}
    </details>`).join("")}`;
  };
  app.innerHTML = `
    <div class="card">
      <p class="lf-name">${esc(l.name)}</p>
      <p class="worum">${esc(l.worum)}</p>
      <div>${l.pruefung.map(chip).join("")}</div>
    </div>
    ${fs.length ? fs.map(baustein).join("") : `<div class="card leer">
      <p><b>Noch keine Lernkarten aus der Umschulung.</b></p>
      <p class="muted">Sobald dieses Lernfeld im Unterricht dran ist, erscheinen hier die geprüften Lernkarten – sortiert nach Unterrichtstag.${alt.length ? ` Bis dahin passen schon ${alt.length} Themen aus dem Vorkurs (direkt darunter).` : ""}</p>
    </div>`}
    ${alt.length ? `<details class="card group" data-g="${l.id}-alt" ${!f || openGroups.has(l.id + "-alt") ? "open" : ""}>
      <summary><div class="lf-badge archiv-badge">🗄</div><div class="name"><b>Schon aus dem Vorkurs</b><div class="meta">${alt.length} Themen · ${alt.filter(gelesen).length} gelesen · passen zu diesem Lernfeld</div></div><div class="chev">›</div></summary>
      ${altNachFach.map(x => `<h3 class="abschnitt">${esc(x.f.name)} · ${esc(x.f.langname || "")}</h3>${modulListe(x.ms)}`).join("")}
    </details>` : ""}
    <div class="card">
      <h2>Darum geht es im Lernfeld</h2>
      <ul class="inhalte">${l.inhalte.map(t => `<li>${esc(t)}</li>`).join("")}</ul>
      <p class="muted klein">Quelle: KMK-Rahmenlehrplan 2019 · ${l.stunden} Unterrichtsstunden</p>
    </div>`;
  app.querySelectorAll("[data-weiter]").forEach(el => el.onclick = () => { const [fid, nr] = el.dataset.weiter.split(":"); go(kartenView, modulById(fid, nr)); });
  app.querySelectorAll("[data-quiz]").forEach(el => el.onclick = () => { const qf = fachById(el.dataset.quiz); go(lernpfad(qf) ? quizWahlView : uebenView, qf); });
  app.querySelectorAll("details.group").forEach(el => el.ontoggle = () => { el.open ? openGroups.add(el.dataset.g) : openGroups.delete(el.dataset.g); });
  app.querySelectorAll(".row[data-lp]").forEach(el => el.onclick = () => { const [fid, nr] = el.dataset.lp.split(":"); go(lpBlockView, fachById(fid), +nr); });
  on("lp-tage", () => { lernModus = "datum"; tab("lernen"); });
  modulKlicks();
}

// ================= FACHGLIEDERUNG: Fach → Bereiche → Themenbereiche → Themen =================
// Daten: faecher/<fach>/lernpfad.js (LERNPFAD, erzeugt von werkzeuge/lernfragen/baue_lernpfad.py).
// Fächer ohne lernpfad.js bleiben wie bisher (Lernkarten nach Unterrichtstag).
try { localStorage.removeItem("lernpfad"); } catch { } // alter Pilot-Schalter (?lernpfad=1) wird nicht mehr gebraucht
const lernpfad = f => (f && typeof LERNPFAD !== "undefined" && LERNPFAD[f.id] && LERNPFAD[f.id].bereiche) ? LERNPFAD[f.id] : null;
const lpBereiche = f => (lernpfad(f) || {}).bereiche || [];
const lpSpaeter = f => (lernpfad(f) || {}).spaeter || [];
const lpAlleTb = f => lpBereiche(f).flatMap(b => b.themenbereiche.map(tb => ({ b, tb })));
const lpBlock = (f, nr) => (lpAlleTb(f).find(x => x.tb.nr === nr) || {}).tb;
const lpBereichVon = (f, nr) => (lpAlleTb(f).find(x => x.tb.nr === nr) || {}).b;
const lpModule = (f, b) => b.themen.map(nr => modulById(f.id, nr)).filter(Boolean);
const lpFragen = (f, b) => fachFragen(f).filter(Q => b.themen.includes(Q.m));
const lpIhk = (f, b) => ALL.filter(Q => Q.fach === f.id && Q.ihk && !Q.archiv && b.themen.includes(Q.m));
const lpNotizKey = (f, nr) => "notiz:" + f.id + ":" + nr;
// Frage zu einem Thema, das noch nicht im Unterricht war („Kommt später“)
const istSpaeter = Q => { const f = fachById(Q.fach); return !!(Q.m && lernpfad(f) && lpSpaeter(f).includes(Q.m)); };
// „Weiter bei“: zuletzt geöffnetes Thema, solange es nicht fertig gelesen ist – sonst das erste ungelesene in Unterrichtsreihenfolge
function weiterBei(f) {
  const z = (state.zuletzt || {})[f.id], zm = z && modulById(f.id, z);
  if (zm && !gelesen(zm)) return zm;
  const reihe = moduleNachTag(f).flatMap(t => t.module).filter(m => !m.extra && !lpSpaeter(f).includes(m.nr) && !/^T00-/.test(m.nr));
  return reihe.find(m => !gelesen(m)) || zm || reihe[0] || null;
}
function weiterInfo(m) {
  const r = state.read[modulKey(m)] || {}, tb = lpAlleTb(fachById(m.fach)).find(x => x.tb.themen.includes(m.nr));
  return (tb ? tb.tb.titel + " · " : "") + (r.fertig ? "gelesen ✓" : r.karte ? `weiter bei Karte ${r.karte + 1} von ${m.karten.length}` : `${m.karten.length} Karten · ca. ${minuten(m)} Min.`);
}
// Ampel aus dem Quiz-Stand der Fragen eines Themenbereichs
function lpAmpel(list) {
  const s = stats(list);
  if (!s.seen) return { k: "grau", t: "noch nicht geübt" };
  if (s.seen < 5) return { k: "gelb", t: "angefangen" }; // zu wenig Antworten für ein Urteil
  if (s.wrongLast / s.seen > 0.3 || s.weak) return { k: "rot", t: "wackelt" };
  if (s.seen / s.total >= 0.8 && s.wrongLast / s.seen <= 0.1) return { k: "gruen", t: "sitzt" };
  return { k: "gelb", t: "teils" };
}
const ampelHtml = a => `<span class="ampel ${a.k}">● ${a.t}</span>`;
const lpAufgeklappt = new Set(); // Fächer, deren Gliederung schon einmal gezeigt wurde (Bereich mit „Weiter bei“ anfangs offen)
function lpListe(f) {
  const wb = weiterBei(f), auf = g => openGroups.has(g) ? "open" : "";
  if (!lpAufgeklappt.has(f.id)) {
    lpAufgeklappt.add(f.id);
    const b = wb && lpAlleTb(f).find(x => x.tb.themen.includes(wb.nr));
    if (b) openGroups.add(`lp-${f.id}-${b.b.id}`);
  }
  const tbZeile = tb => {
    const ms = lpModule(f, tb).filter(m => !m.extra);
    return `<div class="row" data-lp="${esc(f.id)}:${tb.nr}"><div class="badge lp-nr">${tb.nr}</div>
      <div class="name"><b>${esc(tb.titel)}</b>
        <div class="meta">${esc(tb.tag)} · ${ms.filter(gelesen).length}/${ms.length} gelesen</div>
        <div>${ampelHtml(lpAmpel(lpFragen(f, tb)))}</div></div><div class="chev">›</div></div>`;
  };
  const bereich = b => {
    const ms = b.themenbereiche.flatMap(tb => lpModule(f, tb)).filter(m => !m.extra), g = `lp-${f.id}-${b.id}`;
    return `<details class="card group lp-bereich" data-g="${g}" ${auf(g)}>
      <summary><div class="badge lp-nr bereich">${esc(b.id)}</div><div class="name"><b>${esc(b.titel)}</b>
        <div class="meta">${esc(b.tag)} · ${b.themenbereiche.length} ${b.themenbereiche.length === 1 ? "Themenbereich" : "Themenbereiche"} · ${ms.filter(gelesen).length}/${ms.length} gelesen</div>
        ${balken(ms.filter(gelesen).length, ms.length)}</div><div class="chev">›</div></summary>
      ${b.themenbereiche.map(tbZeile).join("")}
    </details>`;
  };
  const sp = lpSpaeter(f).map(nr => modulById(f.id, nr)).filter(Boolean), gs = `lp-${f.id}-spaeter`;
  return lpBereiche(f).map(bereich).join("") + (sp.length ? `<details class="card group lp-spaeter" data-g="${gs}" ${auf(gs)}>
      <summary><div class="badge lp-nr bereich">⏳</div><div class="name"><b>Kommt später</b>
        <div class="meta">${sp.length} ${sp.length === 1 ? "Thema" : "Themen"} · noch nicht im Unterricht</div></div><div class="chev">›</div></summary>
      <p class="muted klein">Noch nicht im Unterricht – erst lernen, wenn es drankommt. Im Quiz ist es nur dabei, wenn du es ausdrücklich ankreuzt.</p>
      ${modulListe(sp)}
    </details>` : "");
}
function lpBlockView(f, nr) {
  const b = lpBlock(f, nr);
  const be = lpBereichVon(f, nr);
  setTitle(f.name + " · " + (be ? "Bereich " + be.id + " · " : "") + "Themenbereich " + b.nr, b.titel);
  const list = lpFragen(f, b), ihk = lpIhk(f, b), wrong = list.filter(isWrongLast), ts = stats(list);
  const lf = b.leitfragen || {}, voll = Object.keys(lf).length > 0;
  const z = b.zusammenhang && b.zusammenhang.text && b.zusammenhang.text.length ? b.zusammenhang : null;
  const notiz = mnr => { try { return localStorage.getItem(lpNotizKey(f, mnr)) || ""; } catch { return ""; } };
  const auf = g => openGroups.has(g) ? "open" : "";
  const thema = mnr => {
    const m = modulById(f.id, mnr);
    if (!m) return "";
    const fr = lf[mnr] || [], g = `lp-${f.id}-${mnr}`;
    return `${modulListe([m])}${voll ? `<div class="md lp-thema">
      ${fr.length ? `<details data-g="${g}-lf" ${auf(g + "-lf")}><summary>Leitfragen <span class="meta">· ${fr.length}</span></summary><div>
        ${fr.map((x, i) => `<details class="lp-frage" data-g="${g}-${i}" ${auf(g + "-" + i)}><summary>${x.f}</summary><div>${x.a}</div></details>`).join("")}
      </div></details>` : ""}
      <details data-g="${g}-notiz" ${auf(g + "-notiz")}><summary>Meine Notizen <span class="meta">· ${notiz(mnr).trim() ? "gespeichert" : "leer"}</span></summary><div>
        <textarea class="notiz" data-notiz="${esc(mnr)}" rows="3" placeholder="Was du dir merken willst – wird automatisch auf diesem Gerät gespeichert.">${esc(notiz(mnr))}</textarea>
      </div></details>
    </div>` : ""}`;
  };
  app.innerHTML = `
    <div class="card">
      <p class="worum">${esc(b.worum)}</p>
      <div class="meta">${esc(b.tag)}${be ? " · " + esc(be.titel) : ""}</div>
      <div>${ampelHtml(lpAmpel(list))}</div>
    </div>
    ${z ? `<div class="card md lp-zusammenhang"><h2>Zusammenhang</h2>
      ${z.bild ? `<figure><a href="${esc(z.bild)}" target="_blank"><img src="${esc(z.bild)}" alt=""></a><figcaption>antippen zum Vergrößern</figcaption></figure>` : ""}
      ${z.text.map(t => `<p>${t}</p>`).join("")}</div>` : ""}
    <div class="card"><h2>Themen</h2>
      ${voll ? `<p class="muted klein" style="margin-top:0">Thema antippen = Lernkarten lesen. Darunter: Leitfragen zum Aufklappen und deine Notizen.</p>` : ""}
      ${b.themen.map(thema).join("")}</div>
    ${b.praxis && b.praxis.length ? `<div class="card md"><h2>Praxis</h2>
      ${b.praxis.map((p, i) => `<div class="lp-fall"><p><b>Fall ${i + 1}:</b> ${p.fall}</p>
        <details data-g="lp-${f.id}-${b.nr}-fall${i}" ${auf(`lp-${f.id}-${b.nr}-fall${i}`)}><summary>Lösung</summary><div>${p.loesung}</div></details></div>`).join("")}</div>` : ""}
    <div class="card"><h2>Üben</h2>
      <button class="btn primary" id="lp-quiz" style="margin-top:0">🧠 Quiz zu diesem Themenbereich <small>${list.length} Fragen · Fehler und Fällige zuerst, Neue aus gelesenen Themen</small></button>
      ${ihk.length ? `<button class="btn dark" id="lp-ihk">📝 IHK-Training <small>${ihk.length} Aufgaben wie in der Prüfung · alle Antworten zum Antippen</small></button>`
        : `<p class="muted klein">IHK-Training: Zu diesem Themenbereich gibt es noch keine Prüfungsaufgaben.</p>`}
    </div>
    ${voll ? `<div class="card"><h2>Stand</h2>
      <div class="stats">
        <div class="stat"><div class="num">${ts.seen}/${ts.total}</div><div class="lbl">gesehen</div></div>
        <div class="stat hl"><div class="num">${ts.mastered}</div><div class="lbl">sicher</div></div>
        <div class="stat"><div class="num">${ts.quote === null ? "–" : pct(ts.quote * 100, 100) + "%"}</div><div class="lbl">Trefferquote</div></div>
      </div>
      ${wrong.length ? `<p style="margin:14px 0 4px"><b>Das wackelt noch</b> <span class="meta">· zuletzt falsch</span></p>
        <ul class="inhalte lp-wackelt">${wrong.slice(0, 8).map(Q => `<li>${esc(plain(show(Q, Q.q)))}</li>`).join("")}</ul>
        ${wrong.length > 8 ? `<p class="meta">… und ${wrong.length - 8} weitere</p>` : ""}
        <button class="btn dark" id="lp-fehler">🧠 Nur diese ${wrong.length} Fragen üben</button>`
        : `<p class="muted klein">${ts.seen ? "Gerade wackelt nichts – alle zuletzt beantworteten Fragen waren richtig." : "Noch nichts geübt. Starte oben mit dem Quiz."}</p>`}
    </div>` : ""}`;
  modulKlicks();
  app.querySelectorAll("details[data-g]").forEach(el => el.ontoggle = () => { el.open ? openGroups.add(el.dataset.g) : openGroups.delete(el.dataset.g); });
  const wachsen = t => { t.style.height = "auto"; t.style.height = t.scrollHeight + 2 + "px"; };
  app.querySelectorAll("textarea.notiz").forEach(t => {
    t.oninput = () => {
      try { t.value.trim() ? localStorage.setItem(lpNotizKey(f, t.dataset.notiz), t.value) : localStorage.removeItem(lpNotizKey(f, t.dataset.notiz)); } catch { }
      const meta = t.closest("details").querySelector("summary .meta");
      if (meta) meta.textContent = "· " + (t.value.trim() ? "gespeichert" : "leer");
      wachsen(t);
    };
    t.closest("details").addEventListener("toggle", () => wachsen(t));
    wachsen(t);
  });
  on("lp-quiz", () => {
    const rang = Q => isWrongLast(Q) ? 0 : isDue(Q) ? 1 : isNew(Q) ? (neuErlaubt(Q) ? 2 : 9) : 3;
    const pick = [0, 1, 2, 3].flatMap(r => shuffle(list.filter(Q => rang(Q) === r))).slice(0, 20);
    if (pick.length) startQuiz("Themenbereich " + b.nr + " · Quiz", shuffle(pick));
    else alert("Lies zuerst die Lernkarten dieses Themenbereichs – danach gibt es hier Fragen dazu.");
  });
  on("lp-ihk", () => startQuiz("Themenbereich " + b.nr + " · IHK-Training", ihk, { ihk: true }));
  on("lp-fehler", () => startQuiz("Themenbereich " + b.nr + " · Fehler", shuffle(wrong)));
}

// ================= PRÜFUNGEN =================
function pruefungZeile(p) {
  const ms = pruefungModule(p), g = ms.filter(gelesen).length;
  const gewicht = (p.eckdaten.find(e => e[0] === "Gewicht") || [])[1];
  return `<div class="row pr" data-pr="${p.id}"><div class="pr-badge ${PR_FARBE[p.id] || "t-zert"}">${esc(p.kurz)}</div>
    <div class="name"><b>${esc(p.titel)}</b>
      <div class="meta">${esc(p.code || gewicht || "")}${ms.length ? ` · ${g}/${ms.length} passende Themen gelesen` : ""}</div>
      ${p.status ? `<div class="meta warnung">${esc(p.status)}</div>` : ""}
      ${ms.length ? balken(g, ms.length) : ""}</div><div class="chev">›</div></div>`;
}
function pruefungenView() {
  setTitle("Umschulung FISI", "Prüfungen");
  app.innerHTML = `
    <div class="card">
      <h2>IHK-Abschlussprüfung</h2>
      ${PRUEFUNGEN.map(pruefungZeile).join("")}
      <details class="mini"><summary>Wann ist die Prüfung bestanden?</summary>
        <ul class="inhalte">${BESTEHEN.map(t => `<li>${esc(t)}</li>`).join("")}</ul>
        <p class="muted klein">Quelle: § 24 FIAusbV</p></details>
    </div>
    <div class="card">
      <h2>Zertifikate</h2>
      <p class="muted klein">Sortiert in einer empfohlenen Lern-Reihenfolge: vom Einstieg (Cloud-Begriffe) über Linux und Netzwerke zu Sicherheit und Microsoft. Microsoft-Zertifikate gelten nur 12 Monate – darum eher gegen Ende der Umschulung.</p>
      ${ZERTIFIKATE.length ? ZERTIFIKATE.map(pruefungZeile).join("") : `<p class="muted">Die Prüfungsdaten der 7 Zertifikate werden gerade aus den offiziellen Anbieterseiten geprüft und erscheinen dann hier.</p>`}
    </div>
    <p class="muted klein hinweis">Welche Lernfelder zu welcher Prüfung passen, ist aus Ausbildungsverordnung und Rahmenlehrplan abgeleitet. „Passende Themen“ zählt deine geprüften Lernkarten aus der Umschulung und dem Vorkurs.</p>`;
  app.querySelectorAll(".row[data-pr]").forEach(el => el.onclick = () => go(pruefungView, pruefungById(el.dataset.pr)));
}
function pruefungView(p) {
  setTitle(p.gruppe === "IHK" ? p.name : "Zertifikat · " + p.kurz, p.titel);
  const ms = pruefungModule(p), gel = ms.filter(gelesen);
  // dazu alle Fragen aus passenden Vorkurs-Fächern (z. B. WISO für AP2 WiSo – dort gibt es keine Lernkarten-Module)
  const fragen = [...new Set([...ms.flatMap(modulFragen), ...(p.vorkurs || []).flatMap(fid => fachById(fid) ? fachFragen(fachById(fid)) : [])])].filter(aktiv);
  const lfs = (p.lf || []).map(lfByNr).filter(Boolean);
  app.innerHTML = `
    ${p.status ? `<div class="card warn"><b>⚠ Wichtig zur Version</b><p>${esc(p.status)}</p></div>` : ""}
    <div class="card">
      <table class="eckdaten">${p.eckdaten.map(([k, v]) => `<tr><th>${esc(k)}</th><td>${esc(v)}</td></tr>`).join("")}</table>
      ${p.wichtig ? `<p class="wichtig">⚠ ${esc(p.wichtig)}</p>` : ""}
    </div>
    <div class="card">
      ${fragen.length ? `<button class="btn primary" id="ueben">🧠 Dafür üben <small>${fragen.length} Fragen${ms.length ? ` aus ${ms.length} passenden Themen · gelesene zuerst` : " aus dem Vorkurs"}</small></button>` : `<p class="muted">${p.gruppe === "Zertifikat" ? "Noch keine Lernkarten diesem Zertifikat zugeordnet. Wenn Unterrichtsthemen dazu passen, werden sie beim Auswerten markiert und erscheinen hier." : "Noch keine passenden Lernkarten. Sie füllen sich mit dem Unterricht."}</p>`}
      ${ms.length ? `<p class="meta" style="margin-top:10px">${gel.length} von ${ms.length} passenden Themen gelesen</p>${balken(gel.length, ms.length)}` : ""}
    </div>
    <div class="card">
      <h2>${p.gruppe === "IHK" ? "Was geprüft wird" : esc(p.bereicheTitel || "Prüfungsbereiche")}</h2>${p.hinweisBereiche ? `<p class="muted klein">${esc(p.hinweisBereiche)}</p>` : ""}
      ${p.bereiche.map(b => `<div class="bereich">
        <div class="bereich-kopf"><b>${esc(b.name)}</b>${b.gewicht ? `<span class="gewicht">${esc(b.gewicht)} %</span>` : ""}</div>
        ${b.gewicht ? `<div class="bar gewicht-bar"><div class="fill" style="width:${b.g ?? b.gewicht}%"></div></div>` : ""}
        ${b.text ? `<div class="meta">${esc(b.text)}</div>` : ""}</div>`).join("")}
      <p class="muted klein">Quelle: ${esc(p.quelle)}</p>
    </div>
    ${lfs.length ? `<div class="card"><h2>Dazu lernst du in</h2>
      ${lfs.map(l => { const fp = lfFortschritt(l); return `<div class="row" data-lf="${l.id}">${lfBadge(l)}<div class="name"><b>${esc(l.kurz)}</b>
        <div class="meta">${fp.eigene ? `${fp.eigeneGelesen}/${fp.eigene} Themen gelesen` : "noch keine Lernkarten"}${fp.alt ? ` · ${fp.alt} aus dem Vorkurs` : ""}</div></div><div class="chev">›</div></div>`; }).join("")}
    </div>` : ""}`;
  on("ueben", () => {
    // gelesene Themen zuerst, darin Fehler und Fällige zuerst
    const gelSet = new Set(gel.map(modulKey));
    const rang = Q => (gelSet.has(Q.fach + ":" + Q.m) || !Q.m ? 0 : 10) + (isWrongLast(Q) ? 0 : isDue(Q) ? 1 : isNew(Q) ? 2 : 3);
    const pick = shuffle(fragen).sort((a, b) => rang(a) - rang(b)).slice(0, 15);
    startQuiz(p.kurz + " üben", shuffle(pick));
  });
  app.querySelectorAll(".row[data-lf]").forEach(el => el.onclick = () => go(lfView, lfById(el.dataset.lf)));
}

// ================= NACHSCHLAGEN =================
const KARTEN_TEXT = new Map();
function kartenText(m) {
  if (!KARTEN_TEXT.has(m)) KARTEN_TEXT.set(m, m.karten.map(k => plainMd(k)));
  return KARTEN_TEXT.get(m);
}
function plainMd(s) {
  return s.replace(/!\[[^\]]*\]\([^)]*\)/g, " ").replace(/〔[^〕]*〕/g, " ").replace(/<[^>]+>/g, " ")
    .replace(/[*`]/g, "").replace(/[#>|]/g, " ").replace(/\[([^\]]*)\]\([^)]*\)/g, "$1").replace(/\s+/g, " ").trim();
}
const kartenTitel = k => ((k.split("\n")[0].match(/^##\s+[^:]+:\s*(.*)/) || [])[1] || "").replace(/[*_`]/g, "");
let sucheBegriff = "";
function nachschlagenView() {
  setTitle("Umschulung FISI", "Nachschlagen");
  const ns = nachschlageModule();
  app.innerHTML = `
    <div class="card">
      <input id="suche" class="suche" type="search" placeholder="🔍 Suchen in allen Lernkarten, z. B. RAID, ping, DSGVO" autocomplete="off" value="${esc(sucheBegriff)}">
      <div id="treffer"></div>
    </div>
    <div class="card">
      <h2>🛠 Praxis-Hilfe</h2>
      <p class="muted klein" style="margin-top:0">Wie war das nochmal? Für die Arbeit am Rechner.</p>
      <div class="row" id="linux"><div class="ikon">🐧</div><div class="name"><b>Linux-Terminal</b>
        <div class="meta">Befehle mit Beispiel zum Kopieren · Rechte-Rechner (chmod) · Fehlermeldungen</div></div><div class="chev">›</div></div>
      ${ns.map(m => `<div class="row" data-ns="${esc(m.nr)}"><div class="ikon">⊞</div><div class="name"><b>Windows: ${esc(m.titel.split("–")[0].replace(/^Übersicht:\s*/, "").trim())}</b>
        <div class="meta">Tastenkürzel und Wege zu Task-Manager, Defender, BIOS und Co. · ${m.karten.length} Karten</div></div><div class="chev">›</div></div>`).join("")}
    </div>
    <div class="card">
      <h2>📚 Wissen</h2>
      <div class="row" id="wissen"><div class="ikon">📚</div><div class="name"><b>Lernübersichten</b><div class="meta">Umschulung: ${esc(FAECHER.filter(f => f.wissensbasis && f.bereich === UMSCHULUNG).map(f => f.name).join(", ") || "–")} · Vorkurs: COA1, WISO, Englisch, Kaufm. Rechnen</div></div><div class="chev">›</div></div>
      <p class="muted klein" style="margin-top:12px">Weitere Übersichten (Befehle, Ports, Formeln, Fachbegriffe) kommen dazu, sobald sie im Unterricht dran waren.</p>
    </div>`;
  on("linux", () => { location.href = "praxis/linux.html"; });
  app.querySelectorAll("[data-ns]").forEach(el => el.onclick = () => go(nachschlagView, ns.find(m => m.nr === el.dataset.ns)));
  on("wissen", () => go(wissenView));
  const inp = document.getElementById("suche"), out = document.getElementById("treffer");
  let timer;
  const suchen = () => {
    const term = inp.value.trim().toLowerCase();
    sucheBegriff = inp.value.trim();
    if (term.length < 2) { out.innerHTML = ""; return; }
    const hits = [];
    MODULE.forEach(m => {
      const titelTreffer = m.titel.toLowerCase().includes(term);
      kartenText(m).forEach((t, i) => {
        const pos = t.toLowerCase().indexOf(term);
        if (pos >= 0) hits.push({ m, i, pos, t, score: (titelTreffer ? 2 : 0) + (kartenTitel(m.karten[i]).toLowerCase().includes(term) ? 3 : 0) + (istUmschulung(m) ? 1 : 0) });
      });
    });
    hits.sort((a, b) => b.score - a.score);
    // je Modul höchstens 3 Treffer, damit die Liste übersichtlich bleibt
    const proModul = new Map(), liste = hits.filter(h => { const n = (proModul.get(h.m) || 0) + 1; proModul.set(h.m, n); return n <= 3; }).slice(0, 40);
    const schnipsel = h => {
      const a = Math.max(0, h.pos - 50), s = h.t.slice(a, h.pos + term.length + 70);
      const i = s.toLowerCase().indexOf(term);
      return (a ? "…" : "") + esc(s.slice(0, i)) + "<mark>" + esc(s.slice(i, i + term.length)) + "</mark>" + esc(s.slice(i + term.length)) + "…";
    };
    out.innerHTML = liste.length ? `<p class="muted">${proModul.size} Themen gefunden</p>` + liste.map((h, n) => `<div class="row treffer" data-i="${n}">
      <div class="name"><b>${esc(kartenTitel(h.m.karten[h.i]) || h.m.titel)}</b>
        <div class="meta">${esc(istUmschulung(h.m) ? fachLabel(h.m.fach) : fachById(h.m.fach).name + " (Vorkurs)")} · ${esc(h.m.titel)}</div>
        <div class="schnipsel">${schnipsel(h)}</div></div><div class="chev">›</div></div>`).join("")
      : `<p class="muted">Nichts gefunden. Tipp: kürzeres Wort probieren oder in der Wissensbasis suchen.</p>`;
    out.querySelectorAll(".treffer").forEach(el => el.onclick = () => {
      const h = liste[+el.dataset.i], key = modulKey(h.m);
      state.read[key] = Object.assign(state.read[key] || {}, { karte: h.i });
      const war = state.read[key].fertig; delete state.read[key].fertig; // an der Fundstelle öffnen …
      save(); go(kartenView, h.m);
      if (war) { state.read[key].fertig = war; save(); } // … ohne „gelesen“ zu verlieren
    });
  };
  inp.oninput = () => { clearTimeout(timer); timer = setTimeout(suchen, 200); };
  if (sucheBegriff) suchen();
}

// ================= Leiste unten =================
function tab(name) {
  history.length = 0;
  go(TABS[name]());
}
const FOKUS = () => [quizView, kartenView, resultView];
function leisteAktualisieren() {
  const [view] = history[history.length - 1];
  const wurzel = history[0][0];
  document.body.classList.toggle("fokus", FOKUS().includes(view));
  document.querySelectorAll(".tabbar button").forEach(b => b.classList.toggle("an", TABS[b.dataset.tab]() === wurzel));
}
document.querySelectorAll(".tabbar button").forEach(b => b.onclick = () => tab(b.dataset.tab));
