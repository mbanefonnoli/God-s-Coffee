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

export interface Product {
  id: string;
  kind: 'coffee' | 'tea';
  name: L;
  /** Sub-line: the origin region, or the tea's collection. */
  origin?: L;
  notes?: L;
  /** Variety / altitude / processing, as printed on the label. */
  details?: L;
  size: string;
  price: number | null;
  /** Empty until a packshot exists; the card shows a placeholder instead. */
  image: string;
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
  tagline: {
    ro: 'Cafea de specialitate din cele mai cunoscute regiuni producătoare de cafea; produse Bio de calitate.',
    en: "Specialty coffee from the world's best-known growing regions; quality organic products.",
  },
  // MOCK: demo copy. Replace with the owner's own story.
  about: {
    ro: "God's Coffee este o cafenea mică din București, unde fiecare ceașcă se face pe îndelete. Lucrăm cu cafea de specialitate și ne bucurăm să vedem aceleași fețe revenind. Treci pe la noi pentru un espresso rapid sau rămâi la o conversație lungă.",
    en: "God's Coffee is a small coffee shop in Bucharest where every cup is made unhurriedly. We work with specialty coffee and love seeing the same faces come back. Stop by for a quick espresso, or stay for a long conversation.",
  },
  city: 'București',
  address: 'Șos. Iancului nr. 128, sector 2',
  // Confirmed by the owner as pointing to the right place.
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
    facebook: 'https://www.facebook.com/profile.php?id=100063508511406',
  },
  // Three short points shown between About and the gallery. The first two are
  // the owner's own words; keep them factual.
  highlights: [
    {
      title: { ro: 'Cafea de specialitate', en: 'Specialty coffee' },
      text: {
        ro: 'Din cele mai cunoscute regiuni producătoare de cafea din lume.',
        en: "From the world's best-known coffee-growing regions.",
      },
    },
    {
      title: { ro: 'Produse Bio', en: 'Organic products' },
      text: {
        ro: 'Produse Bio de calitate, alese cu atenție.',
        en: 'Quality organic products, carefully chosen.',
      },
    },
    {
      title: { ro: 'Cafea la pachet', en: 'Beans to take home' },
      text: {
        ro: 'Peru, Colombia și Ethiopia, prăjite proaspăt, în pachete de 250 g.',
        en: 'Peru, Colombia and Ethiopia, freshly roasted, in 250 g bags.',
      },
    },
  ],
  // Retail range, transcribed from the packaging. Prices are still blank on
  // every label, so each renders the "to be confirmed" placeholder.
  products: [
    {
      id: 'peru',
      kind: 'coffee',
      name: { ro: 'Peru', en: 'Peru' },
      origin: { ro: 'Cajamarca', en: 'Cajamarca' },
      notes: { ro: 'Note de toffee și alune.', en: 'Toffee and hazelnut notes.' },
      details: {
        ro: 'Typica, Caturra, Bourbon · 1600–2200 m · spălare și uscare la soare',
        en: 'Typica, Caturra, Bourbon · 1600–2200 m · washed and sun-dried',
      },
      size: '250 g',
      price: 60,
      image: '/images/products/peru.webp',
    },
    {
      id: 'colombia',
      kind: 'coffee',
      name: { ro: 'Colombia', en: 'Colombia' },
      origin: { ro: 'Antioquia La Gloria', en: 'Antioquia La Gloria' },
      notes: {
        ro: 'Miere, toffee și rom, cu vanilie, piersică și măr roșu; aciditate moderată.',
        en: 'Honey, toffee and rum, with vanilla, peach and red apple; moderate acidity.',
      },
      details: {
        ro: 'Castillo · 2000 m · fermentare 24 de ore · ferma Omar Javier · punctaj 88',
        en: 'Castillo · 2000 m · 24-hour fermentation · Omar Javier farm · scored 88',
      },
      size: '250 g',
      price: 68,
      image: '/images/products/colombia.webp',
    },
    {
      id: 'ethiopia',
      kind: 'coffee',
      name: { ro: 'Ethiopia', en: 'Ethiopia' },
      origin: { ro: 'Guji Tabe Burka', en: 'Guji Tabe Burka' },
      notes: {
        ro: 'Complexă și dulce: vanilie, miere, căpșuni, ananas și sirop de arțar.',
        en: 'Complex and sweet: vanilla, honey, strawberry, pineapple and maple syrup.',
      },
      details: {
        ro: 'Heirloom · 1850 m · procesare naturală · ferma Barkume',
        en: 'Heirloom · 1850 m · natural process · Barkume farm',
      },
      size: '250 g',
      price: 68,
      image: '/images/products/ethiopia.webp',
    },
    {
      id: 'kenya',
      kind: 'coffee',
      name: { ro: 'Kenya', en: 'Kenya' },
      origin: { ro: 'Nyeri', en: 'Nyeri' },
      notes: { ro: 'Note de lime, zmeură și mandarine.', en: 'Lime, raspberry and mandarin notes.' },
      details: { ro: 'SL28 · 1900–2300 m · spălare', en: 'SL28 · 1900–2300 m · washed' },
      size: '250 g',
      price: 60,
      image: '/images/products/kenya.webp',
    },
    {
      id: 'el-salvador',
      kind: 'coffee',
      name: { ro: 'El Salvador', en: 'El Salvador' },
      origin: { ro: 'Apaneca SHG', en: 'Apaneca SHG' },
      notes: { ro: 'Dulce și corpolentă, de lapte și miere.', en: 'Sweet and full-bodied, milk and honey.' },
      details: {
        ro: 'Bourbon și Catimor · 1400 m · spălare și uscare la soare',
        en: 'Bourbon and Catimor · 1400 m · washed and sun-dried',
      },
      size: '250 g',
      price: 58,
      image: '/images/products/el-salvador.webp',
    },
    {
      id: 'rwanda',
      kind: 'coffee',
      name: { ro: 'Rwanda', en: 'Rwanda' },
      origin: { ro: 'Remera Gisagara', en: 'Remera Gisagara' },
      notes: {
        ro: 'Note dulci-fructate de ciocolată, caramel și fructe tropicale (mango și ananas).',
        en: 'Sweet, fruity notes of chocolate, caramel and tropical fruit (mango and pineapple).',
      },
      details: {
        ro: 'Red Bourbon · 1700–2000 m · spălare · Cooperativa Bufcoffee',
        en: 'Red Bourbon · 1700–2000 m · washed · Bufcoffee Cooperative',
      },
      size: '250 g',
      price: 63,
      image: '/images/products/rwanda.webp',
    },
    {
      id: 'tea-moroccan-mint',
      kind: 'tea',
      name: { ro: 'Basilur · Moroccan Mint', en: 'Basilur · Moroccan Mint' },
      origin: { ro: 'Ceai verde de Ceylon', en: 'Ceylon green tea' },
      notes: { ro: 'Ceai verde cu mentă, 25 de plicuri.', en: 'Green tea with mint, 25 tea bags.' },
      size: '37,5 g',
      price: 40,
      image: '/images/products/tea-moroccan-mint.webp',
    },
    {
      id: 'tea-peach-rose',
      kind: 'tea',
      name: { ro: 'Basilur · Peach Rose', en: 'Basilur · Peach Rose' },
      origin: { ro: 'Ceai alb de Ceylon', en: 'Ceylon white tea' },
      notes: { ro: 'Ceai alb cu piersică și trandafir, 20 de plicuri.', en: 'White tea with peach and rose, 20 tea bags.' },
      size: '30 g',
      price: 40,
      image: '/images/products/tea-peach-rose.webp',
    },
    {
      id: 'tea-mango-orange',
      kind: 'tea',
      name: { ro: 'Basilur · Mango Orange', en: 'Basilur · Mango Orange' },
      origin: { ro: 'Ceai alb de Ceylon', en: 'Ceylon white tea' },
      notes: { ro: 'Ceai alb cu mango și portocale, 20 de plicuri.', en: 'White tea with mango and orange, 20 tea bags.' },
      size: '30 g',
      price: 40,
      image: '/images/products/tea-mango-orange.webp',
    },
    {
      id: 'tea-masala-chai',
      kind: 'tea',
      name: { ro: 'Basilur · Masala Chai', en: 'Basilur · Masala Chai' },
      origin: { ro: 'Ceai negru de Ceylon', en: 'Ceylon black tea' },
      notes: { ro: 'Ceai negru cu condimente, 25 de plicuri.', en: 'Black tea with spices, 25 tea bags.' },
      size: '50 g',
      price: 40,
      image: '/images/products/tea-masala-chai.webp',
    },
    {
      id: 'tea-mango-pineapple',
      kind: 'tea',
      name: { ro: 'Basilur · Mango & Pineapple', en: 'Basilur · Mango & Pineapple' },
      origin: { ro: 'Ceai negru de Ceylon', en: 'Ceylon black tea' },
      notes: { ro: 'Ceai negru cu mango și ananas, 25 de plicuri.', en: 'Black tea with mango and pineapple, 25 tea bags.' },
      size: '50 g',
      price: 40,
      image: '/images/products/tea-mango-pineapple.webp',
    },
    {
      id: 'tea-orient-delight',
      kind: 'tea',
      name: { ro: 'Basilur · Orient Delight', en: 'Basilur · Orient Delight' },
      origin: { ro: 'Ceai negru de Ceylon', en: 'Ceylon black tea' },
      notes: { ro: 'Ceai negru pur de Ceylon, 25 de plicuri.', en: 'Pure Ceylon black tea, 25 tea bags.' },
      size: '50 g',
      price: 40,
      image: '/images/products/tea-orient-delight.webp',
    },
    {
      id: 'tea-frosty-afternoon',
      kind: 'tea',
      name: { ro: 'Basilur · Frosty Afternoon', en: 'Basilur · Frosty Afternoon' },
      origin: { ro: 'Ceai negru de Ceylon', en: 'Ceylon black tea' },
      notes: { ro: 'Ceai negru aromat, 25 de plicuri.', en: 'Flavoured black tea, 25 tea bags.' },
      size: '50 g',
      price: 40,
      image: '/images/products/tea-frosty-afternoon.webp',
    },
  ] as Product[],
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
        { name: { ro: 'Filtru V60', en: 'V60 filter' }, price: 22, size: '200 ml' },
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
        { name: { ro: 'Turmeric latte', en: 'Turmeric latte' }, price: 20, size: '270 ml' },
        { name: { ro: 'Matcha latte', en: 'Matcha latte' }, price: 20, size: '270 ml' },
        { name: { ro: 'Matcha cocos', en: 'Coconut matcha' }, price: 20, size: '270 ml' },
      ],
    },
    {
      id: 'patiserie',
      title: { ro: 'Patiserie', en: 'Pastries' },
      items: [
        { name: { ro: 'Brioșe', en: 'Brioche' }, price: 9 },
        { name: { ro: 'Croissant', en: 'Croissant' }, price: 11 },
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
    ],
    alt: {
      hero: {
        ro: "Interiorul cafenelei God's Coffee: barul, espressorul și peretele turcoaz",
        en: "Inside God's Coffee: the bar, the espresso machine and the teal wall",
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
