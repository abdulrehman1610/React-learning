import heroBurgerImg from '../assets/hero-burger.png'
import signatureBurgerImg from '../assets/burger-signature.png'
import chickenBurgerImg from '../assets/burger-chicken.png'

export const HERO_BURGERS = [
  {
    id: 'signature-double',
    shortName: 'Signature Burger',
    calloutName: 'SIGNATURE DOUBLE\nCHEESEBURGER',
    price: '$8.99',
    description:
      'Big, juicy burgers stacked high with bold flavors, fresh ingredients, and plenty of attitude.',
    heroImage: heroBurgerImg,
    thumbImage: signatureBurgerImg,
    isBoxHero: true,
  },
  {
    id: 'crispy-chicken',
    shortName: 'Crispy Chicken',
    calloutName: 'CRISPY BUTTERMILK\nCHICKEN',
    price: '$8.49',
    description:
      'Golden double-dredged buttermilk chicken stacked with crunchy pickles, fresh lettuce, and creamy house sauce.',
    heroImage: chickenBurgerImg,
    thumbImage: chickenBurgerImg,
    isBoxHero: false,
  },
  {
    id: 'smoky-bacon',
    shortName: 'Smoky Bacon',
    calloutName: 'SMOKY BACON\nDOUBLE SMASH',
    price: '$9.99',
    description:
      'Crispy hardwood bacon, twin seared smash patties, melted aged cheddar, and our smoky signature glaze.',
    heroImage: signatureBurgerImg,
    thumbImage: signatureBurgerImg,
    isBoxHero: false,
  },
]

export const HERO_TICKER_ITEMS = [
  'BUNS OUT. FLAVORS IN. 🍔',
  'EXTRA CHEESE, ALWAYS',
  'BIG BITES ONLY',
  'FRESH OFF THE GRILL. STACKED HIGH',
]
