// Glossaire de départ : à relire et corriger ensemble !
// lvl : 1=A1, 2=A2, 3=B1, 4=B2, 5=C1
// cat : daily, work, travel, design, access
window.WORDS = [
  // Vie quotidienne
  {en:"groceries", fr:"les courses (alimentaires)", cat:"daily", lvl:1, ex:"I need to buy groceries tonight."},
  {en:"neighbour", fr:"voisin / voisine", cat:"daily", lvl:1, ex:"My neighbour plays the drums."},
  {en:"to run errands", fr:"faire des courses / des démarches", cat:"daily", lvl:3, ex:"I have to run errands before lunch."},
  {en:"chores", fr:"corvées ménagères", cat:"daily", lvl:3, ex:"Who is doing the chores today?"},
  {en:"to catch up", fr:"se mettre à jour / reprendre des nouvelles", cat:"daily", lvl:3, ex:"Let's catch up over coffee."},
  {en:"cozy", fr:"douillet, cosy", cat:"daily", lvl:2, ex:"This café is so cozy."},
  {en:"to procrastinate", fr:"procrastiner", cat:"daily", lvl:4, ex:"I always procrastinate on Sundays."},
  {en:"hangover", fr:"gueule de bois", cat:"daily", lvl:4, ex:"He called in sick with a hangover."},
  {en:"to grab a bite", fr:"manger un morceau", cat:"daily", lvl:3, ex:"Let's grab a bite after work."},
  {en:"sleepless", fr:"sans sommeil", cat:"daily", lvl:4, ex:"I had a sleepless night."},
  // Travail
  {en:"deadline", fr:"date limite", cat:"work", lvl:2, ex:"The deadline is Friday."},
  {en:"meeting", fr:"réunion", cat:"work", lvl:1, ex:"I have a meeting at ten."},
  {en:"to follow up", fr:"relancer / assurer le suivi", cat:"work", lvl:3, ex:"I'll follow up with you tomorrow."},
  {en:"stakeholder", fr:"partie prenante", cat:"work", lvl:4, ex:"We must align with every stakeholder."},
  {en:"to brainstorm", fr:"faire un remue-méninges", cat:"work", lvl:2, ex:"Let's brainstorm some ideas."},
  {en:"workload", fr:"charge de travail", cat:"work", lvl:3, ex:"My workload doubled this month."},
  {en:"to reach out", fr:"contacter (quelqu'un)", cat:"work", lvl:3, ex:"Feel free to reach out anytime."},
  {en:"bandwidth", fr:"disponibilité (mentale)", cat:"work", lvl:4, ex:"I don't have the bandwidth for this."},
  {en:"to onboard", fr:"intégrer (un nouveau)", cat:"work", lvl:4, ex:"We onboard three people next week."},
  {en:"to leverage", fr:"tirer parti de", cat:"work", lvl:5, ex:"We can leverage our community."},
  // Voyage
  {en:"boarding pass", fr:"carte d'embarquement", cat:"travel", lvl:2, ex:"Show your boarding pass, please."},
  {en:"luggage", fr:"bagages", cat:"travel", lvl:1, ex:"My luggage is lost."},
  {en:"to book a table", fr:"réserver une table", cat:"travel", lvl:2, ex:"I'd like to book a table for two."},
  {en:"delay", fr:"retard", cat:"travel", lvl:2, ex:"The train has a ten-minute delay."},
  {en:"layover", fr:"escale", cat:"travel", lvl:3, ex:"We have a four-hour layover."},
  {en:"sightseeing", fr:"visite touristique", cat:"travel", lvl:3, ex:"We went sightseeing all day."},
  {en:"to haggle", fr:"marchander", cat:"travel", lvl:4, ex:"You can haggle at the market."},
  {en:"jet lag", fr:"décalage horaire", cat:"travel", lvl:3, ex:"I still have jet lag."},
  {en:"off the beaten track", fr:"hors des sentiers battus", cat:"travel", lvl:5, ex:"We found a place off the beaten track."},
  // Product design
  {en:"wireframe", fr:"maquette fil de fer", cat:"design", lvl:3, ex:"I sketched a wireframe of the app."},
  {en:"user flow", fr:"parcours utilisateur", cat:"design", lvl:3, ex:"Let's review the user flow."},
  {en:"prototype", fr:"prototype", cat:"design", lvl:2, ex:"We tested a prototype with users."},
  {en:"affordance", fr:"affordance (ce qui suggère l'usage)", cat:"design", lvl:5, ex:"A button should have a clear affordance."},
  {en:"onboarding", fr:"prise en main initiale", cat:"design", lvl:3, ex:"The onboarding takes two minutes."},
  {en:"pain point", fr:"point de friction", cat:"design", lvl:4, ex:"Search is our main pain point."},
  {en:"mockup", fr:"maquette visuelle", cat:"design", lvl:3, ex:"The mockup looks great."},
  {en:"user persona", fr:"persona (utilisateur type)", cat:"design", lvl:4, ex:"We created three user personas."},
  {en:"usability test", fr:"test d'utilisabilité", cat:"design", lvl:4, ex:"The usability test surprised us."},
  {en:"design system", fr:"système de design", cat:"design", lvl:4, ex:"Our design system keeps things consistent."},
  {en:"iteration", fr:"itération", cat:"design", lvl:4, ex:"This is the third iteration."},
  // Accessibilité et seniors
  {en:"readable", fr:"lisible", cat:"access", lvl:2, ex:"Make the text more readable."},
  {en:"contrast ratio", fr:"rapport de contraste", cat:"access", lvl:4, ex:"The contrast ratio is too low."},
  {en:"touch target", fr:"zone tactile", cat:"access", lvl:4, ex:"Make the touch target bigger."},
  {en:"cognitive load", fr:"charge cognitive", cat:"access", lvl:5, ex:"Too many options increase cognitive load."},
  {en:"screen reader", fr:"lecteur d'écran", cat:"access", lvl:4, ex:"A screen reader reads the page aloud."},
  {en:"scam", fr:"arnaque", cat:"access", lvl:3, ex:"Never click on a suspicious link: it may be a scam."},
  {en:"password", fr:"mot de passe", cat:"access", lvl:1, ex:"Choose a strong password."},
  {en:"to be tech-savvy", fr:"être à l'aise avec la technologie", cat:"access", lvl:4, ex:"My grandma is surprisingly tech-savvy."}
];
window.CATS = {
  daily:"🏠 Vie quotidienne", work:"💼 Travail", travel:"✈️ Voyage",
  design:"🎨 Product design", access:"🧓 Accessibilité & seniors"
};
window.LEVELS = ["A1","A2","B1","B2","C1"];
// Punchlines : expression, explication en français
window.PUNCHLINES = [
  {en:"Let's not boil the ocean.", fr:"Ne cherchons pas à tout faire d'un coup.", note:"Parfait en réunion pour recentrer un projet trop ambitieux."},
  {en:"I have bigger fish to fry.", fr:"J'ai des choses plus importantes à faire.", note:"Littéralement : j'ai de plus gros poissons à frire."},
  {en:"That ship has sailed.", fr:"C'est trop tard, l'occasion est passée.", note:"Dit avec un petit sourire, ça passe très bien."},
  {en:"The elephant in the room.", fr:"Le problème que tout le monde voit mais dont personne ne parle.", note:"Idéal pour oser aborder un sujet sensible."},
  {en:"I'm not saying it's easy, I'm saying it's worth it.", fr:"Je ne dis pas que c'est facile, je dis que ça en vaut la peine.", note:"Une phrase d'éloquence pour motiver une équipe."},
  {en:"I'd love to, but my couch needs me.", fr:"J'adorerais, mais mon canapé a besoin de moi.", note:"Pour refuser une invitation avec humour."},
  {en:"Brevity is the soul of wit.", fr:"La brièveté est l'âme de l'esprit.", note:"Citation de Shakespeare : dire peu, mais bien."},
  {en:"Let's circle back to that.", fr:"On y reviendra plus tard.", note:"Le classique du monde de l'entreprise pour gagner du temps."},
  {en:"I'm on a roll today!", fr:"Je suis sur une bonne lancée aujourd'hui !", note:"À dire quand tout te réussit."},
  {en:"Why don't scientists trust atoms? Because they make up everything.", fr:"Pourquoi les scientifiques se méfient-ils des atomes ? Parce qu'ils inventent tout (« make up » = composer, mais aussi inventer).", note:"Une blague qui joue sur le double sens de « make up »."},
  {en:"Less is more.", fr:"Moins, c'est plus.", note:"La devise des designers : la simplicité qui marque."},
  {en:"Keep your friends close and your wifi closer.", fr:"Garde tes amis près de toi et le wifi encore plus près.", note:"Un détournement drôle d'une célèbre citation."}
];
