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
    title: "Clans and the People of Luapula — Mwata Kazembe Kingdom",
    description: "How a clan works among the Lunda of the Luapula, and the clans that hold seats in the High Court of the Mwata Kazembe Kingdom."
  },
  governance: {
    title: "The Government of the Kingdom — Mwata Kazembe Kingdom",
    description: "How the Mwata Kazembe Kingdom is governed: the Royal Council, the judges of Baluunda, the Senior Chiefs, Bashafumu, the Sub Chiefs, and the headmen."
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
    title: "Development — Mwata Kazembe Kingdom",
    description: "Water at the royal seat, farming and fishing, visitors, schools, and the care of old places in the Mwata Kazembe Kingdom."
  },
  newsroom: {
    title: "From the Palace: News and Books — Mwata Kazembe Kingdom",
    description: "News from Mwansabombwe, the dates of the next Umutomboko, and books and reports about the Mwata Kazembe Kingdom."
  },
  contact: {
    title: "Contact — Mwata Kazembe Kingdom",
    description: "How to reach the Royal Protocol Office of the Mwata Kazembe at Mwansabombwe, Luapula Province, Zambia."
  },
  donations: {
    title: "Support the Kingdom — Mwata Kazembe Kingdom",
    description: "Sponsor Umutomboko, give to the Kingdom, or share an old photograph with the Royal Protocol Office at Mwansabombwe."
  },
  credits: {
    title: "Credits — Mwata Kazembe Kingdom",
    description: "The books, reports, photographers, and websites behind the Mwata Kazembe Kingdom website."
  }
};

export const pagePath = (id) => (id === "home" ? "/" : `/${id}`);
export const pageUrl = (id) => SITE_URL + pagePath(id).slice(1);
