// One entry per public address. Used by app.js for in-site navigation and by
// tools/build-pages.mjs to generate the HTML file served at each address.
export const SITE_URL = "https://mwatakazembe-final.vercel.app/";
export const SITE_NAME = "Mwata Kazembe Kingdom";

export const pageMeta = {
  home: {
    title: "Mwata Kazembe Kingdom — Official Digital Home",
    description: "The official digital home of the Mwata Kazembe Kingdom — the Mwata, his council, Umutomboko, our history, and news from Mwansabombwe."
  },
  mwata: {
    title: "Office of the Mwata Kazembe — Mwata Kazembe Kingdom",
    description: "The Office of His Royal Highness Mwata Kazembe: the royal household, the symbols of authority, the palace, and the Mwatas of the past."
  },
  clans: {
    title: "Clans, Lineage and the People of Luapula — Mwata Kazembe Kingdom",
    description: "The clans of the Mwata Kazembe Kingdom in Luapula Province, Zambia: family, marriage, office, and the clan register."
  },
  governance: {
    title: "Royal Governance and Administration — Mwata Kazembe Kingdom",
    description: "How the Mwata Kazembe Kingdom is governed: the Baluunda judicial council, the Council of Chiefs, the traditional court, land, and protocol."
  },
  kingdom: {
    title: "Lunda-Kazembe History, Heritage and Culture — Mwata Kazembe Kingdom",
    description: "The history of the Lunda-Kazembe state on the Luapula: the line of Mwatas, sacred places, old buildings, Mabel Shaw and Mbereshi, and the picture gallery."
  },
  mutomboko: {
    title: "Umutomboko Ceremony — Mwata Kazembe Kingdom",
    description: "Umutomboko, the dance of conquest, held at Mwansabombwe on the last weekend of July: photographs from 2026, the stages, the bearers, the arena, and the sponsors."
  },
  development: {
    title: "Development and Public Life — Mwata Kazembe Kingdom",
    description: "Agriculture, fisheries, water, tourism, youth, business, and community development in the Mwata Kazembe Kingdom."
  },
  newsroom: {
    title: "Royal Notices, News and Archive — Mwata Kazembe Kingdom",
    description: "Statements, news, speeches, events, publications, and archive records from the Mwata Kazembe Kingdom."
  },
  contact: {
    title: "Official Contact — Mwata Kazembe Kingdom",
    description: "Contact points for the royal office, media, events, and visitors at Mwansabombwe, Luapula Province, Zambia."
  },
  museum: {
    title: "Royal Museum, Regalia and Archives — Mwata Kazembe Kingdom",
    description: "The regalia, instruments, processional objects, and archival sources of the Lunda-Kazembe state."
  },
  store: {
    title: "Royal Heritage Store — Mwata Kazembe Kingdom",
    description: "Publications, traditional textiles, and commemorative heritage items of the Mwata Kazembe Kingdom, by order enquiry."
  },
  donations: {
    title: "Donations and Support — Mwata Kazembe Kingdom",
    description: "How to support cultural preservation, heritage archives, and education in the Mwata Kazembe Kingdom through the Royal Protocol Office."
  },
  membership: {
    title: "Supporter Certificate — Mwata Kazembe Kingdom",
    description: "Create and print a commemorative certificate celebrating your support for the heritage of the Mwata Kazembe Kingdom."
  }
};

export const pagePath = (id) => (id === "home" ? "/" : `/${id}`);
export const pageUrl = (id) => SITE_URL + pagePath(id).slice(1);
