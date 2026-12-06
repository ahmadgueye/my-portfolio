"use client";

import { ARCHIVE, ARCHIVE_GROUPS, pick } from "@lib/projects";
import { useLocale, useTranslations } from "next-intl";
import { useState } from "react";
import ArchiveIndex from "./home/ArchiveIndex";
import Reveal from "./ui/Reveal";

// Full archive on the Work page: filter chips, then one compact list per group
// (same rows and cursor preview as the home page), the group title above its list.
export default function ArchiveList() {
  const t = useTranslations("Archive");
  const tg = useTranslations("Groups");
  const tn = useTranslations("GroupNotes");
  const tk = useTranslations("Kinds");
  const tc = useTranslations("Contexts");
  const locale = useLocale();
  const [group, setGroup] = useState("all");

  const groups = group === "all" ? ARCHIVE_GROUPS : [group];

  const toRow = (item) => ({
    name: item.name,
    href: item.href,
    image: item.image,
    desc: pick(item.desc, locale),
    meta: [tk(item.kind), item.context && tc(item.context), item.status && t(`status.${item.status}`)]
      .filter(Boolean)
      .join(" · "),
  });

  return (
    <div>
      <div className="mb-12 flex flex-wrap gap-2" role="group" aria-label="Filter">
        {["all", ...ARCHIVE_GROUPS].map((id) => {
          const count = id === "all" ? ARCHIVE.length : ARCHIVE.filter((p) => p.group === id).length;
          return (
            <button
              key={id}
              type="button"
              className="chip chip-filter"
              aria-pressed={group === id}
              onClick={() => setGroup(id)}
            >
              {id === "all" ? t("filterAll") : tg(id)}
              <span className="mono text-[0.65rem] opacity-60">{count}</span>
            </button>
          );
        })}
      </div>

      <div className="flex flex-col gap-16">
        {groups.map((id) => {
          const items = ARCHIVE.filter((p) => p.group === id);
          if (!items.length) return null;
          return (
            <section key={id}>
              <Reveal className="archive-group__head">
                <h2 className="text-xl font-medium tracking-tight">{tg(id)}</h2>
                <span className="eyebrow">{t("count", { count: items.length })}</span>
                {tn.has(id) && <p className="archive-group__note">{tn(id)}</p>}
              </Reveal>
              <ArchiveIndex key={`${group}-${id}`} rows={items.map(toRow)} compact />
            </section>
          );
        })}
      </div>
    </div>
  );
}
