// Add new destinations in story order: latitude, longitude and chapter link.
const places = [
  {
    name: "Signy-le-Petit",
    chapter: "Chapitre II",
    description: "Fred prépare ses cadeaux de Noël : des abattants de WC décorés pour Noël.",
    jokes: [
      "À Signy-le-Petit, Fred prépare ses cadeaux Olfa : cette année, Noël sera bien posé !",
      "Fred a offert un abattant au Père Noël. Depuis, même ses pauses sont magiques !",
      "À Signy-le-Petit, Fred emballe ses abattants en chantant : « Doucement les lutins, ça glisse sous le sapin ! »",
      "Fred a demandé un traîneau plus grand : ses abattants prennent toujours la meilleure place !",
      "Chez Olfa, Fred a inventé l'abattant de Noël : il fait ho ho ho quand on le soulève !",
      "Pourquoi Fred met-il des rubans sur ses abattants ? Pour que même les petits coins soient à la fête !",
      "À Signy-le-Petit, Fred a décoré son abattant de guirlandes. Il appelle ça son trône de Noël !",
      "Le Père Noël demande à Fred s'il a fini ses cadeaux. « Oui, chef, tout est bouclé… même les abattants ! »",
      "Fred a proposé un abattant au renne du Père Noël. Le renne a répondu : « Non merci, je préfère le grand air ! »",
      "Chez Olfa, Fred ne manque jamais d'idées : il lui suffit de s'asseoir cinq minutes !"
    ],
    coordinates: [49.9037976, 4.2787584],
    link: "https://github.com/FredericOlfa/TutoGithub/blob/main/book/CHAPTER_2.md"
  },
  {
    name: "Houldizy",
    chapter: "Chapitre III",
    description: "Fred offre des cadeaux à Houldizy.",
    jokes: [
      "À Houldizy, Pixelle a vu l'abattant de Fred et s'est aussitôt installée sur le meilleur siège !",
      "Fred a servi une cacasse à cul nu à Pixelle. Elle a miaulé : « Et moi, ma pâtée à moustaches ? »",
      "Fred a invité Rimbault à Houldizy : avec un abattant Olfa, même les explorateurs voyagent assis !",
      "Sur la place Ducale, Fred cherche Pixelle. Elle avait simplement pris la pose royale sur son abattant !",
      "Fred propose à Pixelle de l'aider à emballer les cadeaux. Résultat : le chat dans le carton, le cadeau par terre !",
      "À Houldizy, Fred goûte la cacasse à cul nu : « Chez Olfa, on aurait quand même prévu un abattant ! »",
      "Rimbault demande à Fred son secret pour l'aventure : « Toujours avoir un bon siège au camp de base ! »",
      "Pixelle a suivi Fred jusqu'à la place Ducale. Elle croyait qu'on avait dit « place du chat » !",
      "À Houldizy, Fred a offert un abattant à Pixelle. Elle préfère encore le carton : quel chat-perlipopette !",
      "Sur la place Ducale, Fred propose de partager sa cacasse. Pixelle accepte, mais garde le fauteuil pour elle !"
    ],
    coordinates: [49.8123, 4.6721],
    givesGifts: true,
    link: "https://github.com/FredericOlfa/TutoGithub/blob/main/book/CHAPTER_3.md"
  },
  {
    name: "La Feuillée",
    chapter: "Chapitre IV",
    description: "Fred offre des cadeaux à La Feuillée.",
    jokes: [
      "À La Feuillée, Fred a offert un abattant à un korrigan. « Chouette, un trône à ma taille ! »",
      "Fred invite un korrigan à manger des crêpes : il en disparaît trois avant même d'avoir trouvé la confiture !",
      "À La Feuillée, l'Ankou croise Fred et son abattant. « Je passais prendre quelqu'un… mais je vois que la place est prise ! »",
      "Un korrigan demande à Fred pourquoi son abattant est rond. « Pour danser en cercle au fest-noz ! »",
      "Fred a voulu jouer du biniou à La Feuillée. Même les korrigans ont demandé une pause crêpes !",
      "L'Ankou frappe à la porte où Fred distribue ses cadeaux : « Si c'est pour l'abattant, prenez un ticket ! »",
      "Un korrigan a caché les cadeaux de Fred. Heureusement, ses traces de beurre menaient tout droit aux crêpes !",
      "À La Feuillée, Fred a invité l'Ankou au fest-noz. Il est venu avec sa charrette et son pas de danse grinçant !",
      "Fred demande à un korrigan s'il connaît Olfa. « Bien sûr, vos abattants sont légendaires ! »",
      "À La Feuillée, Fred laisse une crêpe pour l'Ankou. Le lendemain, il reste juste un petit mot : « À charge de revanche ! »"
    ],
    coordinates: [48.3916742, -3.8555991],
    givesGifts: true,
    link: "https://github.com/FredericOlfa/TutoGithub/blob/main/book/CHAPTER_4.md"
  },
  {
    name: "La Roche-Maurice",
    chapter: "Chapitre VI",
    description: "Fred offre des cadeaux à La Roche-Maurice.",
    jokes: [
      "À La Roche-Maurice, Fred offre un abattant à Papi Blaize. « Enfin un cadeau sur lequel je peux compter… et m'asseoir ! »",
      "Mami Blaize sert des crêpes à Fred. Il en empile tant que Papi cherche déjà l'ascenseur !",
      "Fred demande à Papi Blaize s'il aime son cadeau Olfa. « Assurément, mon lutin ! »",
      "À La Roche-Maurice, Mami Blaize retourne ses crêpes si vite que Fred lui propose un poste à l'usine Olfa !",
      "Papi Blaize invite Fred au fest-noz. Avec son abattant sous le bras, le lutin apporte aussi une place pour la pause !",
      "Mami Blaize demande à Fred combien il veut de crêpes. Il répond : « Jusqu'à ce que Papi dise assez ! »",
      "À La Roche-Maurice, Papi Blaize joue du biniou. Fred danse si fort que son bonnet demande grâce !",
      "Fred a offert un abattant à Mami Blaize. Elle l'a remercié : « Au moins, celui-là ne réclame pas de dessert ! »",
      "Papi et Mami Blaize montrent un crabe à Fred. Il veut lui serrer la main, mais le crabe insiste : « À pinces ! »",
      "À La Roche-Maurice, Fred aide Papi et Mami Blaize à préparer les crêpes. Son secret ? Ne jamais confondre poêle et abattant !"
    ],
    coordinates: [48.4719455, -4.2035505],
    givesGifts: true,
    link: "https://github.com/FredericOlfa/TutoGithub/blob/main/book/CHAPTER_6.md"
  },
  {
    name: "La Feuillée",
    chapter: "Retour à La Feuillée",
    description: "Fred repasse à La Feuillée avant de poursuivre son voyage.",
    jokes: [
      "De retour à La Feuillée, Fred retrouve un korrigan assis sur son cadeau Olfa : « Je le teste depuis ton départ ! »",
      "Fred revient à La Feuillée avec des crêpes. Les korrigans l'accueillent en criant : « Enfin, le ravitaillement ! »",
      "L'Ankou voit revenir Fred à La Feuillée : « Encore toi ? Cette fois, j'ai garé ma charrette loin de ton abattant ! »",
      "Au fest-noz de La Feuillée, Fred et les korrigans dansent si bas que même les crabes demandent la chorégraphie !",
      "Fred prête son biniou à un korrigan. Depuis, les crêpes se retournent toutes seules !",
      "À La Feuillée, un korrigan demande à Fred si son abattant est magique. « Non, mais il disparaît dès que je le pose ! »",
      "Fred invite l'Ankou à une crêpe. « Sucre ou beurre ? » — « Les deux, je ne suis pas pressé ! »",
      "De retour à La Feuillée, Fred cherche son bonnet. Un korrigan s'en sert comme sac à crêpes !",
      "Au fest-noz, Fred propose à l'Ankou une danse. Sa charrette fait déjà un malheur aux percussions !",
      "À La Feuillée, Fred offre un abattant à un korrigan. « Merci ! Enfin une porte pour ma maison de lutins ! »"
    ],
    coordinates: [48.3916742, -3.8555991],
    givesGifts: true,
    link: "https://github.com/FredericOlfa/TutoGithub/blob/main/book/CHAPTER_4.md"
  },
  {
    name: "Dirinon",
    chapter: "Chapitre V",
    description: "Fred offre des cadeaux à Traon Guilly, à Dirinon, et raconte une blague sur les abattants de toilettes.",
    jokes: [
      "À Dirinon, Fred offre un abattant à Eric Madec. « Merci, j'avais justement une place à pourvoir ! »",
      "Eric Madec demande à Fred s'il aime les crêpes. « Oui, mais chez Olfa, on évite de les fixer aux toilettes ! »",
      "À Traon Guilly, Fred arrive avec son cadeau. Eric Madec dit : « Entre, mais laisse le traîneau dehors ! »",
      "Fred propose à Eric Madec un duo au biniou. Eric choisit les crêpes : il connaît ses priorités !",
      "À Dirinon, Eric Madec demande à Fred si l'abattant est solide. « Chez Olfa, on ne plaisante pas avec les pauses ! »",
      "Fred invite Eric Madec au fest-noz. Il apporte son abattant : même les lutins ont besoin de souffler !",
      "Eric Madec montre un crabe à Fred. Le lutin lui offre une pince pour emballer les cadeaux !",
      "À Dirinon, Fred et Eric Madec font sauter les crêpes. Une atterrit sur l'abattant : « Voilà une place bien garnie ! »",
      "Eric Madec demande à Fred pourquoi il sourit. « J'ai trouvé Traon Guilly sans GPS et sans perdre mon cadeau ! »",
      "À Dirinon, Fred dit à Eric Madec : « Mon cadeau vient d'Olfa. Il est rond, pratique et ne mange pas tes crêpes ! »"
    ],
    coordinates: [48.4336455, -4.2782357],
    givesGifts: true,
    link: "https://github.com/FredericOlfa/TutoGithub/blob/main/book/CHAPTER_5.md"
  },
  {
    name: "Toulouse",
    chapter: "Chapitre VII",
    description: "Fred offre des cadeaux à Toulouse.",
    jokes: [
      "À Toulouse, Fred a offert un abattant à une saucisse. Elle lui a répondu : « Merci, mais je suis déjà bien enroulée ! »",
      "Fred demande un billet d'avion pour son abattant Olfa. À Toulouse, même son cadeau veut une place côté hublot !",
      "Fred goûte le cassoulet toulousain : « Voilà un plat qui donne envie de rester… près de son abattant ! »",
      "À Toulouse, Fred demande à un avion s'il a vu sa saucisse. « Désolé, je viens juste de décoller ! »",
      "Fred invite Emilie et Simon au cassoulet : son abattant Olfa attend sagement son tour dans le paquet cadeau !",
      "À Toulouse, Fred veut faire voler une saucisse. Bilan : pas d'avion, mais un beau lancer de repas !",
      "Fred propose un abattant à un pilote toulousain. « Merci, mais dans mon avion les sièges sont déjà attachés ! »",
      "Pourquoi Fred met-il son cassoulet dans une grande assiette à Toulouse ? Pour laisser la piste libre aux saucisses !",
      "À Toulouse, Fred emballe un abattant pour Emilie et Simon. Même le papier cadeau demande une ceinture de sécurité !",
      "Fred commande une saucisse de Toulouse avant son vol. Le serveur demande : « À emporter ? » — « Non, à embarquer ! »"
    ],
    coordinates: [43.6047, 1.4442],
    givesGifts: true,
    link: "https://github.com/FredericOlfa/TutoGithub/blob/main/book/CHAPTER_7.md"
  }
];
