// Add new destinations in story order: latitude, longitude and chapter link.
const places = [
  {
    name: "Signy-le-Petit",
    chapter: "Chapitre II",
    description: "Fred prépare ses cadeaux de Noël : des abattants de WC décorés pour Noël.",
    joke: "Pourquoi les abattants de Noël ne se disputent-ils jamais ? Parce qu'ils préfèrent rester bien posés !",
    coordinates: [49.9037976, 4.2787584],
    link: "https://github.com/FredericOlfa/TutoGithub/blob/main/book/CHAPTER_2.md"
  },
  {
    name: "Houldizy",
    chapter: "Chapitre III",
    description: "Fred offre des cadeaux à Houldizy.",
    joke: "Pourquoi Rimbault a-t-il installé son camp de base à Houldizy ? Pour avoir un bon siège avant l'expédition !",
    coordinates: [49.8123, 4.6721],
    givesGifts: true,
    link: "https://github.com/FredericOlfa/TutoGithub/blob/main/book/CHAPTER_3.md"
  },
  {
    name: "La Feuillée",
    chapter: "Chapitre IV",
    description: "Fred offre des cadeaux à La Feuillée.",
    joke: "Pourquoi les crêpes de La Feuillée ne racontent-elles jamais de secrets ? Parce qu'elles finissent toujours par tout retourner !",
    coordinates: [48.3916742, -3.8555991],
    givesGifts: true,
    link: "https://github.com/FredericOlfa/TutoGithub/blob/main/book/CHAPTER_4.md"
  },
  {
    name: "La Roche-Maurice",
    chapter: "Chapitre VI",
    description: "Fred offre des cadeaux à La Roche-Maurice.",
    joke: "Pourquoi l'abattant de La Roche Maurice aime-t-il les crêpes ? Parce qu'elles sont rondes et qu'elles ne lui prennent jamais sa place !",
    coordinates: [48.4719455, -4.2035505],
    givesGifts: true,
    link: "https://github.com/FredericOlfa/TutoGithub/blob/main/book/CHAPTER_6.md"
  },
  {
    name: "La Feuillée",
    chapter: "Retour à La Feuillée",
    description: "Fred repasse à La Feuillée avant de poursuivre son voyage.",
    joke: "Pourquoi le biniou accompagne-t-il les crêpes ? Pour leur donner un air de fête !",
    coordinates: [48.3916742, -3.8555991],
    givesGifts: true,
    link: "https://github.com/FredericOlfa/TutoGithub/blob/main/book/CHAPTER_4.md"
  },
  {
    name: "Dirinon",
    chapter: "Chapitre V",
    description: "Fred offre des cadeaux à Traon Guilly, à Dirinon, et raconte une blague sur les abattants de toilettes.",
    joke: "Pourquoi le lutin a-t-il apporté un abattant de toilettes ? Pour que chacun ait une place assise !",
    coordinates: [48.4336455, -4.2782357],
    givesGifts: true,
    link: "https://github.com/FredericOlfa/TutoGithub/blob/main/book/CHAPTER_5.md"
  },
  {
    name: "Toulouse",
    chapter: "Chapitre VII",
    description: "Fred offre des cadeaux à Toulouse.",
    joke: "Pourquoi la saucisse de Toulouse ne s'assoit-elle jamais sur un abattant ? Parce qu'elle préfère être dans son assiette !",
    coordinates: [43.6047, 1.4442],
    givesGifts: true,
    link: "https://github.com/FredericOlfa/TutoGithub/blob/main/book/CHAPTER_7.md"
  }
];
