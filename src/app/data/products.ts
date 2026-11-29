import kangarobeHero from '../../imports/kangarobe-hero.jpg';

// Add a new entry here when NICU Baby Care supports another product.
// The header's Products menu and the /products page both read from this list.
export const products = [
  {
    slug: 'kangarobe',
    name: 'Kangarobe',
    to: '/products/kangarobe',
    image: kangarobeHero,
    imageAlt: 'A parent holding their baby skin to skin in the NICU while wearing the Kangarobe',
    summary: 'A garment worn by the parent during kangaroo care that keeps a baby’s breathing, feeding and IV lines secure.',
  },
];
