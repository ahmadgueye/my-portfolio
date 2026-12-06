import ArchiveList from "@components/ArchiveList";
import Reveal from "@components/ui/Reveal";
import SectionHead from "@components/ui/SectionHead";
import { richTags } from "@components/ui/rich";
import { ARCHIVE } from "@lib/projects";
import { getTranslations, setRequestLocale } from "next-intl/server";

export async function generateMetadata({ params }) {
  const t = await getTranslations({ locale: params.locale, namespace: "Nav" });
  return { title: t("archive") };
}

// Everything else besides the case studies: filters + compact lists per group.
const ArchivePage = async ({ params }) => {
  setRequestLocale(params.locale);
  const t = await getTranslations("Archive");

  return (
    <>
      <section className="shell pb-6 pt-12 md:pt-20">
        <SectionHead
          as="h1"
          eyebrow={t("eyebrow")}
          title={t.rich("title", richTags)}
          intro={t("intro")}
          action={<p className="mono text-xs text-muted">{t("count", { count: ARCHIVE.length })}</p>}
        />
      </section>

      <section className="shell pb-24">
        <ArchiveList />

        <Reveal className="callout mt-16 max-w-3xl">
          <p className="text-sm font-medium">{t("confidentialTitle")}</p>
          <p className="mt-1 text-sm leading-relaxed text-muted">{t("confidentialText")}</p>
        </Reveal>
      </section>
    </>
  );
};

export default ArchivePage;
