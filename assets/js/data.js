/* ═══════════════════════════════════════════════════════════════
   LE SANCTUAIRE — LES 13 ENTITÉS ET LEURS APPS
   Textes en paires [français, anglais].
   app.key = identifiant dans links.json (« apps ») ; app absente = « Bientôt ».
   Judas et la treizième n'ont AUCUNE app publique (accès sur invitation).
   ═══════════════════════════════════════════════════════════════ */
window.ABS_BOTS = [
  { k: "horus", n: "HORUS", v: 1, c: "79,157,255", w: ["Observe", "Protect", "Govern"],
    d: ["L’œil du réseau : il observe, protège et gouverne chaque entité et chaque groupe.", "The eye of the network: it observes, protects and governs every entity and every group."],
    f: [["Veille des groupes en continu", "Continuous group watch"], ["Protection contre le spam et les liens piégés", "Protection against spam and trapped links"], ["Rapports clairs pour les admins", "Clear reports for admins"]],
    app: { key: "horus", name: "HORUS", tag: ["La tour de guet", "The watchtower"], cat: "net" } },
  { k: "genuis", n: "GENUIS", v: 2, c: "232,196,104", w: ["Play", "Rise", "Conquer"],
    d: ["Le jeu RPG du réseau So More : niveaux, coffres, pièces virtuelles et défis entre joueurs, dans un univers vif et rapide.", "The So More network RPG: levels, chests, virtual coins and duels between players, in a fast, vivid universe."],
    f: [["Progression, rangs et récompenses", "Progression, ranks and rewards"], ["Réseau social intégré : messages, statuts, appels", "Built-in social network: messages, stories, calls"], ["Jouable sur mobile, sans installation", "Playable on mobile, nothing to install"]],
    app: { key: "genuis", name: "GENUIS", tag: ["Play · Rise · Conquer", "Play · Rise · Conquer"], cat: "game", live: "g" } },
  { k: "nemesis", n: "NEMESIS", v: 3, c: "184,107,255", w: ["Rule", "Judge", "Dominate"],
    d: ["La balance et l’épée : elle fixe les règles, juge et domine. Le cœur du multibot, gratuit pour tous.", "The scales and the sword: she sets the rules, judges and dominates. The heart of the multibot, free for everyone."],
    f: [["Règles et modération des groupes", "Group rules and moderation"], ["Jugements, avertissements, sanctions", "Judgements, warnings, sanctions"], ["Usage gratuit", "Free to use"]],
    app: { key: "nemesis", name: "NEMESIS", tag: ["Le tribunal", "The tribunal"], cat: "net" } },
  { k: "hypnos", n: "HYPNOS", v: 4, c: "94,224,230", w: ["Think", "Dream", "Predict"],
    d: ["Entre veille et rêve : il pense, rêve et prédit. L’intelligence du réseau.", "Between waking and dreaming: he thinks, dreams and predicts. The network’s intelligence."],
    f: [["Questions et réponses intelligentes", "Smart questions and answers"], ["Rêves, présages et prédictions ludiques", "Playful dreams, omens and predictions"], ["Résumés de conversations", "Conversation summaries"]],
    app: { key: "hypnos", name: "HYPNOS", tag: ["L’oracle", "The oracle"], cat: "ai" } },
  { k: "thanatos", n: "THANATOS", v: 5, c: "62,214,138", w: ["End", "Decide", "Silence"],
    d: ["Le sablier : il met fin, tranche et fait taire. Le gardien des décisions finales.", "The hourglass: he ends, decides and silences. Keeper of final decisions."],
    f: [["Votes et décisions de groupe", "Group votes and decisions"], ["Silences et fins de débat", "Silences and debate closures"], ["Comptes à rebours", "Countdowns"]],
    app: { key: "thanatos", name: "THANATOS", tag: ["Le sablier", "The hourglass"], cat: "net" } },
  { k: "akhenaton", n: "AKHENATON", v: 6, c: "255,154,46", w: ["Create", "Illuminate", "Transcend"],
    d: ["Le soleil unique : il crée, illumine et transcende. L’atelier du réseau.", "The one sun: he creates, illuminates and transcends. The network’s workshop."],
    f: [["Création d’images, de cartes et de stickers", "Images, cards and stickers"], ["Mise en lumière des membres", "Spotlight on members"], ["Galerie partagée", "Shared gallery"]],
    app: { key: "akhenaton", name: "AKHENATON", tag: ["L’atelier", "The workshop"], cat: "create" } },
  { k: "anubis", n: "ANUBIS", v: 7, c: "255,95,162", w: ["Live", "Drive", "Rule"],
    d: ["Le monde ouvert de Kemet : vie perso, métiers, véhicules, braquages en équipe, gangs et casino — en multijoueur.", "The open world of Kemet: personal life, jobs, vehicles, team heists, gangs and casino — multiplayer."],
    f: [["Six régions vivantes, jour et nuit, météo", "Six living regions, day and night, weather"], ["Braquages en équipe et gangs", "Team heists and gangs"], ["Métiers, bourse, casino (monnaie virtuelle)", "Jobs, stock market, casino (virtual money)"]],
    app: { key: "anubis", name: "ANUBIS", tag: ["Le monde de Kemet", "The world of Kemet"], cat: "game", live: "x" } },
  { k: "lucifer", n: "LUCIFER", v: 8, c: "255,59,59", w: ["Tempt", "Influence", "Dominate"],
    d: ["The Tempter of Clans : gestion du clan, grades, ordres et cérémonies, jusque dans les moindres détails.", "The Tempter of Clans: clan management, ranks, orders and ceremonies, down to the smallest detail."],
    f: [["Membres, grades et candidatures", "Members, ranks and applications"], ["Ordres, rendez-vous et cérémonies", "Orders, meetings and ceremonies"], ["Classements, badges et clips", "Rankings, badges and clips"]],
    app: { key: "lucifer", name: "ORDER TRINITY", tag: ["Le clan", "The clan"], cat: "net", live: "c" } },
  { k: "jesus", n: "JÉSUS", v: 9, c: "246,226,170", w: ["Know", "Teach", "Challenge"],
    d: ["Le savoir et l’épreuve : quiz, blind tests, défis du jour, salons et classements — en direct avec le réseau.", "Knowledge and trial: quizzes, blind tests, daily challenges, rooms and rankings — live with the network."],
    f: [["Quiz et blind tests en direct", "Live quizzes and blind tests"], ["Défi du jour et classements", "Daily challenge and rankings"], ["Salons publics et privés", "Public and private rooms"]],
    app: { key: "jesus", name: "JÉSUS", tag: ["Know · Teach · Challenge", "Know · Teach · Challenge"], cat: "game" } },
  { k: "judas", n: "JUDAS", v: 10, c: "176,186,206", w: ["Watch", "Doubt", "Betray"], invite: true,
    d: ["Trente deniers d’argent : jeux de trahison, de bluff et de soupçon. Son app s’ouvre sur invitation.", "Thirty pieces of silver: games of betrayal, bluff and suspicion. Its app opens by invitation."],
    f: [["Jeux de rôles cachés", "Hidden-role games"], ["Bluff, votes et trahisons", "Bluff, votes and betrayals"], ["Accès sur invitation", "Invitation-only access"]] },
  { k: "midas", n: "MIDAS", v: 11, c: "255,206,84", w: ["Touch", "Gild", "Prosper"],
    d: ["Tout ce qu’il touche devient or : la fortune, les marchés et les paris du réseau — en monnaie virtuelle uniquement.", "Everything he touches turns to gold: the network’s fortune, markets and bets — virtual money only."],
    f: [["Portefeuille et fortune virtuelle", "Virtual wallet and fortune"], ["Marchés et cours en direct", "Live markets and prices"], ["Paris entre membres (sans argent réel)", "Bets between members (no real money)"]],
    app: { key: "midas", name: "MIDAS", tag: ["Le trésor", "The treasury"], cat: "game" } },
  { k: "atlas", n: "ATLAS", v: 12, c: "96,176,255", w: ["Carry", "Map", "Explore"],
    d: ["Celui qui porte le monde : cartes, pays, découvertes et défis de géographie.", "He who carries the world: maps, countries, discoveries and geography challenges."],
    f: [["Pays, capitales et drapeaux", "Countries, capitals and flags"], ["Défis de géographie", "Geography challenges"], ["Carte des membres du réseau", "Map of network members"]],
    app: { key: "atlas", name: "ATLAS", tag: ["Le globe", "The globe"], cat: "game" } },
  { k: "xiii", n: "XIII", v: 13, c: "196,168,214", w: ["Veil", "Silence", "Unseen"], veil: true,
    d: ["La treizième entité. Elle ne se montre pas, ne se nomme pas, et ne se rejoint que sur invitation.", "The thirteenth entity. It does not show itself, does not name itself, and is joined only by invitation."], f: [] }
];

/* Catégories d'apps (filtres de l'accueil) */
window.ABS_CATS = [
  ["all", ["Toutes", "All"]], ["live", ["En ligne", "Online"]], ["game", ["Jeux", "Games"]],
  ["net", ["Réseau & clan", "Network & clan"]], ["ai", ["IA", "AI"]], ["create", ["Création", "Creation"]], ["soon", ["Bientôt", "Soon"]]
];

/* ═══════════ APERÇUS VISUELS (maquettes animées, pas des captures)
   Chaque app : 3 écrans. Blocs disponibles :
   ["top", titre]                      barre du haut
   ["hero", grand, petit]              en-tête de carte
   ["stats", [[val, label], …]]        tuiles de chiffres
   ["bar", label, pourcentage]         jauge animée
   ["list", [[icône, nom, détail, droite], …]]
   ["chips", [..]]                     pastilles
   ["quiz", question, [réponses], bonne]   (index de la bonne réponse)
   ["podium", [1er, 2e, 3e]]
   ["feed", [[titre, texte], …]]
   ["fx", "map"|"vinyl"|"chart"|"globe"|"hourglass"|"chest"|"radar"|"orb"|"canvas"|"scales"]  animation
   ["btn", texte]
   ═══════════ */
window.ABS_PREVIEWS = {
  lucifer: [
    [["top", ["Le clan", "The clan"]], ["hero", "ORDER TRINITY", ["128 membres · 9 grades", "128 members · 9 ranks"]], ["list", [["👑", "Lucifer", ["Fondateur", "Founder"], "I"], ["⚔️", "Asmodée", ["Général", "General"], "II"], ["🛡️", "Bélial", ["Officier", "Officer"], "III"], ["🔥", "Lilith", ["Recrue d’élite", "Elite recruit"], "IV"]]]],
    [["top", ["Ordres du jour", "Today’s orders"]], ["feed", [[["🕯️ Cérémonie · 21 h", "🕯️ Ceremony · 9 pm"], ["Trois nouvelles recrues prêtent serment.", "Three new recruits take the oath."]], [["📜 Ordre n°47", "📜 Order #47"], ["Tournoi interne samedi, inscriptions ouvertes.", "Internal tournament Saturday, sign-ups open."]], [["🎬 Clip de la semaine", "🎬 Clip of the week"], ["Vote ouvert jusqu’à dimanche.", "Voting open until Sunday."]]]], ["btn", ["Voir tous les ordres", "See all orders"]]],
    [["top", ["Classement", "Ranking"]], ["podium", ["Asmodée", "Lilith", "Bélial"]], ["bar", ["Activité du clan", "Clan activity"], 86], ["chips", [["Badges du mois", "Monthly badges"], "Lives", "Clips"]]]
  ],
  genuis: [
    [["top", ["Mon héros", "My hero"]], ["fx", "orb"], ["hero", ["Niveau 27", "Level 27"], ["Rang : Conquérant", "Rank: Conqueror"]], ["bar", "XP", 72], ["stats", [["12 480", ["pièces", "coins"]], ["31", ["victoires", "wins"]], ["8", ["coffres", "chests"]]]]],
    [["top", ["Coffre légendaire", "Legendary chest"]], ["fx", "chest"], ["chips", [["+500 pièces", "+500 coins"], ["Épée d’or", "Golden sword"], "×2 XP"]], ["btn", ["Ouvrir", "Open"]]],
    [["top", ["Top joueurs", "Top players"]], ["list", [["🥇", "Nyx", ["Niv. 41", "Lv. 41"], "98k"], ["🥈", "Kael", ["Niv. 39", "Lv. 39"], "91k"], ["🥉", "Ayo", ["Niv. 36", "Lv. 36"], "77k"], ["⭐", ["Toi", "You"], ["Niv. 27", "Lv. 27"], "12k"]]]]
  ],
  anubis: [
    [["top", "Kemet · Héliopolis"], ["fx", "map"], ["chips", [["☀️ Jour", "☀️ Day"], ["🌧 Pluie", "🌧 Rain"], ["🚗 Trafic dense", "🚗 Heavy traffic"]]]],
    [["top", ["Braquage en équipe", "Team heist"]], ["hero", ["La Banque du Nil", "The Nile Bank"], ["4 / 4 joueurs prêts", "4 / 4 players ready"]], ["list", [["🧠", "Nyx", ["Cerveau", "Mastermind"], "✓"], ["💻", "Kael", ["Hacker", "Hacker"], "✓"], ["🚘", "Ayo", ["Pilote", "Driver"], "✓"], ["💪", ["Toi", "You"], ["Muscle", "Muscle"], "✓"]]], ["btn", ["Lancer le casse", "Start the heist"]]],
    [["top", ["Ma vie", "My life"]], ["stats", [["Ↄ 84k", ["fortune", "fortune"]], ["3", ["véhicules", "vehicles"]], ["2", ["métiers", "jobs"]]]], ["bar", ["Réputation du gang", "Gang reputation"], 64], ["chips", ["Casino", ["Bourse", "Stocks"], ["Garage", "Garage"]]]]
  ],
  jesus: [
    [["top", ["Quiz en direct", "Live quiz"]], ["bar", ["Temps", "Time"], 58], ["quiz", ["Quelle ville est surnommée « la Ville éternelle » ?", "Which city is called “the Eternal City”?"], ["Athènes", "Rome", "Jérusalem", "Le Caire"], 1]],
    [["top", "Blind test"], ["fx", "vinyl"], ["hero", ["Manche 3 / 10", "Round 3 / 10"], ["Devine le titre en 15 s", "Guess the title in 15 s"]], ["chips", ["Anime", "Rap FR", "Années 2000"]]],
    [["top", ["Défi du jour", "Daily challenge"]], ["stats", [["7", ["jours de suite", "day streak"]], ["#12", ["au classement", "ranked"]], ["940", ["points", "points"]]]], ["list", [["✞", "Salon Genèse", ["24 joueurs", "24 players"], "▶"], ["✞", "Salon Exode", ["11 joueurs", "11 players"], "▶"]]]]
  ],
  nemesis: [
    [["top", ["Le tribunal", "The tribunal"]], ["fx", "scales"], ["hero", ["Affaire n°208", "Case #208"], ["Spam répété dans le groupe", "Repeated spam in the group"]], ["btn", ["Rendre le jugement", "Pass judgement"]]],
    [["top", ["Règles du groupe", "Group rules"]], ["list", [["§1", ["Respect", "Respect"], ["Aucune insulte", "No insults"], "✓"], ["§2", ["Liens", "Links"], ["Sur autorisation", "With permission"], "✓"], ["§3", ["Calme", "Calm"], ["Pas de flood", "No flooding"], "✓"]]], ["chips", [["Avertissements", "Warnings"], ["Sanctions", "Sanctions"], ["Appels", "Appeals"]]]],
    [["top", ["Registre", "Ledger"]], ["stats", [["312", ["jugements", "judgements"]], ["96 %", ["résolus", "resolved"]], ["4", ["groupes", "groups"]]]], ["bar", ["Calme du réseau", "Network calm"], 91]]
  ],
  horus: [
    [["top", ["Tour de guet", "Watchtower"]], ["fx", "radar"], ["stats", [["14", ["groupes", "groups"]], ["0", ["alerte", "alerts"]], ["99,9 %", ["veille", "uptime"]]]]],
    [["top", ["Menaces bloquées", "Blocked threats"]], ["list", [["🔗", ["Lien piégé", "Trapped link"], ["Groupe Alpha · 10:42", "Alpha group · 10:42"], "⛔"], ["📣", ["Spam", "Spam"], ["Groupe Delta · 09:15", "Delta group · 09:15"], "⛔"], ["🤖", ["Faux compte", "Fake account"], ["Groupe Nova · hier", "Nova group · yesterday"], "⛔"]]]],
    [["top", ["Rapport", "Report"]], ["bar", ["Santé des groupes", "Group health"], 94], ["bar", ["Activité", "Activity"], 67], ["btn", ["Recevoir le rapport", "Get the report"]]]
  ],
  hypnos: [
    [["top", ["L’oracle", "The oracle"]], ["fx", "orb"], ["hero", ["Pose ta question", "Ask your question"], ["Hypnos rêve la réponse…", "Hypnos dreams the answer…"]]],
    [["top", ["Présage du jour", "Omen of the day"]], ["feed", [[["🌙 Ce soir", "🌙 Tonight"], ["Une rencontre inattendue t’attend dans un groupe calme.", "An unexpected meeting awaits you in a quiet group."]], [["✨ Chance", "✨ Luck"], ["Élevée sur les défis de JÉSUS.", "High on JÉSUS challenges."]]]], ["bar", ["Lucidité", "Lucidity"], 77]],
    [["top", ["Résumé", "Summary"]], ["list", [["💬", ["Groupe Alpha", "Alpha group"], ["412 messages → 5 lignes", "412 messages → 5 lines"], "↗"], ["💬", ["Groupe Nova", "Nova group"], ["98 messages → 2 lignes", "98 messages → 2 lines"], "↗"]]], ["chips", [["Rêves", "Dreams"], ["Prédictions", "Predictions"], ["Questions", "Questions"]]]]
  ],
  thanatos: [
    [["top", ["Le sablier", "The hourglass"]], ["fx", "hourglass"], ["hero", "02:59", ["Fin du débat dans…", "Debate ends in…"]], ["chips", [["Débat : règles du groupe", "Debate: group rules"], ["12 votants", "12 voters"]]]],
    [["top", ["Vote final", "Final vote"]], ["bar", ["Pour", "For"], 64], ["bar", ["Contre", "Against"], 36], ["btn", ["Trancher", "Decide"]]],
    [["top", ["Silences", "Silences"]], ["list", [["🔇", "Kael", ["10 min · flood", "10 min · flooding"], "⌛"], ["🔇", "Ayo", ["30 min · hors-sujet", "30 min · off-topic"], "⌛"]]], ["stats", [["58", ["décisions", "decisions"]], ["3", ["en cours", "running"]]]]]
  ],
  akhenaton: [
    [["top", ["L’atelier", "The workshop"]], ["fx", "canvas"], ["chips", ["Stickers", ["Cartes", "Cards"], ["Affiches", "Posters"]]]],
    [["top", ["Galerie", "Gallery"]], ["stats", [["1 204", ["créations", "creations"]], ["86", ["cette semaine", "this week"]]]], ["list", [["🖼️", ["Carte de Nyx", "Nyx’s card"], ["il y a 2 min", "2 min ago"], "♥ 24"], ["🌞", ["Soleil de Kemet", "Sun of Kemet"], ["il y a 1 h", "1 h ago"], "♥ 61"]]]],
    [["top", ["Mise en lumière", "Spotlight"]], ["hero", ["Membre du jour", "Member of the day"], "Ayo · ✦"], ["btn", ["Créer une carte", "Create a card"]]]
  ],
  midas: [
    [["top", ["Mon trésor", "My treasury"]], ["hero", "Ↄ 248 900", ["Fortune virtuelle", "Virtual fortune"]], ["fx", "chart"], ["chips", ["+4,2 %", ["7 jours", "7 days"]]]],
    [["top", ["Marchés", "Markets"]], ["list", [["🪙", "OR.KMT", "Kemet Gold", "+3,1 %"], ["🏛️", "NIL", ["Banque du Nil", "Nile Bank"], "−0,8 %"], ["⚡", "GNS", "Genuis Corp", "+6,4 %"]]], ["bar", ["Confiance du marché", "Market confidence"], 71]],
    [["top", ["Paris", "Bets"]], ["hero", ["Finale du tournoi", "Tournament final"], "Nyx vs Kael"], ["bar", "Nyx", 58], ["bar", "Kael", 42], ["chips", [["Monnaie virtuelle uniquement", "Virtual money only"]]]]
  ],
  atlas: [
    [["top", ["Le globe", "The globe"]], ["fx", "globe"], ["chips", [["196 pays", "196 countries"], ["Capitales", "Capitals"], ["Drapeaux", "Flags"]]]],
    [["top", ["Défi", "Challenge"]], ["quiz", ["Quelle est la capitale du Canada ?", "What is the capital of Canada?"], ["Toronto", "Ottawa", "Montréal", "Vancouver"], 1]],
    [["top", ["Explorateurs", "Explorers"]], ["list", [["🌍", "Nyx", ["142 pays", "142 countries"], "🥇"], ["🌎", "Kael", ["118 pays", "118 countries"], "🥈"], ["🌏", ["Toi", "You"], ["64 pays", "64 countries"], "⭐"]]], ["bar", ["Monde découvert", "World discovered"], 33]]
  ]
};
