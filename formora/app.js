/* FORMORA — prototype de démonstration (tout est simulé dans le navigateur). */
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const sleep = ms => new Promise(r => setTimeout(r, ms));
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const cap = s => s ? s.charAt(0).toUpperCase() + s.slice(1) : s;
const norm = s => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
const dt = n => Math.round(n).toLocaleString("fr-FR") + " DT";
function rng(str) { let h = 1779033703 ^ str.length; for (let i = 0; i < str.length; i++) { h = Math.imul(h ^ str.charCodeAt(i), 3432918353); h = h << 13 | h >>> 19; } return () => { h = Math.imul(h ^ h >>> 16, 2246822507); h = Math.imul(h ^ h >>> 13, 3266489909); return ((h ^= h >>> 16) >>> 0) / 4294967296; }; }

/* ------------------------------------------------------------------ data */
const SPACES = {
  maison: { name: "Maison / Appartement", sub: "salon, chambre, studio…", icon: '<path d="M5 23L24 7l19 16"/><path d="M10 20v22h28V20"/><path d="M20 42V31h8v11"/>' },
  cafe: { name: "Restaurant / Café", sub: "salle, comptoir, terrasse", icon: '<path d="M9 18h24v10a10 10 0 0 1-10 10h-4A10 10 0 0 1 9 28z"/><path d="M33 21h3a5 5 0 0 1 0 10h-4"/><path d="M15 6c-2 3 2 5 0 8M22 6c-2 3 2 5 0 8"/>' },
  boutique: { name: "Boutique / Magasin", sub: "vitrine, rayons, caisse", icon: '<path d="M7 18l3-10h28l3 10"/><path d="M7 18h34v4a5 5 0 0 1-8.5 3.5A5 5 0 0 1 24 25a5 5 0 0 1-8.5.5A5 5 0 0 1 7 22z"/><path d="M10 27v15h28V27"/><path d="M20 42v-9h8v9"/>' },
  evenement: { name: "Événement", sub: "mariage, anniversaire, séminaire", icon: '<path d="M8 40l7-26 19 19z"/><path d="M15 14l19 19"/><path d="M30 8l2 4M38 12l-4 2M36 22l4-1M24 6l-1 4"/>' },
  bureau: { name: "Bureau / Cabinet", sub: "postes, accueil, réunion", icon: '<rect x="6" y="10" width="36" height="22" rx="2"/><path d="M18 40h12M24 32v8"/><path d="M12 18h10M12 24h16"/>' },
  autre: { name: "Autre espace", sub: "salon de beauté, studio, atelier", icon: '<circle cx="24" cy="24" r="17"/><path d="M24 15v18M15 24h18"/>' }
};

const STYLES = {
  "Méditerranéen": { pal: [["#F3EDE2", "Chaux"], ["#D8BE9A", "Sable"], ["#3E6A8A", "Bleu Sidi Bou Saïd"], ["#7A8B5C", "Olive"], ["#2E2A26", "Fer forgé"]], mats: ["chaux", "boisclair", "zellige", "lin", "fer"], light: "3000K chaude", words: "Chaux, lumière &amp; bleu profond" },
  "Scandinave": { pal: [["#F5F2ED", "Blanc cassé"], ["#D9CFC1", "Lin"], ["#A9B6A2", "Sauge"], ["#C59D74", "Chêne"], ["#2F3437", "Ardoise"]], mats: ["boisclair", "laine", "lin", "ceramique", "verre"], light: "3000K douce", words: "Bois clair, laine &amp; calme" },
  "Moderne minimal": { pal: [["#EEEDEA", "Blanc"], ["#BDB8B0", "Béton"], ["#8C7A6B", "Taupe"], ["#3A3A3A", "Graphite"], ["#1E1E1E", "Noir"]], mats: ["beton", "metalnoir", "verre", "boisfonce", "lin"], light: "3500K neutre", words: "Lignes nettes, matières brutes" },
  "Bohème": { pal: [["#EFE3D2", "Crème"], ["#C47B4E", "Terre cuite"], ["#8A9A5B", "Mousse"], ["#E2B65A", "Safran"], ["#5B3A29", "Noyer"]], mats: ["rotin", "jute", "terrecuite", "lin", "boisclair"], light: "2700K très chaude", words: "Fibres naturelles &amp; soleil" },
  "Industriel": { pal: [["#DAD5CF", "Ciment"], ["#A0522D", "Brique"], ["#C9A66B", "Cuivre"], ["#5E5E5E", "Acier"], ["#2A2724", "Anthracite"]], mats: ["brique", "acier", "boisbrut", "cuir", "verre"], light: "2700K, ampoules filament", words: "Atelier, cuivre &amp; brique" },
  "Classique chic": { pal: [["#F3EDE5", "Ivoire"], ["#CBB89D", "Greige"], ["#7A2433", "Bordeaux"], ["#B8963E", "Laiton"], ["#2B2A33", "Encre"]], mats: ["marbre", "laiton", "velours", "boisfonce", "lin"], light: "3000K, lustre + appliques", words: "Marbre, laiton &amp; velours" }
};

const MATS = {
  chaux: ["Enduit à la chaux", "radial-gradient(circle at 25% 30%,rgba(255,255,255,.9),transparent 35%),radial-gradient(circle at 70% 70%,rgba(0,0,0,.05),transparent 40%),#EFE8DC"],
  boisclair: ["Bois clair (chêne)", "repeating-linear-gradient(90deg,#D9B98C 0 7px,#CFAE7F 7px 9px,#DDBF94 9px 18px,#D3B384 18px 20px)"],
  boisfonce: ["Bois foncé (noyer)", "repeating-linear-gradient(90deg,#5B3A29 0 6px,#4E3122 6px 8px,#664331 8px 17px)"],
  boisbrut: ["Bois brut", "repeating-linear-gradient(90deg,#9C7A55 0 9px,#8B6A47 9px 11px,#A88560 11px 22px)"],
  zellige: ["Zellige", "conic-gradient(from 45deg,#2F6E8E 25%,#4A8FB0 0 50%,#2F6E8E 0 75%,#4A8FB0 0) 0 0/26px 26px"],
  lin: ["Lin naturel", "repeating-linear-gradient(0deg,rgba(0,0,0,.06) 0 1px,transparent 1px 3px),repeating-linear-gradient(90deg,rgba(0,0,0,.05) 0 1px,transparent 1px 3px),#E3D9C8"],
  fer: ["Fer forgé", "linear-gradient(135deg,#1f1d1b,#4a4642 50%,#1f1d1b)"],
  laine: ["Laine bouclée", "radial-gradient(circle,#fff 0 2px,transparent 2.5px) 0 0/8px 8px,radial-gradient(circle,#EDE6DA 0 2px,transparent 2.5px) 4px 4px/8px 8px,#E4DCCF"],
  ceramique: ["Céramique mate", "linear-gradient(#E6E1D8 0 0) 0 0/24px 24px,linear-gradient(90deg,rgba(0,0,0,.08) 1px,transparent 1px) 0 0/24px 24px,linear-gradient(rgba(0,0,0,.08) 1px,transparent 1px) 0 0/24px 24px,#E6E1D8"],
  verre: ["Verre & miroir", "linear-gradient(135deg,#DDE9EE,#F7FBFC 40%,#C9DAE1 60%,#EEF5F7)"],
  beton: ["Béton ciré", "radial-gradient(circle at 20% 30%,rgba(255,255,255,.35),transparent 30%),radial-gradient(circle at 80% 60%,rgba(0,0,0,.08),transparent 35%),#B9B4AC"],
  metalnoir: ["Métal noir mat", "linear-gradient(160deg,#2b2b2b,#3d3d3d 45%,#222)"],
  rotin: ["Rotin tressé", "repeating-linear-gradient(45deg,#C9A36B 0 4px,#B48C55 4px 6px),repeating-linear-gradient(-45deg,transparent 0 4px,rgba(90,60,30,.25) 4px 6px)"],
  jute: ["Jute", "repeating-linear-gradient(0deg,#B89A6A 0 2px,#C8AB7B 2px 4px),#C1A271"],
  terrecuite: ["Terre cuite", "linear-gradient(rgba(0,0,0,.12) 1px,transparent 1px) 0 0/30px 30px,linear-gradient(90deg,rgba(0,0,0,.12) 1px,transparent 1px) 0 0/30px 30px,#C47B4E"],
  brique: ["Brique", "linear-gradient(#E9E1D6 2px,transparent 2px) 0 0/40px 16px,linear-gradient(90deg,#E9E1D6 2px,transparent 2px) 0 0/40px 32px,linear-gradient(90deg,#E9E1D6 2px,transparent 2px) 20px 16px/40px 32px,#A0522D"],
  acier: ["Acier brossé", "repeating-linear-gradient(90deg,#8d8d8d 0 1px,#9e9e9e 1px 3px),#999"],
  cuir: ["Cuir cognac", "radial-gradient(circle at 30% 30%,#B0703F,#7A4521)"],
  marbre: ["Marbre blanc", "linear-gradient(115deg,transparent 40%,rgba(120,120,120,.35) 41%,transparent 43%),linear-gradient(160deg,transparent 60%,rgba(150,150,150,.3) 61%,transparent 62%),#F1EEEA"],
  laiton: ["Laiton", "linear-gradient(135deg,#9C7A2E,#E6C878 45%,#B8963E 60%,#8C6B24)"],
  velours: ["Velours", "radial-gradient(circle at 35% 30%,#9A3445,#5E1724 75%)"]
};
const ALTM = { chaux: "ceramique", boisclair: "rotin", zellige: "terrecuite", lin: "laine", fer: "laiton", laine: "lin", ceramique: "chaux", verre: "laiton", beton: "chaux", metalnoir: "laiton", boisfonce: "boisclair", rotin: "boisclair", jute: "lin", terrecuite: "zellige", brique: "beton", acier: "metalnoir", boisbrut: "boisfonce", cuir: "velours", marbre: "ceramique", laiton: "fer", velours: "lin" };
const ECO = { marbre: "ceramique", laiton: "fer", velours: "lin", cuir: "lin", zellige: "ceramique" };

const GOVS = ["Tunis", "Ariana", "Ben Arous", "La Manouba", "Nabeul", "Bizerte", "Zaghouan", "Sousse", "Monastir", "Mahdia", "Sfax", "Kairouan", "Gabès", "Médenine", "Gafsa", "Béja", "Jendouba", "Le Kef", "Siliana", "Kasserine", "Sidi Bouzid", "Tozeur", "Kébili", "Tataouine"];
const NEAR = { Tunis: ["Ariana", "Ben Arous"], Ariana: ["Tunis", "La Manouba"], "Ben Arous": ["Tunis", "Nabeul"], "La Manouba": ["Tunis", "Ariana"], Nabeul: ["Ben Arous", "Zaghouan"], Bizerte: ["Ariana"], Sousse: ["Monastir", "Mahdia"], Monastir: ["Sousse", "Mahdia"], Mahdia: ["Monastir", "Sfax"], Sfax: ["Mahdia"], Kairouan: ["Sousse"], "Gabès": ["Médenine"] };
const COAST = ["Tunis", "Ariana", "Ben Arous", "Nabeul", "Bizerte", "Sousse", "Monastir", "Mahdia", "Sfax", "Gabès", "Médenine"];

const QS = {
  maison: ["piece", "area", "style", "amb", "budget", "keep", "city"],
  cafe: ["piece", "capacity", "area", "style", "amb", "budget", "keep", "city"],
  boutique: ["piece", "area", "style", "amb", "budget", "keep", "city"],
  evenement: ["piece", "guests", "style", "amb", "budget", "keep", "city"],
  bureau: ["piece", "stations", "area", "style", "amb", "budget", "keep", "city"],
  autre: ["piece", "area", "style", "amb", "budget", "keep", "city"]
};
const ASK = {
  piece: { maison: "Bonjour ! Quelle pièce souhaitez-vous aménager ? Vous pouvez tout me dire en une phrase : surface, ville, ce que vous gardez…", cafe: "Bonjour ! Quel type de café ou de restaurant, et pour quelle clientèle ?", boutique: "Bonjour ! Que vendez-vous dans cette boutique ?", evenement: "Bonjour ! Quel événement organisez-vous ?", bureau: "Bonjour ! Quel type de bureau ou de cabinet ?", autre: "Bonjour ! De quel espace s'agit-il ?" },
  capacity: "Combien de places assises visez-vous ?",
  guests: "Combien d'invités attendez-vous ?",
  stations: "Combien de postes de travail faut-il prévoir ?",
  area: p => `Quelle est la surface approximative${p.piece ? " (" + p.piece.toLowerCase() + ")" : ""} ?`,
  style: "Quel style vous attire le plus ? Choisissez, ou décrivez-le avec vos mots.",
  amb: "Quelle ambiance voulez-vous ressentir en entrant ?",
  budget: "Quel budget prévoyez-vous, hors gros travaux ?",
  keep: { maison: "Avez-vous des meubles à conserver ? Je les intégrerai au projet plutôt que de tout remplacer.", cafe: "Y a-t-il des équipements existants à garder ?", boutique: "Des éléments existants à garder ?", evenement: "Le lieu fournit-il déjà du mobilier ?", bureau: "Du mobilier existant à garder ?", autre: "Des éléments à conserver ?" },
  city: "Dernière question : dans quel gouvernorat se trouve le projet ? Je chercherai les magasins et les artisans autour."
};
const CHIPS = {
  piece: { maison: ["Salon", "Chambre", "Studio entier", "Bureau à la maison"], cafe: ["Coffee shop étudiant", "Café de quartier", "Salon de thé", "Brunch & restaurant"], boutique: ["Vêtements", "Cosmétiques", "Épicerie fine", "Concept store"], evenement: ["Mariage", "Anniversaire", "Fiançailles", "Séminaire"], bureau: ["Agence créative", "Cabinet médical", "Start-up", "Cabinet d'avocat"], autre: ["Salon de beauté", "Studio photo", "Atelier", "Salle de sport"] },
  capacity: ["20 places", "35 places", "60 places"], guests: ["40 invités", "120 invités", "250 invités"], stations: ["3 postes", "6 postes", "12 postes"],
  area: { maison: ["12 m²", "18 m²", "25 m²", "40 m²"], cafe: ["45 m²", "70 m²", "120 m²"], boutique: ["25 m²", "40 m²", "80 m²"], bureau: ["30 m²", "60 m²", "120 m²"], autre: ["20 m²", "40 m²", "70 m²"] },
  style: Object.keys(STYLES), amb: ["Chaleureuse", "Lumineuse", "Calme", "Élégante", "Conviviale"],
  budget: { maison: ["3 000 DT", "6 000 DT", "12 000 DT"], cafe: ["20 000 DT", "40 000 DT", "80 000 DT"], boutique: ["10 000 DT", "25 000 DT", "50 000 DT"], evenement: ["5 000 DT", "15 000 DT", "35 000 DT"], bureau: ["10 000 DT", "25 000 DT", "60 000 DT"], autre: ["5 000 DT", "15 000 DT", "30 000 DT"] },
  keep: { maison: ["Rien, on part de zéro", "Mon canapé gris", "La table à manger"], cafe: ["La machine à café", "Le comptoir existant", "Rien"], boutique: ["La caisse", "Les présentoirs", "Rien"], evenement: ["Le lieu fournit tables et chaises", "Rien"], bureau: ["Les bureaux actuels", "Rien"], autre: ["Rien", "Le mobilier existant"] },
  city: ["Tunis", "Ariana", "Sousse", "Sfax", "Nabeul", "Monastir"]
};
const DEF_AREA = { maison: 20, cafe: 70, boutique: 40, evenement: 150, bureau: 60, autre: 35 };

/* ------------------------------------------------------------------ state */
let P, M, CH, D, RUN = 0;
function reset() {
  P = { cat: null, piece: null, area: null, style: null, amb: null, budget: null, keep: null, city: null, capacity: null, guests: null, stations: null, quotes: new Set(), sim: null };
  M = null; CH = { queue: [], i: 0, busy: false, flags: {} }; D = null;
}

/* ------------------------------------------------------------------ agents & stepper */
const AG = { orch: "Orchestrateur", ana: "Analyste", des: "Design", vis: "Visualisation", shop: "Shopping", pro: "Professionnels", ver: "Vérification" };
function agent(key, text) {
  $$("#agents span").forEach(s => { if (s.classList.contains("on")) { s.classList.remove("on"); s.classList.add("did"); } });
  const el = $(`#agents span[data-a="${key}"]`); el.classList.remove("did"); el.classList.add("on");
  $("#agentLine").textContent = `[${AG[key]}] ${text}`;
}
function setStep(n) {
  $$("#stepper li").forEach(li => { const s = +li.dataset.s; li.classList.toggle("on", s === n); li.classList.toggle("done", s < n); });
  const stage = n === 3 ? 2 : n;
  $$(".stage").forEach(st => st.hidden = +st.dataset.stage !== stage);
  $("#appSave").textContent = n === 0 ? "brouillon" : "enregistré · étape " + (n + 1) + "/6";
}

/* ------------------------------------------------------------------ stage 0 */
function renderSpaces() {
  $("#spaces").innerHTML = Object.entries(SPACES).map(([k, s]) => `<button class="space" data-k="${k}"><svg viewBox="0 0 48 48">${s.icon}</svg><b>${s.name}</b><span>${s.sub}</span></button>`).join("");
  $$(".space").forEach(b => b.onclick = () => pickSpace(b.dataset.k));
}
async function pickSpace(k) {
  P.cat = k; CH.queue = QS[k]; CH.i = 0;
  setStep(1); $("#chatLog").innerHTML = ""; renderBrief();
  agent("orch", `Projet « ${SPACES[k].name} » créé. Je confie la conversation à l'Analyste.`);
  await sleep(300); nextQuestion();
}

/* ------------------------------------------------------------------ chat */
function addMsg(cls, html) { const m = document.createElement("div"); m.className = "msg " + cls; m.innerHTML = html; $("#chatLog").append(m); $("#chatLog").scrollTop = 1e6; return m; }
async function say(html, ms = 520) { const m = addMsg("ai typing", "•••"); await sleep(ms); m.className = "msg ai"; m.innerHTML = html; $("#chatLog").scrollTop = 1e6; }
function setChips(list, fn) { $("#chips").innerHTML = ""; (list || []).forEach(t => { const b = document.createElement("button"); b.className = "chip"; b.type = "button"; b.textContent = t; b.onclick = () => fn ? fn(t) : answer(t); $("#chips").append(b); }); }
const pick = (o, cat) => (o && typeof o === "object" && !Array.isArray(o)) ? o[cat] : o;

async function nextQuestion() {
  while (CH.i < CH.queue.length && P[CH.queue[CH.i]] != null) CH.i++;
  if (CH.i >= CH.queue.length) return finishChat();
  const key = CH.queue[CH.i];
  let q = pick(ASK[key], P.cat); if (typeof q === "function") q = q(P);
  agent("ana", `Question ${CH.i + 1}/${CH.queue.length} : ${key === "piece" ? "usage de l'espace" : labelOf(key).toLowerCase()}.`);
  await say(q); setChips(pick(CHIPS[key], P.cat));
}

function parseAll(t) {
  const n = norm(t), got = [];
  const set = (k, v) => { if (P[k] == null && v != null && v !== "") { P[k] = v; got.push(k); } };
  let m;
  if ((m = t.match(/(\d{1,4})\s*(m²|m2|mètres? carrés|metres? carres)/i))) set("area", +m[1]);
  if ((m = t.match(/(\d[\d\s.]{1,9})\s*(dt|dinars?|tnd)\b/i))) set("budget", +m[1].replace(/[\s.]/g, ""));
  if ((m = t.match(/(\d{1,3})\s*(places|couverts)/i))) set("capacity", +m[1]);
  if ((m = t.match(/(\d{1,4})\s*(invités|invites|personnes)/i))) set("guests", +m[1]);
  if ((m = t.match(/(\d{1,3})\s*postes?/i))) set("stations", +m[1]);
  const city = GOVS.find(g => new RegExp("\\b" + norm(g) + "\\b").test(n)); if (city) set("city", city);
  const st = [["mediterran", "Méditerranéen"], ["scandi", "Scandinave"], ["minimal", "Moderne minimal"], ["moderne", "Moderne minimal"], ["boheme", "Bohème"], ["boho", "Bohème"], ["industri", "Industriel"], ["classique", "Classique chic"], ["chic", "Classique chic"]].find(([k]) => n.includes(k));
  if (st) set("style", st[1]);
  const am = [["chaleur", "Chaleureuse"], ["cosy", "Chaleureuse"], ["lumin", "Lumineuse"], ["calme", "Calme"], ["zen", "Calme"], ["elegan", "Élégante"], ["convivi", "Conviviale"]].find(([k]) => n.includes(k));
  if (am) set("amb", am[1]);
  if ((m = t.match(/(?:je garde|garder|conserver|je conserve|on garde)\s+(?:mon|ma|mes|le|la|les|notre|nos)?\s*([^,.;]+)/i))) set("keep", [m[1].trim()]);
  if (P.cat === "maison") { const pc = [["salon", "Salon"], ["chambre", "Chambre"], ["cuisine", "Cuisine"], ["studio", "Studio entier"]].find(([k]) => n.includes(k)); if (pc) set("piece", pc[1]); }
  return got;
}
function assignRaw(key, t) {
  const num = (t.match(/\d[\d\s]*/) || [""])[0].replace(/\s/g, "");
  if (["area", "budget", "capacity", "guests", "stations"].includes(key)) { P[key] = num ? +num : (key === "area" ? DEF_AREA[P.cat] : null); if (P[key] == null) P[key] = 0; return; }
  if (key === "style") { P.style = STYLES[t] ? t : (P.cat === "cafe" ? "Industriel" : "Scandinave"); return; }
  if (key === "keep") { P.keep = /^(rien|aucun|non|nothing)|zéro|zero/i.test(t.trim()) ? [] : [t.replace(/^(mon|ma|mes|le|la|les)\s+/i, "")]; return; }
  if (key === "city") { P.city = GOVS.find(g => norm(g) === norm(t.trim())) || cap(t.trim()); return; }
  P[key] = cap(t.trim()).slice(0, 48);
}

async function answer(text) {
  if (CH.busy || !text.trim() || CH.i >= CH.queue.length) return;
  CH.busy = true; setChips([]);
  addMsg("me", esc(text));
  const key = CH.queue[CH.i];
  const got = parseAll(text);
  if (P[key] == null) { assignRaw(key, text); got.push(key); }
  const extra = got.filter(k => k !== key);
  renderBrief(got);
  agent("ana", `Brief mis à jour : ${got.map(labelOf).join(", ").toLowerCase()}.`);
  if (extra.length) addMsg("note", `MÉMOIRE · déjà noté : ${extra.map(k => labelOf(k).toLowerCase() + " = " + valOf(k)).join(" · ")}. Je ne reposerai pas ces questions.`);
  await adapt();
  CH.i++; CH.busy = false;
  await nextQuestion();
}

async function adapt() {
  const F = CH.flags;
  if (!F.small && ["maison", "autre"].includes(P.cat) && P.area && P.area <= 20) { F.small = true; await say(`${P.area} m², c'est un petit espace : je privilégierai des <b>meubles multifonctions</b>, du <b>rangement vertical</b> et des teintes claires pour agrandir visuellement.`); }
  if (!F.keep && P.keep && P.keep.length) { F.keep = true; await say(`Parfait, on garde : <b>${esc(P.keep[0])}</b>. Je l'intègre au projet au lieu de le remplacer : il ne figurera pas dans la liste d'achats.`); }
  if (!F.ratio && P.cat === "cafe" && P.capacity && P.area) { F.ratio = true; const r = P.area / P.capacity; if (r < 1.3) await say(`Attention : ${P.capacity} places sur ${P.area} m², soit ${r.toFixed(1).replace(".", ",")} m² par place. On compte plutôt 1,3 à 1,6 m² : je proposerai des <b>banquettes murales</b> et des tables de 2 pour garder la circulation.`); else await say(`${r.toFixed(1).replace(".", ",")} m² par place : la circulation sera confortable.`); }
  if (!F.budget && P.budget && P.area && ["maison", "autre"].includes(P.cat) && P.budget / P.area < 200) { F.budget = true; await say(`Budget serré pour la surface : je miserai d'abord sur <b>peinture, éclairage et textiles</b>, qui transforment beaucoup pour peu.`); }
  if (!F.guests && P.cat === "evenement" && P.guests > 200) { F.guests = true; await say(`Plus de 200 invités : je chercherai des loueurs capables de livrer en volume, et un plan B en cas de pluie.`); }
}

async function finishChat() {
  agent("ana", "Brief complet. Transmis à l'agent Design.");
  await say(`Merci ! Votre brief est complet (à droite). Je peux maintenant composer votre <b>moodboard</b>.`);
  setChips(["Générer mon moodboard →"], () => genMood());
}

const LABELS = { cat: "Espace", piece: "Usage", area: "Surface", style: "Style", amb: "Ambiance", budget: "Budget", keep: "À conserver", city: "Gouvernorat", capacity: "Capacité", guests: "Invités", stations: "Postes" };
const labelOf = k => LABELS[k] || k;
function valOf(k) {
  const v = P[k]; if (v == null) return "—";
  if (k === "cat") return SPACES[v].name;
  if (k === "area") return v + " m²";
  if (k === "budget") return dt(v);
  if (k === "keep") return v.length ? v.join(", ") : "rien";
  if (k === "capacity") return v + " places"; if (k === "guests") return v + " invités"; if (k === "stations") return v + " postes";
  return v;
}
function renderBrief(fresh = []) {
  const keys = ["cat", ...QS[P.cat]];
  $("#brief").innerHTML = keys.map(k => `<dt>${labelOf(k)}</dt><dd class="${fresh.includes(k) ? "new" : ""}">${esc(valOf(k))}</dd>`).join("");
  const done = keys.filter(k => P[k] != null).length;
  $("#briefCount").textContent = `${done}/${keys.length}`;
  const notes = [];
  if (CH.flags.small) notes.push("Contrainte : petit espace → multifonction, rangement vertical.");
  if (P.keep && P.keep.length) notes.push(`À intégrer : ${P.keep.join(", ")}.`);
  if (CH.flags.budget) notes.push("Priorité budget : peinture, lumière, textiles.");
  $("#briefNote").textContent = notes.join(" ");
}

/* ------------------------------------------------------------------ moodboard */
function lighten(hex, k) { const n = parseInt(hex.slice(1), 16); let r = n >> 16, g = n >> 8 & 255, b = n & 255; r += (255 - r) * k; g += (255 - g) * k; b += (255 - b) * k; return "#" + [r, g, b].map(x => Math.round(x).toString(16).padStart(2, "0")).join("").toUpperCase(); }
function newMood(style, keepFlags) {
  const S = STYLES[style];
  const m = { style, pal: S.pal.map(x => [...x]), mats: [...S.mats], light: S.light, words: S.words, v: M ? M.v + 1 : 1, warm: false, bright: false, eco: false, log: [] };
  if (keepFlags && M) { if (M.warm) modWarm(m); if (M.bright) modBright(m); if (M.eco) modEco(m); }
  return m;
}
function modWarm(m) { m.pal[2] = ["#B8693A", "Ambre cuivré"]; if (!m.mats.includes("laine")) m.mats[3] = "laine"; m.light = "2700K très chaude, plusieurs points lumineux"; m.warm = true; }
function modBright(m) { [1, 2, 3].forEach(i => m.pal[i] = [lighten(m.pal[i][0], .32), m.pal[i][1] + " clair"]); m.light = "3500K, lumière naturelle maximisée"; m.bright = true; }
function modEco(m) { m.mats = m.mats.map(x => ECO[x] || x); m.eco = true; }
async function genMood() {
  setChips([]); setStep(2);
  agent("des", "Je compose le moodboard à partir du brief…");
  $("#mood").innerHTML = '<div style="grid-column:1/-1;display:grid;place-items:center;color:var(--muted)">Composition du moodboard…</div>';
  await sleep(900);
  M = null; M = newMood(P.style || "Scandinave");
  if (P.amb === "Lumineuse") modBright(M);
  if (P.amb === "Chaleureuse") modWarm(M);
  renderMood();
  agent("des", `Moodboard v1 prêt : ${P.style}, ambiance ${String(P.amb || "").toLowerCase()}. En attente de votre validation.`);
}
const FURN_ICONS = {
  sofa: '<path d="M6 30v-8a4 4 0 0 1 8 0v3h20v-3a4 4 0 0 1 8 0v8z"/><path d="M14 22v-6h20v6M9 30v4M39 30v4"/>',
  lamp: '<path d="M16 8h16l5 12H11z"/><path d="M24 20v18M16 40h16"/>',
  plant: '<path d="M16 30h16l-2 12H18z"/><path d="M24 30C24 20 16 18 12 12c8 0 12 6 12 12M24 30c0-10 8-12 12-18-8 0-12 6-12 12"/>',
  table: '<path d="M6 18h36M10 18v20M38 18v20M14 26h20"/>',
  bed: '<path d="M6 36V14M6 28h36v8M10 28v-6h12v6M42 36v-8"/>',
  counter: '<path d="M6 20h36v18H6zM6 26h36M16 12h6v8M28 14h4v6"/>',
  shelf: '<path d="M8 8v32M40 8v32M8 16h32M8 26h32M8 36h32M14 12v4M20 11v5M30 21v5"/>',
  desk: '<path d="M6 22h36M10 22v16M38 22v16M18 8h12v10H18zM24 18v4"/>',
  garland: '<path d="M4 12q20 16 40 0"/><circle cx="12" cy="17" r="2"/><circle cx="24" cy="20" r="2"/><circle cx="36" cy="17" r="2"/>'
};
function furnSet() {
  const c = P.cat, ch = /chambre/i.test(P.piece || "");
  if (c === "cafe") return ["counter", "table", "lamp"];
  if (c === "boutique") return ["shelf", "table", "lamp"];
  if (c === "bureau") return ["desk", "shelf", "plant"];
  if (c === "evenement") return ["table", "garland", "plant"];
  return [ch ? "bed" : "sofa", "lamp", "plant"];
}
function moodDirection() {
  const mats = M.mats.map(k => MATS[k][0].toLowerCase());
  let s = `${cap(mats.slice(0, 3).join(", "))}, avec des touches de ${mats[3]} et de ${mats[4]}. Palette ${M.pal.map(p => p[1].toLowerCase()).join(" · ")}. Éclairage ${M.light}.`;
  if (P.keep && P.keep.length) s += ` ${cap(P.keep[0])} reste la base neutre du projet.`;
  if (CH.flags.small) s += " Mobilier bas et multifonction pour un petit espace.";
  if (M.eco) s += " Version économique : matériaux remplacés par des équivalents moins chers.";
  return s;
}
function renderMood() {
  $("#moodVer").textContent = "v" + M.v;
  $("#moodTitle").textContent = `${M.style} · ${P.amb || "sur mesure"}${M.warm ? " · plus chaleureux" : ""}${M.bright ? " · plus lumineux" : ""}`;
  $("#moodDir").textContent = moodDirection();
  const fr = furnSet();
  $("#mood").innerHTML =
    `<div class="pal">${M.pal.map(([c, n]) => `<i style="background:${c};color:${lum(c) > .55 ? "#1C1A17" : "#fff"}">${n}<br>${c}</i>`).join("")}</div>` +
    `<div class="scene">${roomSVG({ cat: P.cat, piece: P.piece, pal: M.pal, mats: M.mats, keep: P.keep, warm: M.warm, area: P.area, variant: "A", mode: "sketch" })}<span class="lab">Inspiration générée</span></div>` +
    `<div class="words">${M.words}${P.amb ? "<br><em style='font-size:.8em;opacity:.7'>" + esc(P.amb.toLowerCase()) + "</em>" : ""}</div>` +
    `<div class="light"><span class="lab">Lumière · ${esc(M.light.split(",")[0])}</span></div>` +
    M.mats.map(k => `<div class="mat" style="background:${MATS[k][1]}"><span class="lab">${MATS[k][0]}</span></div>`).join("") +
    `<div class="furn">${fr.map(f => `<svg viewBox="0 0 48 48">${FURN_ICONS[f]}</svg>`).join("")}<span class="lab">Mobilier</span></div>`;
}
function lum(hex) { const n = parseInt(hex.slice(1), 16); return (0.299 * (n >> 16) + 0.587 * (n >> 8 & 255) + 0.114 * (n & 255)) / 255; }

async function modify(kind) {
  $("#modifyBox").hidden = true;
  if (kind === "Changer de style") {
    $("#modifyBox").hidden = false;
    $("#modifyBox p").textContent = "Quel style à la place ?";
    $("#modChips").innerHTML = Object.keys(STYLES).filter(s => s !== M.style).map(s => `<button class="chip" type="button">${s}</button>`).join("");
    $$("#modChips .chip").forEach(b => b.onclick = () => { $("#modifyBox").hidden = true; P.style = b.textContent; applyMood(newMood(b.textContent, true), `style changé pour ${b.textContent}`); });
    return;
  }
  const m = JSON.parse(JSON.stringify(M)); m.v = M.v + 1;
  let what;
  if (kind === "Plus chaleureux") { modWarm(m); what = "palette réchauffée (ambre cuivré), lumière 2700K, laine ajoutée"; }
  if (kind === "Plus lumineux") { modBright(m); what = "teintes éclaircies de 30 %, lumière naturelle maximisée"; }
  if (kind === "Autres matériaux") { m.mats[0] = ALTM[m.mats[0]] || m.mats[0]; m.mats[1] = ALTM[m.mats[1]] || m.mats[1]; what = `matériaux remplacés : ${MATS[m.mats[0]][0].toLowerCase()}, ${MATS[m.mats[1]][0].toLowerCase()}`; }
  if (kind === "Plus économique") { modEco(m); what = "matériaux nobles remplacés par des équivalents moins chers"; }
  applyMood(m, what);
}
async function applyMood(m, what) {
  agent("des", `Retour reçu : ${what}. Nouvelle proposition en cours…`);
  $("#mood").style.opacity = .35; await sleep(800); $("#mood").style.opacity = 1;
  M = m; renderMood();
  agent("des", `Moodboard v${M.v} prêt (${what}). L'IA propose, vous décidez.`);
}

/* ------------------------------------------------------------------ room illustration */
let SVGN = 0;
function roomSVG(o) {
  const id = "r" + (++SVGN), C = o.pal.map(p => p[0]), B = o.variant === "B", plan = o.mode === "plan";
  const X = (x, w = 0) => B ? 640 - x - w : x;
  const R = (x, y, w, h, f, ex = "") => `<rect class="f" x="${X(x, w)}" y="${y}" width="${w}" height="${h}" fill="${f}" ${ex}/>`;
  const E = (cx, cy, rx, ry, f, ex = "") => `<ellipse class="f" cx="${X(cx)}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${f}" ${ex}/>`;
  const L = (x1, y1, x2, y2, s = "rgba(0,0,0,.35)", w = 2) => `<line class="f" x1="${X(x1)}" y1="${y1}" x2="${X(x2)}" y2="${y2}" stroke="${s}" stroke-width="${w}"/>`;
  const PG = (pts, f) => `<polygon class="f" points="${pts.map(([x, y]) => X(x) + "," + y).join(" ")}" fill="${f}"/>`;
  const T = (x, y, t) => `<g class="t"><rect x="${X(x) - t.length * 3.4 - 6}" y="${y - 12}" width="${t.length * 6.8 + 12}" height="18" rx="2" fill="#1C1A17"/><text x="${X(x)}" y="${y + 1}" fill="#fff" font-size="11" font-family="JetBrains Mono,monospace" text-anchor="middle">${t}</text></g>`;
  const mats = o.mats || [], wood = mats.find(m => /bois/.test(m)) || "boisclair";
  const woodC = { boisclair: "#D3B384", boisfonce: "#6A4633", boisbrut: "#9C7A55" }[wood];
  const kind = mats.includes("marbre") ? "marbre" : mats.includes("beton") ? "beton" : mats.includes("terrecuite") ? "tomette" : (mats.includes("ceramique") && !mats.some(m => /bois/.test(m))) ? "carreau" : "bois";
  const keepSofa = (o.keep || []).some(k => /canap/i.test(k));
  const chambre = /chambre/i.test(o.piece || "");
  let s = `<svg viewBox="0 0 640 400" xmlns="http://www.w3.org/2000/svg" class="room ${plan ? "pl" : ""}" role="img" aria-label="Simulation ${o.variant}">
  <defs>
    <linearGradient id="${id}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#AFCFE4"/><stop offset="1" stop-color="#F6E2C2"/></linearGradient>
    <radialGradient id="${id}g"><stop offset="0" stop-color="${o.warm ? "#FFB45E" : "#FFE2AE"}" stop-opacity=".8"/><stop offset="1" stop-color="#FFE2AE" stop-opacity="0"/></radialGradient>
    <linearGradient id="${id}v" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".16"/></linearGradient>
    <pattern id="${id}f" width="${kind === "bois" ? 90 : kind === "tomette" ? 30 : 46}" height="${kind === "bois" ? 22 : kind === "tomette" ? 30 : 46}" patternUnits="userSpaceOnUse">
      ${kind === "bois" ? `<rect width="90" height="22" fill="${woodC}"/><path d="M0 21.5H90M45 0V22" stroke="rgba(0,0,0,.14)"/>` :
      kind === "marbre" ? `<rect width="46" height="46" fill="#EFEBE6"/><path d="M0 46L46 0M10 46L46 14" stroke="rgba(120,120,120,.18)"/><path d="M0 45.5H46M45.5 0V46" stroke="rgba(0,0,0,.08)"/>` :
      kind === "beton" ? `<rect width="46" height="46" fill="#B8B3AB"/><circle cx="12" cy="14" r="9" fill="rgba(255,255,255,.12)"/>` :
      kind === "tomette" ? `<rect width="30" height="30" fill="#C47B4E"/><path d="M0 29.5H30M29.5 0V30" stroke="rgba(0,0,0,.18)"/>` :
      `<rect width="46" height="46" fill="#E2DCD2"/><path d="M0 45.5H46M45.5 0V46" stroke="rgba(0,0,0,.12)"/>`}
    </pattern>
    <pattern id="${id}p" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="rgba(255,255,255,.12)"/></pattern>
  </defs>`;
  if (plan) s += `<rect width="640" height="400" fill="#16297A"/><rect width="640" height="400" fill="url(#${id}p)"/>`;
  // walls & floor
  s += R(0, 0, 640, 270, C[0]) + `<rect class="g" x="0" y="0" width="640" height="270" fill="url(#${id}v)"/>`;
  if (B && ["maison", "autre"].includes(o.cat)) s += `<path class="f" d="M150 270V150a80 80 0 0 1 160 0V270Z" fill="${C[2]}" opacity=".9"/>`; else if (B) s += `<path class="f" d="M40 270V120a70 70 0 0 1 140 0V270Z" fill="${C[2]}" opacity=".5"/>`;
  s += `<rect class="f" x="0" y="270" width="640" height="130" fill="url(#${id}f)"/>` + R(0, 262, 640, 8, C[1]);
  s += L(0, 18, 640, 18, "rgba(0,0,0,.12)", 2);
  // window (left in A, right in B)
  s += R(54, 64, 150, 160, C[4]) + `<rect class="f" x="${X(62, 134)}" y="72" width="134" height="144" fill="url(#${id}s)"/>` + L(129, 72, 129, 216, C[4], 4) + L(62, 144, 196, 144, C[4], 4);
  s += `<polygon class="g" points="${[[62, 270], [196, 270], [290, 400], [10, 400]].map(([x, y]) => X(x) + "," + y).join(" ")}" fill="#fff" opacity=".16"/>`;
  s += PG([[34, 52], [70, 52], [62, 252], [30, 252]], C[1]) + PG([[188, 52], [224, 52], [228, 252], [196, 252]], C[1]) + L(24, 52, 234, 52, C[4], 4);
  // rug
  s += B ? R(250, 312, 330, 64, C[1], 'opacity=".9"') + R(262, 322, 306, 44, "none", `stroke="${C[2]}" stroke-width="3"`) : E(420, 340, 175, 34, C[1]) + E(420, 340, 150, 24, "none", `stroke="${C[2]}" stroke-width="3"`);
  // pendant light(s)
  const pend = (x, y = 70) => L(x, 0, x, y - 18, "#222", 1.5) + (B ? `<circle class="f" cx="${X(x)}" cy="${y}" r="17" fill="${C[3]}"/>` : PG([[x - 22, y + 4], [x - 9, y - 18], [x + 9, y - 18], [x + 22, y + 4]], C[4])) + `<circle class="g" cx="${X(x)}" cy="${y + 30}" r="120" fill="url(#${id}g)"/>`;
  const plant = x => R(x, 224, 38, 44, mats.includes("terrecuite") ? "#C47B4E" : C[3]) + [[-14, -18, -30], [6, -26, 10], [20, -14, 35], [-2, -40, -5]].map(([dx, dy, r]) => `<ellipse class="f" cx="${X(x + 19 + dx)}" cy="${224 + dy}" rx="9" ry="22" fill="#5E7D4E" transform="rotate(${B ? -r : r} ${X(x + 19 + dx)} ${224 + dy})"/>`).join("");
  const art = (x, y, w, h) => R(x, y, w, h, "#FBF8F2", `stroke="${C[4]}" stroke-width="4"`) + `<circle class="f" cx="${X(x + w * .38)}" cy="${y + h * .5}" r="${h * .26}" fill="${C[2]}"/>` + R(x + w * .55, y + h * .25, w * .28, h * .5, C[3]);
  const cat = o.cat;
  if (cat === "cafe") {
    s += R(250, 84, 96, 64, "#2B2B2B") + L(262, 100, 330, 100, "#eee", 1.5) + L(262, 114, 318, 114, "#eee", 1.5) + L(262, 128, 324, 128, "#eee", 1.5);
    s += R(392, 92, 220, 6, C[4]) + R(392, 132, 220, 6, C[4]) + [0, 1, 2, 3, 4, 5].map(i => R(404 + i * 34, 74, 18, 18, i % 2 ? C[2] : "#fff") + R(408 + i * 34, 114, 14, 18, i % 2 ? "#fff" : C[3])).join("");
    s += R(384, 186, 236, 84, mats.includes("zellige") ? "#3E7FA0" : mats.includes("brique") ? "#A0522D" : C[3]) + R(376, 176, 252, 12, mats.includes("marbre") ? "#EFEBE6" : woodC) + R(540, 152, 52, 24, "#3a3a3a") + (o.keepMachine ? T(566, 146, "conservé") : "");
    [110, 200, 300].forEach((x, i) => { s += pend(x, 64 + (i % 2) * 14); s += R(x - 34, 276, 18, 30, C[4]) + R(x + 16, 276, 18, 30, C[4]) + E(x, 288, 36, 8, woodC) + L(x, 288, x, 336, "#2b2b2b", 3) + E(x, 338, 16, 4, "#2b2b2b"); });
    s += plant(590);
  } else if (cat === "boutique") {
    [100, 150, 200].forEach((y, r) => { s += R(330, y, 280, 7, C[4]); for (let i = 0; i < 8; i++) s += R(340 + i * 33, y - 24 - (i % 3) * 4, 22, 24 + (i % 3) * 4, [C[1], C[2], C[3], "#fff"][(i + r) % 4]); });
    s += `<rect class="f" x="${X(244, 64)}" y="74" width="64" height="168" rx="32" fill="#DCE6EC" stroke="${C[4]}" stroke-width="4"/>`;
    s += R(120, 284, 210, 16, woodC) + R(130, 300, 10, 48, C[4]) + R(310, 300, 10, 48, C[4]) + R(150, 270, 40, 14, C[2]) + R(200, 266, 50, 18, C[1]) + R(262, 272, 36, 12, C[3]);
    s += R(520, 236, 96, 34, C[3]) + pend(220) + pend(470);
  } else if (cat === "bureau") {
    s += [0, 1, 2].map(i => `<polygon class="f" points="${[[0, 14], [14, 0], [36, 0], [50, 14], [36, 28], [14, 28]].map(([a, b]) => X(260 + i * 56 + a) + "," + (90 + (i % 2) * 18 + b)).join(" ")}" fill="${[C[2], C[1], C[3]][i]}"/>`).join("");
    [270, 450].forEach(x => { s += R(x - 70, 250, 150, 10, woodC) + R(x - 64, 260, 8, 76, C[4]) + R(x + 66, 260, 8, 76, C[4]) + R(x - 30, 206, 62, 40, "#222") + R(x - 4, 244, 8, 8, "#222") + R(x - 22, 288, 44, 10, C[2]) + R(x - 20, 262, 40, 28, C[2]) + L(x, 298, x, 336, "#222", 3); });
    s += R(566, 160, 64, 108, C[3]) + L(598, 160, 598, 268, "rgba(0,0,0,.2)", 2) + pend(360) + plant(232);
  } else if (cat === "evenement") {
    s += `<path class="f" d="M0 34 Q 160 84 320 34 Q 480 84 640 34" fill="none" stroke="#3a3a3a" stroke-width="1.5"/>` + [40, 100, 160, 220, 280, 360, 420, 480, 540, 600].map((x, i) => `<circle class="f" cx="${x}" cy="${34 + Math.sin((x % 320) / 320 * Math.PI) * 25}" r="5" fill="#FFD27A"/><circle class="g" cx="${x}" cy="${34 + Math.sin((x % 320) / 320 * Math.PI) * 25}" r="26" fill="url(#${id}g)"/>`).join("");
    if (/mariage|fian/i.test(o.piece || "")) s += `<path class="f" d="M230 262V150a90 90 0 0 1 180 0V262" fill="none" stroke="${C[2]}" stroke-width="16" stroke-dasharray="2 10" stroke-linecap="round"/>`;
    for (let i = 0; i < 7; i++) s += R(150 + i * 54, 236, 26, 40, C[3]);
    s += R(130, 270, 380, 14, "#FBF8F2") + R(130, 284, 380, 46, "#F4EEE4") + [190, 270, 350, 430].map(x => `<circle class="f" cx="${x}" cy="262" r="11" fill="${C[2]}"/><circle class="f" cx="${x + 9}" cy="266" r="7" fill="${C[1]}"/>`).join("");
  } else {
    // salon / chambre / autre
    if (chambre) {
      s += art(360, 70, 120, 74) + R(330, 150, 200, 78, C[2], 'rx="12"') + R(316, 220, 228, 46, "#FFFFFF", 'rx="6"') + R(316, 232, 228, 56, C[1], 'rx="6"') + R(340, 206, 64, 22, "#fff", 'rx="8"') + R(456, 206, 64, 22, "#fff", 'rx="8"');
      s += R(270, 228, 40, 40, woodC) + R(552, 228, 40, 40, woodC) + `<circle class="f" cx="${X(290)}" cy="214" r="12" fill="${C[3]}"/><circle class="g" cx="${X(290)}" cy="214" r="60" fill="url(#${id}g)"/>`;
    } else {
      const sofa = keepSofa ? "#8D8F91" : C[2] === C[0] ? C[3] : C[2];
      if (o.cat === "autre") {
        s += art(350, 84, 130, 84) + R(310, 214, 80, 54, C[2], 'rx="10"') + R(470, 214, 80, 54, C[2], 'rx="10"') + E(430, 290, 44, 10, woodC);
      } else {
        s += art(360, 84, 128, 80);
        s += R(306, 180, 236, 44, sofa, 'rx="12"') + R(300, 214, 248, 52, sofa, 'rx="10"') + R(290, 200, 28, 70, sofa, 'rx="8"') + R(530, 200, 28, 70, sofa, 'rx="8"') + R(330, 196, 46, 30, C[3], 'rx="6"') + R(468, 196, 46, 30, C[1], 'rx="6"') + R(304, 266, 8, 12, "#2b2b2b") + R(536, 266, 8, 12, "#2b2b2b");
        if (keepSofa) s += T(424, 252, "canapé conservé");
        s += R(356, 300, 136, 12, mats.includes("marbre") ? "#EFEBE6" : woodC, 'rx="3"') + R(366, 312, 8, 30, C[4]) + R(474, 312, 8, 30, C[4]);
      }
      if (o.small) s += R(236, 110, 46, 6, C[4]) + R(236, 160, 46, 6, C[4]) + R(240, 92, 10, 18, C[2]) + R(254, 96, 8, 14, C[3]) + R(242, 142, 14, 18, C[1]);
    }
    s += L(262, 160, 262, 266, "#2b2b2b", 2.5) + PG([[244, 160], [252, 136], [272, 136], [280, 160]], C[1]) + `<circle class="g" cx="${X(262)}" cy="170" r="70" fill="url(#${id}g)"/>`;
    s += pend(424, 60) + plant(586);
  }
  if (plan) {
    const w = o.area ? Math.sqrt(o.area) * 1.25 : 5;
    s += `<g class="dim"><line x1="20" y1="386" x2="620" y2="386" stroke="#FFD9A0"/><line x1="20" y1="380" x2="20" y2="392" stroke="#FFD9A0"/><line x1="620" y1="380" x2="620" y2="392" stroke="#FFD9A0"/><text x="320" y="380" text-anchor="middle" fill="#FFD9A0" font-size="12" font-family="JetBrains Mono,monospace">${w.toFixed(2).replace(".", ",")} m</text><line x1="10" y1="18" x2="10" y2="270" stroke="#FFD9A0"/><text x="16" y="150" fill="#FFD9A0" font-size="12" font-family="JetBrains Mono,monospace">2,70 m</text></g>`;
  }
  return s + "</svg>";
}

/* ------------------------------------------------------------------ simulations */
async function approve() {
  $("#modifyBox").hidden = true;
  agent("orch", `Moodboard v${M.v} approuvé par l'utilisateur. Étape suivante : visualisation.`);
  setStep(4);
  $("#sims").innerHTML = '<div class="sim"><div style="aspect-ratio:16/10;display:grid;place-items:center;background:var(--stone);color:var(--muted)">Génération de la version A…</div></div><div class="sim"><div style="aspect-ratio:16/10;display:grid;place-items:center;background:var(--stone);color:var(--muted)">Génération de la version B…</div></div>';
  agent("vis", "Je génère deux simulations à partir du moodboard validé, des dimensions et des éléments conservés…");
  await sleep(1300);
  const base = { cat: P.cat, piece: P.piece, pal: M.pal, mats: M.mats, keep: P.keep, warm: M.warm, area: P.area, small: CH.flags.small, keepMachine: (P.keep || []).some(k => /machine/i.test(k)) };
  $("#sims").innerHTML = ["A", "B"].map(v => `<button class="sim" data-v="${v}">${roomSVG({ ...base, variant: v })}<div class="cap"><b>Version ${v}</b><span>${v === "A" ? "Fidèle au moodboard approuvé" : "Variation : niche en arche, disposition inversée"}</span></div></button>`).join("") +
    '<div style="grid-column:1/-1;display:flex;justify-content:flex-end"><button class="btn btn-ink" id="toDossier" disabled>Préparer le dossier de réalisation →</button></div>';
  $$(".sim").forEach(b => b.onclick = () => { $$(".sim").forEach(x => x.classList.toggle("pick", x === b)); P.sim = b.dataset.v; $("#toDossier").disabled = false; agent("vis", `Version ${P.sim} choisie. Prête pour l'extraction des produits.`); });
  $("#toDossier").onclick = buildDossier;
  agent("vis", "Deux simulations prêtes. Elles sont conceptuelles : pas de plan technique.");
}

/* ------------------------------------------------------------------ dossier */
function catalog() {
  const c = P.cat, a = P.area || DEF_AREA[c], col0 = M.pal[0][1].toLowerCase(), col2 = M.pal[2][1].toLowerCase();
  const wall = Math.max(20, 4 * Math.sqrt(a) * 2.7), pots = Math.max(1, Math.ceil(wall * 2 / 10 / 10));
  const matN = k => MATS[k][0].toLowerCase();
  const woodM = M.mats.find(m => /bois|rotin|marbre|metal/.test(m)) || "boisclair";
  const L = [];
  const add = (fam, name, detail, qty, lo, hi, shop, job, color) => L.push({ fam, name, detail, qty, lo, hi, shop, job, color });
  add("Peinture", "Peinture murale mate", `Teinte ${col0}, 2 couches (~${Math.round(wall)} m² de murs)`, pots, 130, 230, "peinture", "Peintre", M.pal[0][0]);
  add("Peinture", "Peinture d'accent", `Teinte ${col2}${P.sim === "B" ? ", niche en arche" : ", un pan de mur"}`, 1, 55, 110, "peinture", "Peintre", M.pal[2][0]);
  if (c === "cafe") {
    const cap = P.capacity || 35;
    add("Luminaires", "Suspensions au-dessus des tables", `Style ${P.style.toLowerCase()}, ${M.light.split(",")[0]}`, Math.ceil(cap / 8), 120, 320, "luminaire", "Électricien");
    add("Mobilier", "Tables bistrot", `Plateau ${matN(woodM)}`, Math.ceil(cap / 2.5), 180, 420, "mobilier", null);
    add("Mobilier", "Chaises", `Assorties, empilables`, cap, 70, 180, "mobilier", null);
    add("Sur mesure", "Banquette murale", "Assise + rangement dessous", 1, 1400, 3200, "bois", "Menuisier");
    if (!(P.keep || []).some(k => /comptoir/i.test(k))) add("Revêtements", "Habillage du comptoir", M.mats.includes("zellige") ? "Zellige" : matN(M.mats[0]), 1, 900, 2600, "revetement", "Carreleur");
    add("Électricité", "Prises comptoir + éclairage LED", "Mise aux normes et rubans LED", 1, 400, 900, "electricite", "Électricien");
    add("Plomberie", "Évier et arrivée d'eau comptoir", "Pour la machine et la plonge", 1, 350, 800, "sanitaire", "Plombier");
    add("Déco", "Enseigne et ardoise menu", "Identité du café", 1, 250, 700, "deco", null);
    if ((P.keep || []).some(k => /machine/i.test(k))) add("Équipement", "Machine à café", "Équipement existant", 1, 0, 0, null, null);
  } else if (c === "boutique") {
    add("Sur mesure", "Étagères murales modulables", `Finition ${matN(woodM)}`, 4, 220, 520, "bois", "Menuisier");
    add("Mobilier", "Table de présentation centrale", "Mise en avant des nouveautés", 1, 450, 1100, "mobilier", null);
    add("Mobilier", "Portant et miroir en arche", "Essayage", 2, 180, 450, "mobilier", null);
    add("Luminaires", "Rail de spots orientables", "Mise en valeur des produits", 2, 220, 480, "luminaire", "Électricien");
    add("Déco", "Enseigne vitrine", "Lettrage + éclairage", 1, 400, 1200, "deco", null);
  } else if (c === "bureau") {
    const n = P.stations || 6;
    add("Mobilier", "Bureaux", `Plateau ${matN(woodM)}`, n, 280, 650, "mobilier", null);
    add("Mobilier", "Chaises ergonomiques", "Réglables", n, 220, 520, "mobilier", null);
    add("Déco", "Panneaux acoustiques", "Couleurs de la palette", 6, 60, 140, "deco", null);
    add("Sur mesure", "Rangements / archives", "Armoire basse", 2, 450, 1100, "bois", "Menuisier");
    add("Luminaires", "Éclairage de bureau", "500 lux sur les postes", Math.ceil(n / 2), 90, 240, "luminaire", "Électricien");
    add("Électricité", "Prises et réseau aux postes", "Goulottes, RJ45", n, 60, 130, "electricite", "Électricien");
  } else if (c === "evenement") {
    const g = P.guests || 120, fournit = (P.keep || []).some(k => /tables/i.test(k));
    if (!fournit) { add("Location", "Tables (location)", "Tables rondes de 8", Math.ceil(g / 8), 25, 45, "location", null); add("Location", "Chaises (location)", "Assorties au style", g, 4, 9, "location", null); }
    add("Textiles", "Nappes et chemins de table", `Teinte ${col0}`, Math.ceil(g / 8), 15, 35, "textile", null);
    add("Fleurs", "Centres de table floraux", `Touches ${col2}`, Math.ceil(g / 8), 45, 110, "fleurs", "Fleuriste");
    add("Luminaires", "Guirlandes lumineuses", "Ampoules guinguette 2700K", 6, 60, 140, "luminaire", "Électricien");
    if (/mariage|fian/i.test(P.piece || "")) add("Décor", "Arche florale", "Entrée des mariés", 1, 600, 1800, "fleurs", "Fleuriste");
    add("Service", "Décoratrice / scénographe", "Installation le jour J", 1, 400, 1500, null, "Décorateur événementiel");
  } else {
    const chambre = /chambre/i.test(P.piece || "");
    add("Luminaires", "Suspension principale", `${P.style}, ${M.light.split(",")[0]}`, 1, 160, 420, "luminaire", "Électricien");
    add("Luminaires", "Lampadaire / applique", "Lumière d'ambiance", 2, 90, 230, "luminaire", "Électricien");
    add("Électricité", "Variateur + 3 spots LED", "Ambiance réglable", 1, 120, 260, "electricite", "Électricien");
    add("Textiles", "Rideaux", matN(M.mats.includes("lin") ? "lin" : M.mats.includes("laine") ? "laine" : "lin") + ", toute hauteur", 2, 90, 200, "textile", null, M.pal[1][0]);
    add("Textiles", "Tapis", `${matN(M.mats.includes("jute") ? "jute" : M.mats.includes("laine") ? "laine" : "lin")}, 160 × 230 cm`, 1, 260, 720, "textile", null, M.pal[1][0]);
    add("Textiles", "Coussins et plaid", "Palette du moodboard", 4, 25, 70, "textile", null, M.pal[3][0]);
    if (chambre) { add("Mobilier", "Tête de lit", `Teinte ${col2}`, 1, 350, 900, "mobilier", "Menuisier"); add("Mobilier", "Chevets", matN(woodM), 2, 150, 380, "mobilier", null); }
    else { add("Mobilier", "Table basse", matN(woodM), 1, 300, 950, "mobilier", null); add("Mobilier", "Canapé 3 places", `Teinte ${col2}`, 1, 1900, 4600, "mobilier", null, M.pal[2][0]); }
    if (CH.flags.small) add("Sur mesure", "Étagères murales", "Rangement vertical (petit espace)", 2, 160, 380, "bois", "Menuisier");
    add("Déco", "Œuvre murale encadrée", "Reprend l'accent de couleur", 1, 90, 260, "deco", null);
    add("Plantes", "Plante + pot", M.mats.includes("terrecuite") ? "Pot en terre cuite" : "Pot céramique", 2, 45, 130, "deco", null);
  }
  // kept items
  const KEEPMAP = [[/canap/i, /^Canapé/], [/machine/i, /^Machine/], [/bureaux/i, /^Bureaux$/], [/présentoir|presentoir/i, /^Étagères murales/]];
  (P.keep || []).forEach(k => KEEPMAP.forEach(([a, b]) => { if (a.test(k)) L.forEach(x => { if (b.test(x.name)) { x.kept = true; x.detail = "Existant, conservé et intégré"; } }); }));
  const r = rng(P.cat + P.city + P.style);
  L.forEach((x, i) => { if (x.kept) { x.st = "k"; return; } const v = r(); x.st = v < .25 ? "v" : v < .7 ? "e" : v < .88 ? "p" : "x"; if (x.st === "v") x.price = Math.round((x.lo + (x.hi - x.lo) * (.3 + r() * .4)) / 5) * 5; });
  return L;
}
const ST = { v: "Prix vérifié", e: "Estimation", p: "Publié, non reconfirmé", x: "Dispo. non confirmée", k: "Conservé" };
const unit = x => x.kept ? 0 : x.price ?? (x.lo + x.hi) / 2;
const total = () => D.items.reduce((s, x) => s + unit(x) * x.qty, 0);

async function buildDossier() {
  setStep(5);
  agent("shop", `J'analyse la simulation ${P.sim} et liste les produits et matériaux nécessaires…`);
  $("#tp-prod").innerHTML = '<p class="empty">Extraction des produits…</p>';
  $("#budget").innerHTML = "";
  $("#dosTitle").textContent = `${P.piece || SPACES[P.cat].name} · ${P.style} · ${P.city}`;
  await sleep(900);
  D = { items: catalog(), stores: [], pros: [] };
  agent("shop", `Recherche RAG dans les catalogues fournisseurs autour de ${P.city}…`);
  await sleep(600);
  D.stores = buildStores(); D.pros = buildPros();
  agent("ver", "Je contrôle les sources, les dates, les prix et les disponibilités…");
  await sleep(700);
  renderProducts(); setupBuy(); renderPros(); renderSummary();
  showTab("prod");
  const est = D.items.filter(x => x.st === "e" || x.st === "p").length;
  agent("ver", `${D.items.length} lignes contrôlées : ${est} estimations signalées comme telles, aucune information inventée affichée comme vérifiée.`);
}

function renderBudget() {
  const t = total(), b = P.budget || 0, over = b && t > b;
  $("#budget").className = "budget" + (over ? " over" : "");
  $("#budget").innerHTML = `<div class="bl"><span class="mono">Total estimé</span><b>${dt(t)}</b></div><div class="bar"><i style="width:${b ? Math.min(100, t / b * 100) : 0}%"></i></div><div class="bl"><span>Budget : ${b ? dt(b) : "—"}</span><span>${over ? "dépassement " + dt(t - b) : b ? "reste " + dt(b - t) : ""}</span></div>`;
  return over;
}
function renderProducts() {
  const over = renderBudget();
  const exp = over ? [...D.items].filter(x => !x.kept && !x.alt).sort((a, b) => unit(b) * b.qty - unit(a) * a.qty).slice(0, 3) : [];
  const rows = D.items.map((x, i) => `<tr class="${x.kept ? "kept" : ""}"><td>${x.color ? `<span class="sw" style="background:${x.color}"></span>` : ""}<b>${esc(x.name)}</b><br><span class="small">${esc(x.fam)}</span></td><td>${esc(cap(x.detail))}</td><td>${x.qty}</td><td>${x.kept ? "—" : x.price != null ? dt(x.price) : `${dt(x.lo)} – ${dt(x.hi)}`}</td><td><span class="st ${x.st}">${ST[x.st]}</span>${exp.includes(x) ? `<br><button class="alt" data-i="${i}">Alternative moins chère</button>` : ""}</td></tr>`).join("");
  const nE = D.items.filter(x => x.st === "e").length, nX = D.items.filter(x => x.st === "x").length, nP = D.items.filter(x => x.st === "p").length;
  $("#tp-prod").innerHTML = `<table class="prod"><thead><tr><th>Élément</th><th>Détail</th><th>Qté</th><th>Prix unitaire</th><th>Statut</th></tr></thead><tbody>${rows}</tbody></table>
  <div class="ver-box"><b>Agent Vérification</b><ul>
    <li>${nE} prix sont des <b>estimations</b> : jamais présentés comme prix officiels.</li>
    ${nP ? `<li>${nP} prix publiés mais <b>non reconfirmés</b> récemment : à vérifier avant achat.</li>` : ""}
    ${nX ? `<li>${nX} disponibilité(s) <b>non confirmée(s)</b> : aucun stock garanti sans confirmation du magasin.</li>` : ""}
    ${(P.keep || []).length ? `<li>Élément conservé (${esc(P.keep.join(", "))}) : retiré des achats.</li>` : ""}
    ${over ? `<li style="color:var(--bad)">Le total dépasse le budget : 3 alternatives proposées sur les postes les plus chers.</li>` : ""}
  </ul></div>`;
  $$("#tp-prod .alt").forEach(b => b.onclick = () => { const x = D.items[+b.dataset.i]; x.alt = true; x.lo = Math.round(x.lo * .55); x.hi = Math.round(x.hi * .55); if (x.price) x.price = Math.round(x.price * .55); x.name += " · alternative"; x.detail += " (entrée de gamme)"; agent("shop", `Alternative trouvée pour « ${x.name.replace(" · alternative", "")} » : environ −45 %.`); renderProducts(); renderSummary(); });
}

const STORE_NAMES = { peinture: ["Comptoir des Couleurs", "Atelier Peinture & Déco"], luminaire: ["Point Lumière", "Maison de l'Éclairage"], textile: ["Maison du Lin", "Tissus & Rideaux"], mobilier: ["L'Espace Mobilier", "Meubles & Formes"], bois: ["Bois & Panneaux", "Scierie Moderne"], revetement: ["Carrelage Center", "Céramiques du Sahel"], electricite: ["Électro Matériel", "Câbles & Co"], sanitaire: ["Sanitaire Pro", "Robinetterie Plus"], deco: ["Déco Concept", "La Boîte à Déco"], location: ["Location Réception", "Événement Location"], fleurs: ["Atelier Floral", "Fleurs du Jardin"] };
const SHOP_LABEL = { peinture: "Peinture", luminaire: "Luminaires", textile: "Textiles", mobilier: "Mobilier", bois: "Bois & menuiserie", revetement: "Revêtements", electricite: "Électricité", sanitaire: "Sanitaire", deco: "Décoration", location: "Location", fleurs: "Fleurs" };
function buildStores() {
  const r = rng("s" + P.city + P.cat), cats = [...new Set(D.items.filter(x => x.shop && !x.kept).map(x => x.shop))], near = NEAR[P.city] || [];
  const out = []; let n = 0;
  cats.forEach(c => {
    const towns = [P.city, P.city, near[0]].filter(Boolean);
    towns.forEach((town, j) => {
      const v = r(), st = v < .45 ? "v" : v < .8 ? "p" : "x";
      const dist = town === P.city ? 1.5 + r() * 11 : 14 + r() * 24;
      out.push({ id: ++n, name: `Démo · ${STORE_NAMES[c][j % 2]}${j === 2 ? " " + town : ""}`, cat: c, town, dist: +dist.toFixed(1), st, ang: r() * Math.PI * 2, items: D.items.filter(x => x.shop === c && !x.kept).map(x => x.name) });
    });
  });
  return out.sort((a, b) => a.dist - b.dist);
}
function setupBuy() {
  const near = NEAR[P.city] || [];
  $("#fGov").innerHTML = `<option value="*">${P.city} + zones proches</option>` + [P.city, ...near].map(g => `<option>${g}</option>`).join("");
  $("#fCat").innerHTML = '<option value="">Toutes</option>' + [...new Set(D.stores.map(s => s.cat))].map(c => `<option value="${c}">${SHOP_LABEL[c]}</option>`).join("");
  ["fGov", "fCat", "fDist"].forEach(id => $("#" + id).oninput = renderBuy);
  renderBuy();
}
const SRC = { v: d => `Source : site officiel (démo) · vérifié le ${d}`, p: () => "Source : annuaire professionnel (démo) · publié en 2025, non reconfirmé", x: () => "Information indisponible : téléphone et horaires non confirmés" };
function renderBuy() {
  const g = $("#fGov").value, c = $("#fCat").value, dmax = +$("#fDist").value;
  $("#fDistV").textContent = dmax + " km";
  const list = D.stores.filter(s => (g === "*" || s.town === g) && (!c || s.cat === c) && s.dist <= dmax);
  $("#buyList").innerHTML = list.length ? list.map(s => `<article class="card" data-id="${s.id}"><h4>${esc(s.name)} <span class="st ${s.st}">${ST[s.st] === "Prix vérifié" ? "Vérifié récemment" : ST[s.st]}</span></h4>
    <p><b>${SHOP_LABEL[s.cat]}</b> · pour : ${esc(s.items.join(", "))}</p>
    <p>${s.st === "x" ? "Adresse : à confirmer" : `Adresse publique (fictive) · ${s.town}`} · <span class="mono" style="text-transform:none">${s.dist.toString().replace(".", ",")} km</span></p>
    <div class="row"><span class="src">${SRC[s.st]("0" + (2 + s.id % 6) + "/12/2026")}</span></div>
    <div class="row"><span class="st k">Exemple fictif · non partenaire</span></div></article>`).join("") : `<p class="empty">Aucun point de vente dans ce rayon. Élargissez la distance : FORMORA n'affiche jamais de magasin inventé pour remplir la liste.</p>`;
  drawMap(list, dmax);
  $$("#buyList .card").forEach(card => card.onmouseenter = () => { $$("#map .pin").forEach(p => p.classList.toggle("hl", p.dataset.id === card.dataset.id)); });
}
function drawMap(list, dmax) {
  const r = rng("m" + P.city), coast = COAST.includes(P.city), k = 165 / dmax;
  let s = `<svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="400" fill="#F1EDE5"/>`;
  for (let i = 0; i < 9; i++) { const y = 20 + r() * 360, x = 20 + r() * 360; s += `<path d="M0 ${y} Q 200 ${y + (r() - .5) * 80} 400 ${y + (r() - .5) * 60}" stroke="#E0D8CB" stroke-width="${2 + r() * 5}" fill="none"/><path d="M${x} 0 Q ${x + (r() - .5) * 80} 200 ${x + (r() - .5) * 60} 400" stroke="#E0D8CB" stroke-width="${2 + r() * 4}" fill="none"/>`; }
  if (coast) s += `<path d="M300 0 Q 270 120 310 200 T 290 400 H400 V0Z" fill="#CFE0EA"/><text x="350" y="40" font-size="10" fill="#6B8CA3" font-family="JetBrains Mono,monospace">MER</text>`;
  s += `<circle cx="200" cy="200" r="${dmax * k}" fill="rgba(36,70,214,.07)" stroke="#2446D6" stroke-dasharray="4 4"/>`;
  list.forEach(st => { const d = st.dist * k, x = 200 + Math.cos(st.ang) * d, y = 200 + Math.sin(st.ang) * d * .9; const col = { v: "#2F7D5B", p: "#B7791F", x: "#B23A3A" }[st.st]; s += `<g class="pin" data-id="${st.id}"><circle cx="${x}" cy="${y}" r="9" fill="${col}" stroke="#fff" stroke-width="2"/><text x="${x}" y="${y + 3.5}" font-size="9" fill="#fff" text-anchor="middle" font-family="JetBrains Mono,monospace">${st.id}</text></g>`; });
  s += `<path d="M200 186l4 9 10 1-7 7 2 10-9-5-9 5 2-10-7-7 10-1z" fill="#A8824A" stroke="#1C1A17"/><rect x="128" y="372" width="144" height="20" fill="#1C1A17"/><text x="200" y="386" font-size="11" text-anchor="middle" fill="#fff" font-family="JetBrains Mono,monospace">★ Votre projet · ${esc(P.city)}</text>`;
  s += `<text x="10" y="16" font-size="9" fill="#857D72" font-family="JetBrains Mono,monospace">Carte schématique (démo) · rayon ${dmax} km</text></svg>`;
  $("#map").innerHTML = s;
  $$("#map .pin").forEach(p => p.onclick = () => { const c = $(`#buyList .card[data-id="${p.dataset.id}"]`); $$("#buyList .card").forEach(x => x.classList.toggle("hl", x === c)); c && c.scrollIntoView({ block: "nearest", behavior: "smooth" }); });
}

const SERVICES = { Peintre: "Préparation des murs, peinture, enduits décoratifs", "Électricien": "Points lumineux, variateurs, prises, mise aux normes", Menuisier: "Mobilier sur mesure, étagères, banquettes", Carreleur: "Pose de carrelage, faïence, zellige", Plombier: "Arrivées d'eau, évier, raccordements", Fleuriste: "Compositions florales, arches", "Décorateur événementiel": "Scénographie, installation le jour J", "Architecte d'intérieur": "Plans, suivi de chantier, conformité (ERP)" };
function buildPros() {
  const jobs = [...new Set(D.items.filter(x => x.job && !x.kept).map(x => x.job))];
  if (["cafe", "boutique", "bureau"].includes(P.cat)) jobs.push("Architecte d'intérieur");
  const r = rng("p" + P.city), near = NEAR[P.city] || [];
  const out = [];
  jobs.forEach(j => ["A", "B"].forEach(l => { const mobile = r() < .6; out.push({ id: j + l, job: j, label: `${j} · profil exemple ${l}`, mobile, st: r() < .55 ? "v" : "p", zone: [P.city, ...near].slice(0, 1 + Math.floor(r() * 3)).join(", ") }); }));
  return out;
}
function renderPros() {
  agent("pro", `${new Set(D.pros.map(p => p.job)).size} métiers identifiés pour réaliser la simulation ${P.sim}.`);
  $("#proList").innerHTML = D.pros.map(p => `<article class="card"><h4>${esc(p.label)} <span class="st ${p.st}">${p.st === "v" ? "Vérifié récemment" : "Non reconfirmé"}</span></h4>
    <p>${SERVICES[p.job] || ""}</p>
    <p>${p.mobile ? `<b>Artisan mobile</b> · zone d'intervention : ${esc(p.zone)} <span class="small">(pas d'adresse privée affichée)</span>` : `<b>Entreprise</b> · adresse professionnelle publique (fictive), ${esc(P.city)}`}</p>
    <p>Tél. professionnel : +216 •• ••• ••• <span class="small">(masqué dans la démo)</span></p>
    <p class="small">Avis : aucun avis vérifié disponible, donc aucun affiché.</p>
    <div class="row"><button class="btn sm ${P.quotes.has(p.id) ? "btn-ink" : "btn-line"}" data-q="${p.id}">${P.quotes.has(p.id) ? "Demande envoyée ✓ (simulation)" : "Demander un devis"}</button><span class="st k">Exemple fictif</span></div></article>`).join("");
  $$("#proList [data-q]").forEach(b => b.onclick = () => { const id = b.dataset.q; P.quotes.has(id) ? P.quotes.delete(id) : P.quotes.add(id); renderPros(); renderSummary(); });
}
function renderSummary() {
  const sel = D.items.filter(x => !x.kept), t = total();
  const bestStores = [...new Set(D.stores.map(s => s.cat))].map(c => D.stores.filter(s => s.cat === c).sort((a, b) => (a.st === "v" ? 0 : 1) - (b.st === "v" ? 0 : 1) || a.dist - b.dist)[0]);
  const q = D.pros.filter(p => P.quotes.has(p.id));
  $("#summary").innerHTML = `<div class="sum">
    <section><h4>Brief</h4><ul>${["cat", ...QS[P.cat]].map(k => `<li><b>${labelOf(k)} :</b> ${esc(valOf(k))}</li>`).join("")}</ul></section>
    <section><h4>Moodboard v${M.v} validé</h4><div style="display:flex;height:34px;margin-bottom:8px">${M.pal.map(p => `<i style="flex:1;background:${p[0]}"></i>`).join("")}</div><p class="small" style="margin:0">${esc(moodDirection())}</p></section>
    <section><h4>Simulation choisie : version ${P.sim}</h4>${roomSVG({ cat: P.cat, piece: P.piece, pal: M.pal, mats: M.mats, keep: P.keep, warm: M.warm, area: P.area, small: CH.flags.small, variant: P.sim })}</section>
    <section><h4>Liste d'achats · ${sel.length} lignes · ${dt(t)}</h4><ul>${sel.map(x => `<li>${x.qty} × ${esc(x.name)} <span class="small">(${ST[x.st].toLowerCase()})</span></li>`).join("")}</ul><p class="small">${P.budget ? (t > P.budget ? `Dépasse le budget de ${dt(t - P.budget)}.` : `Dans le budget (reste ${dt(P.budget - t)}).`) : ""}</p></section>
    <section><h4>Où acheter (priorité : vérifié, puis le plus proche)</h4><ul>${bestStores.map(s => `<li><b>${SHOP_LABEL[s.cat]} :</b> ${esc(s.name)}, ${s.town}, ${String(s.dist).replace(".", ",")} km <span class="small">(${s.st === "v" ? "vérifié" : s.st === "p" ? "non reconfirmé" : "à confirmer"})</span></li>`).join("")}</ul><p class="small">Exemples fictifs dans cette démo.</p></section>
    <section><h4>Professionnels</h4>${q.length ? `<ul>${q.map(p => `<li>Devis demandé : ${esc(p.label)}</li>`).join("")}</ul>` : `<p class="small">Aucun devis demandé. Métiers utiles : ${[...new Set(D.pros.map(p => p.job))].join(", ")}.</p>`}
      <h4 style="margin-top:12px">Prochaines étapes</h4><ul><li>Confirmer les mesures sur place</li><li>Demander 2 ou 3 devis par métier</li><li>Vérifier prix et stocks auprès des magasins</li><li>Ordre conseillé : électricité → peinture → mobilier → textiles</li></ul></section>
    <section class="acts"><button class="btn btn-ink" onclick="window.print()">Imprimer / enregistrer en PDF</button><button class="btn btn-line" onclick="restart()">Nouveau projet</button></section>
  </div>`;
}
function showTab(t) {
  $$("#dosTabs button").forEach(b => b.setAttribute("aria-selected", b.dataset.t === t));
  $$(".tabpanel").forEach(p => p.hidden = p.id !== "tp-" + t);
  if (t === "buy") agent("shop", "Magasins classés par distance et statut de vérification. Filtrez par gouvernorat, catégorie et rayon.");
  if (t === "pro") agent("pro", "Artisans mobiles : zone d'intervention seulement. Les adresses privées ne sont jamais publiées.");
  if (t === "sum") agent("orch", "Dossier final assemblé : brief, moodboard, simulation, achats, magasins, métiers.");
}

/* ------------------------------------------------------------------ restart & autoplay */
function restart() {
  RUN++; reset(); renderSpaces(); setStep(0);
  $$("#agents span").forEach(s => s.className = ""); $("#agentLine").textContent = "En attente : choisissez un type d'espace.";
  $("#chips").innerHTML = ""; $("#chatLog").innerHTML = ""; $("#modifyBox").hidden = true;
}
async function waitIdle(tok) { do { await sleep(200); if (tok !== RUN) throw "stop"; } while (CH.busy || $(".msg.typing")); }
async function typeIn(text, tok) {
  const inp = $("#chatInput"); inp.value = "";
  for (const ch of text) { inp.value += ch; await sleep(24); if (tok !== RUN) throw "stop"; }
  await sleep(250); inp.value = ""; await answer(text);
}
async function autoplay() {
  restart(); const tok = RUN;
  $("#app").scrollIntoView({ behavior: "smooth", block: "start" });
  const w = async ms => { await sleep(ms); if (tok !== RUN) throw "stop"; };
  try {
    await w(700); await pickSpace("maison"); await waitIdle(tok); await w(500);
    await typeIn("Je veux aménager mon salon de 18 m² à Sousse, je garde mon canapé gris", tok); await waitIdle(tok); await w(700);
    await answer("Méditerranéen"); await waitIdle(tok); await w(600);
    await answer("Calme"); await waitIdle(tok); await w(600);
    await answer("6 000 DT"); await waitIdle(tok); await w(1200);
    await genMood(); await w(2200);
    $("#modify").click(); await w(900);
    await modify("Plus chaleureux"); await w(2200);
    await approve(); await w(1600);
    $('.sim[data-v="B"]').click(); await w(1100);
    await buildDossier(); await w(2600);
    showTab("buy"); await w(2600);
    showTab("pro"); await w(1200);
    const q = $("#proList [data-q]"); q && q.click(); await w(1600);
    showTab("sum");
  } catch (e) { if (e !== "stop") throw e; }
}

/* ------------------------------------------------------------------ page interactions */
function initReveal() {
  const pal = STYLES["Méditerranéen"].pal, o = { cat: "maison", piece: "Salon", pal, mats: STYLES["Méditerranéen"].mats, keep: [], warm: true, area: 18, variant: "A" };
  $("#revealReal").innerHTML = roomSVG(o); $("#revealPlan").innerHTML = roomSVG({ ...o, mode: "plan" });
  const fig = $("#reveal"), h = $("#revealHandle");
  const set = p => { p = Math.max(3, Math.min(97, p)); fig.style.setProperty("--p", p + "%"); h.setAttribute("aria-valuenow", Math.round(p)); };
  const move = e => { const r = fig.getBoundingClientRect(); set((e.clientX - r.left) / r.width * 100); };
  let drag = false;
  fig.addEventListener("pointerdown", e => { drag = true; fig.setPointerCapture(e.pointerId); move(e); });
  fig.addEventListener("pointermove", e => drag && move(e));
  fig.addEventListener("pointerup", () => drag = false);
  h.addEventListener("keydown", e => { const v = +h.getAttribute("aria-valuenow"); if (e.key === "ArrowLeft") set(v - 5); if (e.key === "ArrowRight") set(v + 5); });
  // gentle intro sweep
  let t0 = null; const anim = ts => { if (drag) return; t0 ??= ts; const k = (ts - t0) / 2200; if (k > 1) return; set(55 + Math.sin(k * Math.PI * 2) * 30); requestAnimationFrame(anim); }; requestAnimationFrame(anim);
}
function initSheets() {
  const sc = $("#sheets"), step = () => sc.querySelector(".sheet").getBoundingClientRect().width + 22;
  $$(".sheets-nav [data-dir]").forEach(b => b.onclick = () => sc.scrollBy({ left: step() * +b.dataset.dir, behavior: "smooth" }));
  sc.addEventListener("scroll", () => { const i = Math.round(sc.scrollLeft / step()) + 1; $("#sheetPos").textContent = String(Math.min(7, i)).padStart(2, "0") + " / 07"; });
}

$("#tidy").onclick = () => { const c = $("#chaos"); c.classList.toggle("tidy"); $("#tidy").textContent = c.classList.contains("tidy") ? "Revoir le chaos" : "Tout ranger dans FORMORA"; };
$("#chatForm").onsubmit = e => { e.preventDefault(); const v = $("#chatInput").value; $("#chatInput").value = ""; answer(v); };
$("#approve").onclick = approve;
$("#modify").onclick = () => { const b = $("#modifyBox"); b.hidden = !b.hidden; $("#modifyBox p").textContent = "Qu'est-ce qui ne vous convient pas ?"; $("#modChips").innerHTML = ["Plus chaleureux", "Plus lumineux", "Autres matériaux", "Changer de style", "Plus économique"].map(t => `<button class="chip" type="button">${t}</button>`).join(""); $$("#modChips .chip").forEach(c => c.onclick = () => modify(c.textContent)); };
$$("#dosTabs button").forEach(b => b.onclick = () => showTab(b.dataset.t));
$("#autoplay").onclick = autoplay;
$("#restart").onclick = restart;
reset(); renderSpaces(); setStep(0); initReveal(); initSheets();
