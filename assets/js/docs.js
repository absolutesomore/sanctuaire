/* ═══════════════════════════════════════════════════════════════
   LE SANCTUAIRE — DOCUMENTS LÉGAUX (français / anglais)
   Textes types à relire et adapter par l'éditeur : ils ne constituent
   pas un avis juridique. Le contact et la date se règlent dans config.js.
   Paragraphe = [fr, en] · liste = ["ul", [[fr, en], …]] · tableau = ["table", [entêtes], [[cellules], …]]
   ═══════════════════════════════════════════════════════════════ */
window.ABS_DOCS = {
  confidentialite: {
    h: ["Politique de confidentialité", "Privacy policy"],
    lead: ["Voici, en clair, ce que le Sanctuaire et les apps du réseau font — et ne font pas — avec tes données.", "Here is, plainly, what the Sanctuary and the network’s apps do — and don’t do — with your data."],
    secs: [
      [["Qui est responsable ?", "Who is responsible?"], [
        ["Le Sanctuaire et les apps du réseau sont édités par Absolute So More, responsable des traitements décrits ici. Les moyens de contact figurent en bas de page.", "The Sanctuary and the network’s apps are published by Absolute So More, controller of the processing described here. Contact details are at the bottom of this page."]]],
      [["Ce que fait le Sanctuaire", "What the Sanctuary does"], [["ul", [
        ["Aucun cookie, aucun outil d’analyse, aucune publicité, aucun traceur tiers.", "No cookies, no analytics, no ads, no third-party trackers."],
        ["Ta langue est gardée dans ton navigateur (stockage local) ; l’intro vue et l’historique de statut le sont pour la session seulement. Rien de tout cela n’est envoyé.", "Your language is kept in your browser (local storage); the intro and the status history are kept for the session only. None of it is sent."],
        ["Pour afficher « En ligne », ton navigateur contacte le serveur des apps : il reçoit ton adresse IP, comme pour toute visite d’un site.", "To show “Online”, your browser contacts the apps’ server: it receives your IP address, as with any website visit."]]]]],
      [["Hébergement et intermédiaires", "Hosting and intermediaries"], [
        ["Le Sanctuaire est hébergé par GitHub Pages (GitHub, Inc.). Les apps sont servies par les serveurs d’Absolute So More et peuvent passer par un service de tunnel sécurisé (Cloudflare, Inc.). Ces prestataires traitent des données techniques (adresse IP, date, page demandée) pour faire fonctionner le service et le protéger, et peuvent les traiter hors de l’Union européenne avec des garanties appropriées.", "The Sanctuary is hosted by GitHub Pages (GitHub, Inc.). The apps are served by Absolute So More’s servers and may go through a secure tunnel service (Cloudflare, Inc.). These providers process technical data (IP address, date, requested page) to run and protect the service, and may process it outside the European Union with appropriate safeguards."]]],
      [["Appairage WhatsApp", "WhatsApp pairing"], [
        ["Quand tu génères un code d’appairage, ton numéro WhatsApp et le serveur choisi sont envoyés au serveur de l’entité pour créer ce code. Aucun mot de passe ne t’est jamais demandé.", "When you generate a pairing code, your WhatsApp number and chosen server are sent to the entity’s server to create that code. You are never asked for a password."],
        ["Le code relie l’entité à ton compte comme « appareil connecté ». Tu peux le déconnecter à tout moment dans WhatsApp → Appareils connectés.", "The code links the entity to your account as a “linked device”. You can disconnect it at any time in WhatsApp → Linked devices."]]],
      [["Dans les apps", "Inside the apps"], [["ul", [
        ["Compte : pseudo, photo et informations de profil que tu choisis d’ajouter ; lien avec ton numéro WhatsApp quand tu te connectes par l’entité.", "Account: nickname, picture and profile details you choose to add; link with your WhatsApp number when you sign in through the entity."],
        ["Activité : progression, messages, publications et contenus que tu envoies, pour que l’app fonctionne et que tes proches les voient.", "Activity: progress, messages, posts and content you send, so the app works and your contacts can see them."],
        ["Sécurité : journaux techniques limités (connexions, erreurs) pour protéger les comptes et lutter contre les abus.", "Security: limited technical logs (sign-ins, errors) to protect accounts and fight abuse."],
        ["Les numéros de téléphone ne sont jamais affichés publiquement ni vendus.", "Phone numbers are never displayed publicly or sold."]]]]],
      [["Commandes et demandes", "Orders and requests"], [
        ["Quand tu commandes ou demandes un bot sur mesure, les informations saisies (nom, contact, offre, moyen de paiement, description) servent uniquement à traiter ta demande. Ne saisis jamais de numéro de carte sur ce site : le paiement passe par un prestataire de paiement.", "When you order or request a custom bot, the information you enter (name, contact, plan, payment method, description) is used only to process your request. Never enter a card number on this site: payment goes through a payment provider."]]],
      [["Codes d’accès", "Access codes"], [
        ["Certains accès se font sur invitation, avec un code. Le code saisi est vérifié par le serveur au moment où tu le tapes ; il n’est ni affiché ni conservé.", "Some access is by invitation, with a code. The code you type is checked by the server at that moment; it is neither displayed nor stored."]]],
      [["Bases légales et durées", "Legal bases and retention"], [["table", [["Traitement", "Processing"], ["Base légale", "Legal basis"], ["Durée", "Retention"]], [
        [["Comptes et apps", "Accounts and apps"], ["Exécution du service demandé", "Performance of the requested service"], ["Tant que le compte existe, puis suppression sous 12 mois d’inactivité au plus", "While the account exists, then deletion within 12 months of inactivity at most"]],
        [["Appairage", "Pairing"], ["Exécution du service demandé", "Performance of the requested service"], ["Le temps de générer le code", "The time needed to generate the code"]],
        [["Commandes", "Orders"], ["Contrat et obligations comptables", "Contract and accounting obligations"], ["Durée légale (en France : jusqu’à 10 ans pour les pièces comptables)", "Legal period (in France: up to 10 years for accounting records)"]],
        [["Journaux de sécurité", "Security logs"], ["Intérêt légitime : sécuriser le service", "Legitimate interest: securing the service"], ["12 mois au plus", "12 months at most"]]]]]],
      [["Mineurs", "Minors"], [
        ["Le réseau s’adresse aux personnes d’au moins 13 ans. Dans les pays où un âge plus élevé est requis pour consentir seul (15 ans en France), l’accord d’un parent est nécessaire.", "The network is intended for people aged 13 and over. In countries where a higher age is required to consent alone (15 in France), a parent’s agreement is required."]]],
      [["Partage", "Sharing"], [
        ["Tes données ne sont ni vendues ni louées. Elles ne sont partagées qu’avec les prestataires nécessaires au service (hébergement, tunnel, paiement), ou si la loi l’exige.", "Your data is neither sold nor rented. It is only shared with providers needed for the service (hosting, tunnel, payment), or where the law requires it."],
        ["Si tu utilises la traduction automatique de la page (Google Traduction), Google applique sa propre politique.", "If you use the page’s machine translation (Google Translate), Google applies its own policy."]]],
      [["Sécurité", "Security"], [
        ["Connexions chiffrées (HTTPS), mots de passe et codes stockés sous forme d’empreintes, accès d’administration restreints. Aucun système n’étant infaillible, signale-nous tout problème.", "Encrypted connections (HTTPS), passwords and codes stored as hashes, restricted administrative access. No system being infallible, please report any issue to us."]]],
      [["Tes droits", "Your rights"], [
        ["Tu peux demander l’accès, la rectification, l’effacement, la limitation, l’opposition et la portabilité de tes données, et retirer ton accord à tout moment. Tu peux aussi supprimer ton compte depuis l’app concernée.", "You may request access, rectification, erasure, restriction, objection and portability of your data, and withdraw your consent at any time. You can also delete your account from the app concerned."],
        ["En cas de désaccord, tu peux saisir la CNIL (cnil.fr) ou l’autorité de protection des données de ton pays.", "If you disagree, you may contact the CNIL (cnil.fr) or your country’s data protection authority."]]]
    ]
  },
  cookies: {
    h: ["Cookies et stockage", "Cookies and storage"],
    lead: ["Le Sanctuaire ne dépose aucun cookie. Aucun bandeau n’est donc nécessaire : voici le détail de ce qui est gardé dans ton navigateur.", "The Sanctuary sets no cookies. No banner is therefore needed: here is what is kept in your browser."],
    secs: [
      [["Sur le Sanctuaire", "On the Sanctuary"], [["table", [["Nom", "Name"], ["Rôle", "Purpose"], ["Durée", "Duration"]], [
        ["abs-lang", ["Mémoriser ta langue", "Remember your language"], ["Jusqu’à ce que tu en changes", "Until you change it"]],
        ["abs-intro", ["Ne pas rejouer l’intro", "Don’t replay the intro"], ["La session", "The session"]],
        ["abs-status", ["Historique de statut affiché sur la page Statut", "Status history shown on the Status page"], ["La session", "The session"]]]]]],
      [["Dans les apps", "In the apps"], [
        ["Les apps, servies à leur propre adresse, utilisent uniquement des cookies strictement nécessaires : garder ta session ouverte et sécuriser les formulaires. Ils ne servent ni à la publicité ni au suivi, et n’ont pas besoin de consentement.", "The apps, served at their own address, only use strictly necessary cookies: keeping you signed in and securing forms. They are not used for ads or tracking, and do not require consent."]]],
      [["Effacer", "Clearing"], [
        ["Tu peux tout effacer à tout moment dans les réglages de ton navigateur (données de site). Tu devras seulement rechoisir ta langue et te reconnecter aux apps.", "You can clear everything at any time in your browser settings (site data). You will only need to pick your language again and sign back in to the apps."]]]
    ]
  },
  utilisation: {
    h: ["Conditions d’utilisation", "Terms of use"],
    lead: ["Les règles du jeu pour profiter du Sanctuaire et des apps du réseau, dans le respect de chacun.", "The rules for enjoying the Sanctuary and the network’s apps, with respect for everyone."],
    secs: [
      [["Objet", "Purpose"], [["Ces conditions encadrent l’accès au Sanctuaire et aux apps des 13 entités. En les utilisant, tu les acceptes. Les offres payantes sont, en plus, régies par les conditions de vente.", "These terms govern access to the Sanctuary and the apps of the 13 entities. By using them, you accept them. Paid plans are also governed by the terms of sale."]]],
      [["Accès et compte", "Access and account"], [["ul", [
        ["Le réseau est ouvert aux personnes d’au moins 13 ans (avec l’accord d’un parent lorsque la loi l’exige).", "The network is open to people aged 13 and over (with a parent’s agreement where the law requires it)."],
        ["Tu es responsable de ton compte et de ce qui s’y passe : ne partage jamais tes liens ou codes de connexion.", "You are responsible for your account and what happens on it: never share your sign-in links or codes."],
        ["Certaines apps et entités ne sont accessibles que sur invitation.", "Some apps and entities are accessible by invitation only."]]]]],
      [["Règles de conduite", "Code of conduct"], [["Dans les apps comme dans les groupes, il est interdit de :", "In the apps as in the groups, it is forbidden to:"], ["ul", [
        ["harceler, menacer, insulter ou discriminer qui que ce soit ;", "harass, threaten, insult or discriminate against anyone;"],
        ["publier des contenus illégaux, violents, sexuels impliquant des mineurs, ou portant atteinte à la vie privée d’autrui (dont ses numéros, adresses ou photos sans accord) ;", "post illegal or violent content, sexual content involving minors, or content violating someone’s privacy (including their numbers, addresses or photos without consent);"],
        ["usurper l’identité d’une personne ou d’une entité ;", "impersonate a person or an entity;"],
        ["envoyer du spam, des arnaques ou des liens piégés ;", "send spam, scams or trapped links;"],
        ["tenter de contourner la sécurité, d’exploiter une faille ou de perturber le service.", "try to bypass security, exploit a flaw or disrupt the service."]]]]],
      [["Monnaie virtuelle", "Virtual currency"], [["ul", [
        ["Les pièces, deniers, fortunes, objets et paris des apps sont virtuels et n’ont aucune valeur monétaire.", "The coins, pieces, fortunes, items and bets in the apps are virtual and have no monetary value."],
        ["Ils ne s’achètent pas, ne se vendent pas et ne s’échangent jamais contre de l’argent réel, des biens ou des services, entre membres ou ailleurs.", "They cannot be bought or sold, and are never exchanged for real money, goods or services, between members or elsewhere."],
        ["Les jeux de casino, de bourse ou de paris sont de simples jeux : aucune mise ni aucun gain réel.", "Casino, stock-market or betting games are plain games: no real stakes or winnings."]]]]],
      [["Contenus des membres", "Members’ content"], [["Tu gardes tes droits sur ce que tu publies et tu autorises l’app à l’afficher aux personnes que tu as choisies. Tout contenu contraire à ces règles peut être retiré, et son auteur averti, suspendu ou exclu.", "You keep your rights to what you post and allow the app to show it to the people you choose. Any content breaching these rules may be removed, and its author warned, suspended or excluded."], ["Pour signaler un contenu ou un comportement, utilise les outils de signalement des apps ou écris-nous.", "To report content or behaviour, use the apps’ reporting tools or write to us."]]],
      [["Réponses automatiques et IA", "Automated answers and AI"], [["Certaines entités répondent automatiquement ou avec l’aide d’une intelligence artificielle. Leurs réponses, prédictions et présages sont donnés pour le divertissement : ce ne sont ni des conseils médicaux, juridiques ou financiers, ni des vérités garanties.", "Some entities answer automatically or with the help of artificial intelligence. Their answers, predictions and omens are given for entertainment: they are neither medical, legal or financial advice, nor guaranteed truths."]]],
      [["Disponibilité", "Availability"], [["Le service est fourni « en l’état ». Les apps peuvent redémarrer, changer d’adresse ou être momentanément indisponibles. Les entités WhatsApp dépendent de WhatsApp, service tiers dont les règles peuvent limiter un compte ou un bot.", "The service is provided “as is”. The apps may restart, change address or be temporarily unavailable. WhatsApp entities depend on WhatsApp, a third-party service whose rules may limit an account or a bot."]]],
      [["Propriété intellectuelle", "Intellectual property"], [["Les noms, visuels, médaillons, textes et le code du Sanctuaire appartiennent à Absolute So More, sauf mention contraire (polices sous licence SIL Open Font License). Toute reproduction non autorisée est interdite.", "The names, visuals, medallions, texts and code of the Sanctuary belong to Absolute So More unless stated otherwise (fonts under the SIL Open Font License). Any unauthorised reproduction is forbidden."], ["WhatsApp est une marque de WhatsApp LLC. Absolute So More n’est ni affilié à WhatsApp ni à Meta, ni approuvé par eux.", "WhatsApp is a trademark of WhatsApp LLC. Absolute So More is neither affiliated with nor endorsed by WhatsApp or Meta."]]],
      [["Suspension", "Suspension"], [["En cas de manquement à ces règles, l’accès peut être limité, suspendu ou supprimé, si possible après avertissement. Tu peux aussi quitter le réseau et supprimer ton compte à tout moment.", "If these rules are breached, access may be limited, suspended or removed, after a warning where possible. You can also leave the network and delete your account at any time."]]],
      [["Évolution", "Changes"], [["Ces conditions peuvent évoluer ; la date en haut de page indique la dernière version. En cas de changement important, il sera annoncé dans les apps.", "These terms may change; the date at the top shows the latest version. Significant changes will be announced in the apps."]]]
    ]
  },
  conditions: {
    h: ["Conditions de vente", "Terms of sale"],
    lead: ["Les règles simples qui encadrent les offres premium, le code open source et les bots sur mesure.", "The simple rules covering premium plans, open-source code and custom bots."],
    secs: [
      [["Offres", "Plans"], [["ul", [
        ["Usage : chaque entité s’utilise par abonnement mensuel, sauf Nemesis dont l’usage est gratuit.", "Usage: each entity is used by monthly subscription, except Nemesis whose use is free."],
        ["Code open source : paiement unique, ou en 3 à 4 échéances égales (choisies à la commande).", "Open-source code: one payment, or 3–4 equal installments (chosen when ordering)."],
        ["Bot sur mesure : prix fixé par devis accepté.", "Custom bot: price set by an accepted quote."],
        ["Les entités sur invitation ne sont pas proposées à la vente.", "Invitation-only entities are not offered for sale."]]]]],
      [["Commande", "Ordering"], [["La commande passée sur le site est une demande : elle devient ferme après confirmation par Absolute So More et réception du paiement. Un récapitulatif avec une référence t’est fourni.", "An order placed on the site is a request: it becomes binding after confirmation by Absolute So More and receipt of payment. A summary with a reference is provided."]]],
      [["Prix et paiement", "Prices and payment"], [["Les prix sont indiqués en euros, toutes taxes applicables comprises le cas échéant. Le moyen de paiement est choisi à la commande ; le règlement passe par un prestataire de paiement. Aucun numéro de carte n’est saisi sur le site.", "Prices are shown in euros, including any applicable taxes. The payment method is chosen when ordering; payment goes through a payment provider. No card number is entered on the site."]]],
      [["Abonnement", "Subscription"], [["L’abonnement est mensuel et se renouvelle jusqu’à son arrêt. Tu peux demander l’arrêt à tout moment ; il prend effet à la fin de la période déjà payée. Les achats de monnaie virtuelle n’existent pas : l’abonnement donne accès à l’entité, pas à des pièces.", "The subscription is monthly and renews until stopped. You can ask to stop at any time; it takes effect at the end of the period already paid. Virtual currency purchases do not exist: the subscription gives access to the entity, not to coins."]]],
      [["Code open source", "Open-source code"], [["Le code est livré une fois le prix réglé en totalité (y compris en cas de paiement en plusieurs fois). Il est soumis à la licence open source fournie avec lui.", "The code is delivered once the price is paid in full (including when paid in installments). It is subject to the open-source license supplied with it."]]],
      [["Contenu numérique et rétractation", "Digital content and withdrawal"], [["Pour un contenu numérique fourni immédiatement, tu acceptes que son exécution commence tout de suite et, selon la loi applicable (en France, art. L221-28 du Code de la consommation), tu peux perdre ton droit de rétractation. Pour un abonnement, tu disposes de 14 jours si le service n’a pas encore commencé.", "For digital content supplied immediately, you agree that performance starts right away and, under applicable law (in France, art. L221-28 of the Consumer Code), you may lose your right of withdrawal. For a subscription, you have 14 days if the service has not yet started."]]],
      [["Garanties et limites", "Warranties and limits"], [["Tu bénéficies des garanties légales de conformité applicables aux contenus et services numériques. Les entités WhatsApp dépendent de WhatsApp, service tiers : son fonctionnement et ses règles peuvent limiter ou suspendre un compte ou un bot, sans que cela engage Absolute So More.", "You benefit from the legal conformity guarantees applicable to digital content and services. WhatsApp entities depend on WhatsApp, a third-party service: its operation and rules may limit or suspend an account or a bot, without Absolute So More being liable."]]],
      [["Litiges", "Disputes"], [["En cas de difficulté, contacte-nous d’abord. À défaut d’accord, tu peux recourir gratuitement à un médiateur de la consommation, ou à la plateforme européenne de règlement en ligne des litiges.", "If there is a problem, contact us first. Failing agreement, you may use a consumer mediator free of charge, or the European online dispute resolution platform."]]]
    ]
  },
  mentions: {
    h: ["Mentions légales", "Legal notice"],
    lead: ["Qui édite et qui héberge le Sanctuaire.", "Who publishes and who hosts the Sanctuary."],
    secs: [
      [["Éditeur", "Publisher"], [["Le Sanctuaire est édité par Absolute So More, créateur de So More et du multibot des 13 entités. Directeur de la publication : Absolute So More.", "The Sanctuary is published by Absolute So More, creator of So More and of the 13-entity multibot. Publication director: Absolute So More."]]],
      [["Hébergement du site", "Site hosting"], [["GitHub Pages — GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis.", "GitHub Pages — GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, United States."]]],
      [["Hébergement des apps", "Apps hosting"], [["Les apps sont servies par les serveurs d’Absolute So More, via un service de tunnel sécurisé : Cloudflare, Inc., 101 Townsend Street, San Francisco, CA 94107, États-Unis.", "The apps are served by Absolute So More’s servers, through a secure tunnel service: Cloudflare, Inc., 101 Townsend Street, San Francisco, CA 94107, United States."]]],
      [["Propriété intellectuelle", "Intellectual property"], [["L’ensemble des contenus (noms, médaillons, visuels, textes, code) est protégé. Polices : Cinzel et Montserrat, sous licence SIL Open Font License 1.1.", "All content (names, medallions, visuals, texts, code) is protected. Fonts: Cinzel and Montserrat, under the SIL Open Font License 1.1."], ["WhatsApp est une marque de WhatsApp LLC ; Telegram et Discord appartiennent à leurs propriétaires respectifs. Absolute So More n’est affilié à aucun d’eux.", "WhatsApp is a trademark of WhatsApp LLC; Telegram and Discord belong to their respective owners. Absolute So More is not affiliated with any of them."]]],
      [["Signalement", "Reporting"], [["Pour signaler un contenu illicite ou un abus, écris-nous en précisant l’app, la date et la nature du problème. Nous agissons dans les meilleurs délais.", "To report illegal content or abuse, write to us stating the app, the date and the nature of the problem. We act as quickly as possible."]]]
    ]
  }
};
