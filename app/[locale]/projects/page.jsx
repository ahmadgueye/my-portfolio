import WorkCard from "@components/WorkCard";
import Arrow from "@components/ui/Arrow";
import Reveal from "@components/ui/Reveal";
import SectionHead from "@components/ui/SectionHead";
import { richTags } from "@components/ui/rich";
import { Link } from "@i18n/routing";
import { ARCHIVE, CASE_STUDIES } from "@lib/projects";
import { getTranslations, setRequestLocale } from "next-intl/server";

export async function generateMetadata({ params }) {
  const t = await getTranslations({ locale: params.locale, namespace: "Nav" });
  return { title: t("work") };
}

// Case studies only; the rest of the work lives on /archive.
const ProjectsPage = async ({ params }) => {
  const { locale } = params;
  setRequestLocale(locale);
  const t = await getTranslations("WorkPage");
  const tw = await getTranslations("Work");
  const tc = await getTranslations("Contexts");

  return (
    <>
      <section className="shell pb-6 pt-12 md:pt-20">
        <SectionHead
          as="h1"
          eyebrow={t("eyebrow")}
          title={t.rich("title", richTags)}
          intro={tw("intro")}
          action={<p className="mono text-xs text-muted">{t("count", { count: CASE_STUDIES.length })}</p>}
        />
      </section>

      <section className="shell pb-20">
        <div className="grid gap-x-10 gap-y-16 md:grid-cols-2">
          {CASE_STUDIES.map((study, i) => (
            <Reveal key={study.slug} delay={(i % 2) * 80}>
              <WorkCard study={study} locale={locale} t={tw} contextLabel={tc(study.context)} index={i} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Way to the archive, styled like the "next project" link of the case study pages. */}
      <nav className="border-t border-border" aria-label={t("archiveEyebrow")}>
        <Link href="/archive" className="shell group flex items-end justify-between gap-6 py-14 md:py-20">
          <span className="flex flex-col gap-3">
            <span className="eyebrow">{t("archiveEyebrow")}</span>
            <span className="display max-w-4xl text-[clamp(1.75rem,1.1rem+2.4vw,3.25rem)] transition-colors group-hover:text-[var(--accent)]">
              {t("archiveTitle", { count: Math.floor(ARCHIVE.length / 10) * 10 })}
            </span>
            <span className="text-sm text-muted">{t("archiveText")}</span>
          </span>
          <span className="icon-btn h-12 w-12 shrink-0 transition-transform group-hover:translate-x-1">
            <Arrow className="h-4 w-4" />
          </span>
        </Link>
      </nav>
    </>
  );
};

export default ProjectsPage;
