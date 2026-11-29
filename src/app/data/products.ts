import kangarobeHero from '../../imports/kangarobe-hero.jpg';
import vigilCard from '../../imports/vigil-card.jpg';

// Add a new entry here when NICU Baby Care supports another product.
// The header's Products menu and the /products page both read from this list.
export const products = [
  {
    slug: 'kangarobe',
    name: 'Kangarobe',
    to: '/products/kangarobe',
    image: kangarobeHero as string | undefined,
    imageAlt: 'A parent holding their baby skin to skin in the NICU while wearing the Kangarobe',
    summary: 'A garment worn by the parent during kangaroo care that keeps a baby’s breathing, feeding and IV lines secure.',
    stage: 'Our first product',
    inDevelopment: false,
    trademark: true,
  },
  {
    slug: 'vigil',
    name: 'Vigil',
    to: '/products/vigil',
    image: vigilCard as string | undefined,
    imageAlt: 'The Vigil prototype: a nurse’s phone app beside the mother’s Apple Watch',
    summary: 'A wrist-worn safety support concept to help mothers recovering from opioid use disorder stay awake while holding their babies in the NICU.',
    stage: 'Prototype · not yet tested',
    inDevelopment: true,
    trademark: false,
  },
];
