import SectionHead from "@components/ui/SectionHead";
import { richTags } from "@components/ui/rich";
import { getTranslations, setRequestLocale } from "next-intl/server";

export async function generateMetadata({ params }) {
  const t = await getTranslations({ locale: params.locale, namespace: "Explorations" });
  return { title: t("eyebrow"), robots: { index: false } };
}

// Not linked in the navigation yet: add it to Header NAV once there is content.
const ExplorationsPage = async ({ params }) => {
  setRequestLocale(params.locale);
  const t = await getTranslations("Explorations");

  return (
    <section className="shell pb-24 pt-12 md:pt-20">
      <SectionHead as="h1" eyebrow={t("eyebrow")} title={t.rich("title", richTags)} intro={t("intro")} />
    </section>
  );
};

export default ExplorationsPage;
