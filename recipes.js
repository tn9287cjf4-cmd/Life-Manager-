/* ==========================================================================
   LIFE MANAGER — Bibliothèque de recettes
   117 recettes chaudes classées par catégorie
   ========================================================================== */

window.RECIPE_LIBRARY = [
  // PÂTES (15)
  { name: 'Pâtes crémeuses au poulet', category: 'Pâtes', time: 25, ingredients: ['pâtes', 'poulet', 'crème', 'parmesan'] },
  { name: 'Spaghetti bolognaise', category: 'Pâtes', time: 30, ingredients: ['spaghetti', 'bœuf haché', 'tomate', 'oignon', 'parmesan'] },
  { name: 'Pâtes carbonara', category: 'Pâtes', time: 25, ingredients: ['spaghetti', 'lardons', 'œufs', 'parmesan'] },
  { name: 'Pâtes au pesto et poulet', category: 'Pâtes', time: 25, ingredients: ['pâtes', 'poulet', 'pesto', 'parmesan'] },
  { name: 'Penne au jambon et fromage', category: 'Pâtes', time: 20, ingredients: ['penne', 'jambon', 'crème', 'fromage'] },
  { name: 'Tagliatelles au saumon', category: 'Pâtes', time: 25, ingredients: ['tagliatelles', 'saumon', 'crème', 'citron'] },
  { name: 'Macaronis au fromage', category: 'Pâtes', time: 25, ingredients: ['macaronis', 'lait', 'cheddar', 'beurre'] },
  { name: 'Gnocchis à la crème et lardons', category: 'Pâtes', time: 20, ingredients: ['gnocchis', 'lardons', 'crème', 'parmesan'] },
  { name: 'Pâtes au thon et tomate', category: 'Pâtes', time: 20, ingredients: ['pâtes', 'thon', 'tomate', 'crème'] },
  { name: 'Pâtes au poulet et champignons', category: 'Pâtes', time: 25, ingredients: ['pâtes', 'poulet', 'champignons', 'crème'] },
  { name: 'Pâtes quatre fromages', category: 'Pâtes', time: 25, ingredients: ['pâtes', 'gorgonzola', 'parmesan', 'mozzarella', 'crème'] },
  { name: 'Pâtes aux boulettes', category: 'Pâtes', time: 35, ingredients: ['spaghetti', 'bœuf haché', 'tomate', 'parmesan', 'œuf'] },
  { name: 'Pâtes sauce tomate légumes', category: 'Pâtes', time: 30, ingredients: ['pâtes', 'tomate', 'carotte', 'courgette', 'crème'] },
  { name: 'Bolognaise aux légumes', category: 'Pâtes', time: 40, ingredients: ['bœuf haché', 'tomate', 'carotte', 'courgette', 'spaghetti'] },
  { name: 'Sauce crémeuse légumes et poulet', category: 'Pâtes', time: 30, ingredients: ['poulet', 'crème', 'carotte', 'courgette', 'pâtes'] },
  
  // RIZ (10)
  { name: 'Risotto au poulet', category: 'Riz', time: 35, ingredients: ['riz arborio', 'poulet', 'bouillon', 'parmesan', 'oignon'] },
  { name: 'Risotto aux champignons', category: 'Riz', time: 35, ingredients: ['riz arborio', 'champignons', 'bouillon', 'parmesan', 'oignon'] },
  { name: 'Riz sauté au poulet', category: 'Riz', time: 25, ingredients: ['riz', 'poulet', 'œufs', 'sauce soja', 'carotte'] },
  { name: 'Poulet curry et riz', category: 'Riz', time: 30, ingredients: ['poulet', 'riz', 'crème de coco', 'curry', 'oignon'] },
  { name: 'Poulet aigre-douce et riz', category: 'Riz', time: 30, ingredients: ['poulet', 'riz', 'sauce aigre-douce', 'poivron', 'ananas'] },
  { name: 'Boulettes sauce tomate et riz', category: 'Riz', time: 35, ingredients: ['bœuf haché', 'riz', 'tomate', 'chapelure', 'œuf'] },
  { name: 'Riz crémeux au jambon', category: 'Riz', time: 25, ingredients: ['riz', 'jambon', 'crème', 'fromage'] },
  { name: 'Paella simplifiée au poulet', category: 'Riz', time: 45, ingredients: ['riz', 'poulet', 'petits pois', 'poivron', 'bouillon'] },
  { name: 'Curry de pois chiches et riz', category: 'Riz', time: 30, ingredients: ['pois chiches', 'riz', 'tomate', 'lait de coco', 'curry'] },
  { name: 'Riz au thon gratiné', category: 'Riz', time: 30, ingredients: ['riz', 'thon', 'crème', 'fromage', 'maïs'] },
  
  // AU FOUR (20)
  { name: 'Lasagnes bolognaises', category: 'Four', time: 70, ingredients: ['feuilles de lasagne', 'bœuf haché', 'tomate', 'béchamel', 'fromage'] },
  { name: 'Gratin de pâtes au thon', category: 'Four', time: 35, ingredients: ['pâtes', 'thon', 'crème', 'tomate', 'fromage'] },
  { name: 'Hachis parmentier', category: 'Four', time: 55, ingredients: ['bœuf haché', 'pommes de terre', 'lait', 'beurre', 'oignon'] },
  { name: 'Gratin dauphinois', category: 'Four', time: 70, ingredients: ['pommes de terre', 'crème', 'lait', 'ail', 'fromage'] },
  { name: 'Pommes de terre farcies au jambon', category: 'Four', time: 55, ingredients: ['pommes de terre', 'jambon', 'crème', 'fromage'] },
  { name: 'Tartiflette', category: 'Four', time: 50, ingredients: ['pommes de terre', 'lardons', 'reblochon', 'oignon'] },
  { name: 'Raclette au four', category: 'Four', time: 35, ingredients: ['pommes de terre', 'fromage à raclette', 'jambon'] },
  { name: 'Poulet rôti et pommes grenailles', category: 'Four', time: 60, ingredients: ['poulet', 'pommes de terre', 'huile', 'herbes'] },
  { name: 'Poulet pané au four', category: 'Four', time: 35, ingredients: ['poulet', 'chapelure', 'parmesan', 'pommes de terre'] },
  { name: 'Pain de viande', category: 'Four', time: 60, ingredients: ['bœuf haché', 'œufs', 'chapelure', 'oignon', 'pommes de terre'] },
  { name: 'Quiche lorraine', category: 'Four', time: 45, ingredients: ['pâte brisée', 'lardons', 'œufs', 'crème', 'fromage'] },
  { name: 'Quiche poulet et fromage', category: 'Four', time: 45, ingredients: ['pâte brisée', 'poulet', 'œufs', 'crème', 'fromage'] },
  { name: 'Tarte tomate et mozzarella', category: 'Four', time: 35, ingredients: ['pâte feuilletée', 'tomate', 'mozzarella', 'moutarde'] },
  { name: 'Pizza jambon fromage', category: 'Four', time: 25, ingredients: ['pâte à pizza', 'tomate', 'jambon', 'mozzarella'] },
  { name: 'Pizza poulet barbecue', category: 'Four', time: 25, ingredients: ['pâte à pizza', 'poulet', 'sauce barbecue', 'mozzarella'] },
  { name: 'Gratin de chou-fleur', category: 'Four', time: 45, ingredients: ['chou-fleur', 'lait', 'farine', 'beurre', 'fromage'] },
  { name: 'Gratin de courgettes', category: 'Four', time: 40, ingredients: ['courgette', 'crème', 'œufs', 'fromage', 'chapelure'] },
  { name: 'Moussaka simplifiée', category: 'Four', time: 65, ingredients: ['aubergine', 'bœuf haché', 'tomate', 'béchamel', 'fromage'] },
  { name: 'Raviolis gratinés', category: 'Four', time: 30, ingredients: ['raviolis', 'tomate', 'mozzarella', 'parmesan'] },
  { name: 'Gratin de pommes de terre au poulet', category: 'Four', time: 50, ingredients: ['pommes de terre', 'poulet', 'crème', 'fromage'] },
  
  // CLASSIQUE (15)
  { name: 'Purée maison et saucisses', category: 'Classique', time: 30, ingredients: ['pommes de terre', 'saucisses', 'lait', 'beurre'] },
  { name: 'Steak haché, purée et sauce', category: 'Classique', time: 30, ingredients: ['steak haché', 'pommes de terre', 'lait', 'beurre', 'échalote'] },
  { name: 'Escalopes de poulet panées', category: 'Classique', time: 25, ingredients: ['poulet', 'chapelure', 'œufs', 'farine', 'pommes de terre'] },
  { name: 'Cordon bleu maison', category: 'Classique', time: 35, ingredients: ['poulet', 'jambon', 'fromage', 'chapelure', 'œufs'] },
  { name: 'Émincé de poulet à la moutarde', category: 'Classique', time: 25, ingredients: ['poulet', 'crème', 'moutarde', 'riz'] },
  { name: 'Poulet sauce champignons', category: 'Classique', time: 30, ingredients: ['poulet', 'champignons', 'crème', 'riz'] },
  { name: 'Poulet basquaise doux', category: 'Classique', time: 40, ingredients: ['poulet', 'poivron', 'tomate', 'riz', 'oignon'] },
  { name: 'Boulettes à la suédoise', category: 'Classique', time: 35, ingredients: ['bœuf haché', 'crème', 'bouillon', 'pommes de terre', 'chapelure'] },
  { name: 'Porc sauce moutarde', category: 'Classique', time: 30, ingredients: ['porc', 'crème', 'moutarde', 'riz'] },
  { name: 'Filet mignon sauce crème', category: 'Classique', time: 40, ingredients: ['filet mignon', 'crème', 'champignons', 'pommes de terre'] },
  { name: 'Côtelettes et pommes sautées', category: 'Classique', time: 30, ingredients: ['côtelettes de porc', 'pommes de terre', 'beurre', 'ail'] },
  { name: 'Burger maison chaud', category: 'Classique', time: 25, ingredients: ['pain burger', 'bœuf haché', 'cheddar', 'oignon', 'pommes de terre'] },
  { name: 'Polenta crémeuse et champignons', category: 'Classique', time: 30, ingredients: ['polenta', 'champignons', 'crème', 'parmesan'] },
  { name: 'Poulet à la crème et purée', category: 'Classique', time: 30, ingredients: ['poulet', 'crème', 'pommes de terre', 'lait', 'beurre'] },
  { name: 'Purée de carottes et pommes de terre', category: 'Classique', time: 30, ingredients: ['carotte', 'pommes de terre', 'lait', 'beurre'] },
  
  // ASIATIQUE (8)
  { name: 'Poulet au miel et soja', category: 'Asiatique', time: 25, ingredients: ['poulet', 'miel', 'sauce soja', 'riz', 'sésame'] },
  { name: 'Poulet tikka doux', category: 'Asiatique', time: 40, ingredients: ['poulet', 'yaourt', 'tomate', 'épices douces', 'riz'] },
  { name: 'Nouilles sautées au poulet', category: 'Asiatique', time: 25, ingredients: ['nouilles', 'poulet', 'sauce soja', 'carotte', 'poivron'] },
  { name: 'Nouilles sautées au bœuf', category: 'Asiatique', time: 25, ingredients: ['nouilles', 'bœuf', 'sauce soja', 'oignon', 'sésame'] },
  { name: 'Ramen express au poulet', category: 'Asiatique', time: 25, ingredients: ['nouilles', 'poulet', 'bouillon', 'œuf', 'sauce soja'] },
  { name: 'Bœuf teriyaki et riz', category: 'Asiatique', time: 25, ingredients: ['bœuf', 'sauce teriyaki', 'riz', 'sésame'] },
  { name: 'Sauté de porc au caramel', category: 'Asiatique', time: 35, ingredients: ['porc', 'sauce soja', 'sucre', 'ail', 'riz'] },
  { name: 'Nems au poulet et riz', category: 'Asiatique', time: 35, ingredients: ['feuilles de brick', 'poulet', 'vermicelles', 'carotte', 'riz'] },
  
  // POISSON (6)
  { name: 'Poisson pané et purée', category: 'Poisson', time: 25, ingredients: ['filets de poisson', 'chapelure', 'œufs', 'pommes de terre', 'lait'] },
  { name: 'Saumon au four et riz', category: 'Poisson', time: 30, ingredients: ['saumon', 'riz', 'citron', 'crème'] },
  { name: 'Cabillaud sauce citronnée', category: 'Poisson', time: 30, ingredients: ['cabillaud', 'crème', 'citron', 'pommes de terre'] },
  { name: 'Gratin de poisson et pommes de terre', category: 'Poisson', time: 45, ingredients: ['poisson blanc', 'pommes de terre', 'crème', 'fromage'] },
  { name: 'Crevettes à l\'ail et pâtes', category: 'Poisson', time: 20, ingredients: ['crevettes', 'pâtes', 'ail', 'crème', 'persil'] },
  { name: 'Curry de crevettes doux', category: 'Poisson', time: 25, ingredients: ['crevettes', 'lait de coco', 'curry doux', 'riz'] },
  
  // SOUPES (6)
  { name: 'Soupe veloutée de potiron', category: 'Soupe', time: 35, ingredients: ['potiron', 'pommes de terre', 'bouillon', 'crème'] },
  { name: 'Soupe de tomate mixée', category: 'Soupe', time: 30, ingredients: ['tomate', 'oignon', 'bouillon', 'crème'] },
  { name: 'Velouté de courgettes', category: 'Soupe', time: 30, ingredients: ['courgette', 'pommes de terre', 'bouillon', 'fromage frais'] },
  { name: 'Soupe poireaux pommes de terre', category: 'Soupe', time: 35, ingredients: ['poireau', 'pommes de terre', 'bouillon', 'crème'] },
  { name: 'Velouté carotte coco', category: 'Soupe', time: 30, ingredients: ['carotte', 'lait de coco', 'bouillon', 'curry doux'] },
  
  // ŒUFS (4)
  { name: 'Omelette jambon fromage', category: 'Œufs', time: 15, ingredients: ['œufs', 'jambon', 'fromage', 'beurre'] },
  { name: 'Œufs cocotte à la crème', category: 'Œufs', time: 20, ingredients: ['œufs', 'crème', 'fromage', 'pain'] },
  { name: 'Frittata pommes de terre et fromage', category: 'Œufs', time: 25, ingredients: ['œufs', 'pommes de terre', 'fromage', 'oignon'] },
  { name: 'Crêpes jambon fromage béchamel', category: 'Œufs', time: 35, ingredients: ['farine', 'lait', 'œufs', 'jambon', 'fromage'] },
  
  // WRAPS (4)
  { name: 'Wraps chauds au poulet', category: 'Wraps', time: 20, ingredients: ['tortillas', 'poulet', 'fromage', 'crème', 'épices douces'] },
  { name: 'Quesadillas au bœuf', category: 'Wraps', time: 20, ingredients: ['tortillas', 'bœuf haché', 'cheddar', 'tomate'] },
  { name: 'Burritos au poulet', category: 'Wraps', time: 30, ingredients: ['tortillas', 'poulet', 'riz', 'haricots rouges', 'fromage'] },
  { name: 'Fajitas de poulet douces', category: 'Wraps', time: 25, ingredients: ['tortillas', 'poulet', 'poivron', 'oignon', 'fromage'] },
  
  // MIJOTÉ (6)
  { name: 'Chili con carne doux', category: 'Mijoté', time: 40, ingredients: ['bœuf haché', 'haricots rouges', 'tomate', 'maïs', 'riz'] },
  { name: 'Saucisses et lentilles', category: 'Mijoté', time: 45, ingredients: ['saucisses', 'lentilles', 'carotte', 'oignon', 'bouillon'] },
  { name: 'Couscous chaud au poulet', category: 'Mijoté', time: 55, ingredients: ['semoule', 'poulet', 'carotte', 'courgette', 'pois chiches'] },
  { name: 'Semoule aux boulettes', category: 'Mijoté', time: 40, ingredients: ['semoule', 'boulettes', 'tomate', 'pois chiches', 'carotte'] },
  { name: 'Bœuf stroganoff', category: 'Mijoté', time: 40, ingredients: ['bœuf', 'champignons', 'crème', 'moutarde', 'riz'] },
  
  // DESSERTS (10)
  { name: 'Gâteau chaud au chocolat', category: 'Dessert', time: 40, ingredients: ['chocolat', 'beurre', 'œufs', 'sucre', 'farine'] },
  { name: 'Crumble pommes cannelle', category: 'Dessert', time: 40, ingredients: ['pommes', 'farine', 'beurre', 'sucre', 'cannelle'] },
  { name: 'Riz au lait vanillé', category: 'Dessert', time: 40, ingredients: ['riz rond', 'lait', 'sucre', 'vanille'] },
  { name: 'Pain perdu chaud', category: 'Dessert', time: 15, ingredients: ['pain', 'lait', 'œufs', 'sucre', 'cannelle'] },
  { name: 'Crêpes sucrées', category: 'Dessert', time: 30, ingredients: ['farine', 'lait', 'œufs', 'sucre', 'beurre'] },
  { name: 'Moelleux au chocolat', category: 'Dessert', time: 25, ingredients: ['chocolat', 'beurre', 'œufs', 'sucre', 'farine'] },
  { name: 'Pommes au four', category: 'Dessert', time: 35, ingredients: ['pommes', 'beurre', 'sucre', 'cannelle'] },
  { name: 'Clafoutis aux pommes', category: 'Dessert', time: 45, ingredients: ['pommes', 'œufs', 'lait', 'farine', 'sucre'] },
  { name: 'Gaufres maison', category: 'Dessert', time: 25, ingredients: ['farine', 'lait', 'œufs', 'beurre', 'sucre'] },
  { name: 'Pancakes salés au jambon', category: 'Dessert', time: 25, ingredients: ['farine', 'lait', 'œufs', 'jambon', 'fromage'] },
].map((r) => ({
  ...r,
  id: r.name.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-'),
  hot: r.category !== 'Dessert',
  steps: getDefaultSteps(r.category),
  note: r.category === 'Dessert' ? 'Dessert gourmand à adapter selon tes goûts.' : 'Recette chaude, à adapter selon tes goûts.',
}));

function getDefaultSteps(category) {
  const stepsByCategory = {
    'Pâtes': [
      'Fais cuire les pâtes dans une grande casserole d\'eau bouillante salée.',
      'Pendant ce temps, fais revenir les ingrédients principaux dans une poêle.',
      'Ajoute la sauce et mélange avec les pâtes égouttées.',
      'Rectifie l\'assaisonnement et sers chaud.',
    ],
    'Riz': [
      'Fais cuire le riz selon les indications du paquet.',
      'Fais revenir les ingrédients principaux dans une poêle.',
      'Ajoute les épices et un peu de bouillon si nécessaire.',
      'Laisse cuire jusqu\'à ce que tout soit tendre et sers avec le riz.',
    ],
    'Four': [
      'Préchauffe le four à 180°C.',
      'Prépare les ingrédients et dispose-les dans un plat.',
      'Ajoute la sauce ou la garniture indiquée.',
      'Enfourne 25 à 45 minutes jusqu\'à belle coloration.',
    ],
    'Soupe': [
      'Épluche et coupe les légumes.',
      'Fais revenir l\'oignon puis ajoute les ingrédients et le bouillon.',
      'Laisse mijoter jusqu\'à ce que les légumes soient tendres.',
      'Mixe finement, ajoute la crème et sers chaud.',
    ],
    'Asiatique': [
      'Prépare le riz ou les nouilles selon le paquet.',
      'Fais saisir la viande dans une poêle bien chaude.',
      'Ajoute la sauce et les garnitures, mélange quelques minutes.',
      'Sers immédiatement avec le riz ou les nouilles.',
    ],
    'Poisson': [
      'Prépare le poisson et les accompagnements.',
      'Fais cuire le riz ou les pommes de terre si nécessaire.',
      'Fais cuire le poisson à la poêle ou au four.',
      'Ajoute la sauce ou le citron et sers chaud.',
    ],
    'Dessert': [
      'Préchauffe le four à 180°C si nécessaire.',
      'Mélange les ingrédients dans l\'ordre.',
      'Fais cuire ou réchauffer selon la texture souhaitée.',
      'Laisse reposer quelques minutes avant de déguster.',
    ],
  };
  return stepsByCategory[category] || [
    'Prépare et coupe les ingrédients.',
    'Fais dorer les ingrédients principaux dans une poêle.',
    'Ajoute la sauce et les épices, laisse cuire.',
    'Prépare l\'accompagnement et sers chaud.',
  ];
}
