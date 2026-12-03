import type { L } from './site';

export const ui = {
  skipToContent: { ro: 'Sari la conținut', en: 'Skip to content' },
  navMenu: { ro: 'Meniu', en: 'Menu' },
  navAbout: { ro: 'Despre', en: 'About' },
  navVisit: { ro: 'Vizitează-ne', en: 'Visit' },
  openMenuButton: { ro: 'Deschide meniul de navigare', en: 'Open navigation menu' },
  closeMenuButton: { ro: 'Închide meniul de navigare', en: 'Close navigation menu' },
  langLabel: { ro: 'Limbă', en: 'Language' },
  langRo: { ro: 'Română', en: 'Romanian' },
  langEn: { ro: 'Engleză', en: 'English' },

  whatsappCta: { ro: 'Scrie-ne pe WhatsApp', en: 'Message us on WhatsApp' },
  whatsappPrefill: {
    ro: 'Bună! Am văzut site-ul și aș vrea să întreb despre',
    en: 'Hello! I saw your website and I would like to ask about',
  },
  menuCta: { ro: 'Vezi meniul', en: 'See the menu' },

  menuHeading: { ro: 'Meniu', en: 'Menu' },
  menuIntro: {
    ro: 'Prăjită proaspăt, preparată simplu.',
    en: 'Freshly roasted, simply made.',
  },
  menuCategoriesLabel: { ro: 'Categorii din meniu', en: 'Menu categories' },

  shopHeading: { ro: 'La pachet', en: 'To take home' },
  shopIntro: {
    ro: 'Cafea de specialitate prăjită proaspăt și ceai Basilur, disponibile la bar.',
    en: 'Freshly roasted specialty coffee and Basilur tea, available at the bar.',
  },
  shopCoffee: { ro: 'Cafea boabe', en: 'Coffee beans' },
  shopTea: { ro: 'Ceai', en: 'Tea' },
  productPhotoSoon: { ro: 'Fotografie în curând', en: 'Photo coming soon' },
  navShop: { ro: 'La pachet', en: 'To take home' },

  aboutHeading: { ro: 'Despre noi', en: 'About us' },
  galleryHeading: { ro: 'Galerie', en: 'Gallery' },
  followInstagram: { ro: 'Urmărește-ne pe Instagram', en: 'Follow us on Instagram' },
  watchTiktok: { ro: 'Vezi-ne pe TikTok', en: 'Watch on TikTok' },
  followFacebook: { ro: 'Urmărește-ne pe Facebook', en: 'Follow us on Facebook' },

  visitHeading: { ro: 'Vizitează-ne', en: 'Visit us' },
  addressLabel: { ro: 'Adresă', en: 'Address' },
  hoursLabel: { ro: 'Program', en: 'Opening hours' },
  contactLabel: { ro: 'Contact', en: 'Contact' },
  openInMaps: { ro: 'Deschide în Google Maps', en: 'Open in Google Maps' },
  emailUs: { ro: 'Scrie-ne pe email', en: 'Email us' },
  closedLabel: { ro: 'Închis', en: 'Closed' },
  openNow: { ro: 'Deschis acum', en: 'Open now' },
  closedNow: { ro: 'Închis acum', en: 'Closed now' },
  callUs: { ro: 'Sună-ne', en: 'Call us' },
  daysColumn: { ro: 'Zile', en: 'Days' },
  timeColumn: { ro: 'Ore', en: 'Hours' },

  noCookies: {
    ro: 'Acest site nu folosește cookie-uri și nu te urmărește.',
    en: 'This site does not use cookies or tracking.',
  },
  rightsReserved: { ro: 'Toate drepturile rezervate.', en: 'All rights reserved.' },

  opensInNewTab: { ro: 'se deschide într-o filă nouă', en: 'opens in a new tab' },

  toBeConfirmed: { ro: 'De confirmat', en: 'To be confirmed' },
  photoPlaceholder: {
    ro: 'Aici vine o fotografie de pe Instagram',
    en: 'Photo from Instagram goes here',
  },
  menuPlaceholder: {
    ro: 'Lista de produse și prețurile vor fi adăugate după confirmarea cu proprietarul.',
    en: 'Items and prices will be added once confirmed with the owner.',
  },
  hoursPlaceholder: {
    ro: 'Programul de funcționare urmează să fie confirmat.',
    en: 'Opening hours are still to be confirmed.',
  },

  notFoundTitle: { ro: 'Pagina nu a fost găsită', en: 'Page not found' },
  notFoundBody: {
    ro: 'Linkul pe care l-ai urmat nu există sau a fost mutat.',
    en: 'The link you followed does not exist or has moved.',
  },
  backHome: { ro: 'Înapoi la pagina principală', en: 'Back to the homepage' },
} satisfies Record<string, L>;

export type UiKey = keyof typeof ui;
