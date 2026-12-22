import { calendar, ceremonySteps, kings, routes, sources } from "./data.js";

export const siteMeta = {
  title: "Mwata Kazembe Kingdom | Official Digital Home",
  tagline: "THE OFFICIAL DIGITAL HOME OF THE MWATA KAZEMBE KINGDOM",
  headline: "The Royal Seat of the Mwata Kazembe",
  subheadline:
    "From Mwansabombwe, our throne carries a history of migration, conquest, trade, governance, and living culture.",
  openingStatement:
    "Our council, our senior chiefs, and the Office of the Mwata coordinate public order, land affairs, Umutomboko, and official communication from our royal seat at Mwansabombwe.",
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
      { label: "Past Mwatas", href: "#mwata-past" }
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
      { label: "Ceremony Stages", href: "#mutomboko-program" },
      { label: "Photo and Video Gallery", href: "#mutomboko-gallery" },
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
    text: "Paul Mpemba Kanyembo Kapale Mpalumena holds the royal seat at Mwansabombwe as the centre of authority, ceremony, and public leadership.",
    imageCreditId: "hero-home-portrait",
    href: "#mwata"
  },
  {
    label: "State Ceremony",
    title: "Umutomboko, the Dance of Conquest",
    text: "Two days of ritual at Mwansabombwe, on the last weekend of July, commemorating Lunda arrival and royal authority.",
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
    text: "An elevated steel tank stands on its tower at our royal seat, holding the supply above the village.",
    image: "assets/images/kazembe/home/card-water.webp",
    alt: "The water tower and its tanks at the royal seat",
    href: "#dev-water"
  },
  {
    title: "Tourism and Cultural Economy",
    text: "Mutomboko and royal heritage draw visitors to Mwansabombwe, with dignified, protocol-led hospitality.",
    image: "assets/images/kazembe/home/card-tourism.webp",
    alt: "Chieftainess Lukwesa at Umutomboko, 2017",
    href: "#dev-tourism"
  },
  {
    title: "Heritage Protection",
    text: "Ceremony, regalia, and historical memory are governed as living heritage, not as museum storage.",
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
  { label: "Cultural Identity", value: "Luba-Lunda / Lunda-Kazembe" },
  { label: "Major Ceremony", value: "Mutomboko (Umutomboko)" },
  {
    label: "Historic Strength",
    value: "Trade, diplomacy, migration, conquest, governance"
  },
  {
    label: "Natural Geography",
    value: "Luapula River, Lake Mweru, fertile lands, fisheries"
  },
  {
    label: "Governance",
    value: "Mwata, Royal Council, Senior Chiefs, headmen, traditional court"
  },
  {
    label: "Recorded Rulers",
    value: "19 Mwatas (Lineage I–XIX on record)"
  }
];

// Numeric facts for the animated "Facts & Figures" counters. Every figure is
// drawn from records already in the site (founding c. 1740 of Mwata Kazembe I,
// nineteen recorded Mwatas, the six-stage Umutomboko). "Years on record" is
// computed from the founding year so it never goes stale.
const KINGDOM_FOUNDED = 1740;
export const kingdomFigures = [
  { value: KINGDOM_FOUNDED, prefix: "c.", noComma: true, label: "Dynasty Founded", note: "Mwata Kazembe I, Ng'anga Bilonda" },
  { value: 19, label: "Recorded Mwatas", note: "Lineage I–XIX on record" },
  { value: 6, label: "Umutomboko Stages", note: "Two-day state ceremony" },
  { value: 3, label: "Senior Chiefs", note: "Kanyembo, Kambwili, Lukwesa" },
  { value: 26, label: "Seats of Baluunda", note: "The High Court of the Kingdom" },
  { value: new Date().getFullYear() - KINGDOM_FOUNDED, suffix: "+", label: "Years on Record", note: "Continuity at Mwansabombwe" }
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
      "Supreme traditional authority: installation memory, Umutomboko presidency, public leadership, and final customary decisions at Mwansabombwe."
  },
  {
    id: "household",
    title: "Royal Household",
    function:
      "Palace officers, regalia custodians, Ichota protocol, and domestic arrangements for the reigning Mwata and senior royal family."
  }
];

export const governanceStructure = [
  {
    id: "mwata",
    title: "Mwata Kazembe",
    tier: 1,
    description: "Supreme traditional authority, ceremonial head of state, and public symbol of the Kingdom."
  },
  {
    id: "council",
    title: "Royal Council",
    tier: 2,
    description:
      "The principal council under the Mwata. Its senior advisers and councilors deliberate on kingdom policy, succession memory, land disputes referred upward, public order, and coordination with civil administration.",
    placeholder: true
  },
  {
    id: "baluunda",
    title: "Baluunda Judicial Council",
    tier: 3,
    description: "The High Court of the Kingdom, whose Kapa judges hear and rule on the matters brought before the throne."
  },
  {
    id: "chiefs",
    title: "Senior Chiefs",
    tier: 4,
    description:
      "Children of the Mwata: the regional traditional leaders who represent communities, carry tribute corridors and ceremony duty across Luapula, and uphold royal directives.",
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
      "Customary adjudication for lineage, marriage, land, and community order, with dispute resolution under established court protocol.",
    placeholder: true
  },
  {
    id: "headmen",
    title: "Headmen and Village Structures",
    tier: 7,
    description:
      "Village-level authority linking households to the chiefs and the royal seat through tribute, representation, ceremony, and dispute referral.",
    placeholder: true
  },
  {
    id: "desks",
    title: "Administration and Agencies",
    tier: 7,
    description:
      "The working desks of the Kingdom: protocol and communications, ceremony, heritage, tourism, youth, and development. Each is listed in the Kingdom Agencies section below.",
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
    "The trench runs long, its course put at some fifty-six kilometres in the published record, and we held its whereabouts in secrecy. Only a few close to the Mwata and to the throne knew where it lay. When word came of intruders among us, or of a threat to the life of the Mwata or to the throne itself, the Mwata withdrew to Impembwe, and the trench kept what it was dug to keep.",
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
  note: "Recorded here from the published account. Our own oral history of Impembwe ya Keleka is held by the Office of the Mwata, and its words stand above this record."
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
    "Ba Kashikayi are the officers of the spiritual duties of our Throne. They go before the Mwata on the road to Mpembwe and they await Him at the trench, and it is by their hands that the passage of the Mwata to the Land of the Ancestors, the keeping of our royal graveyard, and the care of the places where our ancestors are remembered are in their hands. At Utumbolo the Mwata halts and gives them His word of appreciation. We stop in the middle of our own ceremony to thank the officers who carry it.",
    "Of the two, one is the place of the bones. In the past the bones of dangerous animals were kept there, and human bones were kept there also. Today only the bones of animals are kept at that place.",
    "We set both Utumbolo apart and keep them apart. A fence of brushwood is built close around the ground, a gate is left in the fence, and the earth within is cleared and swept bare. A band of white cloth is bound about the trunk of the tree, and white cloth is tied at the gatepost, so that the place is marked from every side as a place under the care of our throne.",
    "We prepare the ground before the ceremony. The fence is repaired or built again, the earth is cleared, and the cloth is renewed, so that Utumbolo stand ready before the procession comes. We do the work by hand, and we do it every year, at the same places.",
    "What they mean to us is continuity of place, and the honouring of those who serve. Our Mwatas change and our generations pass, but the procession halts at the same ground, before the same offices, and the same thanks are given. A stranger sees a tree inside a fence. We see the place where the Mwata turns to Ba Kashikayi, and the place where the bones are kept."
  ],
  figures: [
    {
      creditId: "utumbolo-tree-white-cloth",
      caption: "The place of the bones: the tree bound with white cloth within its brushwood enclosure."
    },
    {
      creditId: "utumbolo-enclosure-prepared",
      caption: "The other Utumbolo, its enclosure built and its ground cleared before the procession."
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
    "We have water works under development. An elevated steel tank stands on its tower at our royal seat, holding the supply above the village so that it runs to the standpipes and the yards below it.",
  paragraphs: [
    "Clean water close to the household is the first of our development needs. The Luapula and Lake Mweru carry our fishery and our flood soils, but water drawn from the river and the lagoon for drinking has always cost our villages in labour and in sickness. A tank on a tower changes both: the supply is held, it is above the ground, and it is reticulated to the point of use.",
    "We count these works among our development priorities alongside agriculture, fisheries, and youth. The Office of the Mwata coordinates with the civil authorities and with partners on the schemes that serve Mwansabombwe and the villages around it."
  ],
  figures: [
    { creditId: "dev-water-tank-tower", caption: "The tank on its tower at the royal seat." },
    { creditId: "dev-water-tower-road", caption: "The tower and its tanks seen from the road." },
    { creditId: "dev-water-scheme-street", caption: "The walled yard of the scheme, from the street." }
  ],
  note: "Scheme names, the villages served, the partners, and the dates of construction are held by the Office of the Mwata, and we will publish them here as they are supplied."
};

export const developmentPillars = [
  {
    id: "dev-agriculture",
    title: "Agriculture and Food Security",
    summary: "Fertile Luapula corridors support subsistence and market agriculture under kingdom and community coordination.",
    href: "#dev-agriculture",
    placeholder: true
  },
  {
    id: "dev-fisheries",
    title: "Fisheries and Lake Mweru Economy",
    summary: "Lake Mweru and river fisheries remain central to livelihood, trade, and regional food supply.",
    href: "#dev-fisheries",
    placeholder: true
  },
  {
    id: "dev-tourism",
    title: "Tourism and Cultural Economy",
    summary: "Mutomboko and royal heritage draw visitors to Mwansabombwe while requiring dignified, protocol-led hospitality.",
    href: "#dev-tourism"
  },
  {
    id: "dev-youth",
    title: "Youth Participation",
    summary: "Youth skills, education, and cultural participation strengthen the kingdom's future leadership.",
    href: "#dev-youth",
    placeholder: true
  },
  {
    id: "dev-land",
    title: "Land and Community Order",
    summary: "Traditional authority guides land use, settlement, and community representation alongside public law.",
    href: "#gov-land",
    placeholder: true
  },
  {
    id: "dev-business",
    title: "Business, Trade and Investment",
    summary: "Historic trade power on the Luapula continues through regional commerce and investment desks.",
    href: "#dev-business",
    placeholder: true
  },
  {
    id: "dev-heritage",
    title: "Heritage Protection",
    summary: "Ceremony, regalia, and historical memory are governed as living heritage, not as museum storage.",
    href: "#kingdom"
  },
  {
    id: "dev-education",
    title: "Education and Skills",
    summary: "Schools, skills programmes, and cultural education extend the kingdom's public mission.",
    href: "#dev-youth",
    placeholder: true
  }
];

export const mutombokoFeature = {
  title: "Mutomboko: Dance of Conquest",
  meaning:
    "Umutomboko is publicly described as a dance of conquest that commemorates Lunda-Luba arrival from Kola, royal installation, and the continuity of Kazembe authority at Mwansabombwe.",
  why:
    "The ceremony unites ancestry, water offerings, palace emergence, royal procession, and public dance into a state ritual of identity, not a spectacle alone.",
  stages: ceremonySteps.map((step) => ({
    label: step.label,
    title: step.title,
    day: step.day,
    location: step.location,
    summary: step.summary
  })),
  calendar,
  protocolNote:
    "Visitors should observe ceremonial protocol, dress respectfully, and follow guidance from kingdom officials. Detailed dress guidance will be published by the Ceremony Committee ahead of each Umutomboko.",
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
      imageCreditId: "mutomboko-muselo-mwata",
      verified: true
    },
    {
      imageCreditId: "mwata-white-ceremonial-dress",
      verified: true
    },
    {
      imageCreditId: "mutomboko-muselo-procession",
      verified: true
    },
    {
      imageCreditId: "mutomboko-ceremony-crowd",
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
      "Kazembe authority emerges from the wider Lunda political universe associated with Mwata Yamvo's world. The founding memory ties dynasty to movement, legitimacy, and ancestral law.",
    marker: "c. 1740"
  },
  {
    id: "migration",
    title: "Migration toward Luapula",
    summary:
      "Oral tradition records Ng'anga Bilonda's movement from Kola toward the Luapula Valley, with the Matanda crossing as a durable landscape memory. It is treated as memory, not as a GPS route.",
    marker: "Migration"
  },
  {
    id: "conquest",
    title: "Conquest and Settlement",
    summary:
      "Successive Mwatas expanded tribute networks, folded communities into Kazembe citizenship, and consolidated authority across river, lake, and forest corridors.",
    marker: "Expansion"
  },
  {
    id: "trade",
    title: "Trade, Tribute and Diplomacy on the Luapula",
    summary:
      "Portuguese, Arab, and Swahili networks intersected the Kazembe court. Copper, ivory, and caravan diplomacy made the kingdom an interior node of regional power.",
    marker: "18th–19th c."
  },
  {
    id: "foreign",
    title: "Encounters with Foreign Powers",
    summary:
      "Expedition accounts and missionary presence entered the historical record. The kingdom navigated outsiders while defending court protocol and territorial memory.",
    marker: "19th c."
  },
  {
    id: "resistance",
    title: "Resistance, Pressure, and Survival",
    summary:
      "Military pressure, succession conflict, and colonial administration tested Kazembe institutions. Authority was held and rebuilt at Mwansabombwe, and it stands there today.",
    marker: "1890s–1920"
  },
  {
    id: "modern",
    title: "Modernisation and Development",
    summary:
      "From indirect rule through independence to contemporary Zambia, the Mwata's office has bridged customary authority, civil administration, and national cultural recognition.",
    marker: "20th–21st c."
  },
  {
    id: "present",
    title: "Present-Day Continuity",
    summary:
      "Mwata Kazembe XIX presides over Mutomboko, cross-border Lunda diplomacy, and public leadership, keeping the kingdom active in governance, communication, and development.",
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
      "Land, settlement, and community representation, governed through our traditional authority and answering to the royal seat.",
    href: "#gov-land",
    pending: false
  },
  {
    id: "heritage-culture",
    icon: "scroll",
    title: "Heritage and Culture Office",
    function:
      "Custodianship of oral history, regalia memory, museum liaison, and publication of verified cultural records for schools and the public.",
    href: "#agencies",
    pending: false
  },
  {
    id: "ceremony-committee",
    icon: "drum",
    title: "Ceremony Committee",
    function:
      "Plans Umutomboko stages, procession routes, arena protocol, and coordination with chiefs, dancers, and visitors at Mwansabombwe.",
    href: "#mutomboko-program",
    pending: false
  },
  {
    id: "protocol",
    icon: "crown",
    title: "Protocol and Communications Office",
    function:
      "Issues royal notices, manages press accreditation, and maintains official tone for statements, speeches, and public affairs.",
    href: "#protocol",
    pending: true
  },
  {
    id: "tourism-visitors",
    icon: "compass",
    title: "Tourism and Visitor Affairs",
    function:
      "Visitor guidance for ceremony weekends, dignified conduct briefings, and liaison with provincial tourism authorities.",
    href: "#mutomboko-visitor",
    pending: false
  },
  {
    id: "youth-community",
    icon: "people",
    title: "Youth and Community Development",
    function:
      "Skills, education outreach, and community projects linking villages to kingdom development priorities.",
    href: "#dev-youth",
    pending: true
  },
  {
    id: "development-desk",
    icon: "growth",
    title: "Development and Investment Desk",
    function:
      "Agriculture, fisheries, business facilitation, and investment inquiries under royal council oversight.",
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
  role: "Our Mwata is the centre of our authority, our continuity, our ceremony, our unity, and our public leadership.",
  // The Kingdom states its own reign. It is not reported at second hand from
  // outside references: the Mwata was installed in 1998 and reigns today.
  biography: [
    "His Royal Highness Mwata Kazembe XIX, Paul Mpemba Kanyembo Kapale Mpalumena, was installed in 1998 and holds the royal seat at Mwansabombwe.",
    "He presides over Umutomboko and represents the Kingdom in regional Lunda affairs, including relations with the Lunda across the border.",
    "He carries the duties of authority, ceremony, and public leadership for the Lunda-Kazembe people, and he is the Chief Priest of the Kingdom."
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
  "Kingdom administration coordinates public services, records, and liaison with civil government where applicable.";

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
      "We come out of the Lunda political world of Kola, in the country of the Mwata Yamvo, west of the Luapula. It was from that world, and under its law, that our first Mwata Kazembe went east.",
      "We keep the memory of Chinyanta and Kasombola, our royal brothers drowned in the river, and of the expedition that followed. Around 1740 Ng'anga Bilonda led our people eastward from the Lunda heartland, and we remember that movement not as a wandering but as a march with a purpose: to answer what had been done, and to take the land of the Luapula.",
      "We crossed the Luapula at Matanda. That crossing is the point at which we entered the valley that became our Kingdom, and it is one of the fixed places of our own telling of ourselves. Ng'anga Bilonda took the title Mwata Kazembe, and we have kept that title through nineteen recorded Mwatas.",
      "The valley was not empty. We established authority over the peoples already settled there, and Lunda and Luba men were placed as chiefs over them. What followed was not their erasure but their incorporation: they were brought under tribute, under the courts of the Mwata, and into our citizenship. One mark of that settlement is our language. We did not impose our own speech on the valley. We took up the speech of our neighbours, and we speak it to this day.",
      "Our royal seat has moved with the reigns, and it stands now at Mwansabombwe, in Luapula Province, where the Mwata Kazembe holds His court."
    ],
    sourceIds: ["zta", "gordon", "britannica"]
  },
  {
    id: "kingdom-wars",
    eyebrow: "Statehood and defence",
    title: "Wars and Endurance",
    deck: "How we defended, consolidated, and hold a state that stands today.",
    paragraphs: [
      "Our wars are the history of how we made a state, how we held it, and how we hold it still. We record them as statehood and defence, not as a glory of violence.",
      "The first of them established us in the valley: the conquest that followed the crossing at Matanda, and the placing of the conquered under Lunda authority. From that base the Mwatas who came after Ng'anga Bilonda pressed outward, and by the reign of our second and third Mwatas our tribute network reached across river, lake, and forest, gathering copper, ivory, salt, and fish, and gathering the allegiance of the chiefs who controlled them.",
      "We grew into the strongest power of the interior in this region. Before the middle of the nineteenth century the greatest challenge to the Bemba came from the Mwata Kazembe, and we stand as the eastern anchor of the Lunda world.",
      "The slowdown came out of our own hospitality. In 1856 Mwata Kazembe VI, Chinyanta Munona, gave the Nyamwezi trader Msiri leave to settle in the west. Msiri built his own power in Katanga, took the copper country beyond the Luapula, and put himself between us and the Lunda heartland and the trade that had made our court rich. At the same time traders from the east opened routes that went around the Mwata, and drew our tributary chiefs into trading on their own account. We did not fall in those years. Our reach was checked, and the tribute that had run to the court ran more slowly.",
      "The last quarter of the century brought disputed successions, and then the partition. In 1888 the Luapula Valley was divided between the British and the Belgians, and when Belgian rule was fixed west of the river we were held to the eastern bank, where our seat stands today. Mwata Kazembe X, Kanyembo Ntemena, rebuilt at Mwansabombwe under that pressure, and our throne came through the colonial century unbroken.",
      "This is what we count. The nineteenth century slowed us; it did not end us. After the rival routes, after the partition, and after a century of administration by others, our Mwata holds court at Mwansabombwe, our courts sit, our Umutomboko is danced, and our work goes on."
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
      "A second Portuguese expedition arrived in 1831 under Major Monteiro, with António Pires Gamitto as his second. Gamitto's account of our court, its officers, its ceremony, and its administration was published as O Muata Cazembe and remains one of the foundational outside descriptions of us. Neither expedition got what it came for. Portugal wanted an alliance that would have joined its Atlantic and Indian Ocean possessions in one trading route across the continent, and our Mwatas of that era refused it. We kept the terms of trade in our own hands.",
      "David Livingstone reached us in 1867, in the reign of Mwata Kazembe VII, Muonga Nsemba, already weakened by illness. The expedition accounts gathered in The Lands of Cazembe, published in 1873, carry the Portuguese and British material together, and we hold that volume in our archive as a record made by others about us.",
      "Diplomacy was not incidental to our power; it was our power. Our court decided who traded, on what terms, and by which road. When Arab and Swahili traders opened routes that bypassed the Mwata, and when Msiri took the copper country in the west, it was that control, more than any battle, that we gave up."
    ],
    sourceIds: ["smithsonian", "gordon", "britannica"]
  },
  {
    id: "kingdom-geography",
    eyebrow: "The valley",
    title: "Luapula and Lake Mweru",
    deck: "The river, the lake, and the country they make for us.",
    paragraphs: [
      "We lie along the Luapula River, which runs north out of Lake Bangweulu to Lake Mweru, and it is the river that has shaped everything: where our people settle, what they eat, what they trade, and where our authority reaches.",
      "Our valley is a country of water. The Luapula floods and falls with the season and lays down soil we work year after year; the Mofwe lagoon and the swamps hold fish through the dry months; Lake Mweru carries the fishery that feeds the valley and supplies markets far beyond it. Cassava, millet, and maize come off the flood soils, and the fish trade of Mweru and the Luapula is our working economy to this day.",
      "That geography made our politics. Tribute moved along the water. The chiefs who held fishing grounds, crossings, and lagoon shores held something our court needed, and our court held something they needed, and between the two ran our order.",
      "The river also became a border not of our making. In 1888 the valley was divided between the British and the Belgian spheres, and the Luapula, which had been our spine, was made our western edge. Our Lunda are on both banks still, and our ties across the water are older than the line drawn through them.",
      "Our royal seat stands at Mwansabombwe, on the eastern bank in Luapula Province of Zambia, and we hold our ceremonies in that landscape: at the trench of Impembwe ya Keleka, at Utumbolo, at the Ng'ona River, and in the arena at Mwansabombwe."
    ],
    sourceIds: ["britannica", "gordon", "zta"]
  },
  {
    id: "kingdom-clans",
    eyebrow: "The people",
    title: "Clans and People",
    deck: "Who we are, and how we are held together.",
    paragraphs: [
      "We are the Lunda of the Kazembe, called the Eastern Lunda, and our identity is Luba-Lunda: it comes from the Lunda political world of the west and from the Luba world beside it, and we carried it east and settled it in this valley alongside the peoples already here.",
      "We are held together by clan. Each clan carries its own name and its own emblem, taken from the creatures and the elements of our country: the elephant, the frog, the fish, the rain. Descent and inheritance run through the mother's line, so that a title passes to the grandchildren of the founding clan through the maternal line and stays within that clan across the generations. This is not a matter of custom only. It is how we fill office: the seats of Baluunda, our High Court, are hereditary in exactly this way.",
      "Clan is therefore the link between a household in a village and our royal seat. A person belongs to a clan, the clan holds its seats and its offices, the officeholders answer to the Mwata, and through them the village and the throne are joined. It is also our law of marriage and our reckoning of kinship, and it governs who may be installed where.",
      "Our verified clan register, with the emblems and the seats attached to each clan, is published on the Clans and People section."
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
    "The traditional homes and old administration buildings below survive from that period and the village that grew around the royal seat."
  ],
  monument: {
    src: `${BUILT_IMG}/monument-nankula.jpg`,
    caption:
      "Monument at Mwansabombwe to Mwata Kazembe XIV, Shadreck Chinyanta Nankula (1941–1950), the reign that brought the two-storey palace, street naming, and the brick administration buildings."
  },
  items: [
    { src: `${BUILT_IMG}/admin-flag-building.jpg`, group: "Old administration", caption: "An old administration building at Mwansabombwe, flying the Kingdom flag." },
    { src: `${BUILT_IMG}/admin-police-station.jpg`, group: "Old administration", caption: "The old Mwansabombwe police station, a public building of the era." },
    { src: `${BUILT_IMG}/admin-compound.jpg`, group: "Old administration", caption: "The old administration compound, still in public use." },
    { src: `${BUILT_IMG}/home-thatched-village.jpg`, group: "Traditional homes", caption: "Thatched Lunda homes in the royal village." },
    { src: `${BUILT_IMG}/home-homestead-palms.jpg`, group: "Traditional homes", caption: "A traditional homestead among the palms." },
    { src: `${BUILT_IMG}/home-round-compound.jpg`, group: "Traditional homes", caption: "A round thatched home in a family compound." },
    { src: `${BUILT_IMG}/home-named-street.jpg`, group: "Traditional homes", caption: "Traditional homes along one of the named streets." },
    { src: `${BUILT_IMG}/home-granary-street.jpg`, group: "Traditional homes", caption: "A homestead with reed granary beside a lit street." }
  ]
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
    id: "ceremony-annual",
    imageCreditId: "mutomboko-dance-2017-01",
    category: "Events",
    title: "Umutomboko, the State Ceremony of Conquest",
    date: calendar.annualPattern,
    excerpt: `Umutomboko is held at ${calendar.location} on the last weekend of July, commemorating Lunda arrival from Kola, royal installation, and the continuity of Kazembe authority.`,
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
    excerpt: `Following the annual pattern, the next Umutomboko is expected on ${calendar.nextExpected} at Mwansabombwe. Confirm final dates through the Royal Protocol Office before travel.`,
    placeholder: false,
    href: "#mutomboko-visitor",
    verification: "needs-confirmation"
  },
  {
    id: "ceremony-2025",
    imageCreditId: "identity-flag",
    category: "Latest News",
    title: "2025 Umutomboko on record",
    date: calendar.confirmed2025,
    excerpt: "The 2025 Umutomboko was held at Mwansabombwe on the dates recorded in the Ministry of Tourism notice. Photographic and press coverage is consolidated in the Gallery and verified media sources.",
    placeholder: false,
    href: "#kingdom-gallery",
    verification: "sourced"
  },
  {
    id: "notice-contact",
    imageCreditId: "identity-coat-of-arms",
    category: "Public Notices",
    title: "Official correspondence, Royal Protocol Office",
    date: "Royal Office",
    excerpt: "Cultural inquiries, media accreditation, heritage records, and official correspondence are coordinated through the Royal Protocol Office at Mwansabombwe, Luapula Province.",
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
    excerpt: "The clan register is maintained under the authority of the Office of the Mwata Kazembe. Submissions and corrections are directed to the Royal Protocol Office.",
    placeholder: false,
    href: "#clans-verify",
    verification: "official"
  },
  {
    id: "stmt-pending",
    imageCreditId: "identity-coat-of-arms",
    category: "Official Statements",
    title: "Official Statements, Kingdom of Kazembe",
    date: "Royal Office",
    excerpt: "Official statements from the Office of the Mwata Kazembe are published in the Newsroom as issued by the Royal Protocol Office.",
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
    note: "Official documents, policy papers, and cultural records are issued under the authority of the Royal Protocol Office of the Kingdom of Kazembe."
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
    note: "Public-domain Royal Geographical Society volume gathering Portuguese expedition material connected to Cazembe. Read critically as an outsider account.",
    url: "assets/archive/the-lands-of-cazembe-1873.pdf",
    available: true
  },
  {
    id: "arc-mwata-xvii-1961",
    title: "Mwata Kazembe XVII on tour, 1961",
    type: "Documentary photograph",
    date: "1961",
    note: "Mwata Kazembe XVII Paul Kanyembo Lutaba carried in an open palanquin shortly after installation. Held on Wikimedia Commons.",
    creditId: "archive-mwata-xvii-1961",
    available: true
  },
  {
    id: "arc-umutomboko-2017",
    title: "Umutomboko 2017 photographic record",
    type: "Ceremony photographs",
    date: "2017",
    note: "Ceremony photography from the 2017 Umutomboko, presented in the Umutomboko gallery with full source credit.",
    url: "#mutomboko-gallery",
    available: true
  },
  {
    id: "arc-speeches",
    title: "Royal speeches and addresses",
    type: "Speech records",
    date: "In preparation",
    note: "Speeches and addresses of the Mwata, held by the Office and published here as they are released.",
    available: false
  },
  {
    id: "arc-gazette",
    title: "Royal Gazette and official statements",
    type: "Official document records",
    date: "In preparation",
    note: "The Royal Gazette and the official statements of the Kingdom, published here as they are issued.",
    available: false
  }
];

export const symbolsOfAuthority = [
  {
    title: "Royal Regalia at Ceremony",
    description:
      "Crowns, beadwork, red and blue regalia language, sword, and axe appear in Umutomboko performance as symbols of authority and conquest.",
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
      "Ceremony accounts describe the royal drum marking communication and ancestral attention before public movement. The picture is a reconstruction.",
    src: "assets/generated/reconstruction-umondo-drum.webp",
    alt: "Reconstruction of the umondo, the royal talking drum"
  },
  {
    title: "Royal Litter (Muselo)",
    description: "Processional carriage transforms the Mwata's movement into public witness of authority.",
    imageCreditId: "mutomboko-muselo-mwata",
    verified: true
  }
];

export const museumItems = [
  {
    id: "mus-umondo",
    title: "Umondo Royal Talking Drum",
    era: "FOUNDATION ERA",
    description: "The royal slot-drum used for formal court communication, summoning clans, and signaling the emergence of the Mwata. Carved from a single block of dense river wood, its acoustics are tuned to mark royal protocol.",
    evidence: "UNZA recordings document the unique rhythmic calls of the Umondo during pre-arena rituals.",
    src: "assets/generated/reconstruction-umondo-drum.webp"
  },
  {
    id: "mus-amapango",
    title: "Amapango Feathered Crown",
    era: "CEREMONIAL REGALIA",
    description: "The tall, feathered red crown worn by the Mwata Kazembe during the Umutomboko royal dance of conquest. It symbolizes royal majesty, conquest, and the blessing of ancestral authority.",
    evidence: "Contemporary photographs and historical sketches from the 1961 and 2017 ceremonies document its central role.",
    src: "assets/generated/reconstruction-crowns.webp"
  },
  {
    id: "mus-muselo",
    title: "Muselo Royal Processional Litter",
    era: "TRAVEL & DIPLOMACY",
    description: "The wooden processional carriage/hammock used by designated royal carriers (*Amapango*) to carry the Mwata Kazembe from the Ichota palace to the main arena during state ceremonies.",
    evidence: "Dr. John Edward Parry's 1961 photo and contemporary media reports document the carrying of the Mwata in the Muselo.",
    src: "assets/generated/reconstruction-muselo-litter.webp"
  },
  {
    id: "mus-weapons",
    title: "Cibangula Ceremonial Swords",
    era: "MILITARY ERA",
    description: "Traditional broad swords and combat shields carried by the Mwata during processional displays and used to perform the climax of the Umutomboko dance, where the sword points to the earth, sky, and directions of migration.",
    evidence: "UNZA historical synthesis documents the military usage of broadswords in Luapula state formation.",
    src: "assets/generated/reconstruction-weapons.webp"
  }
];

export const storeProducts = [
  {
    id: "prod-lands-cazembe",
    title: "The Lands of Cazembe (1873)",
    category: "Books & History",
    price: 35.00,
    description: "Official public-domain facsimile edition of the Portuguese expedition volume, translated by the Royal Geographical Society in 1873. A valuable resource for interior history researchers.",
    src: "assets/generated/hero-living-archive.webp"
  },
  {
    id: "prod-mutomboko-book",
    title: "Umutomboko: Official Booklet",
    category: "Publications",
    price: 15.00,
    description: "A comprehensive guide published under the supervision of the Ceremony Committee, outlining the history, timeline, protocols, dress guides, and meanings of the dance of conquest.",
    src: "assets/generated/atlas-parchment-map.webp"
  },
  {
    id: "prod-royal-cloth",
    title: "Traditional Lunda Sash & Cloth",
    category: "Textiles",
    price: 45.00,
    description: "High-quality woven ceremonial cloth featuring traditional Lunda geometric patterns and royal blue highlights, suitable for official Umutomboko ceremonial wear.",
    src: "assets/images/kazembe/hero/home-portrait.jpg"
  },
  {
    id: "prod-tribute-coin",
    title: "Heritage Souvenir Coin",
    category: "Collectibles",
    price: 25.00,
    description: "Limited-edition bronze alloy coin commemorating the lineage of the 19 recorded rulers of the Mwata Kazembe Kingdom. Features the royal seal on the front and lineage list on the back.",
    src: "assets/generated/reconstruction-crowns.webp"
  }
];

export { kings, ceremonySteps, calendar, sources };
