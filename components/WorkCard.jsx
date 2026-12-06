import { Link } from "@i18n/routing";
import { pick } from "@lib/projects";
import Arrow from "./ui/Arrow";
import Cover from "./ui/Cover";

const WorkCard = ({ study, locale, t, contextLabel, wide = false, index }) => {
  const category = pick(study.category, locale);

  return (
    <Link href={`/projects/${study.slug}`} className={`work-card ${wide ? "work-card--split" : ""}`}>
      <div className="work-card__media">
        <Cover name={study.name} image={study.cover} label={contextLabel} tint={study.tint} frame={study.frame} priority={wide} />
        {study.status && (
          <span className="chip absolute right-3 top-3 border-transparent bg-[var(--header-bg)] text-foreground backdrop-blur">
            {t(`status.${study.status}`)}
          </span>
        )}
      </div>
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-4">
          <p className="eyebrow">
            {index != null && <span className="mr-2 text-[var(--faint)]">{String(index + 1).padStart(2, "0")}</span>}
            {category}
          </p>
        </div>
        <h3 className={`work-card__title font-medium tracking-tight ${wide ? "text-2xl md:text-4xl" : "text-xl md:text-2xl"}`}>
          {study.name}
        </h3>
        <p className={`max-w-2xl leading-relaxed text-muted ${wide ? "md:text-lg" : ""}`}>
          {pick(study.tagline, locale)}
        </p>
        <span className="link-arrow mt-1">
          {t("viewCase")}
          <Arrow />
        </span>
      </div>
    </Link>
  );
};

export default WorkCard;
