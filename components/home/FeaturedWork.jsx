import { Link } from "@i18n/routing";
import { CASE_STUDIES } from "@lib/projects";
import { getLocale, getTranslations } from "next-intl/server";
import WorkCard from "../WorkCard";
import Arrow from "../ui/Arrow";
import Reveal from "../ui/Reveal";
import SectionHead from "../ui/SectionHead";
import { richTags } from "../ui/rich";

const FeaturedWork = async () => {
  const t = await getTranslations("Work");
  const tc = await getTranslations("Contexts");
  const locale = await getLocale();
  const [first, ...rest] = CASE_STUDIES.filter((study) => study.featured);

  return (
    <section className="section shell" id="work">
      <SectionHead
        eyebrow={t("eyebrow")}
        title={t.rich("title", richTags)}
        intro={t("intro")}
      />

      <div className="grid gap-x-8 gap-y-14 md:grid-cols-2">
        <Reveal className="md:col-span-2">
          <WorkCard study={first} locale={locale} t={t} contextLabel={tc(first.context)} wide index={0} />
        </Reveal>
        {rest.map((study, i) => (
          <Reveal key={study.slug} delay={(i % 2) * 80}>
            <WorkCard study={study} locale={locale} t={t} contextLabel={tc(study.context)} index={i + 1} />
          </Reveal>
        ))}
      </div>

      <div className="mt-14 flex justify-center">
        <Link href="/projects" className="btn btn-ghost">
          {t("allWork")}
          <Arrow />
        </Link>
      </div>
    </section>
  );
};

export default FeaturedWork;
