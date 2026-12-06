import Title from "@components/ui/Title";
import { Link, routing } from "@i18n/routing";
import Arrow from "@components/ui/Arrow";
import Cover from "@components/ui/Cover";
import Reveal from "@components/ui/Reveal";
import { CASE_STUDIES, CONTEXTS, getCaseStudy, getNextCaseStudy, pick } from "@lib/projects";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    CASE_STUDIES.map((study) => ({ locale, slug: study.slug }))
  );
}

export async function generateMetadata({ params }) {
  const study = getCaseStudy(params.slug);
  if (!study) return {};
  return {
    title: study.name,
    description: pick(study.tagline, params.locale),
    openGraph: study.cover ? { images: [study.cover] } : undefined,
  };
}

// Story part: small label above its text, inside the story column.
const Block = ({ label, children }) => (
  <Reveal as="section" className="case-block">
    <h2 className="eyebrow">{label}</h2>
    {children}
  </Reveal>
);

const Shot = ({ src, alt, className = "" }) => (
  <Reveal className={`work-card__media ${className}`}>
    <img src={src} alt={alt} loading="lazy" />
  </Reveal>
);

const CaseStudyPage = async ({ params }) => {
  const { locale, slug } = params;
  setRequestLocale(locale);

  const study = getCaseStudy(slug);
  if (!study) notFound();

  const t = await getTranslations("Case");
  const tw = await getTranslations("Work");
  const td = await getTranslations("Disciplines");
  const tc = await getTranslations("Contexts");
  const next = getNextCaseStudy(slug);
  const context = CONTEXTS[study.context];
  const work = pick(study.work, locale) ?? [];
  const category = pick(study.category, locale);
  const desktops = study.gallery.filter((g) => g.kind !== "phone");
  const phones = study.gallery.filter((g) => g.kind === "phone");
  // First two desktop screens illustrate "what I did"; the rest close the page.
  const inline = desktops.slice(0, 2);
  const rest = desktops.slice(2);

  return (
    <article>
      <header className="shell pb-10 pt-10 md:pt-16">
        <Link href="/projects" className="link-arrow rise mb-10 text-muted hover:text-foreground">
          <Arrow direction="left" />
          {t("back")}
        </Link>

        <div className="rise rise-1 mb-6 flex flex-wrap items-center gap-2">
          <span className="eyebrow eyebrow-accent">{category}</span>
          {study.status && <span className="chip">{tw(`status.${study.status}`)}</span>}
        </div>
        <Title as="h1" className="display text-[clamp(2.5rem,1.4rem+4.5vw,5.5rem)]" style={{ "--split-base": "80ms" }}>{study.name}</Title>
        <p className="lead rise rise-2 mt-6 max-w-3xl text-lg md:text-xl">{pick(study.tagline, locale)}</p>

      </header>

      <div className="shell">
        <Reveal className="work-card__media work-card--wide !aspect-[16/9]">
          <Cover name={study.name} image={study.cover} label={category} tint={study.tint} frame={study.frame} priority />
        </Reveal>
      </div>

      <div className="shell case-body">
        {/* Fact sheet: stays in view next to the story on desktop, sits under the cover on mobile. */}
        <aside className="case-aside">
          <div className="case-aside__inner">
            <dl className="case-facts">
              <div>
                <dt className="eyebrow">{t("role")}</dt>
                <dd>{pick(study.role, locale)}</dd>
              </div>
              <div>
                <dt className="eyebrow">{t("context")}</dt>
                <dd>
                  {context?.href ? (
                    <a href={context.href} target="_blank" rel="noopener noreferrer" className="link-underline">
                      {tc(study.context)}
                    </a>
                  ) : (
                    tc(study.context)
                  )}
                </dd>
              </div>
              <div>
                <dt className="eyebrow">{t("disciplines")}</dt>
                <dd>{study.disciplines.map((d) => td(d)).join(" · ")}</dd>
              </div>
              <div>
                <dt className="eyebrow">{t("links")}</dt>
                <dd className="flex flex-col gap-1">
                  {study.links.length ? (
                    study.links.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link-arrow font-normal"
                      >
                        {link.label}
                        <Arrow direction="up-right" />
                      </a>
                    ))
                  ) : (
                    <span className="text-muted">{t("noLink")}</span>
                  )}
                </dd>
              </div>
            </dl>

            {study.metrics.length > 0 && (
              <dl className="case-stats">
                {study.metrics.map((metric) => (
                  <div key={metric.value}>
                    <dd className="stat-value">
                      {locale === "en" && metric.valueEn ? metric.valueEn : metric.value}
                    </dd>
                    <dt className="text-sm text-muted">{pick(metric.label, locale)}</dt>
                  </div>
                ))}
              </dl>
            )}
          </div>
        </aside>

        <div className="case-story">
          <Block label={t("situation")}>
            <p className="prose-case">{pick(study.context_text, locale)}</p>
          </Block>

          {work.length > 0 && (
            <Block label={t("work")}>
              <ul className="bullet-list text-[1.0625rem]">
                {work.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </Block>
          )}

          {inline.length > 0 && (
            <div className={`case-shots ${inline.length > 1 ? "case-shots--pair" : ""}`}>
              {inline.map((item) => (
                <Shot key={item.src} src={item.src} alt={study.name} />
              ))}
            </div>
          )}

          {study.constraints && (
            <Block label={t("constraints")}>
              <p className="prose-case">{pick(study.constraints, locale)}</p>
            </Block>
          )}

          <Block label={t("outcome")}>
            <p className="prose-case">{pick(study.outcome, locale)}</p>
          </Block>

          {phones.length > 0 && (
            <div className={`case-phones case-phones--${Math.min(phones.length, 3)}`}>
              {phones.map((item, i) => (
                <Reveal key={item.src} delay={i * 80} className="phone-frame" style={{ "--poster-tint": study.tint }}>
                  <img src={item.src} alt={study.name} loading="lazy" />
                </Reveal>
              ))}
            </div>
          )}

          {study.ai_note && (
            <Block label={t("ai")}>
              <p className="callout text-[1.0625rem] leading-relaxed">{pick(study.ai_note, locale)}</p>
            </Block>
          )}

          {study.credit && (
            <Reveal className="case-block">
              <p className="text-sm text-muted">{pick(study.credit, locale)}</p>
            </Reveal>
          )}
        </div>
      </div>

      {/* Remaining screens: a short gallery under the story. */}
      {rest.length > 0 && (
        <div className="shell grid gap-6 pb-16 md:grid-cols-2">
          {rest.map((item, i) => (
            <Shot
              key={item.src}
              src={item.src}
              alt={study.name}
              className={rest.length % 2 === 1 && i === rest.length - 1 ? "md:col-span-2" : ""}
            />
          ))}
        </div>
      )}

      <nav className="border-t border-border" aria-label={t("next")}>
        <Link href={`/projects/${next.slug}`} className="shell group flex items-end justify-between gap-6 py-14 md:py-20">
          <span className="flex flex-col gap-3">
            <span className="eyebrow">{t("next")}</span>
            <span className="display text-[clamp(2rem,1.2rem+3vw,4rem)] transition-colors group-hover:text-[var(--accent)]">
              {next.name}
            </span>
          </span>
          <span className="icon-btn h-12 w-12 transition-transform group-hover:translate-x-1">
            <Arrow className="h-4 w-4" />
          </span>
        </Link>
      </nav>
    </article>
  );
};

export default CaseStudyPage;
