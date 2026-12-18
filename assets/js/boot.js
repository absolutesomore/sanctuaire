/* Avant l'affichage : JS actif, intro une fois par session (jamais en « animations réduites »). */
(function () {
  var r = document.documentElement;
  r.classList.remove("no-js"); r.classList.add("js");
  try {
    if (!sessionStorage.getItem("abs-intro") && !matchMedia("(prefers-reduced-motion: reduce)").matches && !/^#(sceau|saint|bot-|apercu-|tarifs|creer|statut|confidentialite|cookies|utilisation|conditions|mentions|a-propos|app$|genuis$|anubis$|jesus$)/.test(location.hash)) r.classList.add("intro");
  } catch (e) { }
})();
