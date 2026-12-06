# sanctuaire

Site officiel d'Absolute So More : relais vers ORDER TRINITY et GENUIS + vitrine du multibot de 8.

- `index.html` : page unique (relais `links.json`, ping `/api/ping`, redirections `#app` / `#genuis`)
  - **Pages de bot** : `#bot-horus`, `#bot-genuis`, `#bot-nemesis`, `#bot-hypnos`, `#bot-thanatos`, `#bot-akhenaton`, `#bot-anubis`, `#bot-lucifer` (une couleur par bot)
  - **Footer** : bande « Rejoindre la communauté » (WhatsApp chaîne + groupe, Telegram, Discord) en « En cours »
- `links.json` : écrit par le bot à chaque nouvelle adresse (ne pas modifier à la main)
- `app/`, `genuis/` : redirections vers la page d'accueil
- `assets/` : visuels, médaillons des 8 bots, polices Cinzel + Montserrat (SIL OFL)

## Brancher l'appairage d'un bot
Dans `index.html`, objet `PAIR` : mets l'URL de base de l'API du bot (`""` = « En cours »).
La page envoie `GET {base}/code?server=server1&number=33612345678` et attend `{ "code": "ABCD-1234" }`.
`"@c"` / `"@g"` = adresse du moment d'ORDER TRINITY / GENUIS (lue dans `links.json`).
Aperçu sans backend : ouvre `index.html?demo#bot-horus` (codes fictifs, clairement indiqués).

## Activer un lien communautaire
Objet `SOCIAL` : colle le lien (`wa-channel`, `wa-group`, `telegram`, `discord`). L'icône devient cliquable et « En cours » disparaît.
