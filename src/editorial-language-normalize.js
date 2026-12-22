import { artifacts, kings, sourceClaims, sources } from "./data.js";

const replaceEverywhere = (value) => String(value).replaceAll("Mutomboko", "Umutomboko");

for (const source of sources) {
  if (source.id === "mot2025") source.title = "2025 Umutomboko notice";
}

for (const artifact of artifacts) {
  artifact.tags = artifact.tags.map(replaceEverywhere);
  artifact.performance = replaceEverywhere(artifact.performance);
  artifact.provenance = replaceEverywhere(artifact.provenance);
}

for (const king of kings) {
  king.note = replaceEverywhere(king.note);
}

for (const claim of sourceClaims) {
  claim.claim = replaceEverywhere(claim.claim);
  if (claim.sources.includes("smithsonian")) claim.claim = "Portuguese expedition material survives in the public-domain 1873 volume titled The Lands of Cazembe.";
}