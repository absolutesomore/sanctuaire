# Le Sanctuaire — Absolute So More

Site officiel : le relais vers les apps web du réseau et la vitrine des 13 entités
(12 visibles + XIII, voilée). Site statique pour GitHub Pages, sans cookie ni traceur.

## Fichiers
- `index.html` : la coquille de la page.
- `assets/js/config.js` : **le seul fichier à modifier à la main.** Il contient les prix, l’envoi des commandes, les liens de paiement, le contact, les liens de la communauté, les URL d’appairage et la date des pages légales.
- `assets/js/data.js` : les 13 entités (textes fr/en, couleurs, fonctions) et les **aperçus animés** de chaque app.
- `assets/js/docs.js` : les pages légales (confidentialité, cookies, conditions d’utilisation, conditions de vente, mentions légales).
- `assets/js/i18n.js` : les traductions, en 20 langues pour les libellés courts. Les textes longs existent en français et en anglais ; les autres langues retombent sur l’anglais et peuvent utiliser Google Traduction.
- `assets/js/app.js` : le moteur (relais, aperçus, recherche, pages, appairage, commandes, Sceau).
- `assets/css/sanctuaire.css` : l’identité « Obsidienne & Or », pensée d’abord pour le mobile.
- `links.json` : **écrit par le bot** à chaque nouvelle adresse. Ne pas le modifier à la main.
- `app/`, `genuis/`, `anubis/`, `jesus/` : anciens raccourcis, qui redirigent vers la bonne app.
- `404.html` : toute adresse inconnue revient à l’accueil.

## Pages (#…)
| Page | Adresse |
|---|---|
| Accueil | `#accueil` |
| Apps | `#apps` |
| Les 13 entités | `#les-13` |
| FAQ | `#faq` |
| Communauté | `#communaute` |
| Page d’une entité | `#bot-<entité>` |
| Aperçu animé d’une app | `#apercu-<entité>` |
| Tarifs | `#tarifs` |
| Créer mon bot | `#creer` |
| À propos | `#a-propos` |
| Statut en direct | `#statut` |
| Pages légales | `#confidentialite` · `#cookies` · `#utilisation` · `#conditions` · `#mentions` |

## Les apps
Une app apparaît « En ligne » quand le bot la publie dans `links.json` (`apps: { jesus: "…", … }`) et que son serveur répond. Sinon elle s’affiche « Hors ligne » (déjà vue en ligne) ou « Bientôt ».

Les nouvelles apps s’affichent toutes seules : il n’y a rien à republier.

## Le Sceau (page cachée)
L’adresse `#sceau` n’est reliée à aucun lien. On y tape un code donné en privé par le bot (`𓆙 sceau` ou `⸸ sceau`).

C’est le bot qui vérifie le code (`POST {adresse}/sceau`). Rien de secret n’est écrit dans le site.

## À relire avant mise en ligne
- **Prix** (`config.js`) : ils sont provisoires.
- **Contact** (`config.js`) : à renseigner pour les pages légales.
- **Pages légales** (`docs.js`) : ce sont des textes types, à relire et adapter. Ils ne constituent pas un avis juridique.
- **Polices** Cinzel et Montserrat : SIL Open Font License (voir `assets/fonts/`).
