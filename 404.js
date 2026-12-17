/* GitHub Pages : toute adresse inconnue revient à l'accueil du Sanctuaire (dossier du dépôt ou racine). */
(function () { var s = location.pathname.split("/").filter(Boolean), base = location.hostname.endsWith("github.io") && s.length ? "/" + s[0] + "/" : "/"; document.getElementById("h").href = base; location.replace(base + "#accueil") })();
