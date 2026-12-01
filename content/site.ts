export type Lang = 'ro' | 'en';
export type L = Record<Lang, string>;

export interface MenuItem {
  name: L;
  description?: L;
  price: number | null; // in RON, e.g. 14. null = still to be confirmed,
                        // renders as a visible placeholder instead of a number.
  size?: string; // e.g. "250 ml"
  tag?: L; // optional short label, e.g. { ro: 'Nou', en: 'New' }
}

export interface MenuCategory {
  id: string;
  title: L;
  items: MenuItem[];
}

export interface Hours {
  days: L;
  /** Opening range, e.g. "08:00 - 17:00". Ignored when `closed` is true. */
  time: string;
  /** Renders the localised "Closed" label and is omitted from the schema. */
  closed?: boolean;
}

export const site = {
  name: "God's Coffee", // confirmed from the in-store chalkboard
  // MOCK: demo copy so the owner can judge tone and layout. Replace with their words.
  tagline: {
    ro: 'Cafea de specialitate, preparată cu grijă, în București.',
    en: 'Specialty coffee, made with care, in Bucharest.',
  },
  // MOCK: demo copy. Replace with the owner's own story.
  about: {
    ro: "God's Coffee este o cafenea mică din București, unde fiecare ceașcă se face pe îndelete. Lucrăm cu cafea de specialitate și ne bucurăm să vedem aceleași fețe revenind. Treci pe la noi pentru un espresso rapid sau rămâi la o conversație lungă.",
    en: "God's Coffee is a small coffee shop in Bucharest where every cup is made unhurriedly. We work with specialty coffee and love seeing the same faces come back. Stop by for a quick espresso, or stay for a long conversation.",
  },
  city: 'București',
  address: 'Șos. Iancului nr. 128, sector 2',
  // Address search link. Swap for the owner's Google Business Profile link
  // when they have one, so reviews and opening hours show on the map card.
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=%C8%98os.+Iancului+128%2C+sector+2%2C+Bucure%C8%99ti',
  // Short wayfinding note shown under the address.
  addressNote: { ro: 'În zona Mega Mall', en: 'Near Mega Mall' },
  hours: [
    { days: { ro: 'Luni – Vineri', en: 'Monday – Friday' }, time: '08:00 – 17:00' },
    { days: { ro: 'Sâmbătă', en: 'Saturday' }, time: '08:00 – 15:00' },
    { days: { ro: 'Duminică', en: 'Sunday' }, time: '', closed: true },
  ] as Hours[],
  phone: '+40 741 020 627',
  whatsapp: '40741020627', // digits only, used for wa.me link
  email: 'godscoffeetea@gmail.com',
  social: {
    instagram: 'https://www.instagram.com/godscoffeetea',
    tiktok: 'https://www.tiktok.com/@godscoffee1',
  },
  // Three short points shown between About and the gallery. Factual only.
  highlights: [
    {
      title: { ro: 'Cafea de specialitate MABÓ', en: 'MABÓ specialty coffee' },
      text: {
        ro: 'Boabe prăjite de MABÓ, preparate la espressor în fiecare zi.',
        en: 'Beans roasted by MABÓ, pulled fresh on the machine every day.',
      },
    },
    {
      title: { ro: 'Latte art', en: 'Latte art' },
      text: {
        ro: 'Fiecare cappuccino și latte pleacă de la bar cu model în lapte.',
        en: 'Every cappuccino and latte leaves the bar with milk art on top.',
      },
    },
    {
      title: { ro: 'Cafea la pachet', en: 'Beans to take home' },
      text: {
        ro: 'Pachete de cafea MABÓ disponibile la bar, pentru acasă.',
        en: 'Bags of MABÓ coffee available at the bar, to brew at home.',
      },
    },
  ],
  currency: 'RON',
  menu: [
    {
      id: 'cold-brew',
      title: { ro: 'Cold brew', en: 'Cold brew' },
      items: [
        { name: { ro: 'Cold brew latte', en: 'Cold brew latte' }, price: 20, size: '300 ml' },
        { name: { ro: 'Cold brew tonic', en: 'Cold brew tonic' }, price: 20, size: '300 ml' },
      ],
    },
    {
      id: 'espresso',
      title: { ro: 'Espresso & filtru', en: 'Espresso & filter' },
      items: [
        { name: { ro: 'Espresso', en: 'Espresso' }, price: 12, size: '22 ml' },
        { name: { ro: 'Double shot', en: 'Double shot' }, price: 15, size: '44 ml' },
        { name: { ro: 'Long black', en: 'Long black' }, price: 15, size: '110 ml' },
        { name: { ro: 'Americano', en: 'Americano' }, price: 15, size: '160 ml' },
        { name: { ro: 'Cortado', en: 'Cortado' }, price: 15, size: '80 ml' },
        { name: { ro: 'Filtru V60', en: 'V60 filter' }, price: 12, size: '200 ml' },
        { name: { ro: 'French press', en: 'French press' }, price: 22, size: '250 ml' },
      ],
    },
    {
      id: 'lapte',
      title: { ro: 'Băuturi cu lapte', en: 'Milk drinks' },
      items: [
        { name: { ro: 'Cappuccino', en: 'Cappuccino' }, price: 18, size: '150 ml' },
        { name: { ro: 'Flat white', en: 'Flat white' }, price: 17, size: '190 ml' },
        { name: { ro: 'Latte', en: 'Latte' }, price: 18, size: '270 ml' },
        { name: { ro: 'Specială', en: 'House special' }, price: 17, size: '160 ml' },
        { name: { ro: 'Latte macchiato', en: 'Latte macchiato' }, price: 16, size: '190 ml' },
        { name: { ro: 'Caramel latte', en: 'Caramel latte' }, price: 20, size: '270 ml' },
        { name: { ro: 'Vanilla latte', en: 'Vanilla latte' }, price: 20, size: '270 ml' },
        { name: { ro: 'Mocka', en: 'Mocha' }, price: 25, size: '280 ml' },
        { name: { ro: 'Grand latte', en: 'Grand latte' }, price: 25, size: '400 ml' },
        { name: { ro: 'Double flat', en: 'Double flat' }, price: 30, size: '400 ml' },
      ],
    },
    {
      id: 'reci',
      title: { ro: 'Băuturi reci', en: 'Cold drinks' },
      items: [
        { name: { ro: 'Frappe', en: 'Frappe' }, price: 25, size: '350 ml' },
        { name: { ro: 'Ice latte', en: 'Iced latte' }, price: 18, size: '270 ml' },
        { name: { ro: 'Ice tea', en: 'Iced tea' }, price: 16, size: '270 ml' },
        { name: { ro: 'Limonadă', en: 'Lemonade' }, price: 16, size: '250 ml' },
      ],
    },
    {
      id: 'ceai-ciocolata',
      title: { ro: 'Ceai & ciocolată', en: 'Tea & chocolate' },
      items: [
        { name: { ro: 'Ceai', en: 'Tea' }, price: 15, size: '250 ml' },
        { name: { ro: 'Ceai latte', en: 'Tea latte' }, price: 18, size: '250 ml' },
        { name: { ro: 'Ciocolată caldă', en: 'Hot chocolate' }, price: 18, size: '270 ml' },
        { name: { ro: 'Ciocolată Ruby', en: 'Ruby chocolate' }, price: 22, size: '60 g' },
        { name: { ro: 'Turmeric latte', en: 'Turmeric latte' }, price: 20, size: '270 ml' },
        { name: { ro: 'Matcha latte', en: 'Matcha latte' }, price: 20, size: '270 ml' },
        { name: { ro: 'Matcha cocos', en: 'Coconut matcha' }, price: 20, size: '270 ml' },
      ],
    },
    {
      id: 'la-pachet',
      title: { ro: 'Cafea la pachet', en: 'Beans to take home' },
      items: [
        {
          name: { ro: 'Cafea boabe MABÓ', en: 'MABÓ coffee beans' },
          description: {
            ro: 'Întreabă la bar ce origini avem azi.',
            en: 'Ask at the bar which origins are in today.',
          },
          price: null, // TODO: weights, origins and prices from the owner
        },
      ],
    },
    {
      id: 'patiserie',
      title: { ro: 'Patiserie', en: 'Pastries' },
      items: [
        { name: { ro: 'Brioșe', en: 'Brioche' }, price: 9 },
        { name: { ro: 'Croissant', en: 'Croissant' }, price: 11 },
        { name: { ro: 'Baton cu brânză', en: 'Cheese stick' }, price: 7, size: '40-50 g' },
      ],
    },
  ] as MenuCategory[],
  images: {
    hero: '/images/hero.webp',
    gallery: [
      '/images/g1.webp',
      '/images/g2.webp',
      '/images/g3.webp',
      '/images/g4.webp',
      '/images/g5.webp',
      '/images/g6.webp',
    ],
    alt: {
      hero: {
        ro: 'Ilustrație: o ramură de cafea cu frunze, cireșe și boabe',
        en: 'Illustration: a coffee branch with leaves, cherries and beans',
      },
      gallery: [
        {
          ro: "Proprietarul God's Coffee în cafenea",
          en: "The owner of God's Coffee in the shop",
        },
        {
          ro: 'Espresso proaspăt într-o ceașcă de ceramică pictată manual',
          en: 'A fresh espresso in a hand-painted ceramic cup',
        },
        {
          ro: 'Cappuccino cu artă în lapte în formă de lebădă, ținut în mână',
          en: 'A cappuccino with swan latte art, held in one hand',
        },
        {
          ro: 'Latte art rozetă într-o ceașcă de ceramică',
          en: 'Rosetta latte art in a ceramic cup',
        },
        {
          ro: 'Frappe cu frișcă și sos de ciocolată',
          en: 'Frappe with whipped cream and chocolate sauce',
        },
        { ro: 'Ilustrație: boabe de cafea împrăștiate', en: 'Illustration: scattered coffee beans' },
      ] as L[],
    },
  },
  siteUrl: 'https://gods-coffee.gods-coffee.workers.dev',
  indexable: false, // keep false until the owner approves
} as const;

// TODO (legal): this demo collects nothing, so no privacy policy is required.
// Before adding ANY form, newsletter signup, or online ordering you must publish
// a privacy policy plus company details (legal name, CUI / registration number,
// registered address) and add a cookie-consent mechanism if trackers are introduced.
