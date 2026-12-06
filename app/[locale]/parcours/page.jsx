import Arrow from "@components/ui/Arrow";
import Reveal from "@components/ui/Reveal";
import SectionHead from "@components/ui/SectionHead";
import { richTags } from "@components/ui/rich";
import { Link } from "@i18n/routing";
import { COMPANY_LOGOS, logoSize } from "@lib/logos";
import { getCaseStudy } from "@lib/projects";
import { SITE } from "@lib/site";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";

// Most recent first. Bayān runs alongside Webikoo; Dican ended March 2026.
const JOBS = [
  { key: "bayan", org: "Bayān", href: "https://bayanun.com", type: "alongside", current: true, cases: ["taalib", "bayan"] },
  {
    key: "webikoo",
    org: "Webikoo",
    href: "https://webikoo.pro",
    type: "fullTime",
    current: true,
    cases: ["ovolan", "sportspass", "yor", "sama-chef", "boudoir-du-boubou", "musee-civilisations-noires"],
  },
  { key: "dican", org: "Dican", href: "https://dican.tech", type: "collab" },
  { key: "galsen", org: "Galsen Digital", type: "fullTime" },
];

const DEGREES = ["master", "bachelor", "technical"];

// AI workflow first: it is how everything else gets built today.
const STACK = [
  { key: "ai", items: ["Claude Code", "Claude", "Cursor"] },
  { key: "design", items: ["Claude (artefacts)", "Figma", "Canva"] },
  { key: "front", items: ["React", "Next.js", "Angular", "Tailwind CSS"] },
  { key: "back", items: ["NestJS", "Node.js", "Express", "Laravel", "PostgreSQL", "MySQL", "MongoDB"] },
  { key: "mobile", items: ["React Native", "Expo"] },
  { key: "cms", items: ["WordPress", "Elementor", "WooCommerce"] },
];

const CompanyLogo = ({ logo }) => (
  <span className="job__logo" aria-hidden="true">
    <span
      className="logo-mark"
      style={{ ...logoSize(logo.ratio, 34, 30), WebkitMaskImage: `url(${logo.src})`, maskImage: `url(${logo.src})` }}
    />
  </span>
);

export async function generateMetadata({ params }) {
  const t = await getTranslations({ locale: params.locale, namespace: "Nav" });
  return { title: t("path") };
}

const PathPage = async ({ params }) => {
  const { locale } = params;
  setRequestLocale(locale);
  const t = await getTranslations("Path");
  const messages = await getMessages();
  const path = messages.Path;

  return (
    <>
      <section className="shell pb-10 pt-12 md:pt-20">
        <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
          <SectionHead
            as="h1"
            eyebrow={t("eyebrow")}
            title={t.rich("title", richTags)}
            intro={t("intro")}
            action={
              <ul className="path-facts">
                <li>{t("facts.place")}</li>
                <li>{t("facts.langs")}</li>
                <li className="path-facts__open">{t("facts.status")}</li>
              </ul>
            }
          />
          <Reveal className="portrait mb-11 hidden h-64 w-52 lg:block">
            <img src="/assets/me-focus.webp" alt={SITE.name} className="h-full w-full object-cover" />
          </Reveal>
        </div>
      </section>

      {/* Titles sit above their content (no side label column), so rows use the full width. */}
      <section className="section shell">
        <Reveal as="h2" className="eyebrow mb-5">{t("experienceTitle")}</Reveal>
        <ol className="jobs">
          {JOBS.map((job, i) => {
            const logo = COMPANY_LOGOS[job.org];
            const cases = (job.cases ?? []).map(getCaseStudy).filter(Boolean);
            return (
              <Reveal as="li" key={job.key} delay={i * 60} className={`job ${job.current ? "job--now" : ""}`}>
                {/* Left column: logo, dates and type, then the company and the role. */}
                <div className="job__head">
                  <div className="job__meta">
                    {logo && <CompanyLogo logo={logo} />}
                    <span className={`mono text-xs ${job.current ? "text-[var(--accent)]" : "text-muted"}`}>
                      {t(`jobs.${job.key}.period`)}
                    </span>
                    <span className="eyebrow text-[var(--faint)]">{t(`types.${job.type}`)}</span>
                  </div>
                  <h3 className="job__title">
                    {job.href ? (
                      <a href={job.href} target="_blank" rel="noopener noreferrer" className="link-underline">
                        {job.org}
                      </a>
                    ) : (
                      job.org
                    )}
                    <span className="job__role">{t(`jobs.${job.key}.role`)}</span>
                  </h3>
                </div>
                <div className="flex flex-col gap-5">
                  <ul className="bullet-list text-[0.95rem]">
                    {path.jobs[job.key].highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                  {cases.length > 0 && (
                    <div className="job__cases">
                      <span className="eyebrow">{t("casesLabel")}</span>
                      <ul>
                        {cases.map((c) => (
                          <li key={c.slug}>
                            <Link href={`/projects/${c.slug}`} className="link-arrow">
                              {c.name}
                              <Arrow />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </Reveal>
            );
          })}
        </ol>
      </section>

      <section className="section shell">
        <Reveal as="h2" className="eyebrow mb-5">{t("educationTitle")}</Reveal>
        <ul className="degrees">
          {DEGREES.map((key, i) => (
            <Reveal as="li" key={key} delay={i * 60} className="degree">
              <span className="mono text-xs text-muted">{t(`degrees.${key}.period`)}</span>
              <span className="text-lg font-medium tracking-tight">{t(`degrees.${key}.degree`)}</span>
              <span className="text-sm text-muted">
                {t(`degrees.${key}.school`)}
                {path.degrees[key].status && <span className="text-[var(--accent)]"> · {path.degrees[key].status}</span>}
              </span>
            </Reveal>
          ))}
        </ul>
        <Reveal className="mt-8 flex flex-wrap items-center gap-2">
          <span className="eyebrow mr-2">{t("certificates")}</span>
          <span className="chip">{t("certs.js")}</span>
          <span className="chip">{t("certs.responsive")}</span>
        </Reveal>
      </section>

      <section className="section shell">
        <Reveal as="h2" className="eyebrow mb-5">{t("stackTitle")}</Reveal>
        <Reveal as="p" className="lead mb-10 max-w-2xl">{t("stackIntro")}</Reveal>
        <dl className="stack-list">
          {[...STACK, { key: "quality", items: path.stackQuality }].map((group, i) => (
            <Reveal key={group.key} delay={i * 40} className="stack-list__row">
              <dt className="eyebrow">{t(`stack.${group.key}`)}</dt>
              <dd>
                {group.items.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </dd>
            </Reveal>
          ))}
        </dl>
      </section>
    </>
  );
};

export default PathPage;
