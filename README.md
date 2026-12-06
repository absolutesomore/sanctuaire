# sanctuaire

Site officiel d'Absolute So More : relais vers ORDER TRINITY et GENUIS + vitrine du multibot de 8.

- `index.html` : page unique (relais `links.json`, ping `/api/ping`, redirections `#app` / `#genuis`)
- `links.json` : écrit par le bot à chaque nouvelle adresse (ne pas modifier à la main)
- `app/`, `genuis/` : redirections vers la page d'accueil
- `assets/` : visuels, médaillons des 8 bots, polices Cinzel + Montserrat (SIL OFL)

## Pages (routes `#...`)
`#bot-horus` … `#bot-lucifer` (appairage, une couleur par bot) · `#tarifs` · `#creer` · `#a-propos` · `#confidentialite` · `#conditions`

## Offres (modifier dans `index.html`)
- `PRICE` : montants **provisoires** (`nemesis:0` = usage gratuit). Usage = par mois ; code open source = paiement unique ou 3 / 4 fois.
- `ORDER_API` : URL qui reçoit les commandes / demandes sur mesure en `POST` JSON. Vide = récapitulatif à copier.
- `PAY_LINKS` : liens Stripe / PayPal par `"bot:plan"` (plan = `usage`, `source1`, `source3`, `source4`) → bouton « Payer maintenant ».
- `PAY_METHODS`, `CONTACT` (e-mail / WhatsApp affichés dans les pages légales), `CURRENCY`.
- Si l'API d'appairage répond 402/403, la page affiche « Abonnement requis » avec un bouton Commander.

## Appairage
`PAIR[bot]` = URL de base de l'API du bot (`""` = « En cours »). Requête : `GET {base}/code?server=server1&number=33612345678` → `{ "code": "ABCD-1234" }`.
`"@c"` / `"@g"` = adresse du moment d'ORDER TRINITY / GENUIS (lue dans `links.json`). Aperçu sans backend : `index.html?demo#bot-horus`.

## Langues (20)
fr, en, zh, hi, es, ar, bn, pt, ru, ur, id, de, ja, tr, vi, ko, it, sw, ta, te (RTL géré pour ar/ur).
Dictionnaire `S([...])` en haut du script : la clé est le texte français, une ligne = `fr|en|zh|hi|es|ar|bn|pt|ru|ur|id|de|ja|tr|vi|ko|it|sw|ta|te`.
Les textes longs (tarifs, créer, à propos, légal) n'existent qu'en fr/en via `t("fr","en")` ; les autres langues retombent sur l'anglais et le sélecteur propose Google Traduction. `?lang=xx` force une langue.

## Communauté
Objet `SOCIAL` : colle un lien (`wa-channel`, `wa-group`, `telegram`, `discord`) → l'icône devient cliquable et « En cours » disparaît.

## ⚠ Textes légaux
`Confidentialité` et `Conditions de vente` sont des modèles à relire et adapter (pas un avis juridique).
