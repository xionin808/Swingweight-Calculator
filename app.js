{
// ---------- Konstanten (metrisch, intern immer cm und g) ----------
const F = 35.56, D0 = 15410, PT = 126, TAPE = 2.5, GRIPX = 13, TOL = 0.25;
const OZ = 28.3495, IN = 2.54, KEY = 'swc-data-v1';
const STD = [['Driver',114.3],['3-Holz',108],['5-Holz',105.4],['Hybrid',101.6],['4-Eisen',97.8],['5-Eisen',96.5],['6-Eisen',95.3],['7-Eisen',94],['8-Eisen',92.7],['9-Eisen',91.4],['PW',90.2],['GW',89.5],['SW',88.9],['LW',88.9]];
const STD_EN = {'3-Holz':'3-Wood','5-Holz':'5-Wood','4-Eisen':'4-Iron','5-Eisen':'5-Iron','6-Eisen':'6-Iron','7-Eisen':'7-Iron','8-Eisen':'8-Iron','9-Eisen':'9-Iron'};
const GRIPS = [['std',50],['mid',62],['over',72],['own',null]];

// ---------- Texte ----------
const T = {
de:{sw:'Swingweight',lead:'Bleiband bis',newbp:'Kontrolle: neuer Balancepunkt',club:'Schläger',name:'Bezeichnung',weight:'Gesamtgewicht',bp:'Balancepunkt ab Griffende',len:'Schlägerlänge',target:'Ziel',addClub:'+ Schläger',delClub:'Schläger löschen',logH:'Protokoll',kind:'Art',note:'Notiz',logAdd:'Messung protokollieren',k_before:'Vorher',k_after:'Nachher',k_meas:'Messung',noLog:'Noch keine Einträge. Miss vor und nach dem Aufkleben und protokolliere beide Werte.',
 setsH:'Meine Sätze',setName:'Name des Satzes',setNew:'Neuer Satz',setRen:'Aktuellen umbenennen',setDel:'Aktuellen löschen',setStd:'Fehlende Standardschläger ergänzen',std_added:n=>n?`${n} Schläger ergänzt.`:'Alle Standardschläger sind schon vorhanden.',setHint:'Zeile antippen, um den Schläger im Rechner zu öffnen.',clubs:'Schläger',measured:'gemessen',active:'aktiv',sumLead:'Summe Bleiband',
 gripH:'Griff-Rechner',gripIntro:'Was passiert mit dem Swingweight, wenn du einen schwereren Griff montierst? Ein schwererer Griff senkt das Swingweight.',gOld:'Gewicht jetziger Griff',gNewType:'Neuer Griff',gNew:'Gewicht neuer Griff',g_std:'Standard',g_mid:'Midsize',g_over:'Oversize / Jumbo',g_own:'Eigener Wert',gripNote:'Richtwerte: Standard ca. 50 g, Midsize ca. 62 g, Oversize/Jumbo ca. 72 g. Das genaue Gewicht steht meist auf der Verpackung.',before:'Vorher',after:'Nachher',leadAfter:'Bleiband danach bis',gripSet:'Ganzer Satz mit neuem Griff',
 drvH:'Driver-Gewichtsschrauben',drvIntro:'Statt Bleiband die Gewichtsschraube im Kopf tauschen. Gilt für den gewählten Schläger.',dOld:'Jetzige Schraube',dNew:'Neue Schraube',dPos:'Abstand Schraube vom Schlägerende',dReq:'Schraube für',
 expH:'Export',expIntro:'Satz und Protokoll als Datei speichern oder per E-Mail, WhatsApp usw. teilen.',xShareX:'Excel teilen (E-Mail …)',xXlsx:'Excel (.xlsx) speichern',xCsv:'CSV speichern',xCopy:'CSV kopieren',xScope:'Umfang',sc_cur:'Aktueller Satz',sc_all:'Alle Sätze',bakH:'Datensicherung',bakIntro:'Alle Daten liegen nur auf diesem Gerät. Sicherung speichern, um sie auf ein neues Handy zu übertragen.',bSave:'Sicherung speichern',bLoad:'Sicherung laden',instH:'Auf dem Handy installieren',inst:'Android/Chrome: Menü ⋮ → „App installieren“ bzw. „Zum Startbildschirm hinzufügen“. Danach läuft die App auch offline.',
 tCalc:'Rechner',tSets:'Sätze',tGrip:'Griff',tDrv:'Driver',tExp:'Export',
 m_enter:'Gewicht und Balancepunkt eingeben.',m_ok:'Liegt auf dem Ziel (Abweichung unter ¼ Punkt).',m_need:(d,g)=>`Es fehlen ${d} Punkte. Bei dieser Länge entspricht 1 Punkt etwa ${g} am Kopf.`,m_heavy:d=>`${d} Punkte über dem Ziel. Bleiband hilft hier nicht – möglich sind ein schwererer Griff (Griff-Tab) oder Blei entfernen.`,fits:'passt',heavy:'zu schwer',
 g_msg:(p)=>`Swingweight ändert sich um ${p} Punkte.`,d_msg:(p)=>`Swingweight ändert sich um ${p} Punkte.`,d_neg:'Ziel ist mit Schraube nicht erreichbar (Gewicht wäre negativ).',
 x_saved:'Datei gespeichert.',x_copied:'CSV in die Zwischenablage kopiert.',x_fail:'Speichern wird hier blockiert. Nutze „CSV kopieren“ oder öffne die installierte App.',x_noShare:'Teilen wird von diesem Browser nicht unterstützt – Datei wird stattdessen gespeichert.',b_loaded:'Sicherung geladen.',b_bad:'Die Datei ist keine gültige Sicherung.',confirmDel:'Wirklich löschen? Nochmal tippen zum Bestätigen.',
 newSet:'Neuer Satz',mySet:'Mein Satz',newClub:'Neuer Schläger',date:'Datum',sheetSet:'Satz',sheetLog:'Protokoll',set:'Satz',diff:'Differenz Punkte',leadG:'Bleiband'},
en:{sw:'Swingweight',lead:'Lead tape to',newbp:'Check: new balance point',club:'Club',name:'Name',weight:'Total weight',bp:'Balance point from grip end',len:'Club length',target:'Target',addClub:'+ Club',delClub:'Delete club',logH:'Log',kind:'Type',note:'Note',logAdd:'Log measurement',k_before:'Before',k_after:'After',k_meas:'Measurement',noLog:'No entries yet. Measure before and after taping and log both.',
 setsH:'My sets',setName:'Set name',setNew:'New set',setRen:'Rename current',setDel:'Delete current',setStd:'Add missing standard clubs',std_added:n=>n?`${n} clubs added.`:'All standard clubs are already there.',setHint:'Tap a row to open the club in the calculator.',clubs:'clubs',measured:'measured',active:'active',sumLead:'Total lead tape',
 gripH:'Grip calculator',gripIntro:'What happens to swingweight when you fit a heavier grip? A heavier grip lowers swingweight.',gOld:'Current grip weight',gNewType:'New grip',gNew:'New grip weight',g_std:'Standard',g_mid:'Midsize',g_over:'Oversize / Jumbo',g_own:'Custom value',gripNote:'Typical: standard about 50 g, midsize about 62 g, oversize/jumbo about 72 g. The exact weight is usually on the package.',before:'Before',after:'After',leadAfter:'Lead tape after, to',gripSet:'Whole set with new grip',
 drvH:'Driver weight screws',drvIntro:'Swap the weight screw in the head instead of using lead tape. Applies to the selected club.',dOld:'Current screw',dNew:'New screw',dPos:'Screw distance from club end',dReq:'Screw for',
 expH:'Export',expIntro:'Save set and log as a file or share by email, WhatsApp etc.',xShareX:'Share Excel (email …)',xXlsx:'Save Excel (.xlsx)',xCsv:'Save CSV',xCopy:'Copy CSV',xScope:'Scope',sc_cur:'Current set',sc_all:'All sets',bakH:'Backup',bakIntro:'All data stays on this device only. Save a backup to move it to a new phone.',bSave:'Save backup',bLoad:'Load backup',instH:'Install on your phone',inst:'Android/Chrome: menu ⋮ → "Install app" or "Add to Home screen". The app then also works offline.',
 tCalc:'Calculator',tSets:'Sets',tGrip:'Grip',tDrv:'Driver',tExp:'Export',
 m_enter:'Enter weight and balance point.',m_ok:'On target (less than ¼ point off).',m_need:(d,g)=>`${d} points short. At this length 1 point equals about ${g} at the head.`,m_heavy:d=>`${d} points over target. Lead tape won't help – try a heavier grip (Grip tab) or remove lead.`,fits:'on target',heavy:'too heavy',
 g_msg:(p)=>`Swingweight changes by ${p} points.`,d_msg:(p)=>`Swingweight changes by ${p} points.`,d_neg:'Target cannot be reached with a screw (weight would be negative).',
 x_saved:'File saved.',x_copied:'CSV copied to clipboard.',x_fail:'Saving is blocked here. Use "Copy CSV" or open the installed app.',x_noShare:'Sharing is not supported by this browser – saving the file instead.',b_loaded:'Backup loaded.',b_bad:'This file is not a valid backup.',confirmDel:'Really delete? Tap again to confirm.',
 newSet:'New set',mySet:'My set',newClub:'New club',date:'Date',sheetSet:'Set',sheetLog:'Log',set:'Set',diff:'Difference points',leadG:'Lead tape'}
};

// ---------- Zustand ----------
const uid = () => Math.random().toString(36).slice(2, 9);
const stdClubs = () => STD.map(([n, l]) => ({ id: uid(), name: n, len: l, w: null, bp: null, tgt: 33, log: [] }));
let S;
try { S = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { S = null; }
if (!S || !Array.isArray(S.sets)) {
  const lang = (navigator.language || 'de').startsWith('de') ? 'de' : 'en';
  const set = { id: uid(), name: lang === 'de' ? 'Mein Satz' : 'My set', clubs: stdClubs() };
  const seven = set.clubs[7]; seven.w = 430; seven.bp = 72.0; // Beispielwerte
  S = { lang, unit: 'metric', sets: [set], cur: set.id, sel: seven.id, grip: { old: 50, preset: 'mid', nw: 62 }, drv: { old: 6, nw: 10, pos: 4 } };
}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const curSet = () => S.sets.find(s => s.id === S.cur) || S.sets[0];
const curClub = () => { const s = curSet(); return s.clubs.find(c => c.id === S.sel) || s.clubs[0]; };

// ---------- Hilfen ----------
const $ = id => document.getElementById(id);
const t = k => T[S.lang][k] ?? k;
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const imp = () => S.unit === 'imperial';
const uL = () => imp() ? 'in' : 'cm', uW = () => imp() ? 'oz' : 'g';
const fmt = (v, d = 1) => v == null || !isFinite(v) ? '–' : v.toFixed(d).replace('.', S.lang === 'de' ? ',' : '.');
const parse = s => { const v = parseFloat(String(s).trim().replace(',', '.')); return isFinite(v) ? v : null; };
const toL = cm => cm == null ? null : imp() ? cm / IN : cm;
const fromL = v => v == null ? null : imp() ? v * IN : v;
const toW = g => g == null ? null : imp() ? g / OZ : g;
const fromW = v => v == null ? null : imp() ? v * OZ : v;
const fL = cm => fmt(toL(cm), imp() ? 2 : 1) + ' ' + uL();
const fW = g => fmt(toW(g), imp() ? 2 : 1) + ' ' + uW();
const fWsmall = g => fmt(toW(g), imp() ? 3 : 1) + ' ' + uW();
const inL = cm => cm == null ? '' : fmt(toL(cm), imp() ? 2 : 1).replace('–', '');
const inW = g => g == null ? '' : fmt(toW(g), imp() ? 2 : 1).replace('–', '');
const lab = i => { const r = Math.round(i * 10) / 10, l = Math.floor(r / 10 + 1e-9), n = r - l * 10; const s = n.toFixed(1).replace('.', S.lang === 'de' ? ',' : '.'); return ('ABCDEFG'[l] || '?') + s.replace(/[,.]0$/, ''); };
const cname = n => S.lang === 'en' ? (STD_EN[n] || n) : n;
const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const fDate = s => { const [y, m, d] = s.split('-'); return S.lang === 'de' ? `${d}.${m}.${y}` : s; };

// ---------- Rechenkern ----------
const ok = c => c && c.w > 150 && c.w < 700 && c.bp > 40 && c.bp < 115;
const arm = (len, off) => (len > 60 ? len : 94) - off - F;
function calc(c) {
  if (!ok(c)) return null;
  const m = c.w * (c.bp - F), idx = 30 + (m - D0) / PT;
  const a = arm(c.len, TAPE), gpp = PT / a, diff = c.tgt - idx, g = diff * gpp;
  const nbp = g > TOL * gpp ? F + (m + g * a) / (c.w + g) : null;
  return { m, idx, gpp, diff, g, nbp };
}
const leadTxt = r => !r ? '–' : Math.abs(r.diff) <= TOL ? t('fits') : r.diff > 0 ? '+ ' + fWsmall(r.g) : t('heavy');

// ---------- Statische Texte ----------
function texts() {
  document.documentElement.lang = S.lang;
  document.querySelectorAll('[data-t]').forEach(e => { e.textContent = t(e.dataset.t); });
  $('lW').textContent = `${t('weight')} (${uW()})`; $('lBp').textContent = `${t('bp')} (${uL()})`; $('lLen').textContent = `${t('len')} (${uL()})`;
  $('lgOld').textContent = `${t('gOld')} (${uW()})`; $('lgNew').textContent = `${t('gNew')} (${uW()})`;
  $('ldOld').textContent = `${t('dOld')} (${uW()})`; $('ldNew').textContent = `${t('dNew')} (${uW()})`; $('ldPos').textContent = `${t('dPos')} (${uL()})`;
  let o = ''; for (let i = 25; i <= 39; i++) o += `<option value="${i}">${lab(i)}</option>`; $('cTgt').innerHTML = o;
  $('logKind').innerHTML = ['before', 'after', 'meas'].map(k => `<option value="${k}">${t('k_' + k)}</option>`).join('');
  $('gPreset').innerHTML = GRIPS.map(([k, w]) => `<option value="${k}">${t('g_' + k)}${w ? ` (≈ ${fW(w)})` : ''}</option>`).join('');
  $('xScope').innerHTML = `<option value="cur">${t('sc_cur')}</option><option value="all">${t('sc_all')}</option>`;
  document.querySelectorAll('[data-unit]').forEach(b => b.setAttribute('aria-pressed', b.dataset.unit === S.unit));
  document.querySelectorAll('[data-lang]').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === S.lang));
}

// ---------- Rechner ----------
function clubOptions(sel) {
  return curSet().clubs.map(c => `<option value="${c.id}"${c.id === sel ? ' selected' : ''}>${esc(cname(c.name))}</option>`).join('');
}
function chips() {
  if (!$('chips')) return;
  const c = curClub();
  $('chips').innerHTML = curSet().clubs.map(k => { const r = calc(k); return `<button class="chip" data-chip="${k.id}" aria-pressed="${c && k.id === c.id}"><b>${esc(cname(k.name))}</b><span>${r ? lab(r.idx) : '–'}</span></button>`; }).join('');
  const on = $('chips').querySelector('[aria-pressed=true]'); if (on) on.scrollIntoView({ block: 'nearest', inline: 'center' });
}
function fillCalc() {
  const c = curClub(); $('clubSel').innerHTML = clubOptions(c && c.id); chips();
  if (!c) return;
  $('cName').value = cname(c.name); $('cW').value = inW(c.w); $('cBp').value = inL(c.bp); $('cLen').value = inL(c.len); $('cTgt').value = c.tgt;
  outCalc(); logList();
}
function outCalc() {
  const c = curClub(), r = calc(c);
  $('needLab').textContent = `${t('lead')} ${lab(c ? c.tgt : 33)}`;
  const need = $('need'); need.className = 'val acc';
  if (!r) { $('sw').textContent = '–'; need.textContent = '–'; $('nbp').textContent = '–'; $('msg').textContent = t('m_enter'); drawScale(null, c ? c.tgt : 33); return; }
  $('sw').textContent = lab(r.idx);
  if (Math.abs(r.diff) <= TOL) { need.textContent = t('fits'); need.className = 'val ok'; $('nbp').textContent = '–'; $('msg').textContent = t('m_ok'); }
  else if (r.diff > 0) { need.textContent = '+ ' + fWsmall(r.g); $('nbp').textContent = fL(r.nbp); $('msg').textContent = t('m_need')(fmt(r.diff), fWsmall(r.gpp)); }
  else { need.textContent = t('heavy'); need.className = 'val bad'; $('nbp').textContent = '–'; $('msg').textContent = t('m_heavy')(fmt(-r.diff)); }
  drawScale(r, c.tgt);
}
function drawScale(r, tgt) {
  const s = $('scale'), W = s.clientWidth || 320, a = 25, b = 39, x = v => 16 + (W - 32) * (Math.min(b, Math.max(a, v)) - a) / (b - a);
  let h = `<line x1="16" x2="${W - 16}" y1="44" y2="44" stroke="var(--ink)" stroke-width="2"/>`;
  for (let i = a; i <= b; i++) {
    const X = x(i), maj = i % 5 === 0 || i === tgt;
    h += `<line x1="${X}" x2="${X}" y1="${maj ? 28 : 35}" y2="44" stroke="var(--ink)" stroke-width="${maj ? 2 : 1}"/>`;
    if (W > 460 || i % 2 === 1 || i === tgt) h += `<text x="${X}" y="64" text-anchor="middle" font-size="12" fill="${i === tgt ? 'var(--ok)' : 'var(--mute)'}" font-weight="${i === tgt ? 600 : 400}">${lab(i)}</text>`;
  }
  const T0 = x(tgt);
  h += `<rect x="${T0 - 13}" y="20" width="26" height="30" rx="4" fill="none" stroke="var(--ok)" stroke-width="2"/><text x="${T0}" y="84" text-anchor="middle" font-size="12" fill="var(--ok)">${esc(t('target'))}</text>`;
  if (r) { const X = x(r.idx); h += `<path d="M${X} 46 L${X - 8} 8 L${X + 8} 8 Z" fill="var(--acc)"/>`; }
  s.innerHTML = h;
}
function readCalc() {
  const c = curClub(); if (!c) return;
  c.w = fromW(parse($('cW').value)); c.bp = fromL(parse($('cBp').value)); c.len = fromL(parse($('cLen').value)); c.tgt = +$('cTgt').value;
  const nm = $('cName').value.trim(); if (nm && nm !== cname(c.name)) { c.name = nm; $('clubSel').innerHTML = clubOptions(c.id); }
  save(); outCalc(); const ch = $('chips')?.querySelector('[aria-pressed=true]'); if (ch) { const r = calc(c); ch.innerHTML = `<b>${esc(cname(c.name))}</b><span>${r ? lab(r.idx) : '–'}</span>`; }
}
function logList() {
  const c = curClub(), L = c ? c.log : [];
  if (!L.length) { $('logList').innerHTML = `<p class="msg">${esc(t('noLog'))}</p>`; return; }
  $('logList').innerHTML = `<div class="scroll"><table><thead><tr><th>${t('date')}</th><th>${t('kind')}</th><th>${t('sw')}</th><th>${uW()}</th><th>BP ${uL()}</th><th style="text-align:left">${t('note')}</th><th></th></tr></thead><tbody>` +
    L.map((e, i) => `<tr><td>${fDate(e.d)}</td><td>${esc(t('k_' + e.k))}</td><td>${lab(e.idx)}</td><td>${fmt(toW(e.w), imp() ? 2 : 1)}</td><td>${fmt(toL(e.bp), imp() ? 2 : 1)}</td><td style="text-align:left">${esc(e.n)}</td><td><button class="x" data-dl="${i}">✕</button></td></tr>`).join('') + '</tbody></table></div>';
}

// ---------- Sätze ----------
function renderSets() {
  $('setList').innerHTML = S.sets.map(s => {
    const n = s.clubs.filter(ok).length;
    return `<div class="row${s.id === S.cur ? ' cur' : ''}" data-set="${s.id}" role="button" tabindex="0"><div><b>${esc(s.name)}</b><div class="small mute">${s.clubs.length} ${t('clubs')} · ${n} ${t('measured')}</div></div>${s.id === S.cur ? `<span class="small acc">${t('active')}</span>` : ''}</div>`;
  }).join('');
  const s = curSet(); $('setTitle').textContent = s.name; $('setName').value = '';
  let sum = 0;
  $('setTbl').innerHTML = `<thead><tr><th>${t('club')}</th><th>${t('sw')}</th><th>${t('target')}</th><th>${t('leadG')}</th></tr></thead><tbody>` +
    s.clubs.map(c => { const r = calc(c); if (r && r.diff > TOL) sum += r.g; return `<tr data-club="${c.id}"><td>${esc(cname(c.name))}</td><td>${r ? lab(r.idx) : '–'}</td><td>${lab(c.tgt)}</td><td class="${r && r.diff > TOL ? 'acc' : r && r.diff < -TOL ? 'bad' : ''}">${leadTxt(r)}</td></tr>`; }).join('') +
    `<tr><td><b>${t('sumLead')}</b></td><td></td><td></td><td class="acc"><b>${fWsmall(sum)}</b></td></tr></tbody>`;
}

// ---------- Griff ----------
function gripShift(c, dg) { return -dg * (F - GRIPX) / PT; } // Punkte
function renderGrip() {
  const g = S.grip; $('gOld').value = inW(g.old); $('gPreset').value = g.preset; $('gNew').value = inW(g.nw);
  outGrip();
}
function outGrip() {
  const g = S.grip, c = curClub(), r = calc(c), dg = (g.nw ?? 0) - (g.old ?? 0), dp = gripShift(c, dg);
  $('gLeadLab').textContent = `${t('leadAfter')} ${lab(c ? c.tgt : 33)}`;
  if (!r || g.nw == null || g.old == null) { $('gBefore').textContent = '–'; $('gAfter').textContent = '–'; $('gLead').textContent = '–'; $('gMsg').textContent = `${esc(cname(c ? c.name : ''))}: ${t('m_enter')}`; }
  else {
    const ni = r.idx + dp, diff = c.tgt - ni;
    $('gBefore').textContent = lab(r.idx); $('gAfter').textContent = lab(ni);
    $('gLead').textContent = Math.abs(diff) <= TOL ? t('fits') : diff > 0 ? '+ ' + fWsmall(diff * r.gpp) : t('heavy');
    $('gMsg').textContent = `${cname(c.name)}: ` + t('g_msg')((dp >= 0 ? '+' : '') + fmt(dp));
  }
  const s = curSet();
  $('gripTbl').innerHTML = `<thead><tr><th>${t('club')}</th><th>${t('before')}</th><th>${t('after')}</th><th>${t('leadG')}</th></tr></thead><tbody>` +
    s.clubs.map(c2 => { const r2 = calc(c2); if (!r2 || g.nw == null || g.old == null) return `<tr data-club="${c2.id}"><td>${esc(cname(c2.name))}</td><td>–</td><td>–</td><td>–</td></tr>`;
      const ni = r2.idx + gripShift(c2, dg), d = c2.tgt - ni;
      return `<tr data-club="${c2.id}"><td>${esc(cname(c2.name))}</td><td>${lab(r2.idx)}</td><td>${lab(ni)}</td><td class="${d > TOL ? 'acc' : d < -TOL ? 'bad' : ''}">${Math.abs(d) <= TOL ? t('fits') : d > 0 ? '+ ' + fWsmall(d * r2.gpp) : t('heavy')}</td></tr>`; }).join('') + '</tbody>';
}

// ---------- Driver ----------
function renderDrv() {
  const s = curSet(); let sel = S.drvClub && s.clubs.find(c => c.id === S.drvClub);
  if (!sel) sel = s.clubs.find(c => /driver/i.test(c.name)) || curClub();
  S.drvClub = sel && sel.id; $('dClub').innerHTML = clubOptions(S.drvClub);
  $('dOld').value = inW(S.drv.old); $('dNew').value = inW(S.drv.nw); $('dPos').value = inL(S.drv.pos);
  outDrv();
}
function outDrv() {
  const c = curSet().clubs.find(x => x.id === S.drvClub), d = S.drv, r = calc(c);
  $('dReqLab').textContent = `${t('dReq')} ${lab(c ? c.tgt : 33)}`;
  if (!r || d.old == null || d.pos == null) { $('dBefore').textContent = '–'; $('dAfter').textContent = '–'; $('dReq').textContent = '–'; $('dMsg').textContent = `${c ? cname(c.name) + ': ' : ''}${t('m_enter')}`; return; }
  const a = arm(c.len, d.pos), dp = d.nw == null ? 0 : (d.nw - d.old) * a / PT, req = d.old + (c.tgt - r.idx) * PT / a;
  $('dBefore').textContent = lab(r.idx); $('dAfter').textContent = d.nw == null ? '–' : lab(r.idx + dp);
  $('dReq').textContent = req < 0 ? '–' : fWsmall(req);
  $('dMsg').textContent = req < 0 ? t('d_neg') : t('d_msg')((dp >= 0 ? '+' : '') + fmt(dp));
}

// ---------- Export ----------
function rows(scope) {
  const sets = scope === 'all' ? S.sets : [curSet()];
  const clubs = [], logs = [];
  const n = (v, d) => v == null || !isFinite(v) ? '' : +v.toFixed(d);
  const H = [t('set'), t('club'), `${t('len')} (${uL()})`, `${t('weight')} (${uW()})`, `${t('bp')} (${uL()})`, t('sw'), t('target'), t('diff'), `${t('leadG')} (${uW()})`, `${t('newbp')} (${uL()})`];
  clubs.push(H);
  for (const s of sets) for (const c of s.clubs) {
    const r = calc(c), dp = imp() ? 2 : 1;
    clubs.push([s.name, cname(c.name), n(toL(c.len), dp), n(toW(c.w), dp), n(toL(c.bp), dp), r ? lab(r.idx) : '', lab(c.tgt), r ? n(r.diff, 1) : '', r && r.diff > TOL ? n(toW(r.g), imp() ? 3 : 1) : (r ? 0 : ''), r && r.nbp ? n(toL(r.nbp), dp) : '']);
    for (const e of c.log) logs.push([s.name, cname(c.name), e.d, t('k_' + e.k), lab(e.idx), n(toW(e.w), dp), n(toL(e.bp), dp), e.n || '']);
  }
  logs.unshift([t('set'), t('club'), t('date'), t('kind'), t('sw'), `${t('weight')} (${uW()})`, `${t('bp')} (${uL()})`, t('note')]);
  return { clubs, logs };
}
const fname = ext => `swingweight-${today()}.${ext}`;
function csvText(scope) {
  const { clubs, logs } = rows(scope), sep = S.lang === 'de' ? ';' : ',';
  const cell = v => { let s = typeof v === 'number' ? fmt(v, (String(v).split('.')[1] || '').length) : String(v); return /[";,\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s; };
  return [...clubs, [], [t('sheetLog')], ...logs].map(r => r.map(cell).join(sep)).join('\r\n');
}
function xlsxBlob(scope) {
  if (!window.XLSX) throw new Error('xlsx');
  const { clubs, logs } = rows(scope), wb = XLSX.utils.book_new();
  const a = XLSX.utils.aoa_to_sheet(clubs); a['!cols'] = clubs[0].map((h, i) => ({ wch: i < 2 ? 16 : Math.max(10, String(h).length + 2) }));
  const b = XLSX.utils.aoa_to_sheet(logs); b['!cols'] = logs[0].map(() => ({ wch: 16 }));
  XLSX.utils.book_append_sheet(wb, a, t('sheetSet')); XLSX.utils.book_append_sheet(wb, b, t('sheetLog'));
  const out = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });
  return new Blob([out], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
}
function download(blob, name) {
  try { const u = URL.createObjectURL(blob), a = document.createElement('a'); a.href = u; a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 4000); $('xMsg').textContent = t('x_saved'); }
  catch (e) { $('xMsg').textContent = t('x_fail'); }
}
async function share(blob, name) {
  const file = new File([blob], name, { type: blob.type });
  try { if (navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file], title: 'Swingweight' }); return; } } catch (e) { if (e && e.name === 'AbortError') return; }
  $('xMsg').textContent = t('x_noShare'); download(blob, name);
}

// ---------- Ansicht ----------
function show(v) {
  S.view = v; save();
  document.querySelectorAll('.view').forEach(e => e.classList.toggle('on', e.id === 'v-' + v));
  document.querySelectorAll('nav.tabs button').forEach(b => b.dataset.v === v ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current'));
  if (v === 'calc') fillCalc(); if (v === 'sets') renderSets(); if (v === 'grip') renderGrip(); if (v === 'drv') renderDrv();
  window.scrollTo(0, 0);
}
function all() { texts(); show(S.view || 'calc'); }

// ---------- Ereignisse ----------
document.querySelectorAll('nav.tabs button').forEach(b => b.addEventListener('click', () => show(b.dataset.v)));
document.querySelectorAll('[data-unit]').forEach(b => b.addEventListener('click', () => { S.unit = b.dataset.unit; save(); all(); }));
document.querySelectorAll('[data-lang]').forEach(b => b.addEventListener('click', () => { S.lang = b.dataset.lang; save(); all(); }));
$('chips')?.addEventListener('click', e => { const b = e.target.closest('[data-chip]'); if (!b) return; S.sel = b.dataset.chip; save(); fillCalc(); });
$('setStd')?.addEventListener('click', () => { const s = curSet(), have = new Set(s.clubs.map(c => c.name)); let n = 0; const out = []; for (const [nm, l] of STD) { const ex = s.clubs.find(c => c.name === nm); if (ex) out.push(ex); else { out.push({ id: uid(), name: nm, len: l, w: null, bp: null, tgt: 33, log: [] }); n++; } } for (const c of s.clubs) if (!STD.some(x => x[0] === c.name)) out.push(c); s.clubs = out; save(); renderSets(); $('setTitle').textContent = s.name + ' – ' + t('std_added')(n); });
$('clubSel').addEventListener('change', e => { S.sel = e.target.value; save(); fillCalc(); });
['cW', 'cBp', 'cLen', 'cName'].forEach(id => $(id).addEventListener('input', readCalc));
$('cTgt').addEventListener('change', readCalc);
$('addClub').addEventListener('click', () => { const c = { id: uid(), name: t('newClub'), len: 94, w: null, bp: null, tgt: 33, log: [] }; curSet().clubs.push(c); S.sel = c.id; save(); fillCalc(); $('cName').focus(); $('cName').select(); });
let armed = null; const confirmTap = (key, btn, fn) => { if (armed === key) { armed = null; fn(); } else { armed = key; const o = btn.textContent; btn.textContent = t('confirmDel'); setTimeout(() => { if (armed === key) armed = null; btn.textContent = o; }, 3000); } };
$('delClub').addEventListener('click', e => confirmTap('club', e.currentTarget, () => { const s = curSet(); s.clubs = s.clubs.filter(c => c.id !== S.sel); if (!s.clubs.length) s.clubs.push({ id: uid(), name: t('newClub'), len: 94, w: null, bp: null, tgt: 33, log: [] }); S.sel = s.clubs[0].id; save(); fillCalc(); }));
$('logAdd').addEventListener('click', () => { const c = curClub(), r = calc(c); if (!r) { $('msg').textContent = t('m_enter'); return; } c.log.push({ d: today(), k: $('logKind').value, w: c.w, bp: c.bp, idx: r.idx, n: $('logNote').value.trim() }); $('logNote').value = ''; if ($('logKind').value === 'before') $('logKind').value = 'after'; save(); logList(); });
$('logList').addEventListener('click', e => { const b = e.target.closest('[data-dl]'); if (!b) return; curClub().log.splice(+b.dataset.dl, 1); save(); logList(); });
$('setList').addEventListener('click', e => { const r = e.target.closest('[data-set]'); if (!r) return; S.cur = r.dataset.set; S.sel = curSet().clubs[0] && curSet().clubs[0].id; save(); renderSets(); });
$('setList').addEventListener('keydown', e => { if (e.key === 'Enter') e.target.click(); });
$('setTbl').addEventListener('click', e => { const r = e.target.closest('[data-club]'); if (!r) return; S.sel = r.dataset.club; save(); show('calc'); });
$('gripTbl').addEventListener('click', e => { const r = e.target.closest('[data-club]'); if (!r) return; S.sel = r.dataset.club; save(); outGrip(); });
$('setNew').addEventListener('click', () => { const s = { id: uid(), name: $('setName').value.trim() || `${t('newSet')} ${S.sets.length + 1}`, clubs: stdClubs() }; S.sets.push(s); S.cur = s.id; S.sel = s.clubs[0].id; save(); renderSets(); });
$('setRen').addEventListener('click', () => { const n = $('setName').value.trim(); if (!n) { $('setName').focus(); return; } curSet().name = n; save(); renderSets(); });
$('setDel').addEventListener('click', e => confirmTap('set', e.currentTarget, () => { S.sets = S.sets.filter(s => s.id !== S.cur); if (!S.sets.length) S.sets.push({ id: uid(), name: t('mySet'), clubs: stdClubs() }); S.cur = S.sets[0].id; S.sel = S.sets[0].clubs[0].id; save(); renderSets(); }));
$('gOld').addEventListener('input', () => { S.grip.old = fromW(parse($('gOld').value)); save(); outGrip(); });
$('gNew').addEventListener('input', () => { S.grip.nw = fromW(parse($('gNew').value)); S.grip.preset = 'own'; $('gPreset').value = 'own'; save(); outGrip(); });
$('gPreset').addEventListener('change', e => { const p = GRIPS.find(g => g[0] === e.target.value); S.grip.preset = p[0]; if (p[1]) { S.grip.nw = p[1]; $('gNew').value = inW(p[1]); } else $('gNew').focus(); save(); outGrip(); });
$('dClub').addEventListener('change', e => { S.drvClub = e.target.value; save(); outDrv(); });
$('dOld').addEventListener('input', () => { S.drv.old = fromW(parse($('dOld').value)); save(); outDrv(); });
$('dNew').addEventListener('input', () => { S.drv.nw = fromW(parse($('dNew').value)); save(); outDrv(); });
$('dPos').addEventListener('input', () => { S.drv.pos = fromL(parse($('dPos').value)); save(); outDrv(); });
$('xXlsx').addEventListener('click', () => { try { download(xlsxBlob($('xScope').value), fname('xlsx')); } catch (e) { $('xMsg').textContent = t('x_fail'); } });
$('xShareX').addEventListener('click', () => { try { share(xlsxBlob($('xScope').value), fname('xlsx')); } catch (e) { $('xMsg').textContent = t('x_fail'); } });
$('xCsv').addEventListener('click', () => download(new Blob(['﻿' + csvText($('xScope').value)], { type: 'text/csv' }), fname('csv')));
$('xCopy').addEventListener('click', async () => { try { await navigator.clipboard.writeText(csvText($('xScope').value)); $('xMsg').textContent = t('x_copied'); } catch (e) { $('xMsg').textContent = t('x_fail'); } });
$('bSave').addEventListener('click', () => download(new Blob([JSON.stringify(S, null, 1)], { type: 'application/json' }), fname('json')));
$('bFile').addEventListener('change', async e => { const f = e.target.files[0]; if (!f) return; try { const d = JSON.parse(await f.text()); if (!Array.isArray(d.sets)) throw 0; S = d; save(); all(); show('exp'); $('xMsg').textContent = t('b_loaded'); } catch (er) { $('xMsg').textContent = t('b_bad'); } e.target.value = ''; });
const ro = new ResizeObserver(() => { if (S.view === 'calc' || !S.view) outCalc(); }); ro.observe($('scale'));

all();
if ('serviceWorker' in navigator && location.protocol === 'https:') { try { navigator.serviceWorker.register('sw.js').catch(() => {}); } catch (e) {} }
}
