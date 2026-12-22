/**
 * Clan register structure — names are not invented here.
 * Verified clan rows will be published by the Royal Office when supplied.
 */

export const clansIntroduction = {
  title: "Clans, Lineage and the People of Luapula",
  deck:
    "A clan tells a person who their relatives are, whom they may marry, and which offices their family holds. The Office of the Mwata keeps the register of our clans.",
  roles: [
    {
      title: "Family and marriage",
      body: "Children belong to the clan of their mother. The clan decides whom a person may marry and who must bury them."
    },
    {
      title: "Office and land",
      body: "The seats of Baluunda, our High Court, belong to clans. Headmen bring questions of land and disputes from the villages to the royal seat."
    },
    {
      title: "Ceremony",
      body: "Some duties at Umutomboko are passed down in families. The woman titled Nachituti, for one, sets the basket of soil at the Mwata's feet."
    }
  ]
};

/** Registry rows: only publish names when verified with the Royal Office */
export const clanRegistry = [];

export const clanRegistryNote =
  "The register has not been published yet. To add your clan or correct an entry, write to the Royal Protocol Office at Mwansabombwe.";

export const royalFamilyOffices = [
  {
    title: "Office of the Mwata",
    function: "The Mwata and the staff who assist him in his duties."
  },
  {
    title: "Royal Household",
    function: "The officers of the palace at Ichota, and those who keep the regalia."
  },
  {
    title: "Royal Women and Senior Titleholders",
    function:
      "Chieftainesses, princesses, and other titled members of the royal family. Some of them dance at Umutomboko, as Chieftainess Lukwesa did in 2017."
  }
];
