export const sources = [
  {
    id: "zta",
    type: "official",
    label: "Zambia Tourism Agency",
    title: "Umutomboko Ceremony",
    url: "https://www.zambia.travel/umutomboko.html",
    note: "where and when Umutomboko is held, and what the dance means."
  },
  {
    id: "unza",
    type: "academic",
    label: "UNZA dissertation",
    title: "Cultural Tourism in Zambia: A Case Study of Umutomboko Traditional Ceremony, 1961-2017",
    url: "https://dspace.unza.zm/bitstreams/9ecd9cbe-8b9c-46f5-8b75-3f4b5fce9bb8/download",
    note: "Caroline Mwiinga's 2023 study of Umutomboko from 1961 to 2017."
  },
  {
    id: "smithsonian",
    type: "archive",
    label: "Smithsonian Libraries",
    title: "The Lands of Cazembe",
    url: "https://library.si.edu/digital-library/book/landsofcazembel00roya",
    note: "The Lands of Cazembe (1873), the Portuguese expeditions in English translation."
  },
  {
    id: "commons",
    type: "media",
    label: "Wikimedia Commons",
    title: "Kazembe media category",
    url: "https://commons.wikimedia.org/wiki/Category:Kazembe",
    note: "photographs and maps of the Kingdom."
  },
  {
    id: "commons-current",
    type: "media",
    label: "Commons portrait",
    title: "Mwata Kazembe at Mtomboko 2017 02",
    url: "https://commons.wikimedia.org/wiki/File:Mwata_Kazembe_at_Mtomboko_2017_02.webp",
    note: "photograph of the Mwata at Umutomboko, 29 July 2017."
  },
  {
    id: "user-home-portrait",
    type: "media",
    label: "Home portrait",
    title: "Project-supplied Mwata Kazembe portrait",
    url: "",
    note: "Portrait supplied directly for this project and used as the homepage image of the current Mwata Kazembe. Source rights and photographer credit should be confirmed before public release."
  },
  {
    id: "commons-kazembe-map",
    type: "media",
    label: "Commons map",
    title: "Kazembe Kingdom 433x455",
    url: "https://commons.wikimedia.org/wiki/File:Kazembe_Kingdom_433x455.JPG",
    note: "CC BY 2.5 map by Rex Parry showing Kazembe-Lunda routes and regional context."
  },
  {
    id: "kazembe-lineage",
    type: "reference",
    label: "Kazembe lineage table",
    title: "Kazembe / Mwata Kazembe lineage",
    url: "https://www.chalochatu.org/Mwata_Kazembe",
    note: "list of the Mwatas and their reigns on Chalo Chatu, the Zambian encyclopaedia."
  },
  {
    id: "gordon",
    type: "academic",
    label: "Journal of African History",
    title: "History on the Luapula Retold",
    url: "https://www.cambridge.org/core/journals/journal-of-african-history/article/history-on-the-luapula-retold-landscape-memory-and-identity-in-the-kazembe-kingdom/19989870F232E77A3CB7057EAA8BDABF",
    note: "David Gordon on how the Kazembe Kingdom remembers its history."
  },
  {
    id: "britannica",
    type: "reference",
    label: "Britannica",
    title: "Kazembe",
    url: "https://www.britannica.com/place/Kazembe",
    note: "encyclopaedia article on the Kazembe Kingdom."
  },
  {
    id: "mot2025",
    type: "official",
    label: "Ministry of Tourism",
    title: "2025 Umutomboko notice",
    url: "https://www.mot.gov.zm/?p=4471",
    note: "Government notice used for the archived 2025 ceremony date; site labels it separately from the annual timing pattern."
  },
  {
    id: "reconstruction",
    type: "reconstruction",
    label: "GPT Images",
    title: "Generated reconstruction plates",
    url: "",
    note: "Visual reconstructions produced for missing or hard-to-license artifacts. These are not documentary photographs."
  },
  {
    id: "mot-impembwe-2023",
    type: "official",
    label: "Ministry of Tourism",
    title: "Mwata pays homage to ancestors at Mutomboko, 28 July 2023",
    url: "https://www.mot.gov.zm/?p=2738",
    note: "report on the homage at Toka-toka Village, July 2023."
  },
  {
    id: "mot-mutomboko-2024",
    type: "official",
    label: "Ministry of Tourism",
    title: "2024 Mutomboko Ceremony Report",
    url: "https://www.mot.gov.zm/wp-content/uploads/2024/09/2024-MUTOMBOKO-CEREMONY-REPORT.pdf",
    note: "report on the 2024 ceremony."
  },
  {
    id: "nkwazi-mutomboko",
    type: "press",
    label: "Nkwazi Magazine",
    title: "Mutomboko Ceremony: An Epic of the Luba-Lunda",
    url: "https://nkwazimagazine.com/mutomboko-ceremony-an-epic-of-the-luba-lunda/",
    note: "magazine feature on the ceremony."
  },
  {
    id: "mabel-shaw",
    type: "reference",
    label: "Wikipedia",
    title: "Mabel Shaw (missionary)",
    url: "https://en.wikipedia.org/wiki/Mabel_Shaw_(missionary)",
    note: "article on Mabel Shaw."
  },
  {
    id: "mabel-shaw-photo",
    type: "media",
    label: "Wikimedia Commons",
    title: "Chief Kazembe with missionary Mabel Shaw",
    url: "https://commons.wikimedia.org/wiki/File:Chief_Kazembe_with_missionary_Mabel_Shaw.png",
    note: "the photograph, from the collection of SOAS in London."
  }
];

export const sourceTypes = [
  { id: "all", label: "All" },
  { id: "official", label: "Official" },
  { id: "academic", label: "Academic" },
  { id: "archive", label: "Archive" },
  { id: "media", label: "Media" },
  { id: "reference", label: "Reference" },
  { id: "reconstruction", label: "Recon." }
];

export const atlasModes = [
  {
    id: "migration",
    label: "c. 1740 migration",
    period: "Foundation",
    confidence: "oral tradition + secondary synthesis",
    title: "From the Lunda Empire to the Luapula",
    summary: "The founding story follows Ng'anga Bilonda's Lunda movement from the Lunda Empire of Mwat Yamvu toward the Luapula Valley, with the crossing at Matanda becoming a durable memory point.",
    claim: "The migration story is treated here as oral-history-centered memory, not a GPS route.",
    sources: ["zta", "gordon", "britannica"],
    activeRoutes: ["migration"],
    markers: ["lunda-empire", "matanda", "mwansabombwe"]
  },
  {
    id: "peak",
    label: "c. 1800 peak",
    period: "Expansion",
    confidence: "secondary synthesis",
    title: "Tribute, Citizenship, and Territory",
    summary: "Kazembe authority consolidated across a well-watered region of river, lake, fisheries, forest, and trade. The site emphasizes governance and tribute rather than a fixed modern border.",
    claim: "Kazembe II and later rulers expanded political control and folded conquered communities into a tribute network.",
    sources: ["britannica", "commons"],
    activeRoutes: ["domain"],
    markers: ["mweru", "luapula", "mwansabombwe", "mofwe"]
  },
  {
    id: "trade",
    label: "trade routes",
    period: "18th-19th c.",
    confidence: "archive + expedition accounts",
    title: "Copper, Ivory, Caravans",
    summary: "Portuguese, Arab, and Swahili networks intersected the Kazembe court. The map connects western, eastern, and lake routes without pretending one single corridor carried every journey.",
    claim: "Expedition accounts recorded Kazembe's court as a major interior node for trade and diplomacy.",
    sources: ["smithsonian", "unza", "britannica"],
    activeRoutes: ["portuguese", "swahili"],
    markers: ["tete", "ujiji", "zanzibar", "mwansabombwe"]
  },
  {
    id: "colonial",
    label: "colonial pressure",
    period: "1890s-1920",
    confidence: "colonial archive + museum trail",
    title: "Removal, Rebuilding, and Memory",
    summary: "The late nineteenth and early twentieth centuries brought military pressure, capital rebuilding, mission presence, and museum displacement. The Bulawayo thread is shown as a collection trail, not a cultural endpoint.",
    claim: "Removed works and colonial-era collections require careful provenance language and further custodial review.",
    sources: ["gordon", "smithsonian", "commons"],
    activeRoutes: ["bulawayo"],
    markers: ["bulawayo", "mwansabombwe"]
  }
];

export const mapMarkers = [
  { id: "lunda-empire", label: "Lunda Empire of Mwat Yamvu", x: 18, y: 32, kind: "origin" },
  { id: "matanda", label: "Matanda crossing", x: 45, y: 52, kind: "crossing" },
  { id: "mwansabombwe", label: "Mwansabombwe", x: 61, y: 61, kind: "capital" },
  { id: "luapula", label: "Luapula River", x: 54, y: 48, kind: "water" },
  { id: "mweru", label: "Lake Mweru", x: 47, y: 25, kind: "water" },
  { id: "mofwe", label: "Mofwe Lagoon", x: 58, y: 47, kind: "water" },
  { id: "tete", label: "Portuguese coast routes", x: 22, y: 72, kind: "trade" },
  { id: "ujiji", label: "Ujiji / Tanganyika", x: 77, y: 42, kind: "trade" },
  { id: "zanzibar", label: "Zanzibar networks", x: 88, y: 22, kind: "trade" },
  { id: "bulawayo", label: "Bulawayo collection trail", x: 39, y: 88, kind: "archive" }
];

export const routes = [
  {
    id: "migration",
    title: "The Lunda Migration",
    period: "c. 1740",
    type: "oral tradition",
    path: "M120 190 C210 240 286 310 356 315 S470 346 548 368",
    color: "#b87333",
    nodes: ["lunda-empire", "matanda", "mwansabombwe"],
    summary: "The story of movement from the Lunda Empire into the Luapula Valley holds together dynasty, landscape, and legitimacy. The Matanda crossing anchors the route as memory more than cartographic certainty.",
    evidence: "Visible as oral tradition and landscape memory, supported by tourism summaries and historical analysis.",
    sources: ["zta", "gordon"]
  },
  {
    id: "domain",
    title: "Luapula-Mweru Domain",
    period: "18th-19th c.",
    type: "political landscape",
    path: "M440 145 C395 225 428 315 515 375 C583 423 626 393 650 330",
    color: "#1a237e",
    nodes: ["mweru", "luapula", "mwansabombwe", "mofwe"],
    summary: "Kazembe power depended on water, fisheries, fertile corridors, tribute, and movement. This layer frames the kingdom as a lived landscape rather than a single border line.",
    evidence: "Secondary references describe the kingdom's organization and resource-rich position.",
    sources: ["britannica", "commons"]
  },
  {
    id: "portuguese",
    title: "Portuguese Expeditions",
    period: "1798-1832",
    type: "archive route",
    path: "M548 368 C460 470 355 503 230 520 C165 528 120 560 86 595",
    color: "#8b0000",
    nodes: ["mwansabombwe", "tete"],
    summary: "Expeditions and pombeiro journeys brought Portuguese records into the archive. They are useful, but the interface marks them as outsider accounts.",
    evidence: "The public-domain Cazembe volume is used as an archival source object.",
    sources: ["smithsonian"]
  },
  {
    id: "swahili",
    title: "Arab and Swahili Networks",
    period: "19th c.",
    type: "trade route",
    path: "M548 368 C642 332 688 285 733 238 C774 194 805 155 850 118",
    color: "#4a7c82",
    nodes: ["mwansabombwe", "ujiji", "zanzibar"],
    summary: "Eastern networks moved through lake corridors and caravan towns. The layer helps connect court history to broader Indian Ocean trade worlds without over-drawing certainty.",
    evidence: "Supported by expedition and historical references to traders active at or near the Kazembe court.",
    sources: ["smithsonian", "unza"]
  },
  {
    id: "bulawayo",
    title: "Colonial Collection Trail",
    period: "1890s-1920",
    type: "museum displacement",
    path: "M548 368 C518 477 430 556 352 620 C292 670 252 710 226 760",
    color: "#4a0404",
    nodes: ["mwansabombwe", "bulawayo"],
    summary: "This route is a provenance warning line: removed artworks and museum collections should be treated as a research and repatriation question, not as a neutral archive fact.",
    evidence: "Shown as a disputed/collection history layer pending fuller inventory confirmation.",
    sources: ["gordon", "commons"]
  }
];

export const artifacts = [
  {
    id: "akatasa-cibangula",
    name: "Akatasa and Cibangula Crowns",
    className: "Royal head regalia",
    image: "assets/generated/reconstruction-crowns.webp",
    status: "reconstruction",
    tags: ["reconstruction", "regalia", "Umutomboko"],
    meaning: "The crowns signal royal authority during public ceremony and visually connect the Mwata Kazembe court to wider Luba-Lunda regalia worlds.",
    performance: "Displayed in the site as a combined reconstruction because available public images are limited and context-specific.",
    provenance: "Luba-Lunda stylistic heritage, worn in contemporary ceremonial settings under custodial protocols.",
    visualEvidence: "Public ceremony photographs confirm the importance of crown, bead, red, and blue regalia language, but this exact plate is generated.",
    reconstruction: "Generated as an exhibit plate from textual descriptions; not a photograph or cataloged museum object.",
    sources: ["commons", "reconstruction"]
  },
  {
    id: "mpoko-imbafi",
    name: "Mpoko Sword and Imbafi Axe",
    className: "Ceremonial weapons",
    image: "assets/generated/reconstruction-weapons.webp",
    status: "reconstruction",
    tags: ["reconstruction", "dance", "authority"],
    meaning: "The sword and axe embody conquest, protection, and the Mwata's public statement of authority during the dance of conquest.",
    performance: "The Umutomboko dance includes directional gestures and vertical claims of authority; the site separates choreography from mythic overstatement.",
    provenance: "Court regalia associated with Umutomboko performance.",
    visualEvidence: "Described in ceremony accounts and contemporary visual records; exact object details need custodial verification.",
    reconstruction: "Generated as a museum-style object plate to avoid fabricating documentary evidence.",
    sources: ["unza", "reconstruction"]
  },
  {
    id: "umondo",
    name: "Umondo Talking Drum",
    className: "Ritual sound object",
    image: "assets/generated/reconstruction-umondo-drum.webp",
    status: "reconstruction",
    tags: ["reconstruction", "sound", "ritual"],
    meaning: "The umondo marks communication, rhythm, and ancestral attention in ceremony narratives.",
    performance: "Ceremony documentation describes the Mwata beating the drum before climactic movement into the public arena.",
    provenance: "Lunda court practice maintained by royal drummers and attendants.",
    visualEvidence: "The UNZA dissertation lists a figure of Mwata Kazembe XIX playing the umoondo/talking drum.",
    reconstruction: "Generated plate based on general material descriptions: wood, skin, lacing, woven display surface.",
    sources: ["unza", "reconstruction"]
  },
  {
    id: "muselo",
    name: "Muselo Royal Litter",
    className: "Processional vehicle",
    image: "assets/generated/reconstruction-muselo-litter.webp",
    status: "reconstruction",
    tags: ["reconstruction", "procession", "Umutomboko"],
    meaning: "The muselo transforms the Mwata's movement into public theatre: authority is carried, witnessed, and rhythmically advanced.",
    performance: "The royal litter appears in descriptions of the procession from palace space toward the main arena.",
    provenance: "Ceremonial tradition associated with bearers and public procession.",
    visualEvidence: "The UNZA dissertation lists figures of the royal carriage and procession sequence.",
    reconstruction: "Generated empty-litter plate to avoid implying access to a restricted original object.",
    sources: ["unza", "reconstruction"]
  },
  {
    id: "amapango-ulupemba",
    name: "Amapango and Ulupemba",
    className: "Body and ritual materials",
    image: "assets/generated/reconstruction-amapango-ulupemba.webp",
    status: "reconstruction",
    tags: ["reconstruction", "body", "ritual"],
    meaning: "Armbands, powder, and tactile materials make ceremony visible on the body and in ritual action.",
    performance: "The site treats these as a cluster of ceremonial materials rather than a single fixed museum object.",
    provenance: "Royal performance context requiring further custodial review for exact materials and preparation.",
    visualEvidence: "Textual accounts mention armbands and ceremonial body materials, while exact public catalog images are not available.",
    reconstruction: "Generated as a careful material study; animal materials are represented without violence.",
    sources: ["unza", "reconstruction"]
  },
  {
    id: "cazembe-volume",
    name: "The Lands of Cazembe",
    className: "Archival source object",
    image: "",
    status: "public domain",
    tags: ["archive", "expedition", "CC0"],
    meaning: "A public-domain 1873 book that gathers expedition accounts and anchors the site’s colonial-source layer.",
    performance: "Not ceremonial; it appears in the Archive Desk as an object to be read critically.",
    provenance: "Royal Geographical Society / J. Murray, 1873; Smithsonian Libraries digital copy.",
    visualEvidence: "Local PDF stored in assets/archive/the-lands-of-cazembe-1873.pdf.",
    reconstruction: "No reconstruction; this is a downloaded CC0 archival source.",
    sources: ["smithsonian"]
  }
];

export const ceremonySteps = [
  {
    id: "mpembwe",
    day: "Day 1",
    label: "Mpembwe",
    title: "Thanks at the Trench",
    location: "Mpembwe ya Keleka",
    objectIds: ["umondo"],
    summary: "The Mwata goes to the trench that hid our people in time of war. The villages bring beer and seed from the season's harvest, and he gives thanks to the ancestors.",
    evidence: "UNZA records ritual processions prior to the public celebration and names Mpembwe in the ceremony sequence.",
    sources: ["unza"]
  },
  {
    id: "mutentamo",
    day: "Day 1",
    label: "Mutentamo",
    title: "Chiefs Are Installed",
    location: "Under the miyombo trees, west gate of the palace",
    objectIds: ["amapango-ulupemba"],
    summary: "A circle is drawn on the ground for each chief or headman to be installed. A Kalunda calls out the names, each one sits in his circle, and the Mwata tells them to care for their people.",
    evidence: "Described in ceremony documentation as part of the pre-arena ritual order.",
    sources: ["unza"]
  },
  {
    id: "utumbolo",
    day: "Day 2",
    label: "Utumbolo",
    title: "The Place of the Bones",
    location: "Behind the palace",
    objectIds: ["amapango-ulupemba"],
    summary: "The Mwata comes out by the back gate and goes to the two fenced trees where the bones of animals are kept. He appeases the spirits there, so that no animal will harm his people in the year to come.",
    evidence: "UNZA describes the blessing of the animal bones between the two miyombo trees at the back entrance of the palace.",
    sources: ["unza"]
  },
  {
    id: "ngona",
    day: "Day 2",
    label: "Ng'ona River",
    title: "Food for the Two Brothers",
    location: "Ng'ona River",
    objectIds: ["umondo", "amapango-ulupemba"],
    summary: "Dressed in white, the Mwata walks to the river. Food and beer are thrown into the water for Chinyanta and Kasombola, the royal brothers who were drowned.",
    evidence: "UNZA figure list and descriptions identify river offering scenes and ancestral feeding at Ng'ona.",
    sources: ["unza"]
  },
  {
    id: "ichota",
    day: "Day 2",
    label: "Ichota",
    title: "The Mwata Comes Out",
    location: "Ichota palace",
    objectIds: ["akatasa-cibangula", "umondo"],
    summary: "He comes out of the palace in the red ingala, beads, and lion-skin armbands, and shakes the bells on his skirt. Then he beats the umondo drum to speak with his ancestors.",
    evidence: "Ceremony accounts describe palace-to-arena transition, royal regalia, and drumming.",
    sources: ["unza", "commons"]
  },
  {
    id: "muselo-procession",
    day: "Day 2",
    label: "Muselo",
    title: "Carried by the Abena Mumba",
    location: "From the palace to the arena",
    objectIds: ["muselo", "akatasa-cibangula"],
    summary: "The bearers in red lift the Mwata on the muselo and carry him to the arena, dancing and turning it so that everyone can see him.",
    evidence: "UNZA figure list includes the royal carriage and procession imagery.",
    sources: ["unza"]
  },
  {
    id: "arena-dance",
    day: "Day 2",
    label: "Umutomboko",
    title: "Dance of Conquest",
    location: "Main arena, Mwansabombwe",
    objectIds: ["mpoko-imbafi", "akatasa-cibangula"],
    summary: "A woman with the title of Nachituti sets a basket of soil at the Mwata's feet, giving him the land. Girls and women dance first. Then the Mwata dances alone with sword and axe.",
    evidence: "Zambia Tourism defines Umutomboko as a dance of conquest and places it in the last weekend of July.",
    sources: ["zta", "unza"]
  }
];

export const kings = [
  { id: 1, name: "Ng'anga Bilonda", reign: "c. 1740-1745", title: "Mwata Kazembe I", era: "foundation", confidence: "oral tradition", note: "Founder of the line. He led our people east from the Lunda Empire of Mwat Yamvu.", sources: ["zta", "gordon"] },
  { id: 2, name: "Kanyembo Mpemba", reign: "c. 1745-1760", title: "Mwata Kazembe II", era: "expansion", confidence: "published histories", note: "Crossed the Luapula, defeated the Shila, and won the valley.", sources: ["britannica"] },
  { id: 3, name: "Ilunga Lukwesa", reign: "c. 1760-1805", title: "Mwata Kazembe III", era: "trade", confidence: "published histories", note: "Received the first Portuguese expedition in 1798, when the Kingdom was at its height.", sources: ["smithsonian", "britannica"] },
  { id: 4, name: "Tishibangu Keleka Mozi", reign: "1805-1850", title: "Mwata Kazembe IV", era: "trade", confidence: "expedition accounts", note: "Reigned for some forty-five years and received Monteiro and Gamitto in 1831.", sources: ["smithsonian"] },
  { id: 5, name: "Muonga Kapumba Mfwama Kasawo Muonga I", reign: "c. 1850-1854", title: "Mwata Kazembe V", era: "trade", confidence: "our own record", note: "Reigned for about four years as rival traders moved in on our routes.", sources: ["gordon"] },
  { id: 6, name: "Chinyanta Munona", reign: "1854-1862", title: "Mwata Kazembe VI", era: "trade", confidence: "oral and colonial records", note: "Received the trader Msiri in 1856 and gave him leave to settle in Katanga.", sources: ["gordon"] },
  { id: 7, name: "Muonga Nsemba", reign: "1862-1870", title: "Mwata Kazembe VII", era: "trade", confidence: "expedition accounts", note: "Received David Livingstone at his court in 1867.", sources: ["smithsonian"] },
  { id: 8, name: "Chinkonkole Kafuti", reign: "1870-1872", title: "Mwata Kazembe VIII", era: "trade", confidence: "published histories", note: "Took the throne in 1870 and held it for two years.", sources: ["gordon"] },
  { id: 9, name: "Lukwesa Mpanga", reign: "1872-1883 / 1885-1886", title: "Mwata Kazembe IX", era: "colonial", confidence: "contested dates", note: "Reigned twice. He came back to the throne in 1885.", sources: ["gordon"] },
  { id: 10, name: "Kanyembo Ntemena", reign: "1883-1885 / 1886-1904", title: "Mwata Kazembe X", era: "colonial", confidence: "published histories", note: "Rebuilt the capital at Mwansabombwe after the British expedition of 1899.", sources: ["gordon"] },
  { id: 11, name: "Muonga Kapakata", reign: "1904-1919", title: "Mwata Kazembe XI", era: "colonial", confidence: "colonial records", note: "Reigned while the mission at Mbereshi opened its girls' school in 1915.", sources: ["gordon"] },
  { id: 12, name: "Chinyanta Kasasa", reign: "1919-1936", title: "Mwata Kazembe XII", era: "colonial", confidence: "colonial records", note: "Reigned for seventeen years between the two world wars.", sources: ["gordon"] },
  { id: 13, name: "Chinkonkole", reign: "1936-1941", title: "Mwata Kazembe XIII", era: "colonial", confidence: "few written records", note: "Reigned for five years, up to 1941.", sources: ["gordon"] },
  { id: 14, name: "Shadreck Chinyanta Nankula", reign: "1941-1950", title: "Mwata Kazembe XIV", era: "independence", confidence: "well documented", note: "Built the two-storey palace, named the streets, and wrote Ifikolwe Fyandi na Bantu Bandi.", sources: ["gordon"] },
  { id: 15, name: "Brown Ngombe", reign: "1950-1957", title: "Mwata Kazembe XV", era: "independence", confidence: "published histories", note: "Reigned during the Central African Federation and the rise of the independence movement.", sources: ["gordon"] },
  { id: 16, name: "Kanyembo Kapema", reign: "1957-1961", title: "Mwata Kazembe XVI", era: "independence", confidence: "published histories", note: "The last Mwata to reign wholly under colonial rule.", sources: ["gordon"] },
  { id: 17, name: "Paul Kanyembo Lutaba", reign: "1961-1983", title: "Mwata Kazembe XVII", era: "independence", confidence: "photographs and research", note: "Installed in 1961. Revived Umutomboko in its public form in 1971.", sources: ["unza", "commons"] },
  { id: 18, name: "Munona Chinyanta", reign: "1983-1998", title: "Mwata Kazembe XVIII", era: "contemporary", confidence: "published histories", note: "Wrote the standard book on Umutomboko and began the arena. Also served as District Governor.", sources: ["unza"] },
  { id: 19, name: "Paul Mpemba Kanyembo Kapale Mpalumena", reign: "1998-present", title: "Mwata Kazembe XIX", era: "contemporary", confidence: "reigning", note: "Installed in 1998. Leads Umutomboko every July.", sources: ["kazembe-lineage", "commons-current", "zta", "unza"] }
];

export const sourceClaims = [
  { claim: "Umutomboko is held in Mwansabombwe, Luapula Province, on the last weekend of July.", sources: ["zta"], type: "verified" },
  { claim: "The ceremony commemorates the arrival of the Lunda from the Lunda Empire of Mwat Yamvu, in present-day DR Congo.", sources: ["zta", "gordon"], type: "oral tradition" },
  { claim: "The modern ceremony expanded from local royal practice into a national tourism event after 1971.", sources: ["unza"], type: "academic" },
  { claim: "Portuguese expedition material survives in the public-domain 1873 Cazembe volume.", sources: ["smithsonian"], type: "archive" },
  { claim: "Mwata Kazembe XIX, Paul Mpemba Kanyembo Kapale Mpalumena, was installed in 1998 and reigns today.", sources: ["kazembe-lineage"], type: "verified" },
  { claim: "Some artifact visuals in this site are generated reconstructions, not documentary records.", sources: ["reconstruction"], type: "reconstruction" }
];

// Umutomboko falls on the last weekend (Friday-Saturday) of July. Derive the
// next occurrence so the published date never goes stale once a year passes.
function nextUmutomboko(now = new Date()) {
  const lastSaturday = (year) => 31 - ((new Date(Date.UTC(year, 6, 31)).getUTCDay() + 1) % 7);
  let year = now.getUTCFullYear();
  if (now.getTime() >= Date.UTC(year, 6, lastSaturday(year) + 1)) year += 1;
  const saturday = lastSaturday(year);
  return {
    label: `${saturday - 1}-${saturday} July ${year}`,
    iso: `${year}-07-${saturday - 1}T09:00:00+02:00`
  };
}

const nextCeremony = nextUmutomboko();

export const calendar = {
  annualPattern: "Last weekend of July",
  confirmed2025: "25-26 July 2025",
  nextExpected: nextCeremony.label,
  nextDateISO: nextCeremony.iso,
  status: "Expected. Confirm dates through the Royal Protocol Office before travel",
  location: "Mwansabombwe, Luapula Province, Zambia",
  sources: ["zta", "mot2025"]
};
