import { Link } from "@i18n/routing";
import { SITE, STATS } from "@lib/site";
import { getLocale, getTranslations } from "next-intl/server";
import Arrow from "../ui/Arrow";
import { richTags } from "../ui/rich";
import { splitTitle } from "../ui/split";

const Hero = async () => {
  const t = await getTranslations("Hero");
  const locale = await getLocale();
  const title = splitTitle(t.rich("title", richTags));

  return (
    <section className="hero shell">
      <div className="grid w-full items-center gap-10 lg:grid-cols-[minmax(0,1fr)_17rem] lg:items-stretch lg:gap-16">
        <div className="flex flex-col gap-6" style={{ "--words": title.count, "--split-base": "150ms" }}>
          <div className="rise flex flex-wrap items-center gap-x-3 gap-y-2">
            <span className="chip">
              <span className="dot" aria-hidden />
              {t("eyebrow")}
            </span>
            <span className="eyebrow">{t("based")}</span>
          </div>

          <h1 className="display hero-title max-w-[21em]">{title.nodes}</h1>

          <p className="lead split-follow max-w-2xl">{t("intro")}</p>

          <div className="split-follow flex flex-wrap items-center gap-3">
            <Link href="/projects" className="btn btn-solid">
              {t("ctaWork")}
              <Arrow />
            </Link>
            <a href="#contact" className="btn btn-ghost">
              {t("ctaContact")}
            </a>
          </div>

          {/* Key figures right under the buttons; the client logos close the first screen below. */}
          <dl className="hero-kpis split-follow">
            {STATS.map((stat) => (
              <div key={stat.key} className="flex flex-col gap-1">
                <dd className="stat-value">
                  {locale === "en" && stat.valueEn ? stat.valueEn : stat.value}
                </dd>
                <dt className="text-xs leading-snug text-muted sm:text-sm">{t(`stats.${stat.key}`)}</dt>
              </div>
            ))}
          </dl>
        </div>

        <aside className="rise rise-3 flex items-center gap-4 lg:flex-col lg:items-stretch">
          {/* Desktop: the photo stretches so it starts at the badge and its caption ends with the KPIs. */}
          <div className="portrait aspect-[4/5] w-24 shrink-0 sm:w-28 lg:aspect-auto lg:min-h-0 lg:w-full lg:flex-1">
            <img
              src="/assets/me-thinking.webp"
              alt={SITE.name}
              className="h-full w-full object-cover object-[50%_25%]"
              width={800}
              height={1025}
            />
          </div>
          <div className="flex flex-col gap-1">
            <p className="text-sm font-medium tracking-tight">{SITE.name}</p>
            <p className="text-sm leading-snug text-muted">
              {t("role")} {t("at")}{" "}
              <a
                href={SITE.company.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground underline decoration-[var(--accent)] underline-offset-4"
              >
                {SITE.company.name}
              </a>
            </p>
          </div>
        </aside>
      </div>

    </section>
  );
};

export default Hero;
