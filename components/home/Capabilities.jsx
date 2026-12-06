import { getCaseStudy } from "@lib/projects";
import { getTranslations } from "next-intl/server";
import SectionHead from "../ui/SectionHead";
import { richTags } from "../ui/rich";
import CapabilitiesTabs from "./CapabilitiesTabs";

// Each capability shows a screen from, and links to, the case studies that prove it.
// The AI workflow itself is told in the Method section just below, so it is not repeated here.
const ITEMS = [
  { key: "product", image: "/assets/work/taalib-progression.webp", proof: ["taalib", "boudoir-du-boubou"] },
  { key: "design", image: "/assets/work/bayan-v2-hero.webp", proof: ["taalib", "bayan"] },
  { key: "engineering", image: "/assets/work/ovolan-desktop.webp", proof: ["ovolan", "sportspass"] },
  { key: "production", image: "/assets/work/boudoir-desktop.webp", proof: ["boudoir-du-boubou", "ovolan"] },
];

const Capabilities = async () => {
  const t = await getTranslations("Capabilities");

  const items = ITEMS.map(({ key, image, proof }) => ({
    key,
    image,
    title: t(`items.${key}.title`),
    text: t(`items.${key}.text`),
    proof: proof.map((slug) => ({ slug, name: getCaseStudy(slug).name })),
  }));

  return (
    <section className="section shell">
      <CapabilitiesTabs
        head={<SectionHead eyebrow={t("eyebrow")} title={t.rich("title", richTags)} />}
        items={items}
        proofLabel={t("proof")}
      />
    </section>
  );
};

export default Capabilities;
