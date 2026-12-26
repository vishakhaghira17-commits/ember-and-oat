export const CUR = '₹';

export const fmt = (n) => `${CUR}${Math.round(n)}`;

export const MENU = [
  {
    id: 'flat-white',
    n: 'Flat White',
    c: 'Hot Coffee',
    p: 180,
    kcal: 145,
    prepTime: '4 min',
    d: ['Eggless', 'Gluten-Free'],
    badge: 'Bestseller',
    img: 'https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=1000&q=80',
    t: 'Double ristretto under silky steamed milk.',
    details:
      'Pulled short for syrupy sweetness, our house Chikmagalur & Ethiopian blend meets velvety microfoam in a warm 180 ml ceramic cup. Balanced notes of toasted cocoa, caramel, and soft hazelnut without bitterness.',
    ingredients: ['Double ristretto espresso', 'Fresh steamed milk', 'Velvety microfoam'],
    recipe: [
      'Pull a 36 g double ristretto at 93°C until tiger-striped and syrupy.',
      'Steam cold milk to 58°C for glossy, paint-like microfoam.',
      'Pour low and steady to finish with a crisp rosette.',
    ],
    pairings: ['croissant', 'brownie', 'avo-toast'],
  },
  {
    id: 'cortado',
    n: 'Cortado',
    c: 'Hot Coffee',
    p: 160,
    kcal: 90,
    prepTime: '3 min',
    d: ['Eggless', 'Gluten-Free'],
    badge: 'Eggless',
    img: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=1000&q=80',
    t: 'Equal parts espresso and warm milk. Small and strong.',
    details:
      'Cut cleanly with just enough warm milk to soften espresso acidity while letting the roast shine front and centre. Served in a warm Gibraltar glass for an unhurried afternoon boost.',
    ingredients: ['Double espresso shot', 'Equal warm milk', 'Light foam layer'],
    recipe: [
      'Extract a balanced 40 g double espresso directly into a warmed glass.',
      'Texturize milk gently to 55°C with minimal air.',
      'Pour 1:1 over the espresso for a punchy, velvety sip.',
    ],
    pairings: ['brownie', 'croissant'],
  },
  {
    id: 'hazelnut-latte',
    n: 'Hazelnut Latte',
    c: 'Hot Coffee',
    p: 210,
    kcal: 225,
    prepTime: '4 min',
    d: ['Eggless'],
    badge: 'House Syrup',
    img: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=1000&q=80',
    t: 'House hazelnut syrup, espresso, steamed milk.',
    details:
      'Comfort in a cup. We roast whole hazelnuts in small batches, steep them with jaggery-kissed sugar syrup, and swirl it straight into espresso and creamy steamed milk.',
    ingredients: ['Double espresso', 'House hazelnut syrup', 'Steamed milk', 'Crushed toasted hazelnuts'],
    recipe: [
      'Measure 15 ml house-made hazelnut syrup into a pre-warmed mug.',
      'Pull fresh espresso directly onto the syrup to bloom the aroma.',
      'Top with silky steamed milk and a light hazelnut dust.',
    ],
    pairings: ['croissant', 'brownie'],
  },
  {
    id: 'cold-brew',
    n: 'Cold Brew',
    c: 'Iced Drinks',
    p: 220,
    kcal: 15,
    prepTime: '2 min',
    d: ['Vegan', 'Sugar-Free', 'Eggless', 'Gluten-Free'],
    badge: 'Bestseller',
    img: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=1000&q=80',
    t: 'Steeped for 18 hours. Clean, low acid, no sugar.',
    details:
      'Coarse-ground single-origin beans steeped slowly in filtered cold water for 18 full hours, then double-filtered for a crisp, tea-like finish with dark chocolate and dried cherry notes.',
    ingredients: ['Single-origin coarse roast', 'Filtered cold water', 'Crystal ice cubes'],
    recipe: [
      'Steep coarsely ground beans at a 1:8 ratio in chilled water for 18 hours.',
      'Strain through paper filter for clarity and smooth sweetness.',
      'Pour over clear crystal ice and serve chilled.',
    ],
    pairings: ['brownie', 'avo-toast', 'croissant'],
  },
  {
    id: 'iced-caramel',
    n: 'Iced Caramel Latte',
    c: 'Iced Drinks',
    p: 240,
    kcal: 240,
    prepTime: '4 min',
    d: ['Eggless'],
    badge: 'Bestseller',
    img: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=1000&q=80',
    t: 'Espresso, cold milk and burnt caramel over ice.',
    details:
      'Slow-cooked amber caramel with a pinch of sea salt swirled along chilled glass walls, layered with cold milk and crowned by a fresh shot of hot espresso.',
    ingredients: ['Fresh espresso shot', 'Chilled milk', 'Salted burnt caramel', 'Crystal ice'],
    recipe: [
      'Ribbon salted burnt caramel inside a tall glass packed with ice.',
      'Pour cold milk halfway up to build clean creamy layers.',
      'Float fresh espresso gently over the top before serving.',
    ],
    pairings: ['croissant', 'brownie'],
  },
  {
    id: 'espresso-tonic',
    n: 'Orange Espresso Tonic',
    c: 'Iced Drinks',
    p: 230,
    kcal: 95,
    prepTime: '3 min',
    d: ['Vegan', 'Eggless', 'Gluten-Free'],
    badge: 'Vegan',
    img: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=1000&q=80',
    t: 'Tonic, orange peel and a fast espresso shot.',
    details:
      'Sparkling, citrusy, and bright. Botanical tonic water meets freshly expressed Valencia orange peel and a brisk espresso float for our most refreshing afternoon pick-me-up.',
    ingredients: ['Chilled tonic water', 'Double espresso', 'Fresh orange peel', 'Ice cubes'],
    recipe: [
      'Fill a highball glass with ice and pour chilled botanical tonic.',
      'Express a strip of orange peel over the rim for citrus oils.',
      'Slowly float espresso off the back of a bar spoon for a dramatic layer.',
    ],
    pairings: ['avo-toast', 'croissant'],
  },
  {
    id: 'masala-chai',
    n: 'Masala Chai',
    c: 'Tea',
    p: 120,
    kcal: 115,
    prepTime: '6 min',
    d: ['Eggless', 'Gluten-Free'],
    badge: 'Bestseller',
    img: 'https://images.unsplash.com/photo-1571934811356-5cc061b6821f?auto=format&fit=crop&w=1000&q=80',
    t: 'Strong black tea simmered with ginger and cardamom.',
    details:
      'Made the proper stovetop way in small saucepans — crushed fresh ginger, green cardamom pods, whole clove, and malty Assam CTC leaves simmered gently with creamy milk.',
    ingredients: ['Assam black tea', 'Fresh crushed ginger', 'Green cardamom', 'Clove', 'Whole milk'],
    recipe: [
      'Lightly crush ginger, green cardamom, and a clove in a mortar.',
      'Simmer spices with water and Assam tea leaves until fragrant.',
      'Add milk, bring to a slow frothy rise, and strain hot into clay cups.',
    ],
    pairings: ['omelette-toast', 'croissant', 'brownie'],
  },
  {
    id: 'matcha-latte',
    n: 'Matcha Latte',
    c: 'Tea',
    p: 210,
    kcal: 155,
    prepTime: '4 min',
    d: ['Eggless', 'Gluten-Free'],
    badge: 'Gluten-Free',
    img: 'https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=1000&q=80',
    t: 'Ceremonial-grade matcha whisked into steamed milk.',
    details:
      'Vibrant stone-ground Uji matcha whisked traditionally with a bamboo chasen until smooth and frothy, poured over silky milk for natural calm focus with gentle sweetness.',
    ingredients: ['Ceremonial matcha powder', 'Warm filtered water', 'Steamed milk', 'Light honey drizzle'],
    recipe: [
      'Sift 2 g ceremonial matcha into a bowl to keep it silky smooth.',
      'Whisk vigorously with 75°C water in a zig-zag until micro-foam forms.',
      'Pour over steamed milk (delicious hot or iced with oat milk).',
    ],
    pairings: ['croissant', 'avo-toast'],
  },
  {
    id: 'croissant',
    n: 'Butter Croissant',
    c: 'Bakery',
    p: 140,
    kcal: 295,
    prepTime: '3 min',
    d: [],
    badge: 'Bestseller',
    img: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=1000&q=80',
    t: 'Baked every morning. Crisp outside, open inside.',
    details:
      'Slow-fermented for 48 hours and laminated with cultured Normandy-style butter for whisper-thin golden layers and a honeycomb crumb. Warmed lightly before serving.',
    ingredients: ['Wheat flour', 'Cultured butter', 'Whole milk', 'Sea salt', 'Egg wash'],
    recipe: [
      'Laminate chilled dough with cultured butter across three classic folds.',
      'Shape, cold-proof overnight, and brush lightly with golden egg wash.',
      'Bake at 200°C until shattered-crisp, amber, and fragrant.',
    ],
    pairings: ['flat-white', 'hazelnut-latte', 'masala-chai'],
  },
  {
    id: 'brownie',
    n: 'Walnut Brownie',
    c: 'Bakery',
    p: 160,
    kcal: 340,
    prepTime: '2 min',
    d: [],
    badge: 'Fresh Bake',
    img: 'https://images.unsplash.com/photo-1461009312844-e80697a81cc7?auto=format&fit=crop&w=1000&q=80',
    t: 'Dense, dark chocolate with toasted walnuts.',
    details:
      'Baked with 70% single-origin dark couverture, browned butter, and generously folded toasted Kashmiri walnuts for a crinkly crackle top and rich fudgy centre.',
    ingredients: ['70% dark chocolate', 'Browned butter', 'Toasted walnuts', 'Eggs', 'Wheat flour'],
    recipe: [
      'Melt dark chocolate with nutty browned butter until glossy.',
      'Fold in whisked sugar-eggs, flour, cocoa, and toasted walnuts.',
      'Bake just until the edges set and top crackles lightly.',
    ],
    pairings: ['cold-brew', 'flat-white', 'iced-caramel'],
  },
  {
    id: 'avo-toast',
    n: 'Avocado Toast',
    c: 'Breakfast/Snacks',
    p: 260,
    kcal: 320,
    prepTime: '8 min',
    d: ['Vegan', 'Eggless'],
    badge: 'Bestseller',
    img: 'https://images.unsplash.com/photo-1540914124281-342587941389?auto=format&fit=crop&w=1000&q=80',
    t: 'Sourdough, smashed avocado, chilli, lime.',
    details:
      'Thick-cut country sourdough toasted golden in olive oil, piled with ripe lemon-kissed smashed avocado, toasted sesame, flaky sea salt, and bright chilli flakes.',
    ingredients: ['Country sourdough', 'Ripe avocado', 'Fresh lime juice', 'Chilli flakes', 'Toasted sesame', 'Olive oil'],
    recipe: [
      'Toast a thick slab of country sourdough until crisp along the crust.',
      'Smash ripe avocado coarsely with lime juice and flaky sea salt.',
      'Top generously with chilli flakes, toasted sesame, and olive oil.',
    ],
    pairings: ['flat-white', 'cold-brew', 'matcha-latte'],
  },
  {
    id: 'omelette-toast',
    n: 'Masala Omelette Toast',
    c: 'Breakfast/Snacks',
    p: 220,
    kcal: 365,
    prepTime: '10 min',
    d: [],
    badge: 'All-Day',
    img: 'https://images.unsplash.com/photo-1563690449029-d6e1b8d6003d?auto=format&fit=crop&w=1000&q=80',
    t: 'Spiced three-egg omelette on buttered toast.',
    details:
      'Fluffy three-egg street-style omelette folded with finely diced shallots, green chilli, ripe tomato, fresh coriander, and toasted cumin on warm buttered sourdough.',
    ingredients: ['Free-range eggs', 'Red onion', 'Green chilli', 'Tomato', 'Fresh coriander', 'Buttered toast'],
    recipe: [
      'Whisk three eggs with chopped onions, tomato, chilli, turmeric, and coriander.',
      'Cook softly in a knob of melted butter so the edges stay lacy.',
      'Slide straight onto crisp buttered sourdough and serve hot.',
    ],
    pairings: ['masala-chai', 'cortado', 'cold-brew'],
  },
  {
    id: 'breakfast-combo',
    n: 'Morning Combo',
    c: 'Combos',
    p: 320,
    kcal: 440,
    prepTime: '5 min',
    d: [],
    badge: 'Before 11 AM',
    img: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=1000&q=80',
    t: 'Any hot coffee with a butter croissant.',
    details:
      'Our classic early-morning pairing: a freshly pulled hot coffee of your choice served alongside a flaky warm butter croissant fresh out of the deck oven.',
    ingredients: ['Choice of hot coffee', 'Fresh butter croissant', 'Steamed milk', 'Cultured butter'],
    recipe: [
      'Warm a morning-baked butter croissant to revive the flaky crust.',
      'Pull fresh espresso and steam silky milk to match your style.',
      'Serve side by side before 11 AM while the pastry is at its peak.',
    ],
    pairings: ['avo-toast', 'brownie'],
  },
  {
    id: 'study-pair',
    n: 'Study Pair',
    c: 'Combos',
    p: 380,
    kcal: 355,
    prepTime: '3 min',
    d: [],
    badge: 'Weekdays',
    img: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1000&q=80',
    t: 'Cold brew with a walnut brownie.',
    details:
      'Built for deep work afternoons: our smooth 18-hour cold brew balanced beside a rich, nutty dark chocolate walnut brownie for steady energy without the sugar crash.',
    ingredients: ['18-hour cold brew', 'Dark chocolate brownie', 'Toasted walnuts', 'Crystal ice'],
    recipe: [
      'Pour chilled double-filtered cold brew generously over crystal ice.',
      'Plate a room-temperature fudgy walnut brownie alongside.',
      'Find a power-outlet table and enjoy your weekday focus combo.',
    ],
    pairings: ['avo-toast', 'flat-white'],
  },
];

export const CATS = ['All', ...new Set(MENU.map((m) => m.c))];

export const DIETS = ['Vegan', 'Eggless', 'Sugar-Free', 'Gluten-Free'];

export const BESTSELLER_IDS = [
  'flat-white',
  'cold-brew',
  'masala-chai',
  'croissant',
  'avo-toast',
  'iced-caramel',
];

export const DRINK_CATEGORIES = ['Hot Coffee', 'Iced Drinks', 'Tea'];

export const CUSTOM_SIZES = [
  ['Small', 0],
  ['Regular', 30],
  ['Large', 60],
];

export const CUSTOM_MILKS = [
  ['Whole', 0],
  ['Oat', 40],
  ['Almond', 40],
  ['Soy', 30],
];

export const CUSTOM_SUGAR = [
  ['None', 0],
  ['Less', 0],
  ['Regular', 0],
];

export const CUSTOM_ICE = [
  ['Light', 0],
  ['Regular', 0],
  ['Extra', 0],
];

export const CUSTOM_ADDONS = [
  ['Extra shot', 50],
  ['Vanilla', 30],
  ['Caramel', 30],
];

export const tone = (i) => `t${i % 6}`;

export const getMenuIndex = (id) => MENU.findIndex((m) => m.id === id);
