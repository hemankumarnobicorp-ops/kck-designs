import kallushaapImg from '../assets/dishes/01-kallushaap-kozhi-fry.jpg';
import malliPeralanImg from '../assets/dishes/02-chicken-malli-peralan.jpg';
import koorkaImg from '../assets/dishes/03-koorka-mezhukku-perattiyathu.jpg';
import chemmeenImg from '../assets/dishes/04-chemmeen-varattiyathu.jpg';
import idiErachiImg from '../assets/dishes/05-idi-erachi.jpg';
import coconutPrawnsImg from '../assets/dishes/06-coconut-prawns.jpg';
import chickenCutletImg from '../assets/dishes/07-chicken-cutlet.jpg';

export interface PlateCrop {
  cx: number;
  cy: number;
  scale: number;
}

export interface BackdropStyle {
  ribbonColor: string;
  ribbonOpacity: number;
  secondaryBlobColor: string;
  secondaryBlobOpacity: number;
  tertiaryColor: string;
  ribbonRotate: number;
  ribbonShiftX: number;
  ribbonShiftY: number;
  orbX: number;
  orbY: number;
}

export interface DishItem {
  id: string;
  number: string;
  name: string;
  shortName: string;
  titleLine1: string;
  titleLine2: string;
  eyebrow: string;
  category: string;
  /** Editable menu description */
  description: string;
  /** Editable proposed price displayed on menu & Chef's Selection card */
  price: string;
  /** Clearly marked as an editable proposed price */
  priceLabel: string;
  /**
   * Illustrative placeholder rating for layout presentation only.
   * Must remain labeled as a design placeholder unless replaced with verified scores.
   */
  illustrativeRating: string;
  ratingCaption: string;
  chefLabel: string;
  chefNote: string;
  tastingNotes: [string, string, string];
  pairings: string;
  image: string;
  imageAlt: string;
  plateCrop: PlateCrop;
  backdrop: BackdropStyle;
}

export const SHOWCASE_BRAND = {
  brandName: 'Kappa Chakka Kandhari',
  shortMark: 'KCK',
  subtitle: 'Authentic Kerala Kitchens',
  menuLabel: 'Curated Signature Menu',
  panelHeading: "CHEF'S SELECTION",
  placeholderNotice: 'Illustrative score · Design placeholder',
} as const;

/**
 * Centralized editable configuration for the seven showcase dishes.
 * Prices, descriptions, tasting notes, and illustrative layout ratings
 * can be updated directly here without touching UI components.
 */
export const DISHES: DishItem[] = [
  {
    id: 'kallushaap-kozhi-fry',
    number: '01',
    name: 'Kallushaap Kozhi Fry',
    shortName: 'Kallushaap Kozhi',
    titleLine1: 'Kallushaap',
    titleLine2: 'Kozhi Fry',
    eyebrow: 'FROM THE TODDY SHOP KITCHENS OF KERALA',
    category: 'Toddy Shop Kitchens',
    description:
      'Succulent chicken morsels crisp-fried in fiery toddy-shop spices, blistered green chillies and fragrant curry leaves.',
    price: '₹525',
    priceLabel: 'Proposed Menu Price',
    illustrativeRating: '4.9',
    ratingCaption: 'Illustrative Score · Placeholder',
    chefLabel: "Chef's Selection · Toddy Shop Classic",
    chefNote:
      'An unfiltered tribute to Kerala’s wayside kallushaap kitchens—bold red chilli warmth balanced with crushed garlic and fresh curry leaves.',
    tastingNotes: ['Slit green chilli heat', 'Fresh banana leaf aroma', 'Crisp spice-crusted sear'],
    pairings: 'Appam or flaky Malabar parotta',
    image: kallushaapImg,
    imageAlt:
      'Kallushaap Kozhi Fry served on a fresh banana leaf with sliced green chillies and curry leaves inside an earthen-toned ceramic bowl',
    plateCrop: { cx: 0.4966, cy: 0.5034, scale: 1.3017 },
    backdrop: {
      ribbonColor: '#873F2D',
      ribbonOpacity: 0.14,
      secondaryBlobColor: '#D8C5A8',
      secondaryBlobOpacity: 0.45,
      tertiaryColor: '#526044',
      ribbonRotate: -8,
      ribbonShiftX: 0,
      ribbonShiftY: 0,
      orbX: 72,
      orbY: 22,
    },
  },
  {
    id: 'chicken-malli-peralan',
    number: '02',
    name: 'Chicken Malli Peralan',
    shortName: 'Malli Peralan',
    titleLine1: 'Chicken',
    titleLine2: 'Malli Peralan',
    eyebrow: 'CRUSHED CORIANDER & GREEN HERB ROAST',
    category: 'Home Kitchen Heritage',
    description:
      'Tender chicken braised slowly in stone-ground coriander, green peppercorn paste and tempered curry leaf oil.',
    price: '₹495',
    priceLabel: 'Proposed Menu Price',
    illustrativeRating: '4.8',
    ratingCaption: 'Illustrative Score · Placeholder',
    chefLabel: "Chef's Selection · Garden Spice Note",
    chefNote:
      'Bright, herbaceous and aromatic rather than fiery—fresh green coriander clings gently to every piece over banana leaf.',
    tastingNotes: ['Fresh coriander & herb paste', 'Cracked Tellicherry pepper', 'Tempered curry leaves'],
    pairings: 'Puttu or steamed Kerala matta rice',
    image: malliPeralanImg,
    imageAlt:
      'Chicken Malli Peralan coated in green coriander and herb masala with curry leaves on a banana leaf',
    plateCrop: { cx: 0.4922, cy: 0.5107, scale: 1.4846 },
    backdrop: {
      ribbonColor: '#526044',
      ribbonOpacity: 0.16,
      secondaryBlobColor: '#D8C5A8',
      secondaryBlobOpacity: 0.42,
      tertiaryColor: '#B18A55',
      ribbonRotate: 5,
      ribbonShiftX: 28,
      ribbonShiftY: -18,
      orbX: 26,
      orbY: 74,
    },
  },
  {
    id: 'koorka-mezhukku-perattiyathu',
    number: '03',
    name: 'Koorka Mezhukku Perattiyathu',
    shortName: 'Koorka Mezhukku',
    titleLine1: 'Koorka Mezhukku',
    titleLine2: 'Perattiyathu',
    eyebrow: 'HEARTH-ROASTED SEASONAL TUBERS',
    category: 'Earthy Vegetarian',
    description:
      'Seasonal Kerala Chinese potatoes tossed slowly in cold-pressed coconut oil with roasted coconut gratings, shallots and green chilli.',
    price: '₹395',
    priceLabel: 'Proposed Menu Price',
    illustrativeRating: '4.7',
    ratingCaption: 'Illustrative Score · Placeholder',
    chefLabel: "Chef's Selection · Seasonal Harvest",
    chefNote:
      'Nutty, caramelized koorka cubes pan-finished until golden at the edges—an heirloom vegetarian side straight from Kerala family kitchens.',
    tastingNotes: ['Slow-roasted koorka tubers', 'Golden grated coconut', 'Warm coconut oil finish'],
    pairings: 'Kanji or red rice thoran platter',
    image: koorkaImg,
    imageAlt:
      'Koorka Mezhukku Perattiyathu with golden turmeric-tossed tubers, shredded masala and green chilli on banana leaf',
    plateCrop: { cx: 0.501, cy: 0.5083, scale: 1.1939 },
    backdrop: {
      ribbonColor: '#B18A55',
      ribbonOpacity: 0.16,
      secondaryBlobColor: '#526044',
      secondaryBlobOpacity: 0.14,
      tertiaryColor: '#D8C5A8',
      ribbonRotate: -3,
      ribbonShiftX: -20,
      ribbonShiftY: 22,
      orbX: 66,
      orbY: 76,
    },
  },
  {
    id: 'chemmeen-varattiyathu',
    number: '04',
    name: 'Chemmeen Varattiyathu',
    shortName: 'Chemmeen Roast',
    titleLine1: 'Chemmeen',
    titleLine2: 'Varattiyathu',
    eyebrow: 'FROM THE BACKWATER COASTAL KITCHENS',
    category: 'Coastal Signature',
    description:
      'Juicy tail-on prawns dry-roasted in caramelized shallot masala, smoky kodampuli extract and roasted red chillies.',
    price: '₹645',
    priceLabel: 'Proposed Menu Price',
    illustrativeRating: '4.9',
    ratingCaption: 'Illustrative Score · Placeholder',
    chefLabel: "Chef's Selection · Coastal Roast",
    chefNote:
      'Reduced patiently until the crimson shallot-kodampuli glaze coats every prawn without drowning its delicate coastal sweetness.',
    tastingNotes: ['Smoky kodampuli tang', 'Caramelized pearl shallots', 'Glossy dry-roast masala'],
    pairings: 'Nool puttu or steamed idiyappam',
    image: chemmeenImg,
    imageAlt:
      'Chemmeen Varattiyathu tail-on prawns glazed in deep red spiced onion masala with curry leaves on banana leaf',
    plateCrop: { cx: 0.4995, cy: 0.5073, scale: 1.1953 },
    backdrop: {
      ribbonColor: '#873F2D',
      ribbonOpacity: 0.17,
      secondaryBlobColor: '#B18A55',
      secondaryBlobOpacity: 0.22,
      tertiaryColor: '#D8C5A8',
      ribbonRotate: 9,
      ribbonShiftX: 16,
      ribbonShiftY: 10,
      orbX: 30,
      orbY: 24,
    },
  },
  {
    id: 'idi-erachi',
    number: '05',
    name: 'Idi Erachi',
    shortName: 'Idi Erachi',
    titleLine1: 'Traditional',
    titleLine2: 'Idi Erachi',
    eyebrow: 'HAND-POUNDED & SLOW-ROASTED CRAFT',
    category: 'Toddy Shop Craft',
    description:
      'Slow-dried and hand-pounded meat ribbons sautéed crisp in shallots, cracked black pepper and dark roasted masala.',
    price: '₹565',
    priceLabel: 'Proposed Menu Price',
    illustrativeRating: '4.8',
    ratingCaption: 'Illustrative Score · Placeholder',
    chefLabel: "Chef's Selection · Heritage Preparation",
    chefNote:
      "Pounded carefully by hand ('idi') to open delicate fibres that catch fragrant pepper-onion tempering in every forkful.",
    tastingNotes: ['Hand-pounded shredded texture', 'Roasted black peppercorn', 'Crackling curry leaves'],
    pairings: 'Kallappam or toddy-shop boiled tapioca',
    image: idiErachiImg,
    imageAlt:
      'Idi Erachi finely shredded slow-roasted spiced meat garnished with curry leaves on a banana leaf',
    plateCrop: { cx: 0.4946, cy: 0.5088, scale: 1.3605 },
    backdrop: {
      ribbonColor: '#D8C5A8',
      ribbonOpacity: 0.55,
      secondaryBlobColor: '#873F2D',
      secondaryBlobOpacity: 0.12,
      tertiaryColor: '#526044',
      ribbonRotate: -12,
      ribbonShiftX: -14,
      ribbonShiftY: -12,
      orbX: 78,
      orbY: 62,
    },
  },
  {
    id: 'coconut-prawns',
    number: '06',
    name: 'Coconut Prawns',
    shortName: 'Coconut Prawns',
    titleLine1: 'Golden',
    titleLine2: 'Coconut Prawns',
    eyebrow: 'CRISP ROASTED COCONUT CRUST',
    category: 'Coastal Crisp',
    description:
      'Spiced prawns dusted in golden roasted coconut crumble and aromatic Kerala spices, plated crisp with micro-herbs.',
    price: '₹625',
    priceLabel: 'Proposed Menu Price',
    illustrativeRating: '4.8',
    ratingCaption: 'Illustrative Score · Placeholder',
    chefLabel: "Chef's Selection · Textural Contrast",
    chefNote:
      'Delicate toasted coconut shards bring a light crunch that pairs effortlessly with sweet tiger prawns and warm coastal spice.',
    tastingNotes: ['Toasted spiced coconut snow', 'Tender sea-salted prawns', 'Crisp curry-leaf garnish'],
    pairings: 'Curried pineapple dip or chilled kokum spritz',
    image: coconutPrawnsImg,
    imageAlt:
      'Coconut Prawns crusted in golden roasted coconut arranged on parchment over a sage ceramic plate',
    plateCrop: { cx: 0.4995, cy: 0.5024, scale: 1.1843 },
    backdrop: {
      ribbonColor: '#526044',
      ribbonOpacity: 0.15,
      secondaryBlobColor: '#D8C5A8',
      secondaryBlobOpacity: 0.48,
      tertiaryColor: '#873F2D',
      ribbonRotate: 3,
      ribbonShiftX: 22,
      ribbonShiftY: 16,
      orbX: 24,
      orbY: 28,
    },
  },
  {
    id: 'chicken-cutlet',
    number: '07',
    name: 'Chicken Cutlet',
    shortName: 'Chicken Cutlet',
    titleLine1: 'Chicken',
    titleLine2: 'Cutlet',
    eyebrow: 'WITH SIGNATURE HOUSE BEETROOT SAUCE',
    category: 'Classic Small Plate',
    description:
      'Crisp breadcrumb-coated spiced minced chicken cutlets crafted nostalgic-style and paired with vibrant house beetroot sauce.',
    price: '₹495',
    priceLabel: 'Proposed Menu Price',
    illustrativeRating: '4.7',
    ratingCaption: 'Illustrative Score · Placeholder',
    chefLabel: "Chef's Selection · Nostalgic Bite",
    chefNote:
      'Evoking Kerala’s bakery tea-time tables—warm allspice, ginger-garlic and crisp golden crumbs beside velvet-tangy beetroot dip.',
    tastingNotes: ['Crisp crumb golden crust', 'Spiced chicken & herb filling', 'House beetroot dipping sauce'],
    pairings: 'Sulaimani black spiced tea or ginger lime',
    image: chickenCutletImg,
    imageAlt:
      'Three crisp golden Chicken Cutlets on parchment served alongside a ceramic ramekin of ruby beetroot sauce on a sage stoneware plate',
    plateCrop: { cx: 0.4893, cy: 0.5015, scale: 1.2629 },
    backdrop: {
      ribbonColor: '#873F2D',
      ribbonOpacity: 0.13,
      secondaryBlobColor: '#526044',
      secondaryBlobOpacity: 0.14,
      tertiaryColor: '#B18A55',
      ribbonRotate: -6,
      ribbonShiftX: 8,
      ribbonShiftY: -14,
      orbX: 70,
      orbY: 30,
    },
  },
];
