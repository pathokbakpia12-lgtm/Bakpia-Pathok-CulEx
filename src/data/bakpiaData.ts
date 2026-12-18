export interface TimelineEra {
  id: string;
  year: string;
  title: string;
  kicker: string;
  summary: string;
  detail: string;
  keyFactLabel: string;
  keyFactValue: string;
}

export interface AnatomyLayer {
  id: 'shell' | 'lamination' | 'core' | 'seal';
  index: string;
  name: string;
  javaneseTerm: string;
  thicknessMm: string;
  massSharePct: number;
  role: string;
  composition: string;
  thermalNote: string;
}

export interface CraftStage {
  step: string;
  title: string;
  duration: string;
  temperature: string;
  equipment: string;
  description: string;
  artisanTip: string;
}

export interface FlavorVariant {
  id: string;
  name: string;
  category: 'classic' | 'contemporary';
  eraIntroduced: string;
  shelfLifeDays: string;
  sweetness: number; // 1-5
  crispness: number; // 1-5
  moisture: number; // 1-5
  aromaNote: string;
  fillingBase: string;
}

export interface PathokHouse {
  number: string;
  founded: string;
  style: 'Basah (Soft & Tender)' | 'Kering (Crisp & Flaky)' | 'Hybrid Artisan';
  xPercent: number;
  ySide: 'north' | 'south';
  story: string;
  signatureVariant: string;
}

export interface QuizQuestion {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const IMAGES = {
  hero: '/src/assets/images/hero_bakpia_pathok_1797555088145.jpg',
  archive: '/src/assets/images/archive_kampung_pathok_1797555087204.jpg',
  roasting: '/src/assets/images/process_pan_roasting_1797555085764.jpg',
  ingredients: '/src/assets/images/ingredients_mung_bean_1797555085840.jpg',
  pavilion: '/src/assets/images/cul_ex_pavilion_craft_1797555089058.jpg',
};

export const KEY_METRICS = [
  { label: 'Pathok Adaptation Year', value: '1948', unit: 'Kampung Pathok, Yogyakarta' },
  { label: 'Laminated Crust Layers', value: '18–24', unit: 'Dual-dough folding cycle' },
  { label: 'Griddle Roasting Heat', value: '165°C', unit: 'Dual-side cast-iron pan' },
  { label: 'Artisan Portion Weight', value: '45 g', unit: '5.2 cm diameter medallion' },
];

export const TIMELINE_ERAS: TimelineEra[] = [
  {
    id: '1948',
    year: '1948',
    title: 'From Tou Luk Pia to Kampung Pathok',
    kicker: 'Chinese–Javanese Culinary Acculturation',
    summary:
      'Chinese-Indonesian baker Kwik Sun Kwok began crafting round pastries in a rented home in Kampung Pathok, Yogyakarta, drawing from Fujianese Tou Luk Pia.',
    detail:
      'Originally, "bak" meant meat and "pia" meant pastry in Hokkien. To resonate with local Javanese neighbors and Muslim dietary traditions, pork and lard were respectfully replaced with steamed yellow mung bean paste and plant-based oil.',
    keyFactLabel: 'Etymological Shift',
    keyFactValue: 'Bak (Meat) + Pia (Pastry) -> Halal Mung Bean Confection',
  },
  {
    id: '1960s',
    year: '1960s',
    title: 'Neighborhood Apprenticeships & Home Kitchens',
    kicker: 'Communal Craft Diffusion',
    summary:
      'Local residents working alongside early Pathok bakers learned the dual-dough lamination technique and opened family-run kitchens along the same lane.',
    detail:
      'Rather than guarding recipes as industrial secrets, the craft spread organically through kinship and apprenticeship in Ngampilan district, establishing Pathok as Yogyakarta’s living pastry quarter.',
    keyFactLabel: 'Production Model',
    keyFactValue: 'Home-scale charcoal & kerosene griddle hearths',
  },
  {
    id: '1980s',
    year: '1980s',
    title: 'The House-Number Identity Code',
    kicker: 'Jalan AIP II KS Tubun Branding',
    summary:
      'As domestic travelers sought authentic souvenirs, bakers stamped simple cardboard boxes with their street house numbers—25, 75, 145—instead of commercial names.',
    detail:
      'Because dozens of families baked nearly identical pastries on the same street, house numbers became trusted geographic markers of provenance and oven freshness.',
    keyFactLabel: 'Packaging Shift',
    keyFactValue: 'Bamboo besek baskets -> Numbered kraft & litho boxes',
  },
  {
    id: '2000s',
    year: '2000s',
    title: 'Texture Bifurcation & New Fillings',
    kicker: 'Basah vs. Kering Craft Evolution',
    summary:
      'Bakers diverged into soft, moist "bakpia basah" (short shelf life, melt-in-mouth skin) and crisp, flaky "bakpia kering" engineered for wider travel.',
    detail:
      'Cheese, dark chocolate, purple sweet potato, and green tea fillings joined classic mung bean, broadening appeal among younger generations while keeping the hand-pinched silhouette intact.',
    keyFactLabel: 'Shelf-Life Expansion',
    keyFactValue: '4 days (classic basah) -> 10–14 days (dry-baked kering)',
  },
  {
    id: 'today',
    year: 'Today',
    title: 'Living Heritage at Cul.Ex',
    kicker: 'Intangible Cultural Documentation',
    summary:
      'Recognized as an emblem of Yogyakarta hospitality, Bakpia Pathok is showcased at Cul.Ex as a case study in peaceful cultural synthesis and micro-enterprise resilience.',
    detail:
      'Contemporary artisans now pair heritage wood-and-iron griddle instincts with transparent sourcing, preserving the hand-pinched navel mark that distinguishes true Pathok craftsmanship.',
    keyFactLabel: 'Exhibition Status',
    keyFactValue: 'Cul.Ex Featured Culinary Artifact · Pavilion B',
  },
];

export const ANATOMY_LAYERS: AnatomyLayer[] = [
  {
    id: 'shell',
    index: '01',
    name: 'Blistered Outer Crust',
    javaneseTerm: 'Kulit Luar Panggang',
    thicknessMm: '0.8 mm',
    massSharePct: 18,
    role: 'Provides the delicate, lightly browned toasted surface with micro-flakes that shatter gently on the first bite.',
    composition: 'Low-protein wheat flour, cane sugar syrup, water, sea salt',
    thermalNote: 'Maillard browning develops at 160–170°C through direct contact with the seasoned iron plate.',
  },
  {
    id: 'lamination',
    index: '02',
    name: 'Oil-Laminated Inner Layers',
    javaneseTerm: 'Adonan Minyak (Lapisan B)',
    thicknessMm: '1.6 mm',
    massSharePct: 22,
    role: 'Creates 18–24 paper-thin separation sheets inside the wall without butter, yielding a tender yet structured crumb.',
    composition: 'Wheat flour bound strictly with coconut or vegetable oil (no water)',
    thermalNote: 'Steam from the inner filling pushes the oil-coated sheets apart during pan roasting.',
  },
  {
    id: 'core',
    index: '03',
    name: 'Steamed Mung Bean Core',
    javaneseTerm: 'Isian Kumbu Kacang Hijau',
    thicknessMm: '16.5 mm',
    massSharePct: 54,
    role: 'Delivers nutty warmth, dense velvety moisture, and balanced sweetness as the true aromatic heart of the pastry.',
    composition: 'Split peeled mung beans, granulated sugar, pandan leaf infusion, coconut oil',
    thermalNote: 'Cooked down slowly prior to wrapping so internal moisture remains stable post-roast.',
  },
  {
    id: 'seal',
    index: '04',
    name: 'Hand-Pinched Navel Seal',
    javaneseTerm: 'Pusat Lipatan Tangan',
    thicknessMm: '2.1 mm',
    massSharePct: 6,
    role: 'Locks steam inside during baking and gives every authentic Bakpia Pathok its signature dimpled underside.',
    composition: 'Gathered pleated edges of the dual-dough wrapper',
    thermalNote: 'Placed face-down first on the griddle so the pleat fuses cleanly before flipping.',
  },
];

export const CRAFT_STAGES: CraftStage[] = [
  {
    step: '01',
    title: 'Hulling & Overnight Soaking',
    duration: '8–10 hrs',
    temperature: '26°C Ambient',
    equipment: 'Earthenware soaking vats',
    description:
      'Whole green mung beans are soaked, rubbed to shed their fibrous green hulls, and rinsed until only pale golden split kernels remain.',
    artisanTip: 'Removing 100% of the outer skin prevents bitterness and ensures a silky, pale-gold paste.',
  },
  {
    step: '02',
    title: 'Bamboo Steaming & Milling',
    duration: '45 mins',
    temperature: '100°C Steam',
    equipment: 'Woven bamboo dandang steamer',
    description:
      'Hydrated kernels are steamed over fragrant pandan water until floury-soft, then milled and caramelized slowly with sugar and a pinch of salt.',
    artisanTip: 'The paste is kneaded over low heat until it pulls cleanly away from the copper or iron pan.',
  },
  {
    step: '03',
    title: 'Dual-Dough Lamination',
    duration: '30 mins',
    temperature: '28°C Rest',
    equipment: 'Marble slab & wooden rolling pin',
    description:
      'Bakers wrap an oil-and-flour paste (Adonan B) inside an elastic water-and-flour dough (Adonan A), rolling and folding to build thin alternating sheets.',
    artisanTip: 'Resting the laminated logs for 15 minutes relaxes gluten so the wrapper stretches without tearing.',
  },
  {
    step: '04',
    title: 'Portioning & Hand-Pinching',
    duration: '20 mins / batch',
    temperature: 'Room Temp',
    equipment: 'Hand-calibrated 25 g core balls',
    description:
      'Each chilled mung bean sphere is centered on a flattened dough disc, cupped in the palm, and pleated shut with a single practiced thumb twist.',
    artisanTip: 'Excess dough at the pinch point is pinched off to avoid a thick, doughy base.',
  },
  {
    step: '05',
    title: 'Dual-Side Griddle Roasting',
    duration: '14–16 mins',
    temperature: '165°C Plate',
    equipment: 'Seasoned cast-iron flat griddle',
    description:
      'Medallions are placed seam-side down on a dry iron griddle, pressed lightly to flatten the crown, and flipped gently with bamboo tongs.',
    artisanTip: 'Listening for the quiet hiss of escaping steam tells an experienced baker when to turn.',
  },
];

export const FLAVOR_VARIANTS: FlavorVariant[] = [
  {
    id: 'kacang-hijau',
    name: 'Kacang Hijau (Original Mung Bean)',
    category: 'classic',
    eraIntroduced: '1948',
    shelfLifeDays: '4–5 days',
    sweetness: 3,
    crispness: 3,
    moisture: 4,
    aromaNote: 'Toasted wheat, warm pandan, earthy sweet legume',
    fillingBase: 'Peeled split yellow mung bean paste',
  },
  {
    id: 'kumbu-hitam',
    name: 'Kumbu Hitam (Black Azuki Bean)',
    category: 'classic',
    eraIntroduced: '1970s',
    shelfLifeDays: '5–6 days',
    sweetness: 4,
    crispness: 3,
    moisture: 4,
    aromaNote: 'Deep molasses caramel, roasted red-black bean',
    fillingBase: 'Slow-cooked black bean & palm sugar paste',
  },
  {
    id: 'keju',
    name: 'Keju (Savory Aged Cheddar)',
    category: 'contemporary',
    eraIntroduced: '1998',
    shelfLifeDays: '7–10 days',
    sweetness: 2,
    crispness: 4,
    moisture: 3,
    aromaNote: 'Salted butter, nutty cheddar, crisp flaky edge',
    fillingBase: 'Grated cheddar folded with milk solids & sugar',
  },
  {
    id: 'cokelat',
    name: 'Cokelat (Javanese Cocoa)',
    category: 'contemporary',
    eraIntroduced: '2001',
    shelfLifeDays: '7–10 days',
    sweetness: 4,
    crispness: 4,
    moisture: 3,
    aromaNote: 'Bittersweet roasted cacao, warm pastry crust',
    fillingBase: 'Dark cocoa paste blended with condensed milk',
  },
  {
    id: 'ubi-ungu',
    name: 'Ubi Ungu (Purple Sweet Potato)',
    category: 'contemporary',
    eraIntroduced: '2012',
    shelfLifeDays: '4–5 days',
    sweetness: 3,
    crispness: 2,
    moisture: 5,
    aromaNote: 'Floral tuber sweetness, velvety moist crumb',
    fillingBase: 'Steamed purple yam mashed with coconut milk',
  },
  {
    id: 'durian',
    name: 'Durian (Caramelized Montong)',
    category: 'contemporary',
    eraIntroduced: '2015',
    shelfLifeDays: '4 days',
    sweetness: 5,
    crispness: 2,
    moisture: 5,
    aromaNote: 'Rich tropical custard, bold caramelized fruit',
    fillingBase: 'Reduced durian pulp with white mung bean binder',
  },
];

export const PATHOK_HOUSES: PathokHouse[] = [
  {
    number: 'No. 75',
    founded: '1948',
    style: 'Basah (Soft & Tender)',
    xPercent: 18,
    ySide: 'north',
    story:
      'Widely regarded as the pioneer house in Kampung Pathok, preserving the direct lineage of Kwik Sun Kwok’s original mung bean recipe and slow griddle roast.',
    signatureVariant: 'Classic Kacang Hijau Basah',
  },
  {
    number: 'No. 25',
    founded: '1981',
    style: 'Basah (Soft & Tender)',
    xPercent: 38,
    ySide: 'south',
    story:
      'Popularized warm-out-of-the-oven counter sales and helped transform the Pathok street number into an unmistakable regional gift emblem.',
    signatureVariant: 'Warm Mung Bean & Savory Cheese',
  },
  {
    number: 'No. 145',
    founded: '1987',
    style: 'Kering (Crisp & Flaky)',
    xPercent: 60,
    ySide: 'north',
    story:
      'Known for thin, audibly flaky pastry layers and slightly lower moisture content so boxes survive multi-day train journeys across Java.',
    signatureVariant: 'Crisp Kumbu Hitam & Chocolate',
  },
  {
    number: 'No. 88',
    founded: '1994',
    style: 'Hybrid Artisan',
    xPercent: 80,
    ySide: 'south',
    story:
      'Bridges heritage laminated dough with botanical infusions like pandan-coconut and roasted sesame while maintaining hand-pinched sealing.',
    signatureVariant: 'Pandan Mung Bean & Sesame',
  },
];

export const CUL_EX_SCHEDULE = [
  {
    time: '10:00 – 11:30',
    title: 'Opening Exhibition & Etymology Talk',
    host: 'Cul.Ex Curatorial Team',
    location: 'Pavilion Hall B · Booth 04',
  },
  {
    time: '13:00 – 14:30',
    title: 'Live Cast-Iron Griddle Roasting Demo',
    host: 'Pathok Artisan Guild',
    location: 'Hearth Stage · Booth 04',
  },
  {
    time: '15:30 – 17:00',
    title: 'Guided Tasting: Basah vs. Kering Flight',
    host: 'Yogyakarta Culinary Archive',
    location: 'Tasting Counter · Booth 04',
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    prompt: 'What does the Hokkien term "bak" in "bakpia" literally translate to?',
    options: ['Sweet bean', 'Meat', 'Bamboo leaf', 'Steamed wheat'],
    correctIndex: 1,
    explanation:
      'In Hokkien, "bak" means meat (historically pork) and "pia" means pastry. In Yogyakarta, it was adapted with halal mung bean paste.',
  },
  {
    id: 'q2',
    prompt: 'Why do historic Bakpia Pathok brands carry numbers such as 25, 75, and 145?',
    options: [
      'They indicate the number of pastry layers',
      'They represent government quality grades',
      'They are the literal street house numbers of the bakeries',
      'They mark the year each recipe was patented',
    ],
    correctIndex: 2,
    explanation:
      'Bakers along Jalan Pathuk (now Jalan AIP II KS Tubun) stamped their house numbers on boxes so returning travelers could locate their favorite kitchen.',
  },
  {
    id: 'q3',
    prompt: 'How does Bakpia Pathok achieve its flaky layered wall without dairy butter?',
    options: [
      'By deep-frying the outer shell first',
      'By laminating a water-flour dough (Adonan A) with an oil-flour dough (Adonan B)',
      'By whipping egg whites into the flour',
      'By proofing the dough with baker’s yeast overnight',
    ],
    correctIndex: 1,
    explanation:
      'Encasing an oil-bound flour paste inside an elastic water-flour dough creates 18–24 thin separation layers as steam expands on the griddle.',
  },
  {
    id: 'q4',
    prompt: 'What distinguishes "Bakpia Basah" from "Bakpia Kering"?',
    options: [
      'Basah is steamed instead of roasted',
      'Basah has a softer, moister skin and shorter 4–5 day shelf life',
      'Kering uses rice flour instead of wheat flour',
      'Kering contains no sweet filling',
    ],
    correctIndex: 1,
    explanation:
      'Bakpia Basah prioritizes tender, melt-in-the-mouth freshness right off the griddle, whereas Bakpia Kering is baked drier for crisp layers and longer travel.',
  },
];
