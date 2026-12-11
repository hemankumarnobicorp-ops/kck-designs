import puttuBiriyaniImg from '../assets/signature/01-puttu-biriyani.jpg';
import kadalaCurryImg from '../assets/signature/02-kadala-curry.jpg';
import kappaFishCurryImg from '../assets/signature/03-kappa-fish-curry.jpg';
import cloudPuddingImg from '../assets/signature/04-cloud-pudding.jpg';
import passionFruitJuiceImg from '../assets/signature/05-passion-fruit-juice.jpg';

export interface SignatureDish {
  id: string;
  number: string;
  name: string;
  shortTitle: string;
  category: string;
  description: string;
  price: string;
  priceLabel: string;
  ropeTiltDeg: number;
  image: string;
  imageAlt: string;
}

export const SIGNATURE_SECTION_COPY = {
  eyebrow: 'A JOURNEY THROUGH KERALA',
  heading: 'Beyond the Menu',
  supportingCopy:
    "From the comforting traditions of Kerala's kitchens to flavours that linger long after the last bite, discover the dishes that celebrate our culinary heritage.",
  priceDisclaimer:
    'Proposed sample prices shown for presentation — editable and not confirmed current restaurant prices.',
  interactionHint: 'TAP OR CLICK ANY POLAROID TO TURN IT OVER',
} as const;

export const SIGNATURE_DISHES: SignatureDish[] = [
  {
    id: 'puttu-biriyani',
    number: '01',
    name: 'PUTTU BIRIYANI',
    shortTitle: 'Puttu Biriyani',
    category: 'KCK Heritage Speciality',
    description:
      "A beautiful meeting of Kerala's traditional steamed rice cakes and the rich, aromatic flavours of biriyani. Every layer brings together delicate textures, comforting spices and the nostalgia of a beloved regional favourite.",
    price: '₹495 onwards',
    priceLabel: 'Sample · Editable',
    ropeTiltDeg: 9.5,
    image: puttuBiriyaniImg,
    imageAlt:
      'Puttu Biriyani served with steamed rice cylinder, brass puttu maker, pappadam and banana leaf',
  },
  {
    id: 'kadala-curry',
    number: '02',
    name: 'KADALA CURRY',
    shortTitle: 'Kadala Curry',
    category: 'Traditional Kerala Favourite',
    description:
      'A timeless Kerala classic featuring black chickpeas simmered in a fragrant blend of coconut and traditional spices. Deeply comforting, wonderfully rich and made for the perfect pairing with puttu.',
    price: '₹395',
    priceLabel: 'Sample · Editable',
    ropeTiltDeg: 4.5,
    image: kadalaCurryImg,
    imageAlt:
      'Traditional Kerala black chickpea Kadala Curry garnished with curry leaves in a dark earthen bowl',
  },
  {
    id: 'kappa-kodampuli-fish-curry',
    number: '03',
    name: 'KAPPA & KODAMPULI FISH CURRY',
    shortTitle: 'Kappa & Fish Curry',
    category: 'Coastal Kerala Tradition',
    description:
      'Soft, comforting tapioca meets a bold Kerala fish curry, enriched with the distinctive tang of kodampuli and traditional spices. A memorable combination inspired by the coastal kitchens of Kerala.',
    price: '₹645',
    priceLabel: 'Sample · Editable',
    ropeTiltDeg: 0,
    image: kappaFishCurryImg,
    imageAlt:
      'Steamed turmeric-kissed Kerala kappa tapioca paired beside vibrant kodampuli coastal fish curry',
  },
  {
    id: 'cloud-pudding',
    number: '04',
    name: 'CLOUD PUDDING',
    shortTitle: 'Cloud Pudding',
    category: 'Signature Dessert',
    description:
      "A delicate tender coconut dessert with a soft, cloud-like texture. Light, silky and wonderfully nostalgic, this is a sweet expression of Kerala's love for simple ingredients and memorable flavours.",
    price: '₹295',
    priceLabel: 'Sample · Editable',
    ropeTiltDeg: -4.5,
    image: cloudPuddingImg,
    imageAlt:
      'Silky tender coconut Cloud Pudding resting on fresh banana leaf inside minimalist black vessels',
  },
  {
    id: 'passion-fruit-juice',
    number: '05',
    name: 'PASSION FRUIT JUICE',
    shortTitle: 'Passion Fruit Juice',
    category: 'Refreshing Selection',
    description:
      'A refreshing tropical pour with the distinctive sweet-and-tangy character of passion fruit. Bright, vibrant and wonderfully refreshing, it brings a fresh finish to the culinary journey.',
    price: '₹225',
    priceLabel: 'Sample · Editable',
    ropeTiltDeg: -9.5,
    image: passionFruitJuiceImg,
    imageAlt:
      'Chilled glass bottle and pouring glass filled with golden passion fruit juice and fresh seeds',
  },
];
