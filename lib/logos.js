// Client logos (monochrome in the UI). Ratio = width / height of the source PNG.
export const LOGOS = [
  { name: "Webikoo", src: "/assets/logos/webikoo.png", ratio: 4.11 },
  { name: "Ovolan", src: "/assets/logos/ovolan.png", ratio: 6.24 },
  { name: "Le Boudoir du Boubou", src: "/assets/logos/boudoir.png", ratio: 4.51 },
  { name: "YOR", src: "/assets/logos/yor.png", ratio: 4.76 },
  { name: "Sama Chef", src: "/assets/logos/sama-chef.png", ratio: 5.49 },
  { name: "SportsPass", src: "/assets/logos/sportspass.png", ratio: 1.45 },
  { name: "NOGA Process", src: "/assets/logos/noga-process.png", ratio: 3.22 },
  { name: "STEK", src: "/assets/logos/stek.png", ratio: 3.9 },
  { name: "Yiriba", src: "/assets/logos/yiriba.png", ratio: 3.03 },
  { name: "NBY", src: "/assets/logos/nby.png", ratio: 0.99 },
  { name: "Ngom Légumes", src: "/assets/logos/ngom-legumes.png", ratio: 2.18 },
  { name: "4MMC", src: "/assets/logos/4mmc.png", ratio: 1.0 },
  { name: "A2S Sport", src: "/assets/logos/a2s-sport.png", ratio: 1.92 },
  { name: "Adaziz", src: "/assets/logos/adaziz.png", ratio: 1.82 },
  { name: "M-IT Technology", src: "/assets/logos/mit.png", ratio: 2.55 },
  { name: "Transition Quality", src: "/assets/logos/transition-quality.png", ratio: 0.92 },
  { name: "AINA", src: "/assets/logos/aina.png", ratio: 0.86 },
  { name: "Diamant Noir Collection", src: "/assets/logos/diamant-noir.png", ratio: 1.09 },
  { name: "Kour Energy Africa", src: "/assets/logos/kea.png", ratio: 2.09 },
  { name: "Dakar Network Angels", src: "/assets/logos/dna.png", ratio: 1.64 },
  { name: "Juboo", src: "/assets/logos/juboo.png", ratio: 2.66 },
  { name: "Geomat Ingénierie", src: "/assets/logos/geomat.png", ratio: 3.26 },
  { name: "CELMAD", src: "/assets/logos/celmad.png", ratio: 2.65 },
  { name: "Espace Gourmet", src: "/assets/logos/espace-gourmet.png", ratio: 0.94 },
  { name: "E.S.T", src: "/assets/logos/est.png", ratio: 0.98 },
  { name: "Visio Contact", src: "/assets/logos/visio-contact.png", ratio: 2.76 },
  { name: "Galsen Digital", src: "/assets/logos/galsen-digital.png", ratio: 1.03 },
];

// Optical sizing: wide logos get shorter, square logos get taller, so they feel equal.
// k sets the overall size, maxHeight caps square logos.
export const logoSize = (ratio, k = 54, maxHeight = 50) => {
  const r = Math.sqrt(ratio);
  return { width: Math.round(k * r), height: Math.min(Math.round(k / r), maxHeight) };
};

// Logos of the companies on the Path teaser (monochrome masks). Webikoo uses its globe only,
// since the name is written next to it.
export const COMPANY_LOGOS = {
  "Galsen Digital": { src: "/assets/logos/galsen-digital.png", ratio: 1.03 },
  Webikoo: { src: "/assets/logos/webikoo-mark.png", ratio: 1.03 },
  Bayān: { src: "/assets/logos/bayan.png", ratio: 1 },
  Dican: { src: "/assets/logos/dican.png", ratio: 4.69 },
};
