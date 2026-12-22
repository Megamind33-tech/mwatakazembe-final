// The parts of the Umutomboko page that are told in pictures: the 2026
// ceremony, the bearers, the arena, and the sponsors. Every picture is an entry
// in image-credits.js, which holds its credit and alt text.

const DIR = "assets/images/sponsors";

export const umutomboko2026 = {
  intro: "Press a picture to see it larger.",
  groups: [
    {
      label: "At Mpembwe",
      text: "On the Friday the Mwata goes by car to Mpembwe ya Keleka, waving his staff of power to the people along the way. He appeases the spirits at the trench, then speaks to everyone who has come.",
      imageCreditIds: [
        "u2026-mwata-greets-the-people",
        "u2026-mwata-with-attendants",
        "u2026-mwata-before-the-shelter",
        "u2026-mwata-among-the-crowd"
      ]
    },
    {
      label: "Behind the palace",
      text: "On the Saturday he comes out by the back gate of the palace and goes to Utumbolo, where the bones of animals are kept, to appease the spirits there.",
      imageCreditIds: [
        "u2026-utumbolo-white-line",
        "u2026-utumbolo-ba-kashikayi",
        "u2026-utumbolo-mwata-at-the-tree",
        "u2026-utumbolo-drummers"
      ]
    },
    {
      label: "Drum and dance",
      text: "The ichinkumbi, our great slit drum, goes with the people on a pole. Women dance to it in the crowd.",
      imageCreditIds: ["u2026-slit-drum-carried", "u2026-women-dancing"]
    }
  ]
};

export const bearers = {
  eyebrow: "Carried on the muselo",
  title: "The Abena Mumba, Bearers of the Mwata",
  paragraphs: [
    "The bearers dressed in red are the Abena Mumba. In Mwansabombwe people also call them Ifimankata, the royal hammock bearers. They carry the Mwata on the muselo, his litter, from the palace at Ichota to the arena.",
    "They set the muselo down at the front of the palace, spread with red cloth and zebra skin. Once the Mwata is seated they lift it onto their shoulders and set off, dancing as they go and turning the muselo so that people on every side can see him. In the arena they carry him round twice before he takes his seat.",
    "The red stands for blood and for being ready to fight, because the bearers are also the Mwata's protectors. It is taboo for anyone to step over the muselo."
  ],
  figures: [
    { creditId: "abena-mumba-muselo", caption: "The Abena Mumba beside the muselo." },
    { creditId: "mutomboko-muselo-mwata", caption: "Mwata Kazembe XIX waves to the people from the muselo." }
  ],
  sourceIds: ["mot-mutomboko-2024", "nkwazi-mutomboko", "unza"]
};

export const arena = {
  eyebrow: "Where the Mwata dances",
  title: "The Arena",
  paragraphs: [
    "Umutomboko used to be danced on the grounds of Kabumbu Primary School. Work on a proper arena was under way in 1986, in the reign of Mwata Kazembe XVIII, and by 1999 the ceremony had moved there, to the village of Headman Nakabamba.",
    "Places are kept for the guest of honour, visiting chiefs, our own chiefs, and the royal household. Everyone else sits where they find room, and nobody pays to come in.",
    "We hold the arena sacred. Outside the days of the ceremony, please ask permission before you go in."
  ],
  figures: [
    { creditId: "arena-entrance-2025", caption: "The entrance, painted for Umutomboko 2025." },
    { creditId: "arena-statue", caption: "The statue at the arena wall: the Mwata dancing, sword and axe raised." },
    { creditId: "arena-dancers-2026", caption: "Dancers on the paved ground of the arena, 2026." }
  ],
  sourceIds: ["unza"]
};

// `width` is the logo's width in the moving row, in pixels, chosen so that every
// logo looks about the same size. `ground` is the colour a white logo is drawn for.
// A sponsor without a logo file is shown by name.
export const sponsors = {
  intro: "Umutomboko is paid for with help from companies that stand by the Kingdom. We thank them.",
  arenaNote: "ZESCO, MTN, Airtel, and Zamtel have paid for shelters at the arena.",
  invitation: "To sponsor the next Umutomboko, write to the Royal Protocol Office.",
  // Stands above the moving row. Add `logo` (and `ground` for a white logo) when the company sends it.
  main: { name: "Platinum Couriers" },
  list: [
    { name: "Proflight Zambia", width: 170, logo: `${DIR}/proflight.png`, url: "https://proflight-zambia.com/" },
    { name: "Zanaco", width: 140, logo: `${DIR}/zanaco.webp`, ground: "#c22428", url: "https://www.zanaco.co.zm/" },
    { name: "Afriseed", width: 130, logo: `${DIR}/afriseed.svg`, url: "https://www.stewardsglobe.com/" },
    { name: "Natsave", width: 150, logo: `${DIR}/natsave.webp`, ground: "#109c53", url: "https://www.natsave.co.zm/" },
    { name: "Zambezi Seed", width: 130 }
  ]
};
