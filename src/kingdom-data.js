import { calendar, ceremonySteps, kings, sources } from "./data.js";

export const siteMeta = {
  title: "Mwata Kazembe Kingdom | Official Digital Home",
  tagline: "THE OFFICIAL DIGITAL HOME OF THE MWATA KAZEMBE KINGDOM",
  headline: "The Royal Seat of the Mwata Kazembe",
  subheadline:
    "We are the Lunda of the Luapula. Around 1740 our people came east from the Lunda Empire of His Imperial Majesty Mwat Yamvu, in what was Katanga, in the Democratic Republic of the Congo. Nineteen Mwatas have led us since.",
  openingStatement:
    "The website of the Mwata Kazembe, his council, and his chiefs, from the royal seat at Mwansabombwe.",
  heroImage: "assets/images/kazembe/hero/home-portrait.jpg",
  ceremonyImage: "assets/images/kazembe/mutomboko/dance-2017-01.webp",
  mapImage: "assets/images/kazembe/places/kingdom-map-2007.jpg",
  location: "Mwansabombwe, Luapula Province, Zambia",
  // Shown in the top bar, the menu, the footer and Contact once supplied by the
  // Royal Office. Until then the site gives the location only.
  phone: null,
  email: null
};

export const utilityLinks = [
  { label: "Mwansabombwe, Luapula", href: "#contact" },
  { label: "From the Palace", href: "#newsroom" },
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
      { label: "The Palace", href: "#mwata-palace" },
      { label: "The Hall of the Mwatas", href: "#mwata-lineage" },
      { label: "Symbols of Authority", href: "#mwata-symbols" },
      { label: "More Photographs of Past Mwatas", href: "#mwata-continuity" }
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
      { label: "The Mwata's Cabinet", href: "#mwata-cabinet" },
      { label: "Bashafumu", href: "#bashafumu" },
      { label: "The Sub Chiefs", href: "#sub-chiefs" },
      { label: "High Priests and Headmen", href: "#spiritual-system" },
      { label: "Officers of the Palace", href: "#royal-household" }
    ]
  },
  {
    id: "clans",
    label: "Clans",
    href: "#clans",
    children: [
      { label: "How a Clan Works", href: "#clans-roles" },
      { label: "Clans and Their Seats", href: "#clans-list" }
    ]
  },
  {
    id: "kingdom",
    label: "Heritage",
    href: "#kingdom",
    children: [
      { label: "Kingdom at a Glance", href: "#kingdom-glance" },
      { label: "History & State Formation", href: "#kingdom-chapters" },
      { label: "Mpembwe ya Keleka", href: "#impembwe" },
      { label: "Utumbolo", href: "#utumbolo" },
      { label: "Mabel Shaw and Mbereshi", href: "#kingdom-mbereshi" },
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
      { label: "Water and Sanitation", href: "#dev-water" },
      { label: "Farming and Fishing", href: "#dev-agriculture" },
      { label: "Visitors", href: "#dev-tourism" },
      { label: "Care of the Old Places", href: "#dev-heritage" },
      { label: "Schools", href: "#dev-education" }
    ]
  },
  {
    id: "newsroom",
    label: "From the Palace",
    href: "#newsroom",
    children: [
      { label: "News", href: "#news-grid" },
      { label: "Books and Reports", href: "#publications" }
    ]
  },
  {
    id: "contact",
    label: "Contact",
    href: "#contact"
  }
];

// Held apart from the main menu, as its own button in the header and footer.
export const supportNav = {
  id: "donations",
  label: "Support the Kingdom",
  href: "#donations",
  children: [
    { label: "Sponsor Umutomboko", href: "#donations-sponsor" },
    { label: "Give to the Kingdom", href: "#donations-give" },
    { label: "Share a Photograph", href: "#donations-photographs" }
  ]
};

// Opening slides of the home page. The text is drawn from the pages they open.
// `image` is a small copy of the picture, so the page opens fast on a phone.
export const heroSlides = [
  {
    label: "State Ceremony",
    title: "Umutomboko, the Dance of Conquest",
    text: "On the last weekend of July the Mwata dances with sword and axe at Mwansabombwe, and we remember how our people came from the Lunda Empire of Mwat Yamvu.",
    imageCreditId: "mutomboko-dance-2017-01",
    image: "assets/images/kazembe/home/slide-dance.webp",
    href: "#mutomboko"
  },
  {
    label: "The Royal Line",
    title: "The Hall of the Mwatas",
    text: "From Ng'anga Bilonda, who led our people eastward around 1740, to the Mwata who reigns today.",
    imageCreditId: "archive-mwata-xiv-shadreck-statue",
    image: "assets/images/kazembe/home/slide-lineage.webp",
    href: "#mwata-lineage"
  },
  {
    label: "Sacred Places",
    title: "Mpembwe ya Keleka",
    text: "The trench our warriors hid in, and where the Mwata goes first at Umutomboko to appease the spirits.",
    imageCreditId: "impembwe-gathering",
    image: "assets/images/kazembe/home/slide-mpembwe.webp",
    focus: "50% 70%",
    href: "#impembwe"
  }
];

// The Senior Chiefs on the home page. Add `image` and `alt` when a portrait is
// supplied; until then the royal arms stand in the frame.
export const homeChiefs = [
  { title: "Senior Chief Kanyembo" },
  { title: "Senior Chief Kambwili" },
  {
    title: "Senior Chief Lukwesa",
    note: "Chieftainess Lukwesa at Umutomboko, 2017",
    image: "assets/images/kazembe/hall/chief-lukwesa.webp",
    alt: "Chieftainess Lukwesa dancing at Umutomboko in 2017"
  }
];

export const promoTiles = [
  { label: "Who We Are", title: "Our History and Heritage", image: "assets/images/kazembe/home/tile-heritage.webp", href: "#kingdom" },
  { label: "Authority", title: "Governance and the Council of Chiefs", image: "assets/images/kazembe/home/tile-governance.webp", href: "#governance" },
  { label: "Lineage", title: "Clans and the People of Luapula", image: "assets/images/kazembe/home/tile-clans.webp", href: "#clans" }
];

// Three pictures on the home page that open the Development page.
export const developmentHighlights = [
  {
    title: "Water and Sanitation",
    text: "A steel tank on a tower holds the water for our royal seat, high above the village.",
    image: "assets/images/kazembe/home/card-water.webp",
    alt: "The water tower and its tanks at the royal seat",
    href: "#dev-water"
  },
  {
    title: "Visitors",
    text: "Umutomboko brings visitors to Mwansabombwe on the last weekend of July every year.",
    image: "assets/images/kazembe/home/card-tourism.webp",
    alt: "Dancers crossing the arena at Umutomboko 2026",
    href: "#dev-tourism"
  },
  {
    title: "Care of the Old Places",
    text: "We look after the trench at Mpembwe, the two Utumbolo, and the former traditional courts.",
    image: "assets/images/kazembe/home/card-heritage.webp",
    alt: "The shelter raised at Mpembwe for the rite",
    href: "#dev-heritage"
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
// nineteen recorded Mwatas, the stages of Umutomboko). "Years on record" is
// computed from the founding year so it never goes stale.
const KINGDOM_FOUNDED = 1740;
export const kingdomFigures = [
  { value: KINGDOM_FOUNDED, prefix: "c.", noComma: true, label: "Dynasty Founded", note: "Mwata Kazembe I, Ng'anga Bilonda" },
  { value: 19, label: "Recorded Mwatas", note: "From Ng'anga Bilonda to today" },
  { value: ceremonySteps.length, label: "Umutomboko Stages", note: "Over two days in July" },
  { value: 3, label: "Senior Chiefs", note: "Kanyembo, Kambwili, Lukwesa" },
  { value: 26, label: "Seats of Baluunda", note: "The High Court of the Kingdom" },
  { value: new Date().getFullYear() - KINGDOM_FOUNDED, suffix: "+", label: "Years on Record", note: "Since about 1740" }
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
      "The Mwata's senior advisers. They discuss the affairs of the Kingdom, land disputes sent up from the villages, and dealings with the civil authorities."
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
      "Children of the Mwata, each governing a part of the Kingdom and speaking for its people."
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
      "Hears cases on marriage, lineage, land, and disputes in the community."
  },
  {
    id: "headmen",
    title: "Headmen and Village Structures",
    tier: 7,
    description:
      "Headmen look after the villages, speak for their households, and send on the disputes they cannot settle."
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

// Mpembwe ya Keleka: the trench, and the rite that opens Umutomboko. From the
// University of Zambia study (which interviewed Mwata Kazembe XIX and his
// headmen in 2021), the Ministry of Tourism report of 2024, and the Kingdom.
export const impembwe = {
  title: "Mpembwe ya Keleka",
  eyebrow: "The trench",
  intro:
    "Mpembwe ya Keleka is a deep trench our people dug in the eighteenth century, near the villages of Shanyembe and Toka-toka, to keep enemies from crossing into the Kingdom.",
  paragraphs: [
    "Our warriors hid in it. When the enemy came close they climbed out, took him by surprise, and won. The Mwata hid there too when he was warned of an attack, so only a few people near the throne were told where it was. It is said to run for 56 kilometres.",
    "Two of the old palaces stood close by, one at Shanyembe and one at Toka in the time of Mwata Kazembe IV, Kanyembo Keleka. In those days the Mwata walked to the trench. Now that the palace is at Mwansabombwe he goes by car, on the Friday of Umutomboko, and waves his staff of power to the people along the road.",
    "The headmen meet him at the boundary with ulupemba, the white powder of the ancestors. In the thatched shelter he drinks katata, the beer the villages have brewed. Then he throws grain and ulupemba into the trench to appease the spirits, and afterwards he speaks to the people.",
    "Kapa Makwe Toka of the Abena Mfula clan guards Mpembwe. Only the Mwata, his aides, and Headman Toka go into the trench itself. The people of Toka-toka clear the grass and leaves from it every year before the ceremony."
  ],
  figures: [
    { creditId: "impembwe-gathering", caption: "The people gathered at Mpembwe on the day." },
    { creditId: "impembwe-shelter", caption: "The thatched shelter, built new for the ceremony." },
    { creditId: "impembwe-ground-cleared", caption: "The ground cleared, and Ba Kashikayi standing at the line." },
    { creditId: "impembwe-before-cleaning-02", caption: "The trench before it is cleaned." }
  ],
  sourceIds: ["unza", "mot-mutomboko-2024", "mot-impembwe-2023"]
};

// Utumbolo: the two fenced trees behind the palace. From the Office of the
// Mwata and the University of Zambia study.
export const utumbolo = {
  title: "Utumbolo",
  eyebrow: "Behind the palace",
  intro:
    "Utumbolo are two sacred places just behind the palace. Each is a great tree with a fence of dry branches around it. People may call them huts, but nobody lives there: this is where the bones of animals are kept.",
  paragraphs: [
    "On the Saturday of Umutomboko the Mwata comes out by the back gate of the palace and goes to them to appease the spirits. Ba Kashikayi, dressed in white, wait for him at the fence with bowls of ulupemba, and he thanks them for their work.",
    "The bones are from wild animals such as lions, elephants, impalas, and waterbucks. The Mwata puts ulupemba on them so that no animal will harm his people until the next Umutomboko. Long ago human bones were kept there as well.",
    "Before the ceremony the fence is mended, the ground is swept, and new white cloth is tied round the tree and at the gate."
  ],
  figures: [
    { creditId: "utumbolo-tree-white-cloth", caption: "The place of the bones, with white cloth round the tree." },
    { creditId: "utumbolo-enclosure-prepared", caption: "The other Utumbolo, being made ready." }
  ],
  sourceIds: ["unza"]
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
      clan: "Abena Mfula",
      emblem: "Rain",
      note: "Of the Abena Mfula clan, entrusted to protect Mpembwe, a place of great significance to us, where our great ancestors of health, agriculture, and rain are remembered."
    }
  ],
  headmen: [
    { name: "Kapa Mwana Mwenshi", role: "Senior Headman, under Senior Chief Kambwili" },
    { name: "Kapa Kampampi", role: "Traditional Councillor" },
    { name: "Kapa Swaba", role: "Traditional Councillor" }
  ]
};

// The photographs are supplied by the Office of the Mwata. Scheme names,
// partners, and dates are not known, so the text says only what they show.
export const waterProjects = {
  title: "Water and Sanitation",
  eyebrow: "Water for the royal seat",
  paragraphs: [
    "A steel tank on a tower holds the water for our royal seat, high above the village."
  ],
  figures: [
    { creditId: "dev-water-tank-tower", caption: "The tank on its tower at the royal seat." },
    { creditId: "dev-water-tower-road", caption: "The tower, seen from the road." }
  ]
};

export const developmentPillars = [
  {
    id: "dev-tourism",
    title: "Visitors",
    src: "assets/images/kazembe/mutomboko/ceremony-2017-02.webp",
    alt: "Chieftainess Lukwesa dancing at Umutomboko in 2017 before a seated crowd",
    summary: "Umutomboko fills Mwansabombwe on the last weekend of July. Ntumbachushi Falls, the rock paintings, and Mbereshi Mission are each about 20 minutes to the north, and Lumangwe Falls is two hours away."
  },
  {
    id: "dev-heritage",
    title: "Care of the Old Places",
    src: "assets/images/kazembe/heritage/built-heritage/admin-flag-building.jpg",
    alt: "The green buildings of the former traditional courts at Mwansabombwe, a flag flying in the yard",
    summary: "We look after the trench at Mpembwe, the two Utumbolo, the regalia, and the former traditional courts."
  },
  {
    id: "dev-education",
    title: "Schools",
    src: "assets/images/kazembe/heritage/mbereshi/mabel-shaw-with-mwata-kazembe.webp",
    alt: "Mabel Shaw seated beside the Mwata Kazembe, who sits under the royal umbrella",
    summary: "Girls have been taught at Mbereshi since 1915, when Mabel Shaw opened her school there. In the 1940s Mwata Kazembe XIV pressed for schools at Mwansabombwe."
  }
];

export const mutombokoFeature = {
  title: "Umutomboko: Dance of Conquest",
  meaning:
    "Umutomboko is our dance of conquest. Our people fought many battles on the way from the Lunda Empire of Mwat Yamvu, and after each victory they danced. The Mwata still dances it, in full regalia, to the beat of the ichinkumbi drums.",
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
    "mutomboko-dance-2017-01",
    "people-lukwesa-umutomboko-2017",
    "mutomboko-mpembwe-shrine",
    "mwata-white-ceremonial-dress",
    "mutomboko-ngona-offerings",
    "mutomboko-ngona-blessing"
  ]
};

export const historyChapters = [
  {
    id: "origins",
    title: "From the Lunda Empire",
    summary:
      "Our Kingdom began in the Lunda Empire of His Imperial Majesty Mwat Yamvu, west of the Luapula. Around 1740 its people set out for the east, under a leader who took the title Mwata Kazembe.",
    marker: "c. 1740"
  },
  {
    id: "migration",
    title: "Migration toward Luapula",
    summary:
      "Ng'anga Bilonda led our people from the Lunda Empire toward the Luapula. Our elders name Matanda as the place where we crossed the river.",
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
    summary: "Movement from the Lunda Empire anchored legitimacy in landscape memory and the Luapula-Mweru domain."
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
    "He is also the Chief Priest of the Kingdom, and leads the rites at Mpembwe, Utumbolo, and the Ng'ona River."
  ],
  appearances: [
    {
      label: "Umutomboko 2017",
      image: siteMeta.ceremonyImage,
      note: "The Mwata dancing at Umutomboko in 2017."
    }
  ]
};

// The history of the Kingdom, written out. These sections carry the account
// itself, not a summary of it and not a description of the website. Each is
// cited to the sources already held in data.js. Where the Office of the Mwata
// gives the Kingdom's own account, it replaces what stands here.
export const kingdomSections = [
  {
    id: "kingdom-origin",
    eyebrow: "Foundation",
    title: "Origin and Migration",
    deck: "How we came from the Lunda Empire of Mwat Yamvu to the Luapula Valley.",
    paragraphs: [
      "We come from the Lunda Empire of His Imperial Majesty Mwat Yamvu, west of the Luapula, in what was Katanga, in the Democratic Republic of the Congo. Our first Mwata Kazembe set out from there.",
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
      "David Livingstone reached us in 1867, in the reign of Mwata Kazembe VII, Muonga Nsemba, already weakened by illness. The Portuguese journals of that court were published in English in 1873, in a book called The Lands of Cazembe.",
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
      "Our royal seat stands at Mwansabombwe, on the eastern bank in Luapula Province of Zambia, and we hold our ceremonies in that landscape: at the trench of Mpembwe ya Keleka, at Utumbolo, at the Ng'ona River, and in the arena at Mwansabombwe."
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
      "The clans recorded so far, with their emblems and the seats they hold, are on the Clans page."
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
    "The green buildings were traditional courts, and the court of the Lunda sits behind the police station. The houses are a few of those in Mwansabombwe that still keep the traditional way of building."
  ],
  monument: {
    src: `${BUILT_IMG}/monument-nankula.jpg`,
    caption:
      "Monument at Mwansabombwe to Mwata Kazembe XIV, Shadreck Chinyanta Nankula (1941–1950), who built the two-storey palace and the brick offices, and named the streets."
  },
  items: [
    { src: `${BUILT_IMG}/admin-flag-building.jpg`, group: "Former traditional courts", caption: "The green buildings, once traditional courts." },
    { src: `${BUILT_IMG}/admin-police-station.jpg`, group: "Former traditional courts", caption: "The police station. The traditional court of the Lunda is behind it." },
    { src: `${BUILT_IMG}/admin-compound.jpg`, group: "Former traditional courts", caption: "The yard of the former courts." },
    { src: `${BUILT_IMG}/home-thatched-village.jpg`, group: "Houses in the traditional style", caption: "A round thatched house under the trees." },
    { src: `${BUILT_IMG}/home-homestead-palms.jpg`, group: "Houses in the traditional style", caption: "A homestead among the palms." },
    { src: `${BUILT_IMG}/home-round-compound.jpg`, group: "Houses in the traditional style", caption: "A round house in a family yard." },
    { src: `${BUILT_IMG}/home-named-street.jpg`, group: "Houses in the traditional style", caption: "Thatched houses along the road." },
    { src: `${BUILT_IMG}/home-granary-street.jpg`, group: "Houses in the traditional style", caption: "A homestead by the main road." }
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

// News that really happened, or a date that is expected. Nothing is listed here
// as a placeholder. `source` records where an entry comes from; it is not shown.
// `thumb` is a small copy of the picture for the home page.
export const newsItems = [
  {
    id: "ceremony-2026",
    imageCreditId: "u2026-utumbolo-ba-kashikayi",
    thumb: "assets/images/kazembe/home/news-2026.webp",
    category: "Umutomboko",
    title: "Umutomboko 2026 in pictures",
    date: "July 2026",
    excerpt: "The Mwata on the way to Mpembwe with his staff of power, Ba Kashikayi waiting at Utumbolo, and the great slit drum on its pole.",
    href: "#mutomboko-2026"
  },
  {
    id: "ceremony-next",
    imageCreditId: "mutomboko-muselo-mwata",
    thumb: "assets/images/kazembe/home/news-next.webp",
    category: "Coming up",
    title: `Next Umutomboko: ${calendar.nextExpected}`,
    date: calendar.annualPattern,
    excerpt: "These are the dates we expect. Please confirm them with the Royal Protocol Office before you travel.",
    href: "#mutomboko-visitor"
  },
  {
    id: "zanaco-2026",
    imageCreditId: "u2026-women-dancing",
    thumb: "assets/images/kazembe/home/news-zanaco.webp",
    category: "Sponsors",
    title: "Zanaco gives K200,000 to Umutomboko",
    date: "June 2026",
    excerpt: "The bank gave the money at a fundraising dinner in Lusaka, where Vice President Mutale Nalumango asked parents to teach their children our languages.",
    href: "#mutomboko-sponsors",
    source: "https://znbc.co.zm/?p=13887"
  },
  {
    id: "ceremony-2025",
    imageCreditId: "arena-entrance-2025",
    thumb: "assets/images/kazembe/home/news-2025.webp",
    category: "Umutomboko",
    title: "Umutomboko 2025",
    date: calendar.confirmed2025,
    excerpt: "The arena walls at Mwansabombwe were painted for the ceremony.",
    href: "#mutomboko-arena"
  },
  {
    id: "ceremony-2024",
    imageCreditId: "abena-mumba-muselo",
    thumb: "assets/images/kazembe/home/news-2024.webp",
    category: "Umutomboko",
    title: "Five chiefs and headmen installed at Umutomboko 2024",
    date: "26 July 2024",
    excerpt: "The Mwata installed five men in the circles marked for them on the ground. The next day the Abena Mumba carried him twice round the arena before he danced.",
    href: "#mutomboko-bearers",
    source: "https://www.mot.gov.zm/wp-content/uploads/2024/09/2024-MUTOMBOKO-CEREMONY-REPORT.pdf"
  }
];

export const publications = [
  {
    title: "The Lands of Cazembe",
    author: "Royal Geographical Society, 1873",
    note: "The Portuguese journeys to our court in 1798 and 1831, translated into English. It is an outsider's view of us.",
    url: "assets/archive/the-lands-of-cazembe-1873.pdf",
    action: "Read the book (PDF, 14 MB)"
  },
  {
    title: "Ifikolwe Fyandi na Bantu Bandi",
    author: "Mwata Kazembe XIV, Shadreck Chinyanta Nankula",
    note: "The history of our people, told by a Mwata in our own language."
  },
  {
    title: "Mutomboko Ceremony and the Lunda-Kazembe Dynasty",
    author: "Mwata Kazembe XVIII, Munona Chinyanta, with Chileya J. Chiwale, 1989",
    note: "The ceremony and the royal line, by the Mwata who reigned from 1983 to 1998."
  },
  {
    title: "History on the Luapula",
    author: "Ian Cunnison",
    note: "How the peoples of the valley remember their past."
  },
  {
    title: "Nachituti's Gift",
    author: "David M. Gordon",
    note: "Land, fishing, and power on the Luapula. The title comes from the woman who gave the Mwata the soil."
  },
  {
    title: "Umutomboko Ceremony Report, 2024",
    author: "Ministry of Tourism, Zambia",
    note: "What was done on each day of the 2024 ceremony.",
    url: "https://www.mot.gov.zm/wp-content/uploads/2024/09/2024-MUTOMBOKO-CEREMONY-REPORT.pdf",
    action: "Read the report (PDF)"
  }
];

export const symbolsOfAuthority = [
  {
    title: "The Dress of the Dance",
    description:
      "To dance, the Mwata wears the red ingala ya tulongo on his head, strings of beads, bands of lion skin (amapango) on his arms, and the wide mukonso skirt hung with bells. In his hands are the mpoko, a sword, and the imbafi, an axe. The picture shows Mwata Kazembe XVII.",
    imageCreditId: "archive-mwata-xvii-ceremony"
  },
  {
    title: "Muselo, the Royal Litter",
    description: "The Mwata rides to the arena on the muselo, on the shoulders of the Abena Mumba, his bearers in red.",
    imageCreditId: "mutomboko-muselo-mwata"
  },
  {
    title: "Ichinkumbi and Umondo, the Drums",
    description:
      "The ichinkumbi, the slit drum in the picture, is beaten for the dance. The umondo is the talking drum. The Mwata beats it himself to speak with his ancestors before he leaves the palace.",
    imageCreditId: "u2026-slit-drum-carried"
  }
];

export { kings, ceremonySteps, calendar, sources };
