import { calendar, ceremonySteps, kings, routes, sources } from "./data.js";

export const siteMeta = {
  title: "Mwata Kazembe Kingdom | Official Digital Home",
  tagline: "THE OFFICIAL DIGITAL HOME OF THE MWATA KAZEMBE KINGDOM",
  headline: "The Royal Seat of the Mwata Kazembe",
  subheadline:
    "We are the Lunda of the Luapula. Our people came east from Kola around 1740, and nineteen Mwatas have led us since.",
  openingStatement:
    "The website of the Mwata Kazembe, his council, and his chiefs, from the royal seat at Mwansabombwe.",
  heroImage: "assets/images/kazembe/hero/home-portrait.jpg",
  ceremonyImage: "assets/images/kazembe/mutomboko/dance-2017-01.webp",
  mapImage: "assets/images/kazembe/places/kingdom-map-2007.jpg",
  location: "Mwansabombwe, Luapula Province, Zambia",
  // Shown in the top bar, the menu, the footer and Contact once supplied by the
  // Royal Office. Until then the site gives the location only.
  phone: null,
  email: null,
  contact: {
    royalOffice: { icon: "crown", label: "Office of the Mwata", value: "Mwansabombwe, Luapula Province", email: null, pending: true },
    media: { icon: "scroll", label: "Media and Communications", value: "Royal Protocol and Communications Office", email: null, pending: true },
    events: { icon: "drum", label: "Ceremony and Events", value: "Ceremony Committee, Umutomboko coordination", email: null, pending: true },
    visitors: { icon: "compass", label: "Visitor Affairs", value: "Visitor guidance published under Umutomboko", email: null, pending: true }
  }
};

export const utilityLinks = [
  { label: "Mwansabombwe, Luapula", href: "#contact" },
  { label: "Public Notices", href: "#newsroom" },
  { label: "Official Contact", href: "#contact" }
];

// A channel appears in the top bar and footer once its official address is set.
export const socialLinks = [
  { id: "facebook", label: "Facebook", url: null },
  { id: "youtube", label: "YouTube", url: null },
  { id: "x", label: "X", url: null }
];

export const navigation = [
  { id: "home", label: "Home", href: "#home" },
  {
    id: "mwata",
    label: "The Mwata",
    href: "#mwata",
    children: [
      { label: "Office of the Mwata", href: "#mwata-office" },
      { label: "Royal Household", href: "#mwata-household" },
      { label: "Symbols of Authority", href: "#mwata-symbols" },
      { label: "Palace and Royal Court", href: "#mwata-palace" },
      { label: "Past Mwatas", href: "#mwata-past" },
      { label: "Photographs of Past Mwatas", href: "#mwata-continuity" }
    ]
  },
  {
    id: "governance",
    label: "Governance",
    href: "#governance",
    children: [
      { label: "Baluunda Judicial Council", href: "#baluunda" },
      { label: "Royal Council", href: "#gov-council" },
      { label: "Senior Chiefs", href: "#gov-chiefs" },
      { label: "Traditional Court", href: "#gov-court" },
      { label: "Administration & Agencies", href: "#agencies" },
      { label: "Land and Community Affairs", href: "#gov-land" },
      { label: "Protocol", href: "#protocol" }
    ]
  },
  {
    id: "clans",
    label: "Clans",
    href: "#clans",
    children: [
      { label: "Clan Roles in the Kingdom", href: "#clans-roles" },
      { label: "Clan Register", href: "#clans-register" },
      { label: "Royal Family and Offices", href: "#royal-family" },
      { label: "Verify a Clan Record", href: "#clans-verify" }
    ]
  },
  {
    id: "kingdom",
    label: "Heritage",
    href: "#kingdom",
    children: [
      { label: "Kingdom at a Glance", href: "#kingdom-glance" },
      { label: "History & State Formation", href: "#kingdom-chapters" },
      { label: "The Ruler Line", href: "#kingdom-timeline" },
      { label: "Impembwe ya Keleka", href: "#impembwe" },
      { label: "Utumbolo", href: "#utumbolo" },
      { label: "Mabel Shaw and Mbereshi", href: "#kingdom-mbereshi" },
      { label: "Royal Museum", href: "#museum" },
      { label: "Gallery", href: "#kingdom-gallery" }
    ]
  },
  {
    id: "mutomboko",
    label: "Umutomboko",
    href: "#mutomboko",
    children: [
      { label: "Meaning of the Ceremony", href: "#mutomboko-meaning" },
      { label: "Umutomboko 2026 in Pictures", href: "#mutomboko-2026" },
      { label: "Ceremony Stages", href: "#mutomboko-program" },
      { label: "The Abena Mumba, the Bearers", href: "#mutomboko-bearers" },
      { label: "The Arena", href: "#mutomboko-arena" },
      { label: "Past Ceremonies", href: "#mutomboko-gallery" },
      { label: "Our Sponsors", href: "#mutomboko-sponsors" },
      { label: "Visitor Guidance", href: "#mutomboko-visitor" },
      { label: "Protocol and Dress", href: "#mutomboko-protocol" }
    ]
  },
  {
    id: "development",
    label: "Development",
    href: "#development",
    children: [
      { label: "Agriculture & Food Security", href: "#dev-agriculture" },
      { label: "Fisheries & Lake Mweru", href: "#dev-fisheries" },
      { label: "Water & Sanitation", href: "#dev-water" },
      { label: "Tourism & Cultural Economy", href: "#dev-tourism" },
      { label: "Youth Participation", href: "#dev-youth" },
      { label: "Land & Community Order", href: "#dev-land" },
      { label: "Business, Trade & Investment", href: "#dev-business" },
      { label: "Heritage Protection", href: "#dev-heritage" },
      { label: "Education & Skills", href: "#dev-education" }
    ]
  },
  {
    id: "newsroom",
    label: "Newsroom",
    href: "#newsroom",
    children: [
      { label: "Statements & News", href: "#news-grid" },
      { label: "Publications", href: "#publications" },
      { label: "Archive", href: "#archive" }
    ]
  },
  {
    id: "contact",
    label: "Contact",
    href: "#contact"
  }
];

// Engagement / transactional layer — held apart from the institutional crest nav.
// Rendered as a distinct "Support the Kingdom" cluster in the header and footer.
export const supportNav = {
  id: "donations",
  label: "Support the Kingdom",
  href: "#donations",
  children: [
    { label: "Support / Donate", href: "#donations" },
    { label: "Supporter Certificate", href: "#membership" },
    { label: "Heritage Store", href: "#store" }
  ]
};

// Opening slides of the home page. The text is drawn from the pages they open.
export const heroSlides = [
  {
    label: "The Reigning Mwata",
    title: "Mwata Kazembe XIX",
    text: "Paul Mpemba Kanyembo Kapale Mpalumena, son of Mwata Kazembe XVII, has reigned from Mwansabombwe since 1998.",
    imageCreditId: "hero-home-portrait",
    href: "#mwata"
  },
  {
    label: "State Ceremony",
    title: "Umutomboko, the Dance of Conquest",
    text: "On the last weekend of July the Mwata dances with sword and axe at Mwansabombwe, and we remember how our people came from Kola.",
    imageCreditId: "mutomboko-dance-2017-01",
    href: "#mutomboko"
  },
  {
    label: "The Royal Line",
    title: "Nineteen Recorded Mwatas",
    text: "From Ng'anga Bilonda, who led our people eastward around 1740, to the Mwata who reigns today.",
    imageCreditId: "archive-mwata-xiv-shadreck-statue",
    href: "#mwata-lineage"
  },
  {
    label: "Sacred Places",
    title: "Impembwe ya Keleka",
    text: "The trench at Toka-toka that sheltered the Mwata and our people in time of war. The offering made there opens our Umutomboko.",
    imageCreditId: "impembwe-gathering",
    focus: "50% 70%",
    href: "#impembwe"
  }
];

export const promoTiles = [
  { label: "Who We Are", title: "Our History and Heritage", image: "assets/images/kazembe/home/tile-heritage.webp", href: "#kingdom" },
  { label: "Authority", title: "Governance and the Council of Chiefs", image: "assets/images/kazembe/home/tile-governance.webp", href: "#governance" },
  { label: "Lineage", title: "Clans and the People of Luapula", image: "assets/images/kazembe/home/tile-clans.webp", href: "#clans" }
];

// Development priorities shown on the home page, with a photograph of our own.
export const developmentHighlights = [
  {
    title: "Water and Sanitation",
    text: "A steel tank on a tower at our royal seat holds the water above the village and feeds the standpipes below it.",
    image: "assets/images/kazembe/home/card-water.webp",
    alt: "The water tower and its tanks at the royal seat",
    href: "#dev-water"
  },
  {
    title: "Tourism and Cultural Economy",
    text: "Umutomboko brings visitors to Mwansabombwe on the last weekend of July every year.",
    image: "assets/images/kazembe/home/card-tourism.webp",
    alt: "Chieftainess Lukwesa at Umutomboko, 2017",
    href: "#dev-tourism"
  },
  {
    title: "Heritage Protection",
    text: "We look after the trench at Impembwe, the two Utumbolo, and the brick buildings of the old capital.",
    image: "assets/images/kazembe/home/card-heritage.webp",
    alt: "The shelter raised at Impembwe for the rite",
    href: "#dev-heritage"
  }
];

export const homeLeadershipCards = [
  {
    id: "mwata",
    title: "His Royal Highness Mwata Kazembe",
    role: "Office of the Mwata",
    description:
      "Paul Mpemba Kanyembo Kapale Mpalumena, Mwata Kazembe XIX, holds the royal seat at Mwansabombwe as the centre of authority, ceremony, and public leadership.",
    imageCreditId: "hero-home-portrait",
    href: "#mwata"
  },
  {
    id: "council",
    title: "Royal Council",
    role: "Traditional Governance",
    description:
      "The Royal Council advises the Mwata, deliberates on kingdom affairs, and upholds customary law alongside public administration.",
    href: "#gov-council",
    placeholder: true
  },
  {
    id: "mutomboko",
    title: "Umutomboko Ceremony",
    role: "State Ceremony of Conquest",
    description:
      "Umutomboko commemorates Lunda arrival, royal installation, and the dance of conquest, a public affirmation of identity and unity.",
    imageCreditId: "mutomboko-dance-2017-01",
    href: "#mutomboko-journey"
  }
];

export const kingdomStats = [
  { id: "rulers", label: "Recorded Mwata Kazembe rulers", value: 19, note: "Lineage I–XIX on record" },
  { id: "seat", label: "Royal seat", value: 1, display: "Mwansabombwe", note: "Luapula Province, Zambia" },
  { id: "ceremony", label: "State ceremony", value: 1, display: "Umutomboko", note: "Last weekend of July" },
  { id: "identity", label: "Political tradition", value: 1, display: "Lunda-Kazembe", note: "Luapula Valley authority" }
];

export const royalSpotlight = [
  {
    id: "mwata",
    role: "Office of the Mwata",
    name: "Mwata Kazembe XIX",
    person: "Paul Mpemba Kanyembo Kapale Mpalumena",
    summary: "Installed in 1998; presides over Umutomboko and the public leadership of the Kingdom.",
    imageCreditId: "hero-home-portrait",
    href: "#mwata",
    navId: "mwata"
  },
  {
    id: "ceremony",
    role: "State ceremony",
    name: "Umutomboko",
    person: "Dance of conquest",
    summary: "Two days of ritual at Mwansabombwe commemorating Lunda arrival and royal authority.",
    imageCreditId: "mutomboko-dance-2017-01",
    href: "#mutomboko-journey",
    navId: "mutomboko"
  },
  {
    id: "governance",
    role: "Royal governance",
    name: "Council and chiefs",
    person: "Traditional administration",
    summary: "Royal Council, senior chiefs, and protocol offices extend authority across Luapula.",
    imageCreditId: "",
    href: "#governance",
    navId: "governance",
    placeholder: true
  }
];

export const externalMediaSources = [
  {
    title: "Umutomboko 2017, Lusaka Times picture report",
    publisher: "Lusaka Times / ZANIS",
    url: "https://www.lusakatimes.com/2017/07/31/last-week-pictures-5/",
    note: "Charles Banda photographs including Chieftainess Lukwesa, Princess Kanyanta, Prince Kanyembo, and Mwata Kazembe at the ceremony."
  },
  {
    title: "Umutomboko Ceremony",
    publisher: "Zambia Tourism Agency",
    url: "https://www.zambia.travel/umutomboko.html",
    note: "Official summary of timing, location, and meaning of the ceremony."
  },
  {
    title: "2025 Umutomboko notice",
    publisher: "Ministry of Tourism, Zambia",
    url: "https://www.mot.gov.zm/?p=4471",
    note: "Government notice for the 2025 ceremony dates."
  },
  {
    title: "Mutomboko, War Dance of the Luba-Lunda Empire",
    publisher: "Smithsonian Photo Contest",
    url: "https://photocontest.smithsonianmag.com/photocontest/detail/mutomboko-war-dance-of-the-luba-lunda-empire/",
    note: "Ulf Krone, July 2016, Mwansabombwe. Contact the photographer for reuse beyond linking."
  }
];

export const homeSectionNav = [
  { id: "official-notices", label: "Notices" },
  { id: "kingdom-glance", label: "At a glance" },
  { id: "office-mwata", label: "Office of the Mwata" },
  { id: "home-governance", label: "Governance" },
  { id: "clans-people", label: "Clans & People" },
  { id: "kingdom-story", label: "Lunda-Kazembe story" },
  { id: "mwata-lineage", label: "Mwata line" },
  { id: "mutomboko-journey", label: "Umutomboko" },
  { id: "kingdom-agencies", label: "Agencies" },
  { id: "development-public", label: "Development" },
  { id: "royal-news", label: "Newsroom" },
  { id: "home-gallery", label: "Gallery" },
  { id: "visit-support", label: "Contact" }
];

export const leadershipCards = [
  {
    id: "mwata",
    title: "His Royal Highness Mwata Kazembe",
    role: "Office of the Mwata",
    description:
      "Paul Mpemba Kanyembo Kapale Mpalumena, Mwata Kazembe XIX, holds the royal seat at Mwansabombwe as the centre of authority, ceremony, and public leadership.",
    image: siteMeta.heroImage,
    href: "#mwata"
  },
  {
    id: "council",
    title: "Royal Council",
    role: "Traditional Governance",
    description:
      "The Royal Council advises the Mwata, deliberates on kingdom affairs, and upholds customary law alongside public administration.",
    href: "#gov-council",
    placeholder: true
  },
  {
    id: "chiefs",
    title: "Senior Chiefs",
    role: "Traditional Authority",
    description:
      "Senior chiefs and headmen extend royal authority across Luapula, maintaining land order, community representation, and ceremonial duty.",
    href: "#gov-chiefs",
    placeholder: true
  },
  {
    id: "mutomboko",
    title: "Mutomboko Ceremony",
    role: "State Ceremony of Conquest",
    description:
      "Umutomboko commemorates Lunda arrival, royal installation, and the dance of conquest, a public affirmation of identity and unity.",
    image: siteMeta.ceremonyImage,
    href: "#mutomboko"
  },
  {
    id: "admin",
    title: "Kingdom Administration",
    role: "Public Affairs and Development",
    description:
      "Administrative offices coordinate protocol, communications, development committees, and official engagement with the public.",
    href: "#agencies",
    placeholder: true
  }
];

export const storyChapters = ["origins", "trade", "present"];

export const peopleSpotlights = [
  {
    creditId: "people-lukwesa-umutomboko-2017",
    title: "Chieftainess Lukwesa at Umutomboko",
    note: "Senior royal woman performing the conquest dance during the 2017 ceremony at Mwansabombwe."
  },
  {
    creditId: "mutomboko-dance-2017-01",
    title: "Mwata Kazembe at Umutomboko, 2017",
    note: "Mwata Kazembe XIX performing the royal dance in the main arena, documented at the 2017 ceremony."
  },
  {
    creditId: "archive-mwata-xvii-1961",
    title: "Mwata Kazembe XVII, 1961",
    note: "Mwata Kazembe XVII Paul Kanyembo Lutaba on tour shortly after installation."
  },
  {
    creditId: "people-royal-women-regalia",
    title: "Lunda-Kazembe chiefs in ceremonial dress",
    note: "Senior Lunda-Kazembe chiefs in the red, white, and blue of the Kingdom at a Kingdom occasion."
  },
  {
    creditId: "hero-home-portrait",
    title: "Office of the reigning Mwata",
    note: "Mwata Kazembe XIX, in public leadership from the royal seat at Mwansabombwe."
  }
];

export const homeDevelopmentIds = ["dev-agriculture", "dev-fisheries", "dev-tourism", "dev-youth"];

export const kingdomGlance = [
  { label: "Royal Seat", value: "Mwansabombwe" },
  { label: "Region", value: "Luapula Province, Zambia" },
  { label: "Cultural Identity", value: "Eastern Lunda (Luba-Lunda)" },
  { label: "Major Ceremony", value: "Umutomboko, last weekend of July" },
  {
    label: "Old Trade",
    value: "Copper, ivory, salt, and fish"
  },
  {
    label: "Land and Water",
    value: "Luapula River, Lake Mweru, Mofwe lagoon"
  },
  {
    label: "Governance",
    value: "Mwata, Royal Council, Senior Chiefs, headmen, traditional court"
  },
  {
    label: "Recorded Rulers",
    value: "Nineteen, from Ng'anga Bilonda to Mwata Kazembe XIX"
  }
];

// Numeric facts for the animated "Facts & Figures" counters. Every figure is
// drawn from records already in the site (founding c. 1740 of Mwata Kazembe I,
// nineteen recorded Mwatas, the six-stage Umutomboko). "Years on record" is
// computed from the founding year so it never goes stale.
const KINGDOM_FOUNDED = 1740;
export const kingdomFigures = [
  { value: KINGDOM_FOUNDED, prefix: "c.", noComma: true, label: "Dynasty Founded", note: "Mwata Kazembe I, Ng'anga Bilonda" },
  { value: 19, label: "Recorded Mwatas", note: "From Ng'anga Bilonda to today" },
  { value: 6, label: "Umutomboko Stages", note: "Over two days in July" },
  { value: 3, label: "Senior Chiefs", note: "Kanyembo, Kambwili, Lukwesa" },
  { value: 26, label: "Seats of Baluunda", note: "The High Court of the Kingdom" },
  { value: new Date().getFullYear() - KINGDOM_FOUNDED, suffix: "+", label: "Years on Record", note: "Since about 1740" }
];

// Offices of the royal seat that the governance chart above does not already
// name. The Royal Council, Senior Chiefs, Traditional Court, and Headmen are
// stated once, in the chart itself; Protocol, Ceremony, Development, and
// Heritage are stated once, in the Kingdom Agencies section.
export const governanceInstitutions = [
  {
    id: "mwata",
    title: "Office of the Mwata Kazembe",
    function:
      "The Mwata leads Umutomboko, installs chiefs and headmen, and has the last word in matters of custom."
  },
  {
    id: "household",
    title: "Royal Household",
    function:
      "The officers who run the palace at Ichota, keep the regalia, and look after the Mwata and the senior royal family."
  }
];

export const governanceStructure = [
  {
    id: "mwata",
    title: "Mwata Kazembe",
    tier: 1,
    description: "Head of the Kingdom."
  },
  {
    id: "council",
    title: "Royal Council",
    tier: 2,
    description:
      "The Mwata's senior advisers. They discuss the affairs of the Kingdom, land disputes sent up from the villages, and dealings with the civil authorities.",
    placeholder: true
  },
  {
    id: "baluunda",
    title: "Baluunda Judicial Council",
    tier: 3,
    description: "The High Court of the Kingdom. Its judges, each titled Kapa, hear and rule on the matters brought before the throne."
  },
  {
    id: "chiefs",
    title: "Senior Chiefs",
    tier: 4,
    description:
      "Children of the Mwata, each governing a part of the Kingdom and speaking for its people.",
    placeholder: true
  },
  {
    id: "bashafumu",
    title: "Bashafumu",
    tier: 5,
    description:
      "Titled holders of traditional office under the Mwata across the villages and lands of the Kingdom. They rank above the Sub Chiefs."
  },
  {
    id: "subchiefs",
    title: "The Sub Chiefs",
    tier: 6,
    description:
      "Territorial authority under the Mwata across the chiefdom. They rank below Bashafumu, are distinct from Baluunda, and do not sit in the High Court."
  },
  {
    id: "court",
    title: "Traditional Court",
    tier: 7,
    description:
      "Hears cases on marriage, lineage, land, and disputes in the community.",
    placeholder: true
  },
  {
    id: "headmen",
    title: "Headmen and Village Structures",
    tier: 7,
    description:
      "Headmen look after the villages, speak for their households, and send on the disputes they cannot settle.",
    placeholder: true
  },
  {
    id: "desks",
    title: "Administration and Agencies",
    tier: 7,
    description:
      "The offices for protocol, ceremony, heritage, tourism, youth, and development. They are listed under Kingdom Agencies below.",
    placeholder: true
  }
];

// The Senior Chiefs of the Kingdom, children of the Mwata, who sit below the
// Royal Council. Their headmen carry duties for the Mwata and serve the throne
// directly.
export const seniorChiefSeats = [
  { id: "kanyembo", title: "Senior Chief Kanyembo", area: "Child of the Mwata" },
  { id: "kambwili", title: "Senior Chief Kambwili", area: "Child of the Mwata" },
  { id: "lukwesa", title: "Senior Chief Lukwesa", area: "Child of the Mwata" }
];

// Baluunda — the judicial council (High Court) of the Kingdom. Hereditary
// seats, held within their founding clans and inherited through the maternal
// line (grandchildren of the clan). Listed in order of seat; portraits are
// shown where a current officeholder has been photographed. The court sits
// twenty-six seats, numbered without gaps: the Sub Chiefs do not sit here.
const BALUUNDA_IMG = "assets/images/kazembe/governance/baluunda";
export const baluunda = {
  intro:
    "Our Mwata presides over two councils. The first is Baluunda, our judicial council. Its members sit as the judges of our High Court, hearing and ruling on the matters brought before the throne.",
  inheritance:
    "The office of a Muluunda is hereditary. It passes to the grandchildren of the founding clan through the maternal line, so that each seat stays within its clan across our generations.",
  note:
    "Our court sits twenty-six seats, listed here in order of seat. We show portraits for the officeholders photographed to date; the remaining seats are named by office, and we add portraits as they are provided.",
  members: [
    { seat: 1, name: "Kapa Mwine Mpanda", role: "Mpanda Mano" },
    { seat: 2, name: "Kapa Kalandala", role: "Ears of the Mwata, spokesperson of Baluunda" },
    {
      seat: 3,
      name: "Kapa Kasengula",
      role: "Traditional Judge",
      clan: "Abena Nama",
      emblem: "Animals",
      image: `${BALUUNDA_IMG}/kapa-kasengula.jpg`
    },
    {
      seat: 4,
      name: "Kapa Chibumbu Ilunga",
      role: "Prince, Umwana wa Mfumu",
      clan: "Abena Luo",
      emblem: "Red frog",
      image: `${BALUUNDA_IMG}/kapa-chibumbu-ilunga.jpg`
    },
    {
      seat: 5,
      name: "Kapa Shikadyata",
      role: "Nephew of the Mwata (Information)",
      clan: "Abena Nsofu",
      emblem: "Elephant",
      image: `${BALUUNDA_IMG}/kapa-shikadyata.jpg`
    },
    { seat: 6, name: "Kapa Lubibila", role: "Nephew of the Mwata, Informant" },
    { seat: 7, name: "Kapa Mwine Ng'unga", role: "Chief Servant" },
    { seat: 8, name: "Kapa Mwilu Kafunda", role: "Teacher of the Law" },
    {
      seat: 9,
      name: "Kapa Kambele",
      role: "Member of the Court",
      clan: "Abena Kunda",
      emblem: "Frog",
      image: `${BALUUNDA_IMG}/kapa-kambele.jpg`
    },
    {
      seat: 10,
      name: "Kapa Chilembi Mwewa",
      role: "Traditional Judge",
      clan: "Abena Nsofu",
      emblem: "Elephant",
      image: `${BALUUNDA_IMG}/kapa-chilembi.jpg`
    },
    { seat: 11, name: "Kapa Kabeya", role: "Mwana wa Mfumu Kasombola, representing Bana Mwana Mwata" },
    {
      seat: 12,
      name: "Kapa Kasumpa",
      role: "Recording Secretary, Traditional Court",
      image: `${BALUUNDA_IMG}/kapa-kasumpa.jpg`
    },
    {
      seat: 13,
      name: "Kapa Kipepa Mbuya",
      role: "Judge",
      clan: "Abena Mpende",
      emblem: "Fish",
      image: `${BALUUNDA_IMG}/kapa-kipepa-mbuya.jpg`
    },
    { seat: 14, name: "Kapa Ntondo", role: "Mwana wa Mfumu Ntondo" },
    {
      seat: 15,
      name: "Kapa Koni",
      role: "Judge",
      image: `${BALUUNDA_IMG}/kapa-koni.jpg`
    },
    { seat: 16, name: "Kapa Prince Kazanga Mbayo", role: "Mwana wa Mfumu, Kazembe Mutoto" },
    {
      seat: 17,
      name: "Kapa Namukamba",
      role: "Member of the Court",
      image: `${BALUUNDA_IMG}/kapa-namukamba.jpg`
    },
    {
      seat: 18,
      name: "Kapa Kang'omba",
      role: "Member of the Court",
      image: `${BALUUNDA_IMG}/kapa-kangomba.jpg`
    },
    {
      seat: 19,
      name: "Kapa Chilalo",
      role: "Member of the Court",
      image: `${BALUUNDA_IMG}/kapa-chilalo.jpg`
    },
    {
      seat: 20,
      name: "Kapa Mpuya",
      role: "Member of the Court",
      image: `${BALUUNDA_IMG}/kapa-mpuya.jpg`
    },
    {
      seat: 21,
      name: "Kapa Musanda",
      role: "Member of the Court",
      image: `${BALUUNDA_IMG}/kapa-musanda.jpg`
    },
    {
      seat: 22,
      name: "Kapa Kasao",
      role: "Member of the Court",
      image: `${BALUUNDA_IMG}/kapa-kasao.jpg`
    },
    {
      seat: 23,
      name: "Kapa Chinyanta",
      role: "Umwana wa Mfumu",
      image: `${BALUUNDA_IMG}/kapa-chinyanta.jpg`
    },
    {
      seat: 24,
      name: "Kapa Mondo",
      role: "Member of the Court",
      image: `${BALUUNDA_IMG}/kapa-mondo.jpg`
    },
    {
      seat: 25,
      name: "Kapa Kampampi",
      role: "Member of the Court",
      image: `${BALUUNDA_IMG}/kapa-kampampi.jpg`
    },
    {
      seat: 26,
      name: "Kapa Mwabilolo",
      role: "Member of the Court",
      image: `${BALUUNDA_IMG}/kapa-mwabilolo.jpg`
    }
  ]
};

// The Sub Chiefs hold territorial authority under the Mwata Kazembe across the
// chiefdom. They are a distinct office from Baluunda and do not sit in the
// High Court, and they rank below Bashafumu, who are listed before them.
// Portraits are shown where an officeholder has been photographed.
const SUBCHIEF_IMG = "assets/images/kazembe/governance/subchiefs";
export const subChiefs = {
  intro:
    "Our Sub Chiefs hold territorial authority under the Mwata across the chiefdom. They rank below Bashafumu, are distinct from Baluunda, and do not sit in our High Court.",
  members: [
    { name: "Kapa Kazembe Nalukonzi", image: `${SUBCHIEF_IMG}/nalukonzi.jpg` },
    { name: "Kapa Chibwili" },
    { name: "Kapa Chipunka" },
    { name: "Kapa Kapesa" },
    { name: "Kapa Kapala" },
    { name: "Kapa Kapena", image: `${SUBCHIEF_IMG}/kapena.jpg` },
    { name: "Kapa Kanyemba" },
    { name: "Kapa Nkakoloto" },
    { name: "Kapa Swaba", image: `${SUBCHIEF_IMG}/swaba.jpg` }
  ]
};

// The Royal Household — officers of the palace itself. They serve the Mwata at
// the royal seat and do not sit in Baluunda, the High Court.
const HOUSEHOLD_IMG = "assets/images/kazembe/governance/household";
export const royalHousehold = {
  intro:
    "The officers of our Royal Household serve the Mwata at the palace itself, in the keeping of our royal seat and its business. They are distinct from Baluunda and do not sit in our High Court.",
  members: [
    { name: "Kapa Chanshi", role: "Palace Secretary", image: `${HOUSEHOLD_IMG}/kapa-chanshi.jpg` }
  ]
};

// Bashafumu: titled holders of traditional office under the Mwata Kazembe
// across the villages and lands of the Kingdom. They rank above the Sub Chiefs
// and are listed before them. Listed by name as supplied by the Office of the
// Mwata.
export const bashafumu = {
  intro:
    "Bashafumu are titled holders of traditional office under the Mwata across our villages and lands. They rank above our Sub Chiefs.",
  members: [
    "Kapa Salanga",
    "Kapa Chisha Munkashi",
    "Kapa Mutondolo",
    "Kapa Kapemba",
    "Kapa Munkombwe",
    "Kapa Muyembe pa Chisenga",
    "Kapa Kasumpa",
    "Kapa Sapwa wabufi Kanda",
    "Kapa Kapwasa",
    "Kapa Chitimuba",
    "Kapa Nsonga",
    "Kapa Mukupa",
    "Kapa Chilomba",
    "Kapa Mukungu Mbele",
    "Kapa Muteba",
    "Kapa Kalilo",
    "Kapa Mulinde",
    "Kapa Kabolwe",
    "Kapa Muswa Bantu",
    "Kapa Kaluba",
    "Kapa Kayumba",
    "Kapa Mbayo Makobo"
  ]
};

// The Mwata's Cabinet: the senior advisory body of the Kingdom. It is chaired
// by the Iyina Mwana Kashiba, and it is this cabinet that selects the Heir to
// the throne, at times by the casting of votes.
export const mwataCabinet = {
  intro:
    "The Mwata's Cabinet is our senior advisory body. It is this cabinet that selects the Heir to the throne, at times by the casting of votes.",
  chair: {
    name: "Iyina Mwana Kashiba",
    role: "Prime Minister and Chairman of the Chiefs, representing the Mwata"
  },
  members: [
    "Kapa Mwine Mpanda",
    "Kapa Kalondala Mwanamwilombe",
    "Kapa Kasumpa",
    "Kapa Kabeya",
    "Kapa Koni",
    "Kapa Kama Mpumba",
    "Kapa Kasengula",
    "Kapa Kashinga",
    "Kapa Chinawezi",
    "Kapa Chipepa",
    "Kapa Chibwili",
    "Kapa Chilembi",
    "Kapa Mwelwa Kamonga",
    "Kapa Musanda",
    "Kapa Lubabila",
    "Kapa Likonde",
    "Kapa Kazembe Nalukonzi",
    "Kapa Shikalyata Kabwita"
  ]
};

// Impembwe ya Keleka — the trench at Toka-toka, and the rite that opens
// Umutomboko. It belongs to the heritage of the Kingdom and is rendered on the
// Heritage & Culture page, not under governance. The account below is drawn
// from the published record: the
// Ministry of Tourism reports of 2023 and 2024 and the Nkwazi Magazine feature,
// alongside the ceremony sequence already carried in data.js. Where the Office
// of the Mwata holds the fuller oral account, it replaces what is written here.
export const impembwe = {
  title: "Impembwe ya Keleka",
  eyebrow: "The trench that opens the ceremony",
  intro:
    "Impembwe ya Keleka is a trench dug in the earth at Toka-toka, in our lands. We cut it as a work of defence: a hidden refuge that held the Mwata and our people in time of war, and a line that kept intruders from our royal seat.",
  paragraphs: [
    "The trench runs long, its course put at some fifty-six kilometres in the published record, and we held its whereabouts in secrecy. Only a few close to the Mwata and to the throne knew where it lay. When word came of intruders among us, or of a threat to the life of the Mwata or to the throne itself, the Mwata withdrew to Impembwe.",
    "We guard the ground still. Entry is not open: the Mwata, His aides, and Headman Toka with his aide are the ones who go in. Our Guardian of Mpembwe, Kapa Makwe Toka of the Abena Mfula clan, keeps the place, and the people of Toka-toka Village have kept the heritage of the trench across the generations.",
    "Each year we clean the trench before the ceremony. Through the dry season it lies under grass, fallen leaves, and bush, and the line of it is hard to read; the clearing opens the course again for the rite. Then our villages carry traditional beer and seed harvested from that season's fields, prepared for the impembwe rite, and we make the offering to the ancestral spirits.",
    "At Impembwe we thank our ancestors for the sacrifice they made in that ground, and it is this act that opens our Umutomboko. Nothing of the public ceremony begins before it. The Mwata goes to Mpembwe first, Ba Kashikayi going before Him and awaiting Him at the trench; only then do we turn to the arena and the dance of conquest."
  ],
  // Plates in the order of the year: the ground as it lies, the ground made
  // ready, and the day itself.
  figureGroups: [
    {
      label: "Before Impembwe is cleaned for the ceremony",
      figures: [
        {
          creditId: "impembwe-before-cleaning-01",
          caption: "The trench under dry grass and bush, before the clearing."
        },
        {
          creditId: "impembwe-before-cleaning-02",
          caption: "The course of the trench running away through the trees."
        }
      ]
    },
    {
      label: "The ground made ready",
      figures: [
        {
          creditId: "impembwe-ground-cleared",
          caption: "The ground cleared to bare earth, the boundary posts whitened, and Ba Kashikayi standing at the line."
        },
        {
          creditId: "impembwe-ground-and-shelter",
          caption: "The swept ground with the shelter standing at its far edge."
        },
        {
          creditId: "impembwe-shelter",
          caption: "The shelter raised on the ground for the rite."
        }
      ]
    },
    {
      label: "The day of the homage",
      figures: [
        {
          creditId: "impembwe-gathering",
          caption: "The people of the Kingdom gathered at Impembwe for the homage that opens Umutomboko."
        }
      ]
    }
  ],
  sourceIds: ["mot-impembwe-2023", "mot-mutomboko-2024", "nkwazi-mutomboko", "unza"],
  note: "This account is taken from published sources. The Office of the Mwata keeps our own oral history of Impembwe ya Keleka."
};

// Utumbolo — the sacred places of the Umutomboko procession, as given by the
// Office of the Mwata: the ground where the Mwata meets Ba Kashikayi and
// thanks them for their work, and the place where the bones are kept. Rendered
// on the Heritage & Culture page. This account comes from the Office itself and
// is not drawn from the published record; do not add outside claims to it.
export const utumbolo = {
  title: "Utumbolo",
  eyebrow: "The sacred places of the procession",
  intro:
    "Utumbolo are two of our sacred places, kept along the way of our Umutomboko procession. They carry no separate names of their own. At Utumbolo the Mwata meets Ba Kashikayi and thanks them for their work and for the part they carry in the procession.",
  paragraphs: [
    "Ba Kashikayi are the officers of the spiritual duties of our Throne. They go before the Mwata on the road to Mpembwe and they await Him at the trench, and the passage of the Mwata to the Land of the Ancestors, the keeping of our royal graveyard, and the care of the places where our ancestors are remembered are in their hands. At Utumbolo the Mwata halts and gives them His word of appreciation.",
    "Of the two, one is the place of the bones. In the past the bones of dangerous animals were kept there, and human bones were kept there also. Today only the bones of animals are kept at that place.",
    "We set both Utumbolo apart and keep them apart. A fence of brushwood is built close around the ground, a gate is left in the fence, and the earth within is cleared and swept bare. A band of white cloth is bound about the trunk of the tree, and white cloth is tied at the gatepost.",
    "We prepare the ground before the ceremony. The fence is repaired or built again, the earth is cleared, and the cloth is renewed, so that Utumbolo stand ready before the procession comes. We do the work by hand, and we do it every year, at the same places.",
    "Our Mwatas change and our generations pass, but the procession halts at the same ground, before the same offices, and the same thanks are given."
  ],
  figures: [
    {
      creditId: "utumbolo-tree-white-cloth",
      caption: "The place of the bones: the tree bound with white cloth within its brushwood enclosure."
    },
    {
      creditId: "utumbolo-enclosure-prepared",
      caption: "The other Utumbolo, its enclosure built and its ground cleared before the procession."
    },
    {
      creditId: "u2026-utumbolo-ba-kashikayi",
      caption: "Ba Kashikayi before the enclosure, waiting with ulupemba. Umutomboko 2026."
    }
  ],
  sourceIds: [],
  note: "Recorded from the Office of the Mwata Kazembe."
};

// The spiritual system of the Kingdom. The Mwata Kazembe is the Chief Priest;
// these officers serve as High Priests attached to the Throne, carrying the
// duties of ancestry, burial, and the places where our ancestors are
// remembered. Roles as given by the Office of the Mwata.
export const spiritualSystem = {
  intro:
    "Our Mwata is the Chief Priest of the Kingdom. Attached to the Throne are the High Priests who carry our spiritual duties: the passage of the Mwata to the Land of the Ancestors, the keeping of our royal graveyard at Lunde, and the places where our great ancestors of health, agriculture, and rain are remembered. Their villages lie under our Senior Chiefs Kanyembo, Kambwili, and Lukwesa, yet the officers themselves serve the Mwata directly. Three of them, Kapa Munkanso Kashikayi, Kapa Chikumbi, and Kapa Makwe Toka, are Senior Headmen of the Kingdom as well.",
  // Documentary photographs of Ba Kashikayi supplied by the Office of the
  // Mwata; captions as given by the Office.
  figures: [
    {
      creditId: "spiritual-kashikayi-procession",
      caption: "Ba Kashikayi heading to Mpembwe, Kapa Makwe Toka leading the way."
    },
    {
      creditId: "spiritual-kashikayi-mpembwe-trench",
      caption: "Ba Kashikayi await the Mwata as He comes to the Mpembwe Trench."
    }
  ],
  highPriests: [
    {
      name: "Kapa Munkanso Kashikayi",
      role: "Undertaker of the Mwata, and a Senior Headman",
      note: "Ensures the Mwata passes to the Land of the Ancestors through the right traditions. His village lies under Senior Chief Kanyembo."
    },
    {
      name: "Kapa Chikumbi",
      role: "Keeper of the Royal Graveyard, and a Senior Headman",
      note: "Keeps the royal graveyard at Lunde, where our Mwatas lie, and guards that ground from being violated."
    },
    {
      name: "Kapa Shanyemba",
      role: "Mwana wa Mfumu",
      note: ""
    },
    {
      name: "Kapa Makwe Toka",
      role: "Guardian of Mpembwe, and a Senior Headman",
      note: "Of the Abena Mfula clan, entrusted to protect Mpembwe, a place of great significance to us, where our great ancestors of health, agriculture, and rain are remembered."
    }
  ],
  headmen: [
    { name: "Kapa Mwana Mwenshi", role: "Senior Headman, under Senior Chief Kambwili" },
    { name: "Kapa Kampampi", role: "Traditional Councillor" },
    { name: "Kapa Swaba", role: "Traditional Councillor" }
  ]
};

export const latestCommunications = [
  {
    id: "ceremony-1",
    category: "Ceremony Updates",
    title: `Umutomboko: ${calendar.nextExpected}`,
    date: calendar.annualPattern,
    excerpt: `The state ceremony of Umutomboko is held at Mwansabombwe, Luapula Province, in the last weekend of July each year. Expected next: ${calendar.nextExpected}.`,
    placeholder: false,
    href: "#mutomboko-visitor",
    showOnTicker: true
  },
  {
    id: "notice-contact",
    category: "Public Notices",
    title: "Royal Office, Mwansabombwe",
    date: "Royal Office",
    excerpt: "The Office of the Mwata Kazembe is located at Mwansabombwe, Luapula Province. Direct inquiries are coordinated through the Royal Protocol Office.",
    placeholder: true,
    href: "#contact"
  },
  {
    id: "stmt-pending",
    category: "Official Statements",
    title: "Official Statements, Kingdom of Kazembe",
    date: "Royal Office",
    excerpt: "Official statements from the Office of the Mwata Kazembe are published in the Newsroom as issued by the Royal Protocol Office.",
    placeholder: true,
    href: "#news-statements"
  }
];

export const officialNoticeStrip = [
  {
    label: "Umutomboko",
    text: `Expected: ${calendar.nextExpected} . Confirm with the Royal Protocol Office before travel`,
    href: "#mutomboko-visitor"
  },
  { label: "Royal seat", text: "Mwansabombwe, Luapula Province, Zambia", href: "#kingdom-glance" },
  { label: "Contact", text: "Official channels, Royal Office", href: "#contact" }
];

// Water projects of the Kingdom. The photographs are supplied by the Office of
// the Mwata; the works they show are recorded here as they stand. Scheme names,
// villages served, partners, and dates come from the Office.
export const waterProjects = {
  title: "Water and Sanitation",
  eyebrow: "Water for the royal seat",
  intro:
    "We are building water works at our royal seat. A steel tank on a tower holds the supply above the village, and it runs down to the standpipes and yards below.",
  paragraphs: [
    "Clean water close to home is the first thing our villages need. Carrying drinking water from the river or the lagoon has always cost us in labour and in sickness. With the tank, the water is stored above the ground and piped to where people use it.",
    "The Office of the Mwata works with the civil authorities and with partners on the schemes that serve Mwansabombwe and the villages around it."
  ],
  figures: [
    { creditId: "dev-water-tank-tower", caption: "The tank on its tower at the royal seat." },
    { creditId: "dev-water-tower-road", caption: "The tower and its tanks seen from the road." },
    { creditId: "dev-water-scheme-street", caption: "The walled yard of the scheme, from the street." }
  ],
  note: "The names of the schemes, the villages they serve, and the dates of construction will be added when the Office of the Mwata releases them."
};

export const developmentPillars = [
  {
    id: "dev-agriculture",
    title: "Agriculture and Food Security",
    summary: "Cassava, millet, and maize grow on the flood soils of the Luapula, for our own tables and for market.",
    href: "#dev-agriculture",
    placeholder: true
  },
  {
    id: "dev-fisheries",
    title: "Fisheries and Lake Mweru Economy",
    summary: "The Luapula, the Mofwe lagoon, and Lake Mweru feed the valley, and their fish is sold in markets far beyond it.",
    href: "#dev-fisheries",
    placeholder: true
  },
  {
    id: "dev-tourism",
    title: "Tourism and Cultural Economy",
    summary: "Umutomboko fills Mwansabombwe with visitors on the last weekend of July. Falls, rock paintings, and the lakes are within reach for the rest of the year.",
    href: "#dev-tourism"
  },
  {
    id: "dev-youth",
    title: "Youth Participation",
    summary: "Skills training and schooling, and a place for young people in our dances and ceremonies.",
    href: "#dev-youth",
    placeholder: true
  },
  {
    id: "dev-land",
    title: "Land and Community Order",
    summary: "Chiefs and headmen settle questions of land and settlement in the villages, alongside the law of the country.",
    href: "#gov-land",
    placeholder: true
  },
  {
    id: "dev-business",
    title: "Business, Trade and Investment",
    summary: "Fish, cassava, and maize are our trade today. Investors can write to the Development and Investment Desk.",
    href: "#dev-business",
    placeholder: true
  },
  {
    id: "dev-heritage",
    title: "Heritage Protection",
    summary: "We look after the trench at Impembwe, the two Utumbolo, the regalia, and the brick buildings of the old capital.",
    href: "#kingdom"
  },
  {
    id: "dev-education",
    title: "Education and Skills",
    summary: "Girls have been taught at Mbereshi since 1915, and Mwata Kazembe XIV pressed for schools at Mwansabombwe in the 1940s. We carry on that work.",
    href: "#dev-youth",
    placeholder: true
  }
];

export const mutombokoFeature = {
  title: "Umutomboko: Dance of Conquest",
  meaning:
    "Umutomboko is our dance of conquest. Our people fought many battles on the way from Kola, and after each victory they danced. The Mwata still dances it, in full regalia, to the beat of the ichinkumbi drums.",
  why:
    "At the end he points his sword, the mpoko, to the east, the west, the north, and the south. Then he lifts soil with its tip and throws it to the sky: no one stands above him but God and death. Mwata Kazembe XVII opened the ceremony to the public in its present form in 1971, ten years after he came to the throne.",
  stages: ceremonySteps.map((step) => ({
    label: step.label,
    title: step.title,
    day: step.day,
    location: step.location,
    summary: step.summary
  })),
  calendar,
  protocolNote:
    "Dress modestly, and follow the officers of the Kingdom when they ask you to move, sit, or stop taking pictures. Some of the rites are closed to the public. Never step over the muselo. The Ceremony Committee gives out dress guidance before each Umutomboko.",
  gallery: [
    {
      imageCreditId: "people-lukwesa-umutomboko-2017",
      verified: true
    },
    {
      imageCreditId: "mutomboko-dance-2017-01",
      verified: true
    },
    {
      imageCreditId: "mutomboko-ngona-offerings",
      verified: true
    },
    {
      imageCreditId: "mutomboko-ngona-blessing",
      verified: true
    },
    {
      imageCreditId: "mutomboko-mpembwe-shrine",
      verified: true
    },
    {
      imageCreditId: "mutomboko-muselo-crowd",
      verified: true
    },
    {
      imageCreditId: "mwata-white-ceremonial-dress",
      verified: true
    },
    {
      imageCreditId: "archive-mwata-xvii-1961",
      verified: true
    }
  ]
};

export const historyChapters = [
  {
    id: "origins",
    title: "Origins from the Luba-Lunda World",
    summary:
      "Our Kingdom began in the Lunda country of the Mwata Yamvo, west of the Luapula. Around 1740 its people set out for the east, under a leader who took the title Mwata Kazembe.",
    marker: "c. 1740"
  },
  {
    id: "migration",
    title: "Migration toward Luapula",
    summary:
      "Ng'anga Bilonda led our people from Kola toward the Luapula. Our elders name Matanda as the place where we crossed the river.",
    marker: "Migration"
  },
  {
    id: "conquest",
    title: "Conquest and Settlement",
    summary:
      "Mwata Kazembe II defeated the Shila chief Nkuba and took the valley and its fisheries. The Mwatas after him brought the chiefs around it under tribute.",
    marker: "Expansion"
  },
  {
    id: "trade",
    title: "Trade, Tribute and Diplomacy on the Luapula",
    summary:
      "Copper, ivory, and salt passed through our court. Portuguese expeditions came in 1798 and 1831 to ask for trade, and Arab and Swahili caravans came from the east coast.",
    marker: "18th–19th c."
  },
  {
    id: "foreign",
    title: "Encounters with Foreign Powers",
    summary:
      "Lacerda came in 1798, Gamitto in 1831, and Livingstone in 1867. What they wrote down is the oldest outside record of our court.",
    marker: "19th c."
  },
  {
    id: "resistance",
    title: "Colonial Rule and a New Capital",
    summary:
      "The valley was divided between Britain and Belgium, and a British expedition took control of our side in 1899. Mwata Kazembe X rebuilt the capital at Mwansabombwe.",
    marker: "1890s–1920"
  },
  {
    id: "modern",
    title: "Modernisation and Development",
    summary:
      "Mwata Kazembe XIV gave the capital brick offices, named streets, and a two-storey palace. Mwata Kazembe XVII led us through independence in 1964 and revived Umutomboko in 1971.",
    marker: "20th–21st c."
  },
  {
    id: "present",
    title: "The Kingdom Today",
    summary:
      "Mwata Kazembe XIX has reigned since 1998. He leads Umutomboko every July and speaks for us among the Lunda of Zambia and the Democratic Republic of the Congo.",
    marker: "1998–present"
  }
];

export const warsDiplomacy = [
  {
    title: "Military Strength and State Formation",
    summary:
      "Kazembe power grew through organised authority and regional control. Wars are understood here as a history of defence, consolidation, and statehood, not a glorification of violence."
  },
  {
    title: "Strategic Migration",
    summary: "Movement from Kola anchored legitimacy in landscape memory and the Luapula-Mweru domain."
  },
  {
    title: "Trade Power",
    summary: "Tribute, fisheries, and caravan trade sustained a well-watered kingdom at the heart of interior networks."
  },
  {
    title: "Resistance to Outside Domination",
    summary: "Colonial-era pressure and succession conflict tested the throne; rebuilding at Mwansabombwe marks survival."
  },
  {
    title: "Diplomatic Encounters",
    summary: "Portuguese expeditions and trader diplomacy entered the archive as outsider accounts requiring critical reading."
  },
  {
    title: "Triumph through Cultural Continuity",
    summary: "Mutomboko and royal regalia affirm conquest as identity, and cultural continuity as political triumph."
  }
];

export const royalMap = {
  image: siteMeta.mapImage,
  caption:
    "Kazembe Kingdom map (Rex Parry, 2007, Wikimedia Commons CC BY 2.5). Routes and zones use verified historical synthesis; detailed GIS layers to follow official survey publication.",
  places: [
    { name: "Mwansabombwe", role: "Royal seat and ceremony grounds" },
    { name: "Luapula River", role: "Water corridor and fisheries" },
    { name: "Lake Mweru", role: "Lake economy and regional connection" },
    { name: "Kola", role: "Migration memory, the Lunda world origin" },
    { name: "Matanda", role: "Crossing memory in migration tradition" }
  ],
  routes: routes.map((r) => ({ title: r.title, period: r.period, summary: r.summary }))
};

export const kingdomAgencies = [
  {
    id: "gov-land",
    icon: "land",
    title: "Land and Community Affairs",
    function:
      "Land, settlement, and the affairs of the villages.",
    href: "#gov-land",
    pending: false
  },
  {
    id: "heritage-culture",
    icon: "scroll",
    title: "Heritage and Culture Office",
    function:
      "Keeps our oral history and records, and works with museums and schools.",
    href: "#agencies",
    pending: false
  },
  {
    id: "ceremony-committee",
    icon: "drum",
    title: "Ceremony Committee",
    function:
      "Plans Umutomboko: the order of events, the procession, the arena, and the welcome of chiefs, dancers, and visitors.",
    href: "#mutomboko-program",
    pending: false
  },
  {
    id: "protocol",
    icon: "crown",
    title: "Protocol and Communications Office",
    function:
      "Issues royal notices, accredits the press, and answers official letters.",
    href: "#protocol",
    pending: true
  },
  {
    id: "tourism-visitors",
    icon: "compass",
    title: "Tourism and Visitor Affairs",
    function:
      "Helps visitors on ceremony weekends and works with the provincial tourism office.",
    href: "#mutomboko-visitor",
    pending: false
  },
  {
    id: "youth-community",
    icon: "people",
    title: "Youth and Community Development",
    function:
      "Skills training, schooling, and community projects in the villages.",
    href: "#dev-youth",
    pending: true
  },
  {
    id: "development-desk",
    icon: "growth",
    title: "Development and Investment Desk",
    function:
      "Farming, fishing, business, and enquiries from investors.",
    href: "#development-public",
    pending: true
  }
];

/** @deprecated use kingdomAgencies */
export const agencies = kingdomAgencies.map((a) => ({ name: a.title, status: a.pending ? "pending" : "active" }));

export const mwataProfile = {
  name: "Paul Mpemba Kanyembo Kapale Mpalumena",
  title: "Mwata Kazembe XIX",
  reign: "1998–present",
  image: siteMeta.heroImage,
  role: "The nineteenth Mwata Kazembe, son of Mwata Kazembe XVII, Paul Kanyembo Lutaba.",
  // The Kingdom states its own reign. It is not reported at second hand from
  // outside references: the Mwata was installed in 1998 and reigns today.
  biography: [
    "His Royal Highness Mwata Kazembe XIX, Paul Mpemba Kanyembo Kapale Mpalumena, was installed in 1998 and holds the royal seat at Mwansabombwe.",
    "He presides over Umutomboko and represents the Kingdom in regional Lunda affairs, including relations with the Lunda across the border.",
    "He is also the Chief Priest of the Kingdom, and leads the rites at Impembwe, Utumbolo, and the Ng'ona River."
  ],
  appearances: [
    {
      label: "Umutomboko 2017",
      image: siteMeta.ceremonyImage,
      note: "Documentary photograph, Wikimedia Commons CC BY-SA 4.0."
    }
  ]
};

// The former governance accordion (Royal Council, Senior Chiefs, Traditional
// Court, Administration, Land and Community Affairs, Protocol and Public
// Affairs) restated the governance chart, the institution cards, and the
// Kingdom Agencies further up the same page. It has been removed; each subject
// is now stated once, and the administration line below heads the agencies.
export const kingdomAgenciesIntro =
  "These offices carry out the daily work of the Kingdom and deal with government on its behalf.";

// The history of the Kingdom, written out. These sections carry the account
// itself, not a summary of it and not a description of the website. Each is
// cited to the sources already held in data.js. Where the Office of the Mwata
// gives the Kingdom's own account, it replaces what stands here.
export const kingdomSections = [
  {
    id: "kingdom-origin",
    eyebrow: "Foundation",
    title: "Origin and Migration",
    deck: "How we came from the Lunda world of Kola to the Luapula Valley.",
    paragraphs: [
      "We come from Kola, the country of the Mwata Yamvo, west of the Luapula. Our first Mwata Kazembe set out from there.",
      "We keep the memory of Chinyanta and Kasombola, our royal brothers who were drowned, and of the march that followed. Around 1740 Ng'anga Bilonda led our people eastward from the Lunda heartland, to answer for their deaths and to take the land of the Luapula.",
      "We crossed the Luapula at Matanda and entered the valley that became our Kingdom. Ng'anga Bilonda took the title Mwata Kazembe, and nineteen Mwatas have held it.",
      "The valley was not empty. We established authority over the peoples already settled there, and Lunda and Luba men were placed as chiefs over them. They paid tribute to the Mwata, brought their cases to his courts, and became one people with us. We did not force our own speech on the valley. We took up the language of our neighbours, and we speak it to this day.",
      "Our royal seat has moved with the reigns, and it stands now at Mwansabombwe, in Luapula Province, where the Mwata Kazembe holds His court."
    ],
    sourceIds: ["zta", "gordon", "britannica"]
  },
  {
    id: "kingdom-wars",
    eyebrow: "Statehood and defence",
    title: "Wars and Endurance",
    deck: "How we won the valley, what slowed us, and how we held on.",
    paragraphs: [
      "Our first wars won us the valley, after the crossing at Matanda. The Mwatas who followed Ng'anga Bilonda pressed outward, and by the time of our second and third Mwatas chiefs across river, lake, and forest were sending tribute in copper, ivory, salt, and fish.",
      "We became the strongest power in this part of the interior. Until the middle of the nineteenth century the greatest challenge to the Bemba came from the Mwata Kazembe.",
      "Our own hospitality cost us. In 1856 Mwata Kazembe VI, Chinyanta Munona, gave the Nyamwezi trader Msiri leave to settle in the west. Msiri built his own power in Katanga, took the copper country beyond the Luapula, and put himself between us and the Lunda heartland and the trade that had made our court rich. At the same time traders from the east opened routes that went around the Mwata, and drew our tributary chiefs into trading on their own account. Less and less tribute reached the court.",
      "The last quarter of the century brought disputed successions, and then the partition. In 1888 the Luapula Valley was divided between the British and the Belgians, and when Belgian rule was fixed west of the river we were held to the eastern bank, where our seat stands today. Mwata Kazembe X, Kanyembo Ntemena, rebuilt at Mwansabombwe under that pressure, and the line of Mwatas went on unbroken through the colonial years.",
      "Today the Mwata still holds court at Mwansabombwe, our judges still sit, and Umutomboko is danced every July."
    ],
    sourceIds: ["gordon", "britannica", "unza"]
  },
  {
    id: "kingdom-trade",
    eyebrow: "The interior market",
    title: "Trade and Diplomacy",
    deck: "Copper, ivory, and the courts that came to us.",
    paragraphs: [
      "For the better part of a century our court was one of the great markets of the African interior. Copper from Katanga, ivory from the valley, salt, and the fisheries of Lake Mweru and the Luapula passed through our hands, and the caravans of two oceans came to us to bargain for them.",
      "The Portuguese came first from the east. In 1798 Francisco José de Lacerda e Almeida, governor of the Rios de Sena, reached us from Tete in Mozambique. He died within weeks of his arrival, still waiting for the trade talks to begin, and his journal became the first European record of our Kingdom.",
      "A second Portuguese expedition arrived in 1831 under Major Monteiro, with António Pires Gamitto as his second. Gamitto's account of our court, its officers, its ceremony, and its administration was published as O Muata Cazembe and is still one of the fullest descriptions of the Kingdom by an outsider. Neither expedition got what it came for. Portugal wanted an alliance that would have joined its Atlantic and Indian Ocean possessions in one trading route across the continent, and our Mwatas of that era refused it. We kept the terms of trade in our own hands.",
      "David Livingstone reached us in 1867, in the reign of Mwata Kazembe VII, Muonga Nsemba, already weakened by illness. The expedition accounts gathered in The Lands of Cazembe, published in 1873, carry the Portuguese and British material together, and we keep that volume in our archive.",
      "Our power lay in deciding who traded, on what terms, and by which road. We lost it when Arab and Swahili traders opened routes that went round the Mwata, and when Msiri took the copper country in the west."
    ],
    sourceIds: ["smithsonian", "gordon", "britannica"]
  },
  {
    id: "kingdom-geography",
    eyebrow: "The valley",
    title: "Luapula and Lake Mweru",
    deck: "The river and the lake we live by.",
    paragraphs: [
      "We lie along the Luapula River, which runs north out of Lake Bangweulu to Lake Mweru. Our people settle beside it, eat from it, and trade along it.",
      "The Luapula floods and falls with the season and lays down soil we work year after year; the Mofwe lagoon and the swamps hold fish through the dry months; Lake Mweru carries the fishery that feeds the valley and supplies markets far beyond it. Cassava, millet, and maize come off the flood soils, and the fish trade of Mweru and the Luapula is our working economy to this day.",
      "Tribute came to the court by water. The chiefs who held the fishing grounds, the crossings, and the lagoon shores were the ones the Mwata most needed on his side.",
      "The river also became a border, and not by our choice. In 1888 the valley was divided between the British and the Belgians, and the Luapula was made our western edge. There are Lunda on both banks still, and our families there are older than the border.",
      "Our royal seat stands at Mwansabombwe, on the eastern bank in Luapula Province of Zambia, and we hold our ceremonies in that landscape: at the trench of Impembwe ya Keleka, at Utumbolo, at the Ng'ona River, and in the arena at Mwansabombwe."
    ],
    sourceIds: ["britannica", "gordon", "zta"]
  },
  {
    id: "kingdom-clans",
    eyebrow: "The people",
    title: "Clans and People",
    deck: "Who we are, and how a clan works.",
    paragraphs: [
      "We are the Lunda of the Kazembe, called the Eastern Lunda. Our forebears were Lunda and Luba, and they settled in this valley among the peoples already here.",
      "Each clan has its own name and its own emblem, taken from the creatures and the elements of our country: the elephant, the frog, the fish, the rain. Descent and inheritance run through the mother's line, so that a title passes to the grandchildren of the founding clan through the maternal line and stays within that clan across the generations. The seats of Baluunda, our High Court, are passed down in the same way.",
      "The clan holds its seats and offices, and the people who sit in them answer to the Mwata. The clan also decides whom a person may marry, and who may be installed where.",
      "Clan names and emblems recorded so far are shown beside the seats of Baluunda, on the Governance page."
    ],
    sourceIds: ["gordon", "britannica"]
  }
];

// Built heritage of Mwansabombwe — the reforms of Mwata Kazembe XIV, Shadreck
// Chinyanta Nankula (r. 1941-1950): street naming, a permanent two-storey
// palace, and administration buildings raised in pa brick in 1941.
const BUILT_IMG = "assets/images/kazembe/heritage/built-heritage";
export const builtHeritage = {
  intro: [
    "Mwata Kazembe XIV, Shadreck Chinyanta Nankula (reigned 1941–1950), reshaped the royal capital at Mwansabombwe. In 1941 he had the Kingdom's administration buildings raised in pa brick, introduced the naming of streets, and built a permanent two-storey palace, ending the long custom by which every new Mwata built a new palace of his own.",
    "The homes and old offices below still stand in the village that grew around the royal seat."
  ],
  monument: {
    src: `${BUILT_IMG}/monument-nankula.jpg`,
    caption:
      "Monument at Mwansabombwe to Mwata Kazembe XIV, Shadreck Chinyanta Nankula (1941–1950), who built the two-storey palace and the brick offices, and named the streets."
  },
  items: [
    { src: `${BUILT_IMG}/admin-flag-building.jpg`, group: "Old administration", caption: "An old administration building at Mwansabombwe, flying the Kingdom flag." },
    { src: `${BUILT_IMG}/admin-police-station.jpg`, group: "Old administration", caption: "The old Mwansabombwe police station." },
    { src: `${BUILT_IMG}/admin-compound.jpg`, group: "Old administration", caption: "The old administration compound, still in use." },
    { src: `${BUILT_IMG}/home-thatched-village.jpg`, group: "Traditional homes", caption: "Thatched Lunda homes in the royal village." },
    { src: `${BUILT_IMG}/home-homestead-palms.jpg`, group: "Traditional homes", caption: "A traditional homestead among the palms." },
    { src: `${BUILT_IMG}/home-round-compound.jpg`, group: "Traditional homes", caption: "A round thatched home in a family compound." },
    { src: `${BUILT_IMG}/home-named-street.jpg`, group: "Traditional homes", caption: "Traditional homes along one of the named streets." },
    { src: `${BUILT_IMG}/home-granary-street.jpg`, group: "Traditional homes", caption: "A homestead with reed granary beside a lit street." }
  ]
};

// Mabel Shaw and the mission at Mbereshi. The Mwata beside her is not named in
// the caption of the photograph, so the text says only what the date suggests.
export const mbereshi = {
  eyebrow: "The mission next door",
  title: "Mabel Shaw and Mbereshi",
  paragraphs: [
    "Mabel Shaw came to Mbereshi with the London Missionary Society in 1915 and opened a school for girls the same year, a short drive north of Mwansabombwe. She was its principal until 1940.",
    "The photograph shows her seated beside the Mwata Kazembe, who sits under the royal umbrella with his attendants around him. The caption does not name him. Wikimedia Commons dates the picture to 1915, which would make him Mwata Kazembe XI, Muonga Kapakata.",
    "Mabel Shaw was born in 1888 and died in Guildford, England, on 25 April 1973. Her remains lie in the chapel at Mbereshi Mission, and the girls' secondary school there carries her name."
  ],
  figures: [{ creditId: "mbereshi-mabel-shaw", caption: "Mabel Shaw with the Mwata Kazembe." }],
  sourceIds: ["mabel-shaw", "mabel-shaw-photo", "mot-mutomboko-2024"]
};

/**
 * Newsroom entries.
 * `verification` is an internal record only — it is NOT rendered loudly on the
 * public site. Allowed values: "verified" | "sourced" | "official" |
 * "needs-confirmation" | "draft". Items that are not officially issued by the
 * Royal Protocol Office carry `placeholder: true` so the public render keeps a
 * dignified, non-overclaiming tone. No fictional announcements are listed here.
 */
export const newsItems = [
  {
    id: "ceremony-2026",
    imageCreditId: "u2026-mwata-raises-maize",
    category: "Latest News",
    title: "Umutomboko 2026 in pictures",
    date: "2026",
    excerpt: "The Mwata among the people, Ba Kashikayi at Utumbolo, the great slit drum on its pole, and dancers in the arena: photographs from the 2026 ceremony.",
    placeholder: false,
    href: "#mutomboko-2026",
    verification: "sourced"
  },
  {
    id: "ceremony-annual",
    imageCreditId: "mutomboko-dance-2017-01",
    category: "Events",
    title: "Umutomboko, the State Ceremony of Conquest",
    date: calendar.annualPattern,
    excerpt: `Umutomboko is held at ${calendar.location} on the last weekend of July. The Mwata gives thanks to the ancestors, is carried to the arena by the Abena Mumba, and dances the dance of conquest.`,
    placeholder: false,
    href: "#mutomboko",
    verification: "verified"
  },
  {
    id: "ceremony-1",
    imageCreditId: "mutomboko-muselo-mwata",
    category: "Events",
    title: `Umutomboko, expected ${calendar.nextExpected}`,
    date: calendar.annualPattern,
    excerpt: `The next Umutomboko is expected on ${calendar.nextExpected} at Mwansabombwe. Please confirm the dates with the Royal Protocol Office before you travel.`,
    placeholder: false,
    href: "#mutomboko-visitor",
    verification: "needs-confirmation"
  },
  {
    id: "ceremony-2025",
    imageCreditId: "arena-entrance-2025",
    category: "Latest News",
    title: "Umutomboko 2025",
    date: calendar.confirmed2025,
    excerpt: "The 2025 ceremony was held at Mwansabombwe, with the arena walls freshly painted to welcome the crowds.",
    placeholder: false,
    href: "#mutomboko-arena",
    verification: "sourced"
  },
  {
    id: "notice-contact",
    imageCreditId: "identity-coat-of-arms",
    category: "Public Notices",
    title: "Writing to the Royal Protocol Office",
    date: "Royal Office",
    excerpt: "Letters to the Kingdom, press accreditation, and questions about our culture and records go to the Royal Protocol Office at Mwansabombwe.",
    placeholder: false,
    href: "#contact",
    verification: "official"
  },
  {
    id: "notice-clans",
    imageCreditId: "spiritual-kashikayi-procession",
    category: "Public Notices",
    title: "Clan register: submissions and corrections",
    date: "Royal Office",
    excerpt: "The Office of the Mwata keeps the clan register. To add a clan or correct an entry, write to the Royal Protocol Office.",
    placeholder: false,
    href: "#clans-verify",
    verification: "official"
  },
  {
    id: "stmt-pending",
    imageCreditId: "identity-coat-of-arms",
    category: "Official Statements",
    title: "Official statements",
    date: "Royal Office",
    excerpt: "Statements from the Office of the Mwata Kazembe will appear here when the Royal Protocol Office issues them.",
    placeholder: true,
    href: "#news-statements",
    verification: "official"
  }
];

export const publications = [
  {
    title: "Royal Gazette and Official Publications",
    type: "Official publication",
    url: "",
    placeholder: true,
    note: "The Royal Protocol Office issues the Gazette and the Kingdom's other official documents."
  }
];

/**
 * Archive register. Records with `available: false` are surfaced with the
 * dignified label "Archive entry pending official material" rather than a
 * broken link. No archival content is fabricated.
 */
export const archiveRecords = [
  {
    id: "arc-cazembe-1873",
    title: "The Lands of Cazembe (1873)",
    type: "Expedition volume (document)",
    date: "1873",
    note: "The Portuguese expeditions to our court, translated and published by the Royal Geographical Society. It is an outsider's view of us.",
    url: "assets/archive/the-lands-of-cazembe-1873.pdf",
    available: true
  },
  {
    id: "arc-mwata-xvii-1961",
    title: "Mwata Kazembe XVII on tour, 1961",
    type: "Documentary photograph",
    date: "1961",
    note: "Mwata Kazembe XVII Paul Kanyembo Lutaba soon after he was installed in 1961.",
    creditId: "archive-mwata-xvii-1961",
    available: true
  },
  {
    id: "arc-umutomboko-2017",
    title: "Umutomboko 2017 photographic record",
    type: "Ceremony photographs",
    date: "2017",
    note: "Press photographs of the 2017 ceremony, shown on the Umutomboko page.",
    url: "#mutomboko-gallery",
    available: true
  },
  {
    id: "arc-speeches",
    title: "Royal speeches and addresses",
    type: "Speech records",
    date: "In preparation",
    note: "The Mwata's speeches, to be added as the Office releases them.",
    available: false
  },
  {
    id: "arc-gazette",
    title: "Royal Gazette and official statements",
    type: "Official document records",
    date: "In preparation",
    note: "The Gazette and official statements, to be added as they are issued.",
    available: false
  }
];

export const symbolsOfAuthority = [
  {
    title: "The Dress of the Dance",
    description:
      "To dance, the Mwata wears the red ingala ya tulongo on his head, strings of beads, bands of lion skin (amapango) on his arms, and the wide mukonso skirt hung with bells. He carries the mpoko, a sword, and the imbafi, an axe.",
    imageCreditId: "mutomboko-dance-2017-01",
    verified: true
  },
  {
    title: "Chieftainess Lukwesa at Umutomboko",
    description: "Chieftainess Lukwesa performing the Umutomboko dance at Mwansabombwe in 2017.",
    imageCreditId: "people-lukwesa-umutomboko-2017",
    verified: true
  },
  {
    title: "Talking Drum (Umondo)",
    description:
      "The Mwata beats the umondo to speak with his ancestors before he is carried out of the palace. The picture is a reconstruction.",
    src: "assets/generated/reconstruction-umondo-drum.webp",
    alt: "Reconstruction of the umondo, the royal talking drum"
  },
  {
    title: "The Royal Litter (Muselo)",
    description: "The Mwata rides to the arena on the muselo, on the shoulders of the Abena Mumba, his bearers in red.",
    imageCreditId: "mutomboko-muselo-mwata",
    verified: true
  }
];

export const museumItems = [
  {
    id: "mus-umondo",
    title: "Umondo, the Talking Drum",
    era: "Drum",
    description: "The Mwata beats the umondo himself, seated on the muselo, to speak with his ancestors before he is carried to the arena.",
    evidence: "Ministry of Tourism report on Umutomboko, 2024; C. Mwiinga, University of Zambia, 2023.",
    src: "assets/generated/reconstruction-umondo-drum.webp"
  },
  {
    id: "mus-ingala",
    title: "Ingala ya Tulongo, the Royal Headdress",
    era: "Regalia",
    description: "The red headdress with its beaded band, worn by the Mwata when he dances Umutomboko.",
    evidence: "Ministry of Tourism report on Umutomboko, 2024; photographs of Mwata Kazembe XVII and Mwata Kazembe XIX.",
    src: "assets/generated/reconstruction-crowns.webp"
  },
  {
    id: "mus-muselo",
    title: "Muselo, the Royal Litter",
    era: "Procession",
    description: "The litter on which the Abena Mumba, the bearers in red, carry the Mwata from the palace at Ichota to the arena. It is taboo to step over it.",
    evidence: "Ministry of Tourism report on Umutomboko, 2024; C. Mwiinga, University of Zambia, 2023.",
    src: "assets/generated/reconstruction-muselo-litter.webp"
  },
  {
    id: "mus-weapons",
    title: "Mpoko and Imbafi, the Sword and the Axe",
    era: "Regalia",
    description: "The Mwata dances with the mpoko in one hand and the imbafi in the other. At the end he points the sword to the four directions, lifts soil with it, and throws the soil to the sky.",
    evidence: "Ministry of Tourism report on Umutomboko, 2024.",
    src: "assets/generated/reconstruction-weapons.webp"
  }
];

export const storeProducts = [
  {
    id: "prod-lands-cazembe",
    title: "The Lands of Cazembe (1873)",
    category: "Books & History",
    price: 35.00,
    description: "A facsimile of the 1873 book that brings together the Portuguese expeditions to our court, in English translation.",
    src: "assets/generated/hero-living-archive.webp"
  },
  {
    id: "prod-mutomboko-book",
    title: "Umutomboko: Official Booklet",
    category: "Publications",
    price: 15.00,
    description: "The Ceremony Committee's booklet on the dance of conquest: its history, the order of the two days, and how to dress and behave.",
    src: "assets/generated/atlas-parchment-map.webp"
  },
  {
    id: "prod-royal-cloth",
    title: "Traditional Lunda Sash & Cloth",
    category: "Textiles",
    price: 45.00,
    description: "Woven cloth in Lunda patterns with royal blue, to wear at Umutomboko.",
    src: "assets/images/kazembe/hero/home-portrait.jpg"
  },
  {
    id: "prod-tribute-coin",
    title: "Heritage Souvenir Coin",
    category: "Collectibles",
    price: 25.00,
    description: "A bronze coin with the royal seal on the front and the names of the nineteen Mwatas on the back.",
    src: "assets/generated/reconstruction-crowns.webp"
  }
];

export { kings, ceremonySteps, calendar, sources };
