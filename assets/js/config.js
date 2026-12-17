/* ═══════════════════════════════════════════════════════════════
   LE SANCTUAIRE — RÉGLAGES (le seul fichier à modifier à la main)
   ═══════════════════════════════════════════════════════════════ */
window.ABS_CONFIG = {
  /* Monnaie et prix (PROVISOIRES). usage = par mois ; source = code open source (paiement unique ou 3 / 4 fois).
     nemesis: 0 = usage gratuit. Les entités absentes prennent les prix par défaut. */
  currency: "EUR",
  price: { usage: { nemesis: 0 }, source: {}, defUsage: 5, defSource: 49 },

  /* Commandes et demandes « sur mesure » : URL qui reçoit un POST JSON.
     "" = pas d'envoi automatique : le visiteur obtient un récapitulatif à copier. */
  orderApi: "",

  /* Liens de paiement (Stripe, PayPal…) par "entité:offre" — offre = usage | source1 | source3 | source4.
     Exemple : "horus:usage": "https://buy.stripe.com/…" */
  payLinks: {},
  payMethods: ["Carte bancaire", "PayPal", "Mobile Money", "Crypto"],

  /* Contact affiché dans les pages légales et le pied de page ("" = masqué). */
  contact: { email: "", whatsapp: "" },

  /* Communauté : colle un lien et l'icône devient cliquable. */
  social: { "wa-channel": "", "wa-group": "", "telegram": "", "discord": "" },

  /* Appairage par numéro : URL de base de l'API d'appairage de chaque entité.
     Requête : GET {base}/code?server=server1&number=33612345678 → { "code": "ABCD-1234" }
     ""  = pas encore relié (la page affiche « Bientôt »)
     "@c" = adresse du moment d'ORDER TRINITY · "@g" = adresse du moment de GENUIS (lues dans links.json) */
  pair: { horus: "", nemesis: "", hypnos: "", thanatos: "", akhenaton: "", anubis: "", lucifer: "@c", genuis: "@g", jesus: "", judas: "", midas: "", atlas: "" },
  servers: [["server1", "Serveur 1"], ["server2", "Serveur 2"], ["server3", "Serveur 3"]],

  /* Date affichée en haut des pages légales. */
  legalUpdated: ["17 décembre 2026", "December 17, 2026"]
};
