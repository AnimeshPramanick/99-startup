export interface DessertProduct {
  id: string;
  name: string;
  shortName: string;
  description: string;
  image: string;
  imageAlt: string;
  /** Editable price placeholder — replace with confirmed INR price e.g. "₹120" */
  priceLabel: string;
  available: boolean;
  flavorTag: string;
}

export interface GalleryItem {
  id: string;
  image: string;
  alt: string;
  caption: string;
}

export const SITE_CONFIG = {
  brandName: '99 Startup',
  brandShort: '99',
  tagline: 'Little cups. Big happy moments.',
  heroHeadline: 'Good mood. Great mousse.',
  heroDescription:
    'Fresh, creamy dessert cups served around Maidan, Kolkata. Simple ingredients, crafted daily.',
  cityLabel: 'Maidan, Kolkata, West Bengal',
  /**
   * BUSINESS CONTACT & LINKS (EDITABLE)
   * Update whatsappNumber in international format without '+' or spaces (e.g. '9198XXXXXXXX')
   */
  whatsappNumber: '919876543210',
  displayPhone: '+91 98765 43210 (Demo)',
  instagramHandle: '@99startup',
  instagramUrl: 'https://www.instagram.com/',
  googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Maidan+Kolkata+West+Bengal',

  /**
   * DAILY CART STATUS PLACEHOLDERS (EDITABLE)
   * Because the 99 Startup cart moves around Maidan, update these daily as needed.
   */
  sellingHours: '4:00 PM – 8:30 PM (Evening hours, weather permitting)',
  currentLocationUpdate:
    'Around Maidan Greens, Kolkata. Our exact spot shifts daily — message us on WhatsApp to check where we are parked today.',
  availabilityNote: 'No fixed storefront — find our cart in person around Maidan.',

  /**
   * DESSERT MENU (EDITABLE)
   * Toggle `available: false` to hide any item, or update `image` and `priceLabel`.
   */
  products: [
    {
      id: 'kitkat-choco-mousse',
      name: 'KitKat Choco Mousse',
      shortName: 'KitKat Choco',
      description: 'Silky chocolate mousse layered with crisp KitKat wafer crunch.',
      image: '/images/kitkat-choco-mousse.jpg',
      imageAlt: 'Clear cup of KitKat Choco Mousse with chocolate layers, cream swirl and KitKat wafer pieces',
      priceLabel: 'Ask at cart',
      available: true,
      flavorTag: 'Cocoa & Wafer',
    },
    {
      id: 'oreo-velvet-mousse',
      name: 'Oreo Velvet Mousse',
      shortName: 'Oreo Velvet',
      description: 'Smooth cookies-and-cream mousse loaded with crushed Oreo crumbs.',
      image: '/images/oreo-velvet-mousse.jpg',
      imageAlt: 'Clear cup of Oreo Velvet Mousse with cookies-and-cream layers, crumbs and Oreo biscuit on top',
      priceLabel: 'Ask at cart',
      available: true,
      flavorTag: 'Cookies & Cream',
    },
    {
      id: 'mango-vanilla-mousse',
      name: 'Mango Vanilla Mousse',
      shortName: 'Mango Vanilla',
      description: 'Bright mango mousse paired with creamy vanilla layers.',
      image: '/images/mango-vanilla-mousse.jpg',
      imageAlt: 'Clear cup of Mango Vanilla Mousse with golden mango layers, cream and diced mango cubes',
      priceLabel: 'Ask at cart',
      available: true,
      flavorTag: 'Mango & Vanilla',
    },
    {
      id: 'tiramisu',
      name: 'Tiramisu',
      shortName: 'Tiramisu',
      description: 'Mascarpone cream kissed with espresso and dusted with rich cocoa.',
      image: '/images/tiramisu-cup.jpg',
      imageAlt: 'Clear cup of Tiramisu with mascarpone layers and dark cocoa dusting',
      priceLabel: 'Ask at cart',
      available: true,
      flavorTag: 'Espresso & Cocoa',
    },
  ] satisfies DessertProduct[],

  galleryItems: [
    {
      id: 'gal-1',
      image: '/images/kitkat-choco-mousse.jpg',
      alt: 'KitKat Choco Mousse cup close-up',
      caption: 'KitKat Choco Mousse',
    },
    {
      id: 'gal-2',
      image: '/images/gallery-flatlay.jpg',
      alt: 'Overhead flatlay of all four mousse cups with spoons',
      caption: 'The full lineup',
    },
    {
      id: 'gal-3',
      image: '/images/oreo-velvet-mousse.jpg',
      alt: 'Oreo Velvet Mousse layered dessert cup',
      caption: 'Oreo Velvet',
    },
    {
      id: 'gal-4',
      image: '/images/mango-vanilla-mousse.jpg',
      alt: 'Golden Mango Vanilla Mousse cup',
      caption: 'Mango Vanilla',
    },
    {
      id: 'gal-5',
      image: '/images/story-picnic.jpg',
      alt: 'Mousse cups on a picnic blanket in sunny park grass',
      caption: 'Maidan afternoons',
    },
    {
      id: 'gal-6',
      image: '/images/tiramisu-cup.jpg',
      alt: 'Cocoa-dusted Tiramisu dessert cup',
      caption: 'Tiramisu cup',
    },
  ] satisfies GalleryItem[],
} as const;

export function buildWhatsAppUrl(message: string): string {
  const cleanNumber = SITE_CONFIG.whatsappNumber.replace(/[^0-9]/g, '');
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}
