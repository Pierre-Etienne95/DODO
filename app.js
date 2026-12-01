/* Le Dodo du Seigneur — scripts communs
   1. Configuration analytics   2. Catalogue   3. Suivi des événements (data)
   4. Panier   5. En-tête / pied de page   6. Cookies   */

/* ---------- 1. CONFIGURATION ANALYTICS ----------
   Remplacez ces identifiants par les vôtres une fois les comptes créés :
   - GA4 : analytics.google.com > Admin > Flux de données > "G-XXXXXXX"
   - Microsoft Clarity : clarity.microsoft.com > Paramètres > ID du projet
   Tant qu'ils restent vides, les événements sont seulement affichés dans la console. */
const CONFIG = {
  GA4_ID: "",        // ex. "G-AB12CD34EF"
  CLARITY_ID: ""     // ex. "abcd1234ef"
};

/* ---------- 2. CATALOGUE ---------- */
const REMISE_PRECOMMANDE = 0.15;
const PRODUITS = {
  "parure-royale": {
    nom: "Parure Royale", famille: "lit", prix: 199, visuel: "v-prune",
    resume: "Housse de couette + drap-housse + 2 taies, en percale de coton bio.",
    description: "Notre parure signature : une percale de coton bio de 80 fils/cm², tissée et confectionnée dans les Vosges. Un toucher frais et mat, qui s'adoucit lavage après lavage. Monogramme brodé au fil or sur les taies.",
    tailles: ["140×190 · housse 220×240", "160×200 · housse 240×260"],
    matiere: "Percale de coton bio · 80 fils/cm²"
  },
  "housse-couette": {
    nom: "Housse de couette", famille: "lit", prix: 125, visuel: "v-ecru",
    resume: "Percale de coton bio, fermeture par boutons.",
    description: "Une housse de couette en percale de coton bio, fermeture discrète par boutons en corozo. Tissage vosgien, finitions à la main.",
    tailles: ["220×240", "240×260"], matiere: "Percale de coton bio · 80 fils/cm²"
  },
  "drap-housse": {
    nom: "Drap-housse", famille: "lit", prix: 64, visuel: "v-or",
    resume: "Bonnet de 30 cm, élastique tout autour.",
    description: "Un drap-housse qui tient en place : bonnet de 30 cm et élastique sur tout le pourtour. Percale de coton bio certifiée.",
    tailles: ["140×190", "160×200"], matiere: "Percale de coton bio · 80 fils/cm²"
  },
  "taie-oreiller": {
    nom: "Taie d'oreiller", famille: "lit", prix: 27, visuel: "v-gris",
    resume: "Monogramme couronné brodé au fil or.",
    description: "La signature de la maison : notre couronne brodée au fil or champagne sur le coin supérieur.",
    tailles: ["65×65", "50×70"], matiere: "Percale de coton bio · 80 fils/cm²"
  },
  "drap-douche": {
    nom: "Drap de douche", famille: "bain", prix: 35, visuel: "v-sauge",
    resume: "Éponge coton bio haute densité, 550 g/m².",
    description: "Une éponge épaisse et absorbante de 550 g/m², pour prolonger le confort royal jusqu'à la salle de bain.",
    tailles: ["70×140"], matiere: "Éponge coton bio · 550 g/m²"
  },
  "pack-rituel": {
    nom: "Pack bain « Rituel »", famille: "bain", prix: 84, visuel: "v-ecru",
    resume: "2 draps de douche + 2 serviettes invité assortis.",
    description: "Le pack bain complet, assorti à votre parure : deux draps de douche et deux serviettes invité.",
    tailles: ["Pack unique"], matiere: "Éponge coton bio · 550 g/m²"
  }
};
const COLORIS = [
  { nom: "Écru", hex: "#F2ECE0" },
  { nom: "Prune", hex: "#2C163B" },
  { nom: "Champagne", hex: "#C9A24B" }
];

const euros = n => n.toLocaleString("fr-FR", { style: "currency", currency: "EUR" });
const prixPrecommande = p => Math.round(p * (1 - REMISE_PRECOMMANDE) * 100) / 100;

const ICONE = `<svg viewBox="0 0 180 140" aria-hidden="true"><path d="M20 60 Q20 44 36 44 L144 44 Q160 44 160 60 L160 104 Q160 120 144 120 L36 120 Q20 120 20 104 Z" fill="none" stroke="#C9A24B" stroke-width="5"/><path d="M112 40 L118 14 L132 30 L146 10 L150 38 Z" fill="none" stroke="#C9A24B" stroke-width="5" stroke-linejoin="round"/></svg>`;

/* ---------- 3. SUIVI DES ÉVÉNEMENTS ----------
   Chaque action utile envoie un événement : c'est la base de la stratégie data.
   Noms alignés sur les événements e-commerce recommandés par GA4. */
window.dataLayer = window.dataLayer || [];
function suivre(evenement, donnees = {}) {
  const ligne = { event: evenement, ...donnees, horodatage: new Date().toISOString() };
  window.dataLayer.push(ligne);
  if (typeof window.gtag === "function") window.gtag("event", evenement, donnees);
  console.info("[data]", evenement, donnees);
}

function chargerAnalytics() {
  if (CONFIG.GA4_ID) {
    const s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + CONFIG.GA4_ID;
    document.head.appendChild(s);
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", CONFIG.GA4_ID);
  }
  if (CONFIG.CLARITY_ID) {
    (function (c, l, a, r, i, t, y) {
      c[a] = c[a] || function () { (c[a].q = c[a].q || []).push(arguments); };
      t = l.createElement(r); t.async = 1; t.src = "https://www.clarity.ms/tag/" + i;
      y = l.getElementsByTagName(r)[0]; y.parentNode.insertBefore(t, y);
    })(window, document, "clarity", "script", CONFIG.CLARITY_ID);
  }
}

/* ---------- 4. PANIER (stocké dans le navigateur) ---------- */
function lire(cle, defaut) { try { return JSON.parse(localStorage.getItem(cle)) ?? defaut; } catch { return defaut; } }
function ecrire(cle, valeur) { try { localStorage.setItem(cle, JSON.stringify(valeur)); } catch { /* navigation privée */ } }

const Panier = {
  lignes() { return lire("dds_panier", []); },
  sauver(l) { ecrire("dds_panier", l); majCompteur(); },
  ajouter(id, taille, coloris, qte = 1) {
    const l = this.lignes();
    const existante = l.find(x => x.id === id && x.taille === taille && x.coloris === coloris);
    if (existante) existante.qte += qte; else l.push({ id, taille, coloris, qte });
    this.sauver(l);
    const p = PRODUITS[id];
    suivre("add_to_cart", { currency: "EUR", value: prixPrecommande(p.prix) * qte, items: [{ item_id: id, item_name: p.nom, item_variant: `${taille} / ${coloris}`, quantity: qte }] });
  },
  retirer(index) { const l = this.lignes(); l.splice(index, 1); this.sauver(l); },
  nombre() { return this.lignes().reduce((s, x) => s + x.qte, 0); },
  total() { return this.lignes().reduce((s, x) => s + prixPrecommande(PRODUITS[x.id].prix) * x.qte, 0); },
  vider() { this.sauver([]); }
};
function majCompteur() { document.querySelectorAll(".compteur").forEach(c => c.textContent = Panier.nombre()); }

/* ---------- 5. EN-TÊTE ET PIED DE PAGE COMMUNS ---------- */
function enTete() {
  return `
  <div class="bandeau">Précommande ouverte : −15 % sur la première série, livraison au printemps</div>
  <header class="site"><div class="conteneur">
    <a class="marque" href="index.html">${ICONE}<span>Le Dodo du Seigneur</span></a>
    <button class="burger" aria-label="Menu" onclick="document.querySelector('nav.principale').classList.toggle('ouvert')">☰</button>
    <nav class="principale">
      <a href="index.html#collection">Collection</a>
      <a href="index.html#histoire">Notre histoire</a>
      <a href="diagnostic.html">Diagnostic du sommeil</a>
      <a class="panier-lien" href="panier.html">Panier<span class="compteur">0</span></a>
    </nav>
  </div></header>`;
}
function piedDePage() {
  return `
  <footer class="site"><div class="conteneur">
    <div class="colonnes">
      <div><h3>Le Dodo du Seigneur</h3><p>Linge de lit en coton bio, tissé et confectionné dans les Vosges. Le confort royal, sans le protocole.</p></div>
      <div><h3>Boutique</h3><a href="produit.html?id=parure-royale">Parure Royale</a><a href="index.html#collection">Linge de lit</a><a href="index.html#collection">Linge de bain</a></div>
      <div><h3>La maison</h3><a href="index.html#histoire">Notre histoire</a><a href="diagnostic.html">Diagnostic du sommeil</a><a href="#" onclick="ouvrirCookies();return false;">Gérer les cookies</a></div>
    </div>
    <div class="bas">© 2026 Le Dodo du Seigneur · Projet étudiant MDC 2026-2028 · Site de démonstration, aucune vente réelle.</div>
  </div></footer>
  <div class="cookies" id="cookies" role="dialog" aria-label="Cookies">
    <strong>Vos données, votre choix.</strong>
    <p style="margin:.4rem 0 0">Nous mesurons l'audience (Google Analytics, Microsoft Clarity) pour améliorer le site. Rien n'est déposé sans votre accord.</p>
    <div class="actions"><button class="btn btn-or" onclick="choixCookies(true)">Accepter</button><button class="btn btn-contour" onclick="choixCookies(false)">Refuser</button></div>
  </div>`;
}

/* ---------- 6. CONSENTEMENT COOKIES (RGPD) ---------- */
function ouvrirCookies() { document.getElementById("cookies").style.display = "block"; }
function choixCookies(accepte) {
  ecrire("dds_consentement", accepte ? "oui" : "non");
  document.getElementById("cookies").style.display = "none";
  suivre("consentement_cookies", { accepte });
  if (accepte) chargerAnalytics();
}

/* ---------- Carte produit réutilisable ---------- */
function carteProduit(id) {
  const p = PRODUITS[id];
  return `<a class="carte-produit" href="produit.html?id=${id}" onclick="suivre('select_item',{item_id:'${id}'})">
    <div class="visuel ${p.visuel}">${ICONE}</div>
    <div class="infos"><span class="eyebrow" style="margin:0">${p.famille === "lit" ? "Linge de lit" : "Linge de bain"}</span>
    <h3 style="margin:0">${p.nom}</h3><p style="margin:0;color:var(--doux);font-size:.92rem">${p.resume}</p>
    <span class="prix">${euros(prixPrecommande(p.prix))}<span class="barre">${euros(p.prix)}</span></span></div>
  </a>`;
}

/* ---------- Démarrage sur chaque page ---------- */
document.addEventListener("DOMContentLoaded", () => {
  document.body.insertAdjacentHTML("afterbegin", enTete());
  document.body.insertAdjacentHTML("beforeend", piedDePage());
  majCompteur();
  const consentement = lire("dds_consentement", null);
  if (consentement === "oui") chargerAnalytics();
  else if (consentement === null) ouvrirCookies();
  suivre("page_view", { page: location.pathname, source: new URLSearchParams(location.search).get("utm_source") || document.referrer || "direct" });
});
