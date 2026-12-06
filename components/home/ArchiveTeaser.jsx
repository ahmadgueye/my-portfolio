import { ARCHIVE, pick } from "@lib/projects";
import { getLocale, getTranslations } from "next-intl/server";
import SectionHead from "../ui/SectionHead";
import { richTags } from "../ui/rich";
import ArchiveIndex from "./ArchiveIndex";

// Chosen by Ahmad, in this order. All online with a screenshot.
const PICKS = [
  "A2S Sport",
  "M-IT Technology",
  "Adaziz",
  "Fly Air Sénégal",
  "Sen JOJ",
  "4MMC",
  "Transition Quality",
  "Espace Gourmet",
  "STEK",
  "Cadence",
];

const ArchiveTeaser = async () => {
  const t = await getTranslations("ArchiveTeaser");
  const tk = await getTranslations("Kinds");
  const tc = await getTranslations("Contexts");
  const locale = await getLocale();
  // An item's own context (e.g. personal) wins over its group's label.
  const context = (p) =>
    p.context ? tc(p.context) : t.has(`contexts.${p.group}`) ? t(`contexts.${p.group}`) : null;

  const rows = PICKS.map((name) => ARCHIVE.find((p) => p.name === name))
    .filter((p) => p?.image && p.href)
    .map((p) => ({
      name: p.name,
      href: p.href,
      image: p.image,
      desc: pick(p.desc, locale),
      meta: [tk(p.kind), context(p)].filter(Boolean).join(" · "),
    }));

  return (
    <section className="section shell">
      <SectionHead eyebrow={t("eyebrow")} title={t.rich("title", richTags)} />
      <ArchiveIndex rows={rows} more={t("more", { count: ARCHIVE.length - rows.length })} />
    </section>
  );
};

export default ArchiveTeaser;
