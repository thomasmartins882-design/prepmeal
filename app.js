/* PrepMeal — web app (même modèle de données que l'app native : rayons, produits, recettes, repas, par uid) */
'use strict';

// ======================= Icônes =======================
const ICONES = {
  calendar: '<rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
  cart: '<path d="M2.5 3.5h2.6l2.3 11.2a1.6 1.6 0 0 0 1.6 1.3h8.6a1.6 1.6 0 0 0 1.6-1.2l1.6-7.3H6"/><circle cx="9.5" cy="20" r="1.4" fill="currentColor"/><circle cx="17.5" cy="20" r="1.4" fill="currentColor"/>',
  book: '<path d="M5 4.5A1.5 1.5 0 0 1 6.5 3H19v15H6.5A1.5 1.5 0 0 0 5 19.5v-15Z"/><path d="M5 19.5A1.5 1.5 0 0 0 6.5 21H19v-3"/><path d="M9 7.5h6"/>',
  carrot: '<path d="M14.5 9.5 4 20l.1.1c3.6-1.4 8.7-4.1 11-7.6a3 3 0 0 0-.6-3Z" /><path d="M14.5 9.5c.9-2.3 2.3-4.2 4.5-5.5M14.5 9.5c2.3-.9 4.2-2.3 5.5-4.5M14.5 9.5 17 4M14.5 9.5 20 7"/><path d="M8 13l1.5 1.5M10.5 15.5 12 17"/>',
  gear: '<circle cx="12" cy="12" r="3.2"/><path d="M12 2.8v2.4M12 18.8v2.4M21.2 12h-2.4M5.2 12H2.8M18.5 5.5l-1.7 1.7M7.2 16.8l-1.7 1.7M18.5 18.5l-1.7-1.7M7.2 7.2 5.5 5.5"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  plusCercle: '<circle cx="12" cy="12" r="10" fill="currentColor" stroke="none"/><path d="M12 7.5v9M7.5 12h9" stroke="var(--carte)" stroke-width="2.2"/>',
  moinsCercle: '<circle cx="12" cy="12" r="10" fill="currentColor" stroke="none"/><path d="M7.5 12h9" stroke="#fff" stroke-width="2.2"/>',
  xCercle: '<circle cx="12" cy="12" r="10" fill="currentColor" stroke="none" opacity=".45"/><path d="M8.8 8.8l6.4 6.4M15.2 8.8l-6.4 6.4" stroke="var(--carte)" stroke-width="2"/>',
  ellipsis: '<circle cx="6" cy="12" r="1.5" fill="currentColor"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/><circle cx="18" cy="12" r="1.5" fill="currentColor"/>',
  sun: '<circle cx="12" cy="12" r="4" fill="currentColor"/><path d="M12 2.5v2M12 19.5v2M21.5 12h-2M4.5 12h-2M18.7 5.3l-1.4 1.4M6.7 17.3l-1.4 1.4M18.7 18.7l-1.4-1.4M6.7 6.7 5.3 5.3"/>',
  moon: '<path d="M19.5 14.5A8 8 0 0 1 9.5 4.5a8 8 0 1 0 10 10Z" fill="currentColor"/>',
  fork: '<path d="M7 3v7a2 2 0 0 0 2 2v9M11 3v7a2 2 0 0 1-2 2M9 3v6M16.5 21V3c-2 1-3 4-3 7s1 4 3 4"/>',
  question: '<path d="M9 9a3 3 0 1 1 4.2 2.8c-.8.4-1.2 1-1.2 1.9v.8"/><circle cx="12" cy="18" r="1" fill="currentColor"/>',
  search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m20 20-4.8-4.8"/>',
  trash: '<path d="M4 6.5h16M9.5 6.5V4.5h5v2M6 6.5l1 13a1.5 1.5 0 0 0 1.5 1.5h7A1.5 1.5 0 0 0 17 19.5l1-13M10 10.5v6.5M14 10.5v6.5"/>',
  pencil: '<path d="M15.5 4.5l4 4L8.5 19.5H4.5v-4l11-11Z"/><path d="M13 7l4 4"/>',
  basket: '<path d="M3 9.5h18l-1.8 9a2 2 0 0 1-2 1.5H6.8a2 2 0 0 1-2-1.5L3 9.5Z"/><path d="M8 9.5 11 4M16 9.5 13 4"/>',
  list: '<path d="M9 6h11M9 12h11M9 18h11"/><path d="M4 5h1.5v3M4 11.2c.3-.5 2-.8 2 .5 0 .9-2 1.4-2 2.3h2M4 17h2l-1 1c.8 0 1.2.4 1.2.9 0 .8-1.4 1.1-2.2.5"/>',
  chevronG: '<path d="M15 4.5 7.5 12l7.5 7.5"/>',
  chevronD: '<path d="M9 4.5 16.5 12 9 19.5"/>',
  grid: '<rect x="4" y="4" width="7" height="7" rx="1.8" fill="currentColor"/><rect x="13" y="4" width="7" height="7" rx="1.8" fill="currentColor"/><rect x="4" y="13" width="7" height="7" rx="1.8" fill="currentColor"/><rect x="13" y="13" width="7" height="7" rx="1.8" fill="currentColor"/>',
  grille: '<rect x="4" y="4" width="7" height="7" rx="1.8"/><rect x="13" y="4" width="7" height="7" rx="1.8"/><rect x="4" y="13" width="7" height="7" rx="1.8"/><rect x="13" y="13" width="7" height="7" rx="1.8"/>',
  cercle: '<circle cx="12" cy="12" r="9.5" stroke-width="1.5"/>',
  coche: '<circle cx="12" cy="12" r="10.5" fill="currentColor" stroke="none"/><path d="m7.5 12.3 3 3 6-6.3" stroke="#fff" stroke-width="2.2"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  sceau: '<path d="M12 2.5l2.2 1.6 2.7-.2 1 2.5 2.3 1.4-.6 2.7.9 2.6-2.1 1.7-.6 2.7-2.7.4L12 19.5l-2.1-1.6-2.7-.4-.6-2.7L4.5 13l.9-2.6-.6-2.7 2.3-1.4 1-2.5 2.7.2Z" fill="currentColor" stroke="none"/><path d="m8.8 11.3 2.2 2.2 4.2-4.3" stroke="#fff" stroke-width="2"/>',
  photo: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><circle cx="9" cy="10" r="1.8"/><path d="m21 16-5-5-8 8"/>',
  calPlus: '<rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4M12 13v5M9.5 15.5h5"/>',
  oeil: '<path d="M2.5 12s3.5-6.5 9.5-6.5 9.5 6.5 9.5 6.5-3.5 6.5-9.5 6.5S2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="3"/><path d="M4 4l16 16"/>',
  retour: '<path d="M9 14 4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/>',
  partage: '<path d="M12 3v12M7.5 7.5 12 3l4.5 4.5"/><path d="M6 11H5a1.5 1.5 0 0 0-1.5 1.5v7A1.5 1.5 0 0 0 5 21h14a1.5 1.5 0 0 0 1.5-1.5v-7A1.5 1.5 0 0 0 19 11h-1"/>',
  dossier: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2.5h8a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z"/>',
  fleche: '<path d="M12 4v12M7.5 11.5 12 16l4.5-4.5M5 20h14"/>',
  haut: '<path d="M6 15l6-6 6 6"/>',
  bas: '<path d="M6 9l6 6 6-6"/>',
};
const ic = (n, extra = '') => `<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" ${extra}>${ICONES[n] || ''}</svg>`;

// ======================= Thème =======================
const sombre = matchMedia('(prefers-color-scheme: dark)');
const COULEURS = [
  ['vert', 'Vert', '#3E8E52', '#6CC184'], ['ble', 'Blé', '#A9702E', '#D9A262'], ['rouge', 'Rouge', '#C9473A', '#EC7A6B'],
  ['rose', 'Rose', '#C8577F', '#EC8DB0'], ['glace', 'Glace', '#2F94BE', '#6CC4E8'], ['orange', 'Orange', '#D8692B', '#F39A5E'],
  ['creme', 'Crème', '#C69520', '#E9C15A'], ['citron', 'Citron', '#9A9A12', '#D6D64A'], ['ciel', 'Ciel', '#4A86D8', '#8DB8F2'],
  ['framboise', 'Framboise', '#B0305A', '#E2668E'], ['bleu', 'Bleu', '#3866C4', '#7FA2F0'], ['pomme', 'Pomme', '#6A9A1F', '#A2D158'],
  ['ardoise', 'Ardoise', '#4F6475', '#8EA3B4'], ['corail', 'Corail', '#E0604E', '#F7937F'], ['violet', 'Violet', '#7D55BF', '#B194EA'],
  ['chocolat', 'Chocolat', '#7A4B2A', '#C08C66'], ['menthe', 'Menthe', '#2E9E73', '#6AD3A8'], ['lavande', 'Lavande', '#9A6CC8', '#CDA8F0'],
  ['turquoise', 'Turquoise', '#1E9389', '#5CCDC2'], ['gris', 'Gris', '#7A8078', '#A3AAA0'],
];
const couleur = cle => { const c = COULEURS.find(c => c[0] === cle) || COULEURS[19]; return sombre.matches ? c[3] : c[2]; };
const couleurRayon = uid => couleur(uid && S.rayons[uid] ? S.rayons[uid].couleur : null);
function teinte(nom) {
  let s = 0; for (const ch of (nom || '')) s += ch.codePointAt(0);
  return couleur(COULEURS[s % 19][0]);
}

// ======================= Valeurs =======================
const JOURS = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi', 'Dimanche'];
const MOMENTS = [{ id: 'midi', titre: 'Midi', icone: 'sun' }, { id: 'soir', titre: 'Soir', icone: 'moon' }];
const UNITES = ['g', 'kg', 'ml', 'cl', 'L', 'pièce', 'tranche', 'portion', 'gousse', 'feuille', 'botte', 'c. à soupe', 'c. à café', 'pincée', 'sachet', 'paquet', 'boîte', 'pot', 'bouteille', 'rouleau'];
const PLURIELS = new Set(['tranche', 'portion', 'gousse', 'feuille', 'botte', 'pincée', 'sachet', 'paquet', 'boîte', 'pot', 'bouteille', 'rouleau']);
const aujourdhui = () => (new Date().getDay() + 6) % 7;

const nombre = v => (Math.round(v * 100) / 100).toLocaleString('fr-FR', { maximumFractionDigits: 2, useGrouping: false });
function quantite(q, u) {
  if (!(q > 0)) return '';
  let v = q;
  if (u === 'g' && v >= 1000) { v /= 1000; u = 'kg'; }
  else if (u === 'ml' && v >= 1000) { v /= 1000; u = 'L'; }
  else if (u === 'cl' && v >= 100) { v /= 100; u = 'L'; }
  if (u === 'pièce') return '×' + nombre(v);
  if (v > 1 && PLURIELS.has(u)) u += 's';
  return nombre(v) + ' ' + u;
}
const lire = t => { const v = parseFloat(String(t || '').replace(',', '.').trim()); return isFinite(v) ? v : 0; };
const plier = s => (s || '').replace(/’/g, "'").trim().normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const contient = (nom, r) => plier(nom).includes(plier(r));
const compare = (a, b) => a.localeCompare(b, 'fr', { numeric: true, sensitivity: 'base' });
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const nouvelId = () => (crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36) + Math.random().toString(36).slice(2)).toUpperCase();
const pl = (n, mot) => `${n} ${mot}${n > 1 ? 's' : ''}`;

// ======================= Données =======================
const CLE = 'prepmeal.donnees.v1';
let S = { rayons: {}, produits: {}, recettes: {}, repas: {} };
const prefs = JSON.parse(localStorage.getItem('prepmeal.prefs') || '{}');
const sauverPrefs = () => localStorage.setItem('prepmeal.prefs', JSON.stringify(prefs));

function sauver() {
  try { localStorage.setItem(CLE, JSON.stringify(S)); }
  catch (e) { toast("Impossible d'enregistrer : mémoire pleine"); }
}
function commit() { sauver(); rendre(); }

const rayonsTries = () => Object.entries(S.rayons).sort((a, b) => a[1].ordre - b[1].ordre);
const produitsTries = () => Object.entries(S.produits).sort((a, b) => compare(a[1].nom, b[1].nom));
const recettesTriees = () => Object.entries(S.recettes).sort((a, b) => compare(a[1].nom, b[1].nom));
const repasDe = (jour, moment) => Object.entries(S.repas).filter(([, m]) => m.jour === jour && m.moment === moment && S.recettes[m.recette]).sort((a, b) => a[1].ordre - b[1].ordre);

function supprimerRecette(uid) {
  delete S.recettes[uid];
  for (const [k, m] of Object.entries(S.repas)) if (m.recette === uid) delete S.repas[k];
}
function supprimerProduit(uid) {
  delete S.produits[uid];
  for (const r of Object.values(S.recettes)) r.ingredients = r.ingredients.filter(i => i.produit !== uid);
}
function supprimerRayon(uid) {
  delete S.rayons[uid];
  for (const p of Object.values(S.produits)) if (p.rayon === uid) p.rayon = null;
  rayonsTries().forEach(([, r], i) => r.ordre = i);
}
const usages = uid => Object.values(S.recettes).filter(r => r.ingredients.some(i => i.produit === uid)).length;

// ======================= Photos (IndexedDB) =======================
const photosURL = {};
let dbP;
function db() {
  if (!dbP) dbP = new Promise((ok, ko) => {
    const r = indexedDB.open('prepmeal', 1);
    r.onupgradeneeded = () => r.result.createObjectStore('photos');
    r.onsuccess = () => ok(r.result); r.onerror = () => ko(r.error);
  });
  return dbP;
}
async function photoMettre(cle, blob) {
  const d = await db();
  await new Promise((ok, ko) => { const t = d.transaction('photos', 'readwrite'); t.objectStore('photos').put(blob, cle); t.oncomplete = ok; t.onerror = () => ko(t.error); });
  photosURL[cle] = URL.createObjectURL(blob);
}
async function photosToutes() {
  const d = await db();
  return new Promise((ok, ko) => {
    const res = {}; const t = d.transaction('photos'); const c = t.objectStore('photos').openCursor();
    c.onsuccess = () => { const cur = c.result; if (cur) { res[cur.key] = cur.value; cur.continue(); } else ok(res); };
    c.onerror = () => ko(c.error);
  });
}
async function photosNettoyer() {
  const utilisees = new Set(Object.values(S.recettes).map(r => r.photo).filter(Boolean));
  const d = await db(); const toutes = await photosToutes();
  const t = d.transaction('photos', 'readwrite');
  for (const k of Object.keys(toutes)) if (!utilisees.has(k)) { t.objectStore('photos').delete(k); delete photosURL[k]; }
}
function urlPhoto(r) {
  if (!r || !r.photo) return null;
  if (r.photo.startsWith('b:')) return r.photo.slice(2);
  return photosURL[r.photo] || null;
}
async function empreinte(blob) {
  const h = await crypto.subtle.digest('SHA-256', await blob.arrayBuffer());
  return [...new Uint8Array(h)].slice(0, 12).map(b => b.toString(16).padStart(2, '0')).join('');
}
function reduirePhoto(fichier, cote = 1400) {
  return new Promise((ok, ko) => {
    const img = new Image(); const url = URL.createObjectURL(fichier);
    img.onload = () => {
      const e = Math.min(1, cote / Math.max(img.width, img.height));
      const c = document.createElement('canvas'); c.width = Math.round(img.width * e); c.height = Math.round(img.height * e);
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(url);
      c.toBlob(b => b ? ok(b) : ko(new Error('photo')), 'image/jpeg', .8);
    };
    img.onerror = () => { URL.revokeObjectURL(url); ko(new Error('Photo illisible')); };
    img.src = url;
  });
}

// ======================= Petits composants =======================
function rayonIcone(uid, t = 30) {
  const c = couleurRayon(uid);
  return `<span class="rayon-icone" style="width:${t}px;height:${t}px;background:color-mix(in srgb, ${c} 16%, transparent);color:${c};font-size:${Math.round(t * .5)}px">${ic(uid && S.rayons[uid] ? 'fork' : 'question', 'stroke-width="2.3"')}</span>`;
}
function vignette(r, t = 40, rayon = .28, hauteur) {
  const url = urlPhoto(r); const h = hauteur || t;
  const style = `width:${hauteur ? '100%' : t + 'px'};height:${h}px;border-radius:${hauteur ? 0 : Math.round(t * rayon)}px;`;
  if (url) return `<span class="vignette" style="${style}background-image:url('${esc(url)}')"></span>`;
  const c = teinte(r ? r.nom : '');
  return `<span class="vignette" style="${style}background:linear-gradient(135deg, ${c}, color-mix(in srgb, ${c} 65%, transparent));font-size:${Math.round((hauteur ? h * .34 : t * .45))}px">${esc(((r && r.nom) || '?').charAt(0).toUpperCase())}</span>`;
}
const badgeUnite = u => `<span class="badge-unite">${esc(u)}</span>`;
function ligneProduit(uid, p, { rayon = true, act = '', fin = '' } = {}) {
  return `<button class="ligne" ${act}>${rayonIcone(p.rayon)}<span class="corps"><div class="nom">${esc(p.nom)}</div>${rayon ? `<div class="sous">${esc(S.rayons[p.rayon]?.nom || 'Sans rayon')}</div>` : ''}</span>${badgeUnite(p.unite)}${fin}</button>`;
}
function vide(icone, titre, texte, bouton, act) {
  return `<div class="vide">${ic(icone)}<b>${esc(titre)}</b><p>${esc(texte)}</p>${bouton ? `<button class="btn-plein petit" data-a="${act}">${esc(bouton)}</button>` : ''}</div>`;
}
function rechercheChamp(id, valeur, texte) {
  return `<label class="recherche">${ic('search')}<input id="${id}" data-input="${id}" type="search" placeholder="${esc(texte)}" value="${esc(valeur)}" autocomplete="off" enterkeyhint="search"></label>`;
}
function toast(t) {
  const e = document.createElement('div'); e.className = 'toast'; e.textContent = t; document.body.appendChild(e);
  setTimeout(() => e.remove(), 2200);
}

// ======================= État de l'interface =======================
const ui = {
  onglet: prefs.onglet || 'courses',
  pile: { planning: [], courses: [], recettes: [], produits: [], reglages: [] },
  feuilles: [],
  rechRecettes: '', rechProduits: '',
  filtre: null,
  actions: null,
};
let feuillesVues = new Set();

// ======================= Rendu =======================
const ONGLETS = [
  ['planning', 'Planning', 'calendar'], ['courses', 'Courses', 'cart'], ['recettes', 'Recettes', 'book'],
  ['produits', 'Produits', 'carrot'], ['reglages', 'Réglages', 'gear'],
];
const scrolls = {};

function rendre() {
  // mémoriser les positions de défilement
  document.querySelectorAll('[data-scroll]').forEach(e => scrolls[e.dataset.scroll] = e.scrollTop);
  const pile = ui.pile[ui.onglet];
  const vue = pile[pile.length - 1];
  let ecran;
  if (vue) ecran = VUES[vue.type](vue);
  else ecran = ECRANS[ui.onglet]();
  const cle = ui.onglet + (vue ? ':' + vue.type + ':' + (vue.id || '') : '');
  document.getElementById('screen').innerHTML = `
    <div class="ecran">
      <div class="navbar"><div class="cote">${ecran.gauche || ''}</div><div class="titre-petit">${esc(ecran.titre)}</div><div class="cote">${ecran.droite || ''}</div></div>
      <div class="defile" data-scroll="${esc(cle)}">${ecran.grandTitre === false ? '' : `<div class="grand-titre">${esc(ecran.titre)}</div>`}${ecran.corps}</div>
    </div>`;
  document.getElementById('tabbar').innerHTML = ONGLETS.map(([id, t, i]) =>
    `<button class="${id === ui.onglet ? 'actif' : ''}" data-a="onglet" data-id="${id}">${ic(i)}<span>${t}</span></button>`).join('');
  rendreFeuilles();
  document.querySelectorAll('[data-scroll]').forEach(e => {
    if (scrolls[e.dataset.scroll] != null) e.scrollTop = scrolls[e.dataset.scroll];
    majNavbar(e);
    e.addEventListener('scroll', () => majNavbar(e), { passive: true });
  });
}
function majNavbar(e) {
  const nav = e.parentElement.querySelector('.navbar');
  if (nav) nav.classList.toggle('plein', e.scrollTop > 30);
}
function rendreFeuilles() {
  const hote = document.getElementById('sheets');
  let h = '';
  const nouvelles = new Set();
  ui.feuilles.forEach((f, i) => {
    const r = FEUILLES[f.type](f);
    const entre = !feuillesVues.has(f.k);
    nouvelles.add(f.k);
    h += `<div class="voile" data-a="fermerFeuille" style="${entre ? '' : 'animation:none'}"></div>
      <div class="feuille ${r.moyenne ? 'moyenne' : ''} ${entre ? 'entre' : ''}" data-k="${f.k}">
        <div class="feuille-tete"><div class="cote">${r.gauche || ''}</div><div class="titre">${esc(r.titre)}</div><div class="cote">${r.droite || ''}</div></div>
        <div class="feuille-corps" data-scroll="f${f.k}">${r.corps}</div>
        ${r.pied ? `<div class="feuille-pied">${r.pied}</div>` : ''}
      </div>`;
  });
  if (ui.actions) {
    const a = ui.actions;
    h += `<div class="voile haut" data-a="annulerActions"></div><div class="actions"><div class="bloc">
      ${a.titre || a.message ? `<div class="entete">${a.titre ? `<b>${esc(a.titre)}</b>` : ''}${esc(a.message || '')}</div>` : ''}
      ${a.choix.map((c, i) => `<button class="${c.rouge ? 'rouge' : ''}" data-a="choixAction" data-id="${i}" style="${!a.titre && !a.message && i === 0 ? 'border:0' : ''}">${c.icone ? ic(c.icone) : ''}${esc(c.texte)}</button>`).join('')}
      </div><div class="bloc"><button class="annuler" data-a="annulerActions">Annuler</button></div></div>`;
  }
  hote.innerHTML = h;
  feuillesVues = nouvelles;
}
/** Remplace seulement les zones [data-zone] (pour ne pas perdre le clavier pendant la saisie). */
function rendreZones() {
  const pile = ui.pile[ui.onglet]; const vue = pile[pile.length - 1];
  const tmp = document.createElement('div');
  tmp.innerHTML = (vue ? VUES[vue.type](vue) : ECRANS[ui.onglet]()).corps + ui.feuilles.map(f => FEUILLES[f.type](f)).map(r => r.corps + (r.pied || '')).join('');
  document.querySelectorAll('[data-zone]').forEach(z => {
    const n = tmp.querySelector(`[data-zone="${z.dataset.zone}"]`);
    if (n) z.innerHTML = n.innerHTML;
  });
}
function ouvrir(type, donnees = {}) { ui.feuilles.push({ type, k: Math.random().toString(36).slice(2), ...donnees }); rendre(); }
function fermer() { ui.feuilles.pop(); rendre(); }
function feuille() { return ui.feuilles[ui.feuilles.length - 1]; }
function demander(opts) { ui.actions = opts; rendreFeuilles(); }

// ======================= Écrans =======================
const ECRANS = {};
const VUES = {};
const FEUILLES = {};

// ---------- Planning ----------
ECRANS.planning = () => {
  const auj = aujourdhui();
  const corps = `<div class="jours">${JOURS.map((nom, j) => {
    const n = MOMENTS.reduce((s, m) => s + repasDe(j, m.id).length, 0);
    return `<div class="jour ${j === auj ? 'aujourdhui' : ''}">
      <div class="jour-tete"><span class="capsule-jour">${nom}</span>${j === auj ? '<span class="mention-auj">Aujourd\'hui</span>' : ''}<span class="compte-plats">${n ? pl(n, 'plat') : '—'}</span></div>
      ${MOMENTS.map(m => `<div class="moment"><div class="moment-titre">${ic(m.icone)}${m.titre}</div>
        ${repasDe(j, m.id).map(([k, rp]) => { const r = S.recettes[rp.recette]; return `<div class="plat">
          <button class="lien" data-a="voirRecette" data-id="${rp.recette}">${vignette(r, 38)}<span>${esc(r.nom)}</span></button>
          <button class="retirer" data-a="retirerRepas" data-id="${k}" aria-label="Retirer">${ic('xCercle')}</button></div>`; }).join('')}
        <button class="ajouter-pointille" data-a="choisirRecette" data-j="${j}" data-m="${m.id}">${ic('plus')}Ajouter</button></div>`).join('')}
    </div>`;
  }).join('')}</div>`;
  return { titre: 'Planning', droite: `<button class="btn-rond" data-a="menuPlanning" aria-label="Options">${ic('ellipsis')}</button>`, corps };
};

FEUILLES.choixRecette = f => {
  const au = repasDe(f.jour, f.moment);
  const liste = recettesTriees().filter(([, r]) => !f.rech || contient(r.nom, f.rech));
  const zone = `${au.length ? `<div class="section"><div class="section-titre discret">Au menu</div><div class="groupe">${au.map(([k, rp]) => { const r = S.recettes[rp.recette]; return `<div class="ligne">${vignette(r, 36)}<span class="corps nom">${esc(r.nom)}</span><button class="btn-suppr" data-a="retirerRepas" data-id="${k}">${ic('moinsCercle', 'style="color:var(--rouge)"')}</button></div>`; }).join('')}</div></div>` : ''}
    <div class="section"><div class="section-titre discret">Mes recettes</div><div class="groupe">${liste.map(([k, r]) => `<button class="ligne" data-a="planifierIci" data-id="${k}" style="--retrait:72px">${vignette(r, 44)}<span class="corps"><div class="nom">${esc(r.nom)}</div><div class="sous">${pl(r.ingredients.length, 'ingrédient')}</div></span><span style="font-size:26px;color:var(--basilic)">${ic('plusCercle')}</span></button>`).join('') || '<div class="ligne sous" style="color:var(--texte2)">Aucune recette trouvée</div>'}</div></div>`;
  return {
    titre: `${JOURS[f.jour]} · ${f.moment === 'midi' ? 'Midi' : 'Soir'}`,
    gauche: `<button class="btn-texte" data-a="nouvelleRecette" aria-label="Nouvelle recette">${ic('plus', 'style="font-size:22px"')}</button>`,
    droite: `<button class="btn-texte gras" data-a="fermerFeuille">OK</button>`,
    corps: `<div style="padding-top:2px">${rechercheChamp('rechChoix', f.rech || '', 'Rechercher une recette')}</div><div data-zone="choix">${zone}</div>`,
  };
};

// ---------- Courses ----------
function calculerCourses() {
  const lignes = {};
  for (const rp of Object.values(S.repas)) {
    const r = S.recettes[rp.recette]; if (!r) continue;
    for (const ing of r.ingredients) {
      const p = S.produits[ing.produit]; if (!p) continue;
      const l = lignes[ing.produit] || (lignes[ing.produit] = { uid: ing.produit, p, q: 0, sources: {} });
      l.q += ing.quantite || 0; l.sources[r.nom] = (l.sources[r.nom] || 0) + 1;
    }
  }
  for (const [uid, p] of Object.entries(S.produits)) if (p.dansListe && !lignes[uid]) lignes[uid] = { uid, p, q: 0, sources: {} };
  const toutes = Object.values(lignes);
  for (const l of toutes) {
    l.total = l.q + (l.p.dansListe ? (l.p.quantiteManuelle || 0) : 0);
    const parts = Object.entries(l.sources).sort((a, b) => compare(a[0], b[0])).map(([n, c]) => c > 1 ? `${n} ×${c}` : n);
    if (l.p.dansListe) parts.push('ajout manuel');
    l.detail = parts.join(' · ');
  }
  const trier = ls => ls.sort((a, b) => a.p.coche !== b.p.coche ? (a.p.coche ? 1 : -1) : compare(a.p.nom, b.p.nom));
  const groupes = rayonsTries().map(([uid, r]) => ({ id: uid, rayon: uid, nom: r.nom, lignes: trier(toutes.filter(l => l.p.rayon === uid)) })).filter(g => g.lignes.length);
  const sans = toutes.filter(l => !l.p.rayon || !S.rayons[l.p.rayon]);
  if (sans.length) groupes.push({ id: 'sans-rayon', rayon: null, nom: 'Sans rayon', lignes: trier(sans) });
  groupes.forEach(g => g.restants = g.lignes.filter(l => !l.p.coche).length);
  return groupes;
}
ECRANS.courses = () => {
  const groupes = calculerCourses();
  const total = groupes.reduce((s, g) => s + g.lignes.length, 0);
  const faits = groupes.reduce((s, g) => s + g.lignes.length - g.restants, 0);
  if (ui.filtre && !groupes.some(g => g.id === ui.filtre)) ui.filtre = null;
  const visibles = groupes.filter(g => !ui.filtre || g.id === ui.filtre);
  let corps = '';
  if (!total) corps = vide('cart', 'Liste vide', 'Place des recettes dans le planning : leurs ingrédients arrivent ici automatiquement. Tu peux aussi ajouter un produit à la main.', 'Ajouter un produit', 'ajouterCourse');
  else {
    corps += `<div class="progression"><div class="haut"><b>${faits === total ? 'Tout est dans le panier' : `${total - faits} à prendre`}</b><span>${faits}/${total}</span></div><div class="jauge ${faits === total ? 'fini' : ''}"><div style="width:${100 * faits / total}%"></div></div></div>`;
    corps += `<div class="puces" data-scroll="puces"><button class="puce ${!ui.filtre ? 'active' : ''}" style="--c:var(--basilic)" data-a="filtre" data-id="">${ic('grid')}Tous</button>${groupes.map(g => { const c = couleurRayon(g.rayon); return `<button class="puce ${ui.filtre === g.id ? 'active' : ''}" style="--c:${c}" data-a="filtre" data-id="${g.id}">${ic(g.rayon ? 'fork' : 'question', 'stroke-width="2.6"')}${esc(g.nom)}${g.restants ? `<span class="n">${g.restants}</span>` : ''}</button>`; }).join('')}</div>`;
    for (const g of visibles) {
      const lignes = prefs.masquerCoches ? g.lignes.filter(l => !l.p.coche) : g.lignes;
      if (!lignes.length) continue;
      const c = couleurRayon(g.rayon);
      corps += `<div class="section"><div class="section-titre">${rayonIcone(g.rayon, 26)}<span>${esc(g.nom)}</span><span class="droite">${g.restants === 0 ? `<span style="color:${c};font-size:20px">${ic('sceau')}</span>` : `${g.lignes.length - g.restants}/${g.lignes.length}`}</span></div>
        <div class="groupe">${lignes.map(l => {
          const q = quantite(l.total, l.p.unite);
          return `<div class="ligne article ${l.p.coche ? 'fait' : ''}" style="--c:${c}" data-a="cocher" data-id="${l.uid}" role="button">
            <span class="coche">${ic(l.p.coche ? 'coche' : 'cercle')}</span>
            <span class="corps"><div class="nom">${esc(l.p.nom)}</div>${l.detail ? `<div class="sous">${esc(l.detail)}</div>` : ''}</span>
            ${q ? `<span class="qte">${esc(q)}</span>` : ''}
            ${l.p.dansListe ? `<button class="moins" data-a="retirerAjout" data-id="${l.uid}" aria-label="Retirer l'ajout">${ic('xCercle')}</button>` : ''}
          </div>`;
        }).join('')}</div></div>`;
    }
  }
  return {
    titre: 'Courses',
    gauche: `<button class="btn-rond" data-a="menuCourses" aria-label="Options">${ic('ellipsis')}</button>`,
    droite: `<button class="btn-rond" data-a="ajouterCourse" aria-label="Ajouter un produit">${ic('plus')}</button>`,
    corps,
  };
};

FEUILLES.ajoutCourse = f => {
  const r = (f.rech || '').trim();
  const prods = produitsTries().filter(([, p]) => !r || contient(p.nom, r));
  const peutCreer = r && !Object.values(S.produits).some(p => plier(p.nom) === plier(r));
  const zone = `<div class="section"><div class="groupe">
    ${peutCreer ? `<button class="ligne action" data-a="creerProduit" data-nom="${esc(r)}">${ic('plusCercle')}Créer « ${esc(r)} »</button>` : ''}
    ${prods.map(([uid, p]) => ligneProduit(uid, p, { act: `data-a="choisirAjout" data-id="${uid}"`, fin: f.choisi === uid ? `<span style="color:var(--basilic);font-size:22px">${ic('coche')}</span>` : (p.dansListe ? `<span style="color:var(--texte2);font-size:14px">${ic('cart')}</span>` : '') })).join('')}
  </div></div>`;
  const p = f.choisi && S.produits[f.choisi];
  return {
    titre: 'Ajouter à la liste',
    droite: `<button class="btn-texte gras" data-a="fermerFeuille">OK</button>`,
    corps: `${rechercheChamp('rechAjout', f.rech || '', 'Rechercher un produit')}<div data-zone="ajout">${zone}</div>`,
    pied: p ? `${rayonIcone(p.rayon, 36)}<span class="corps" style="flex:1;min-width:0"><div class="nom" style="font-weight:700">${esc(p.nom)}</div><div class="sous">${p.dansListe ? "Déjà dans la liste : la quantité s'ajoute" : esc(S.rayons[p.rayon]?.nom || 'Sans rayon')}</div></span>
      <span style="display:flex;align-items:center;gap:6px"><input id="qteAjout" class="ing-qte" inputmode="decimal" placeholder="Qté" autocomplete="off"><span class="ing-unite" style="min-width:0">${esc(p.unite)}</span></span>
      <button class="btn-plein petit" data-a="validerAjout">Ajouter</button>` : '',
  };
};

// ---------- Recettes ----------
ECRANS.recettes = () => {
  const toutes = recettesTriees();
  const liste = toutes.filter(([, r]) => !ui.rechRecettes || contient(r.nom, ui.rechRecettes));
  let corps;
  if (!toutes.length) corps = vide('book', 'Pas encore de recette', 'Ajoute un nom, une photo, tes ingrédients et les étapes.', 'Créer une recette', 'nouvelleRecette');
  else corps = rechercheChamp('rechRecettes', ui.rechRecettes, 'Rechercher une recette') + `<div data-zone="recettes"><div class="grille-recettes">${liste.map(([k, r]) => `
    <button class="carte-recette" data-a="voirRecette" data-id="${k}">${vignette(r, 0, 0, 140)}<div class="infos"><div class="nom">${esc(r.nom)}</div><div class="sous">${pl(r.ingredients.length, 'ingrédient')} · ${pl(r.etapes.length, 'étape')}</div></div></button>`).join('')}</div>
    ${!liste.length ? `<div class="vide">${ic('search')}<b>Aucun résultat</b><p>Aucune recette ne contient « ${esc(ui.rechRecettes)} ».</p></div>` : ''}</div>`;
  return { titre: 'Recettes', droite: `<button class="btn-rond" data-a="nouvelleRecette" aria-label="Nouvelle recette">${ic('plus')}</button>`, corps };
};

VUES.recette = v => {
  const r = S.recettes[v.id];
  if (!r) { ui.pile[ui.onglet].pop(); return ui.pile[ui.onglet].length ? VUES[ui.pile[ui.onglet].at(-1).type](ui.pile[ui.onglet].at(-1)) : ECRANS[ui.onglet](); }
  const n = Object.values(S.repas).filter(m => m.recette === v.id).length;
  const ings = r.ingredients.filter(i => S.produits[i.produit]);
  const corps = `<div class="detail">
    <div style="border-radius:28px;overflow:hidden">${vignette(r, 0, 0, 260)}</div>
    <div><h1>${esc(r.nom)}</h1><div class="stats"><span>${ic('basket')}${pl(ings.length, 'ingrédient')}</span><span>${ic('list')}${pl(r.etapes.length, 'étape')}</span>${n ? `<span>${ic('calendar')}${n}× cette semaine</span>` : ''}</div></div>
    <button class="btn-plein" data-a="planifier" data-id="${v.id}">${ic('calPlus')}Ajouter au planning</button>
    ${ings.length ? `<div><h2>Ingrédients</h2><div class="groupe">${ings.map(i => { const p = S.produits[i.produit]; return `<div class="ligne" style="--retrait:54px;padding:10px 14px">${rayonIcone(p.rayon, 28)}<span class="corps">${esc(p.nom)}</span><span style="font-weight:600;color:var(--texte2);font-variant-numeric:tabular-nums">${esc(quantite(i.quantite, p.unite))}</span></div>`; }).join('')}</div></div>` : ''}
    ${r.etapes.length ? `<div><h2>Étapes</h2>${r.etapes.map((e, i) => `<div class="etape"><span class="num">${i + 1}</span><p>${esc(e)}</p></div>`).join('')}</div>` : ''}
  </div>`;
  return {
    titre: r.nom, grandTitre: false,
    gauche: `<button class="btn-rond" data-a="retour" aria-label="Retour">${ic('chevronG')}</button>`,
    droite: `<button class="btn-rond" data-a="modifierRecette" data-id="${v.id}" aria-label="Modifier">${ic('pencil')}</button><button class="btn-rond" data-a="supprimerRecette" data-id="${v.id}" aria-label="Supprimer" style="color:var(--rouge)">${ic('trash')}</button>`,
    corps,
  };
};

FEUILLES.planifier = f => {
  const auj = aujourdhui();
  const corps = `<div style="padding:4px 16px 16px">${JOURS.map((nom, j) => `<div class="planif"><span class="j ${j === auj ? 'auj' : ''}">${nom}</span>${MOMENTS.map(m => {
    const oui = Object.values(S.repas).some(rp => rp.jour === j && rp.moment === m.id && rp.recette === f.id);
    return `<button class="${oui ? 'oui' : ''}" data-a="basculerPlanif" data-j="${j}" data-m="${m.id}">${ic(oui ? 'check' : m.icone)}${m.titre}</button>`;
  }).join('')}</div>`).join('')}</div>`;
  return { titre: S.recettes[f.id]?.nom || '', moyenne: true, droite: `<button class="btn-texte gras" data-a="fermerFeuille">OK</button>`, corps };
};

FEUILLES.editeurRecette = f => {
  const d = f.brouillon;
  const url = d.photoURL;
  const corps = `
    <div class="section"><div class="groupe"><input class="champ gros" id="nomRecette" data-input="nomRecette" placeholder="Nom de la recette" value="${esc(d.nom)}" autocomplete="off"></div></div>
    <div class="section"><div class="section-titre discret">Photo</div><div class="groupe">
      ${url ? `<div class="photo-apercu" style="background-image:url('${esc(url)}')"></div>` : ''}
      <label class="ligne action" style="cursor:pointer">${ic('photo')}${url ? 'Changer la photo' : 'Choisir une photo'}<input type="file" accept="image/*" id="fichierPhoto" hidden></label>
      ${url ? `<button class="ligne action danger" data-a="retirerPhoto">${ic('trash')}Retirer la photo</button>` : ''}
    </div></div>
    <div class="section"><div class="section-titre discret">Ingrédients</div><div class="groupe">
      ${d.ingredients.map((i, n) => { const p = S.produits[i.produit]; if (!p) return ''; return `<div class="ligne" style="--retrait:50px;gap:10px">${rayonIcone(p.rayon, 26)}<span class="corps nom">${esc(p.nom)}</span>
        <input class="ing-qte" data-ing="${n}" inputmode="decimal" placeholder="Qté" value="${esc(i.quantite)}" autocomplete="off"><span class="ing-unite">${esc(p.unite)}</span>
        <button class="btn-suppr" data-a="retirerIngredient" data-id="${n}" aria-label="Retirer">${ic('moinsCercle')}</button></div>`; }).join('')}
      <button class="ligne action" data-a="ajouterIngredient">${ic('plusCercle')}Ajouter un ingrédient</button>
    </div><div class="pied">Les ingrédients viennent de tes produits. Leurs quantités alimentent la liste de courses.</div></div>
    <div class="section"><div class="section-titre discret">Étapes</div><div class="groupe">
      ${d.etapes.map((e, n) => `<div class="ligne ligne-etape"><span class="n">${n + 1}.</span><textarea class="champ" data-etape="${n}" rows="1" placeholder="Décris l'étape">${esc(e)}</textarea><button class="btn-suppr" data-a="retirerEtape" data-id="${n}" aria-label="Retirer">${ic('moinsCercle')}</button></div>`).join('')}
      <button class="ligne action" data-a="ajouterEtape">${ic('plusCercle')}Ajouter une étape</button>
    </div></div>`;
  return {
    titre: f.id ? 'Modifier la recette' : 'Nouvelle recette',
    gauche: `<button class="btn-texte" data-a="annulerEdition">Annuler</button>`,
    droite: `<button class="btn-texte gras" id="btnEnregistrer" data-a="enregistrerRecette" ${d.nom.trim() ? '' : 'disabled'}>Enregistrer</button>`,
    corps,
  };
};

FEUILLES.choixProduit = f => {
  const r = (f.rech || '').trim();
  const exclus = new Set(f.exclus || []);
  const prods = produitsTries().filter(([uid, p]) => !exclus.has(uid) && (!r || contient(p.nom, r)));
  const peutCreer = r && !Object.values(S.produits).some(p => plier(p.nom) === plier(r));
  return {
    titre: 'Ingrédient',
    gauche: `<button class="btn-texte" data-a="fermerFeuille">Annuler</button>`,
    droite: `<button class="btn-texte" data-a="creerProduit" data-nom="" aria-label="Nouveau produit">${ic('plus', 'style="font-size:22px"')}</button>`,
    corps: `${rechercheChamp('rechProduitChoix', f.rech || '', 'Rechercher un produit')}<div data-zone="choixProduit"><div class="section"><div class="groupe">
      ${peutCreer ? `<button class="ligne action" data-a="creerProduit" data-nom="${esc(r)}">${ic('plusCercle')}Créer « ${esc(r)} »</button>` : ''}
      ${prods.map(([uid, p]) => ligneProduit(uid, p, { act: `data-a="choisirIngredient" data-id="${uid}"` })).join('')}
    </div></div></div>`,
  };
};

// ---------- Produits ----------
ECRANS.produits = () => {
  const r = ui.rechProduits.trim();
  const liste = produitsTries().filter(([, p]) => !r || contient(p.nom, r));
  let zone = '';
  if (!r) zone += `<div class="section"><div class="groupe"><button class="ligne action" data-a="creerProduit" data-nom="">${ic('plusCercle')}Ajouter un produit</button></div><div class="pied">Touche un produit pour le modifier ou le supprimer.</div></div>`;
  const sections = rayonsTries().map(([uid, ry]) => [uid, ry.nom, liste.filter(([, p]) => p.rayon === uid)]);
  sections.push([null, 'Sans rayon', liste.filter(([, p]) => !p.rayon || !S.rayons[p.rayon])]);
  for (const [uid, nom, ps] of sections) {
    if (!ps.length) continue;
    zone += `<div class="section"><div class="section-titre">${rayonIcone(uid, 24)}<span>${esc(nom)}</span><span class="droite">${ps.length}</span></div><div class="groupe">${ps.map(([pu, p]) => ligneProduit(pu, p, { rayon: false, act: `data-a="modifierProduit" data-id="${pu}"` })).join('')}</div></div>`;
  }
  if (!Object.keys(S.produits).length) zone = vide('carrot', 'Aucun produit', 'Ajoute ce que tu achètes : carottes, jambon, sopalin… avec leur rayon et leur unité.', 'Ajouter un produit', 'creerProduit');
  else if (!liste.length) zone += `<div class="vide">${ic('search')}<b>Aucun résultat</b><p>Aucun produit ne contient « ${esc(r)} ».</p></div>`;
  return {
    titre: 'Produits',
    gauche: `<button class="btn-rond" data-a="voirRayons" aria-label="Rayons">${ic('grille')}</button>`,
    droite: `<button class="btn-rond" data-a="creerProduit" data-nom="" aria-label="Nouveau produit">${ic('plus')}</button>`,
    corps: rechercheChamp('rechProduits', ui.rechProduits, 'Rechercher un produit') + `<div data-zone="produits">${zone}</div>`,
  };
};

FEUILLES.editeurProduit = f => {
  const d = f.brouillon;
  const n = f.id ? usages(f.id) : 0;
  const corps = `
    <div class="section"><div class="groupe"><input class="champ gros" id="nomProduit" data-input="nomProduit" placeholder="Nom (ex. Carotte, Jambon, Sopalin)" value="${esc(d.nom)}" autocomplete="off"></div></div>
    <div class="section"><div class="section-titre discret">Rayon</div><div class="groupe"><div class="grille-choix" style="grid-template-columns:repeat(auto-fill,minmax(150px,1fr))">
      ${rayonsTries().map(([uid, r]) => `<button class="choix-rayon ${d.rayon === uid ? 'actif' : ''}" style="--c:${couleurRayon(uid)}" data-a="choisirRayon" data-id="${uid}">${rayonIcone(uid, 26)}<span>${esc(r.nom)}</span></button>`).join('')}
    </div></div>${!d.rayon ? '<div class="pied">Obligatoire : il range le produit au bon endroit dans ta liste de courses.</div>' : ''}</div>
    <div class="section"><div class="section-titre discret">Unité</div><div class="groupe"><div class="grille-choix" style="grid-template-columns:repeat(auto-fill,minmax(84px,1fr))">
      ${UNITES.map(u => `<button class="choix-unite ${d.unite === u ? 'actif' : ''}" data-a="choisirUnite" data-id="${esc(u)}">${esc(u)}</button>`).join('')}
    </div></div></div>
    ${f.id ? `<div class="section"><div class="groupe"><button class="ligne action danger" data-a="supprimerProduit" data-id="${f.id}">${ic('trash')}Supprimer ce produit</button></div><div class="pied">${n ? `Utilisé dans ${pl(n, 'recette')}.` : "Il n'est utilisé dans aucune recette."}</div></div>` : ''}`;
  return {
    titre: f.id ? 'Modifier le produit' : 'Nouveau produit',
    gauche: `<button class="btn-texte" data-a="fermerFeuille">Annuler</button>`,
    droite: `<button class="btn-texte gras" id="btnEnregistrerProduit" data-a="enregistrerProduit" ${d.nom.trim() && d.rayon ? '' : 'disabled'}>Enregistrer</button>`,
    corps,
  };
};

VUES.rayons = () => {
  const liste = rayonsTries();
  const corps = `<div class="section"><div class="groupe">${liste.map(([uid, r], i) => {
    const n = Object.values(S.produits).filter(p => p.rayon === uid).length;
    return `<div class="ligne" style="--retrait:60px;gap:10px"><button data-a="couleurRayon" data-id="${uid}" aria-label="Couleur">${rayonIcone(uid, 32)}</button>
      <input class="champ" style="padding:0;min-height:0" data-rayon="${uid}" value="${esc(r.nom)}" autocomplete="off">
      <span style="font-size:13px;color:var(--texte2);font-variant-numeric:tabular-nums">${n}</span>
      <span class="ordre"><button data-a="monterRayon" data-id="${uid}" ${i === 0 ? 'disabled' : ''}>${ic('haut')}</button><button data-a="descendreRayon" data-id="${uid}" ${i === liste.length - 1 ? 'disabled' : ''}>${ic('bas')}</button></span>
      <button class="btn-suppr" data-a="supprimerRayon" data-id="${uid}" aria-label="Supprimer">${ic('moinsCercle')}</button></div>`;
  }).join('')}</div><div class="pied">L'ordre des rayons est celui de ta liste de courses : range-les comme ton magasin avec les flèches. Touche la pastille pour changer la couleur. Supprimer un rayon garde ses produits (ils passent « Sans rayon »).</div></div>
  <div class="section"><div class="section-titre discret">Nouveau rayon</div><div class="groupe"><div class="ligne" style="gap:8px"><input class="champ" style="padding:0;min-height:0" id="nouveauRayon" placeholder="Nom du rayon" autocomplete="off" enterkeyhint="done"><button class="btn-texte gras" data-a="ajouterRayon">Ajouter</button></div></div></div>`;
  return { titre: 'Rayons', gauche: `<button class="btn-rond" data-a="retour" aria-label="Retour">${ic('chevronG')}</button>`, corps };
};

FEUILLES.couleurRayon = f => {
  const actuelle = S.rayons[f.id]?.couleur;
  return {
    titre: 'Couleur', moyenne: true, droite: `<button class="btn-texte gras" data-a="fermerFeuille">OK</button>`,
    corps: `<div class="couleurs">${COULEURS.map(c => `<button style="--c:${sombre.matches ? c[3] : c[2]}" data-a="choisirCouleur" data-id="${c[0]}" aria-label="${c[1]}">${actuelle === c[0] ? ic('check', 'stroke-width="3"') : ''}</button>`).join('')}</div>`,
  };
};

// ---------- Réglages ----------
const autonome = () => navigator.standalone || matchMedia('(display-mode: standalone)').matches;
ECRANS.reglages = () => {
  const nr = Object.keys(S.recettes).length, np = Object.keys(S.produits).length, nm = Object.keys(S.repas).length;
  const corps = `
    <div class="logo-reglages"><img src="icons/icon-180.png" alt=""><div><b>PrepMeal</b><span>${pl(nr, 'recette')} · ${pl(np, 'produit')} · ${pl(nm, 'repas')} au planning</span></div></div>
    ${!autonome() ? `<div class="section"><div class="section-titre discret">Installer sur l'iPhone</div><div class="groupe"><div class="ligne" style="--retrait:16px;display:block;line-height:1.45">Dans Safari, touche ${ic('partage', 'style="display:inline;vertical-align:-3px;color:var(--basilic)"')} <b>Partager</b>, puis <b>Sur l'écran d'accueil</b>. PrepMeal s'ouvrira en plein écran, même sans connexion.</div></div></div>` : ''}
    <div class="section"><div class="section-titre discret">Sauvegarde</div><div class="groupe">
      <button class="ligne action" data-a="exporter">${ic('partage')}Exporter une sauvegarde</button>
      <label class="ligne action" style="cursor:pointer">${ic('fleche')}Restaurer une sauvegarde<input type="file" accept=".json,application/json" id="fichierSauvegarde" hidden></label>
    </div><div class="pied">Tes données sont enregistrées uniquement sur ce téléphone. Exporte une sauvegarde de temps en temps (dans Fichiers ou iCloud Drive) pour ne rien perdre.</div></div>
    <div class="section"><div class="section-titre discret">Reprendre les données de l'app PrepMeal</div><div class="groupe">
      <label class="ligne action" style="cursor:pointer">${ic('dossier')}Importer « Cerveau.json »<input type="file" accept=".json,application/json,image/jpeg" id="fichierCerveau" multiple hidden></label>
    </div><div class="pied">Dans iCloud Drive, ouvre le dossier de synchro de l'ancienne app et choisis « Cerveau.json » (tu peux sélectionner aussi les photos du sous-dossier « photos »). Remplace les données actuelles par celles de l'app.</div></div>
    <div class="section"><div class="groupe">
      <div class="ligne" data-a="masquerCoches" role="button" style="--retrait:16px">${'Masquer les articles cochés'}<span class="toggle ${prefs.masquerCoches ? 'on' : ''}"></span></div>
    </div></div>
    <div class="section"><div class="groupe"><button class="ligne action danger" data-a="reinitialiser">${ic('retour')}Revenir aux recettes de départ</button></div></div>`;
  return { titre: 'Réglages', corps };
};

// ======================= Actions =======================
const A = {};
A.onglet = el => {
  if (ui.onglet === el.dataset.id && ui.pile[ui.onglet].length) ui.pile[ui.onglet] = [];
  ui.onglet = el.dataset.id; prefs.onglet = ui.onglet; sauverPrefs(); rendre();
};
A.retour = () => { ui.pile[ui.onglet].pop(); rendre(); };
A.fermerFeuille = () => {
  const f = feuille();
  if (f && f.type === 'editeurRecette' && (f.brouillon.nom.trim() || f.brouillon.ingredients.length) && f.modifie) return A.annulerEdition();
  fermer();
};
A.annulerActions = () => { ui.actions = null; rendreFeuilles(); };
A.choixAction = el => { const c = ui.actions.choix[+el.dataset.id]; ui.actions = null; rendreFeuilles(); c.fn(); };

// Planning
A.menuPlanning = () => demander({ choix: [{ texte: 'Vider la semaine', icone: 'trash', rouge: true, fn: () => demander({ titre: 'Vider tout le planning ?', message: 'Les recettes restent dans « Recettes ». La liste de courses se met à jour.', choix: [{ texte: 'Vider la semaine', rouge: true, fn: () => { S.repas = {}; commit(); } }] }) }] });
A.retirerRepas = el => { delete S.repas[el.dataset.id]; commit(); };
A.choisirRecette = el => ouvrir('choixRecette', { jour: +el.dataset.j, moment: el.dataset.m, rech: '' });
A.planifierIci = el => {
  const f = feuille();
  const ordre = Math.max(-1, ...repasDe(f.jour, f.moment).map(([, m]) => m.ordre)) + 1;
  S.repas[nouvelId()] = { jour: f.jour, moment: f.moment, ordre, recette: el.dataset.id };
  commit();
};
A.voirRecette = el => { ui.pile[ui.onglet].push({ type: 'recette', id: el.dataset.id }); rendre(); };

// Courses
A.cocher = el => { const p = S.produits[el.dataset.id]; p.coche = !p.coche; commit(); };
A.retirerAjout = el => { const p = S.produits[el.dataset.id]; p.dansListe = false; p.quantiteManuelle = 0; commit(); };
A.filtre = el => { const id = el.dataset.id || null; ui.filtre = ui.filtre === id ? null : id; rendre(); };
A.ajouterCourse = () => ouvrir('ajoutCourse', { rech: '', choisi: null });
A.choisirAjout = el => { feuille().choisi = el.dataset.id; rendre(); setTimeout(() => document.getElementById('qteAjout')?.focus(), 50); };
A.validerAjout = () => {
  const f = feuille(); const p = S.produits[f.choisi]; if (!p) return;
  const q = lire(document.getElementById('qteAjout')?.value);
  if (p.dansListe) p.quantiteManuelle = (p.quantiteManuelle || 0) + q; else { p.dansListe = true; p.quantiteManuelle = q; }
  p.coche = false; f.choisi = null; f.rech = '';
  toast(`${p.nom} ajouté à la liste`);
  commit();
};
A.menuCourses = () => demander({ choix: [
  { texte: prefs.masquerCoches ? 'Afficher les articles cochés' : 'Masquer les articles cochés', icone: 'oeil', fn: () => { prefs.masquerCoches = !prefs.masquerCoches; sauverPrefs(); rendre(); } },
  { texte: 'Tout décocher', icone: 'retour', fn: () => { Object.values(S.produits).forEach(p => p.coche = false); commit(); } },
  { texte: 'Retirer les ajouts manuels', icone: 'trash', rouge: true, fn: () => demander({ titre: 'Retirer tous les produits ajoutés à la main ?', message: 'Les ingrédients venant du planning restent dans la liste.', choix: [{ texte: 'Retirer les ajouts', rouge: true, fn: () => { Object.values(S.produits).forEach(p => { p.dansListe = false; p.quantiteManuelle = 0; }); commit(); } }] }) },
] });
A.masquerCoches = () => { prefs.masquerCoches = !prefs.masquerCoches; sauverPrefs(); rendre(); };

// Recettes
function brouillonRecette(id) {
  const r = id && S.recettes[id];
  return {
    nom: r ? r.nom : '', photo: r ? r.photo : null, photoURL: r ? urlPhoto(r) : null, blob: null,
    ingredients: r ? r.ingredients.filter(i => S.produits[i.produit]).map(i => ({ produit: i.produit, quantite: i.quantite > 0 ? nombre(i.quantite) : '' })) : [],
    etapes: r ? [...r.etapes] : [],
  };
}
A.nouvelleRecette = () => ouvrir('editeurRecette', { id: null, brouillon: brouillonRecette(null) });
A.modifierRecette = el => ouvrir('editeurRecette', { id: el.dataset.id, brouillon: brouillonRecette(el.dataset.id) });
A.supprimerRecette = el => {
  const id = el.dataset.id;
  demander({ titre: `Supprimer « ${S.recettes[id].nom} » ?`, message: 'Elle sera aussi retirée du planning.', choix: [{ texte: 'Supprimer la recette', rouge: true, fn: () => { supprimerRecette(id); ui.pile[ui.onglet].pop(); commit(); photosNettoyer(); } }] });
};
A.planifier = el => ouvrir('planifier', { id: el.dataset.id });
A.basculerPlanif = el => {
  const f = feuille(); const j = +el.dataset.j, m = el.dataset.m;
  const existants = Object.entries(S.repas).filter(([, rp]) => rp.jour === j && rp.moment === m && rp.recette === f.id);
  if (existants.length) existants.forEach(([k]) => delete S.repas[k]);
  else S.repas[nouvelId()] = { jour: j, moment: m, ordre: Math.max(-1, ...repasDe(j, m).map(([, x]) => x.ordre)) + 1, recette: f.id };
  commit();
};
A.annulerEdition = () => {
  const f = feuille();
  if (!f.modifie) return fermer();
  demander({ choix: [{ texte: 'Abandonner les modifications', rouge: true, fn: () => fermer() }] });
};
A.retirerPhoto = () => { const d = feuille().brouillon; d.photo = null; d.photoURL = null; d.blob = null; feuille().modifie = true; rendre(); };
A.ajouterIngredient = () => ouvrir('choixProduit', { rech: '', exclus: feuille().brouillon.ingredients.map(i => i.produit) });
A.retirerIngredient = el => { const f = feuille(); f.brouillon.ingredients.splice(+el.dataset.id, 1); f.modifie = true; rendre(); };
A.ajouterEtape = () => {
  const f = feuille(); f.brouillon.etapes.push(''); f.modifie = true; rendre();
  const t = document.querySelectorAll('[data-etape]'); const der = t[t.length - 1]; if (der) { der.focus(); der.scrollIntoView({ block: 'center' }); }
};
A.retirerEtape = el => { const f = feuille(); f.brouillon.etapes.splice(+el.dataset.id, 1); f.modifie = true; rendre(); };
A.choisirIngredient = el => {
  ui.feuilles.pop();
  const ed = feuille(); ed.brouillon.ingredients.push({ produit: el.dataset.id, quantite: '' }); ed.modifie = true;
  rendre();
  const champs = document.querySelectorAll('[data-ing]'); champs[champs.length - 1]?.focus();
};
A.enregistrerRecette = async () => {
  const f = feuille(); const d = f.brouillon;
  if (!d.nom.trim()) return;
  let photo = d.photo;
  if (d.blob) { photo = await empreinte(d.blob); await photoMettre(photo, d.blob); }
  const id = f.id || nouvelId();
  const ancien = S.recettes[id];
  S.recettes[id] = {
    nom: d.nom.trim(), photo, creeLe: ancien ? ancien.creeLe : Date.now() / 1000,
    etapes: d.etapes.map(e => e.trim()).filter(Boolean),
    ingredients: d.ingredients.map(i => ({ produit: i.produit, quantite: lire(i.quantite) })),
  };
  ui.feuilles.pop();
  commit(); photosNettoyer();
};

// Produits
A.creerProduit = el => ouvrir('editeurProduit', { id: null, brouillon: { nom: el?.dataset?.nom || '', rayon: null, unite: 'pièce' } });
A.modifierProduit = el => { const p = S.produits[el.dataset.id]; ouvrir('editeurProduit', { id: el.dataset.id, brouillon: { nom: p.nom, rayon: p.rayon && S.rayons[p.rayon] ? p.rayon : null, unite: p.unite } }); };
A.choisirRayon = el => { feuille().brouillon.rayon = el.dataset.id; rendre(); };
A.choisirUnite = el => { feuille().brouillon.unite = el.dataset.id; rendre(); };
A.enregistrerProduit = () => {
  const f = feuille(); const d = f.brouillon;
  if (!d.nom.trim() || !d.rayon) return;
  let id = f.id;
  if (id) Object.assign(S.produits[id], { nom: d.nom.trim(), rayon: d.rayon, unite: d.unite });
  else { id = nouvelId(); S.produits[id] = { nom: d.nom.trim(), unite: d.unite, rayon: d.rayon, coche: false, dansListe: false, quantiteManuelle: 0 }; }
  ui.feuilles.pop();
  // création depuis une autre feuille : enchaîner
  const parent = feuille();
  if (!f.id && parent) {
    if (parent.type === 'choixProduit') { ui.feuilles.pop(); const ed = feuille(); ed.brouillon.ingredients.push({ produit: id, quantite: '' }); ed.modifie = true; }
    else if (parent.type === 'ajoutCourse') { parent.choisi = id; parent.rech = ''; }
  }
  commit();
  if (!f.id && parent?.type === 'ajoutCourse') setTimeout(() => document.getElementById('qteAjout')?.focus(), 50);
};
A.supprimerProduit = el => {
  const id = el.dataset.id; const n = usages(id);
  demander({ titre: `Supprimer « ${S.produits[id].nom} » ?`, message: n ? `Il sera retiré de ${pl(n, 'recette')}.` : "Il n'est utilisé dans aucune recette.", choix: [{ texte: 'Supprimer', rouge: true, fn: () => { supprimerProduit(id); ui.feuilles.pop(); commit(); } }] });
};
A.voirRayons = () => { ui.pile[ui.onglet].push({ type: 'rayons' }); rendre(); };
A.couleurRayon = el => ouvrir('couleurRayon', { id: el.dataset.id });
A.choisirCouleur = el => { S.rayons[feuille().id].couleur = el.dataset.id; ui.feuilles.pop(); commit(); };
function deplacerRayon(uid, d) {
  const l = rayonsTries().map(([k]) => k); const i = l.indexOf(uid); const j = i + d;
  if (j < 0 || j >= l.length) return;
  [l[i], l[j]] = [l[j], l[i]]; l.forEach((k, n) => S.rayons[k].ordre = n); commit();
}
A.monterRayon = el => deplacerRayon(el.dataset.id, -1);
A.descendreRayon = el => deplacerRayon(el.dataset.id, 1);
A.supprimerRayon = el => {
  const id = el.dataset.id;
  demander({ titre: `Supprimer le rayon « ${S.rayons[id].nom} » ?`, message: 'Ses produits sont gardés et passent « Sans rayon ».', choix: [{ texte: 'Supprimer le rayon', rouge: true, fn: () => { supprimerRayon(id); commit(); } }] });
};
A.ajouterRayon = () => {
  const champ = document.getElementById('nouveauRayon'); const nom = champ.value.trim(); if (!nom) return;
  const prises = new Set(Object.values(S.rayons).map(r => r.couleur));
  const c = (COULEURS.find(c => !prises.has(c[0])) || COULEURS[Object.keys(S.rayons).length % 20])[0];
  S.rayons['rayon-' + nouvelId().toLowerCase()] = { nom, ordre: Object.keys(S.rayons).length, icone: 'fork.knife', couleur: c };
  commit();
};

// Réglages
async function exporter() {
  const blobs = await photosToutes(); const photos = {};
  for (const [k, b] of Object.entries(blobs)) photos[k] = await new Promise(ok => { const r = new FileReader(); r.onload = () => ok(r.result); r.readAsDataURL(b); });
  const data = JSON.stringify({ format: 'prepmeal-web', version: 1, ecritLe: Date.now() / 1000, donnees: S, photos });
  const d = new Date(); const nom = `PrepMeal-sauvegarde-${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}.json`;
  const fichier = new File([data], nom, { type: 'application/json' });
  if (navigator.canShare && navigator.canShare({ files: [fichier] })) {
    try { await navigator.share({ files: [fichier], title: nom }); return; } catch (e) { if (e.name === 'AbortError') return; }
  }
  const a = document.createElement('a'); a.href = URL.createObjectURL(fichier); a.download = nom; document.body.appendChild(a); a.click(); a.remove();
}
A.exporter = () => exporter().catch(e => toast('Export impossible : ' + e.message));
A.reinitialiser = () => demander({ titre: 'Revenir aux recettes de départ ?', message: 'Tes modifications, le planning et la liste de courses seront effacés. Pense à exporter une sauvegarde avant.', choix: [{ texte: 'Tout remettre à zéro', rouge: true, fn: async () => { await chargerDepart(); ui.pile = { planning: [], courses: [], recettes: [], produits: [], reglages: [] }; commit(); photosNettoyer(); toast('Données de départ rechargées'); } }] });

function valider(d) {
  if (!d || typeof d !== 'object' || !d.recettes || !d.produits || !d.rayons) throw new Error('fichier non reconnu');
  const s = { rayons: d.rayons || {}, produits: d.produits || {}, recettes: d.recettes || {}, repas: d.repas || {} };
  for (const r of Object.values(s.recettes)) { r.etapes = r.etapes || []; r.ingredients = r.ingredients || []; }
  return s;
}
async function lireFichiers(fichiers) {
  let json = null; const images = {};
  for (const f of fichiers) {
    if (/\.json$/i.test(f.name) || f.type === 'application/json') json = JSON.parse(await f.text());
    else if (/^image\//.test(f.type) || /\.jpe?g$/i.test(f.name)) images[f.name.replace(/\.[^.]+$/, '')] = f;
  }
  if (!json) throw new Error('aucun fichier .json choisi');
  return { json, images };
}
async function importerSauvegarde(fichiers) {
  const { json } = await lireFichiers(fichiers);
  if (json.format !== 'prepmeal-web') throw new Error("ce n'est pas une sauvegarde PrepMeal");
  const s = valider(json.donnees);
  for (const [k, url] of Object.entries(json.photos || {})) await photoMettre(k, await (await fetch(url)).blob());
  S = s; ui.pile = { planning: [], courses: [], recettes: [], produits: [], reglages: [] }; commit(); photosNettoyer();
  toast('Sauvegarde restaurée');
}
async function importerCerveau(fichiers) {
  const { json, images } = await lireFichiers(fichiers);
  const s = valider(json.donnees || json);
  // photos : celles choisies avec le fichier, sinon celles livrées avec la web app (même recette)
  const depart = await (await fetch('seed.json')).json();
  for (const [uid, r] of Object.entries(s.recettes)) {
    if (r.photo && images[r.photo]) {
      const b = await reduirePhoto(images[r.photo]); await photoMettre(r.photo, b);
    } else if (r.photo && photosURL[r.photo]) {
      // déjà là
    } else {
      const d = depart.recettes[uid] || Object.values(depart.recettes).find(x => plier(x.nom) === plier(r.nom));
      r.photo = d && d.photo ? d.photo : (r.photo && !r.photo.startsWith('b:') ? r.photo : null);
    }
  }
  S = s; ui.pile = { planning: [], courses: [], recettes: [], produits: [], reglages: [] }; commit(); photosNettoyer();
  toast(`${pl(Object.keys(s.recettes).length, 'recette')} importées`);
}

// ======================= Événements =======================
document.addEventListener('click', e => {
  const el = e.target.closest('[data-a]');
  if (!el || el.disabled) return;
  // un bouton dans une ligne cliquable : ne déclencher que le bouton
  e.stopPropagation();
  const f = A[el.dataset.a];
  if (f) { e.preventDefault(); f(el); }
});
document.addEventListener('input', e => {
  const t = e.target;
  const f = feuille();
  if (t.dataset.input === 'rechRecettes') { ui.rechRecettes = t.value; rendreZones(); }
  else if (t.dataset.input === 'rechProduits') { ui.rechProduits = t.value; rendreZones(); }
  else if (t.dataset.input === 'rechChoix' || t.dataset.input === 'rechAjout' || t.dataset.input === 'rechProduitChoix') { f.rech = t.value; rendreZones(); }
  else if (t.dataset.input === 'nomRecette') { f.brouillon.nom = t.value; f.modifie = true; document.getElementById('btnEnregistrer').disabled = !t.value.trim(); }
  else if (t.dataset.input === 'nomProduit') { f.brouillon.nom = t.value; document.getElementById('btnEnregistrerProduit').disabled = !(t.value.trim() && f.brouillon.rayon); }
  else if (t.dataset.ing != null) { f.brouillon.ingredients[+t.dataset.ing].quantite = t.value; f.modifie = true; }
  else if (t.dataset.etape != null) { f.brouillon.etapes[+t.dataset.etape] = t.value; f.modifie = true; ajusterHauteur(t); }
  else if (t.dataset.rayon) { const r = S.rayons[t.dataset.rayon]; if (r) { r.nom = t.value; sauver(); } }
});
document.addEventListener('keydown', e => {
  if (e.key !== 'Enter') return;
  const t = e.target;
  if (t.id === 'nouveauRayon') { e.preventDefault(); A.ajouterRayon(); }
  else if (t.id === 'qteAjout') { e.preventDefault(); A.validerAjout(); }
  else if (t.type === 'search') t.blur();
});
document.addEventListener('change', async e => {
  const t = e.target;
  try {
    if (t.id === 'fichierPhoto' && t.files[0]) {
      const f = feuille(); const b = await reduirePhoto(t.files[0]);
      f.brouillon.blob = b; f.brouillon.photoURL = URL.createObjectURL(b); f.modifie = true; rendre();
    } else if (t.id === 'fichierSauvegarde' && t.files.length) {
      await importerSauvegarde([...t.files]);
    } else if (t.id === 'fichierCerveau' && t.files.length) {
      await importerCerveau([...t.files]);
    }
  } catch (err) { toast('Import impossible : ' + err.message); }
  finally { if (t.type === 'file') t.value = ''; }
});
function ajusterHauteur(t) { t.style.height = 'auto'; t.style.height = t.scrollHeight + 'px'; }
new MutationObserver(() => document.querySelectorAll('textarea[data-etape]').forEach(ajusterHauteur)).observe(document.getElementById('sheets'), { childList: true });
sombre.addEventListener('change', rendre);
// La semaine change de jour : rafraîchir « Aujourd'hui » au retour dans l'app
document.addEventListener('visibilitychange', () => { if (!document.hidden && !ui.feuilles.length && !ui.actions) rendre(); });

// ======================= Démarrage =======================
async function chargerDepart() {
  const r = await fetch('seed.json', { cache: 'no-cache' }).catch(() => fetch('seed.json'));
  S = valider(await r.json());
  sauver();
}
async function demarrer() {
  const brut = localStorage.getItem(CLE);
  if (brut) { try { S = valider(JSON.parse(brut)); } catch { await chargerDepart(); } }
  else await chargerDepart();
  try {
    const toutes = await photosToutes();
    for (const [k, b] of Object.entries(toutes)) photosURL[k] = URL.createObjectURL(b);
  } catch { }
  rendre();
  if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => { });
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => { });
}
demarrer();
