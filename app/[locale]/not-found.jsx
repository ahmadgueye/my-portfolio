import SectionHead from "@components/ui/SectionHead";
import Arrow from "@components/ui/Arrow";
import { richTags } from "@components/ui/rich";
import { Link } from "@i18n/routing";
import { getTranslations } from "next-intl/server";

const NotFound = async () => {
  const t = await getTranslations("NotFound");
  const nav = await getTranslations("Nav");

  return (
    <section className="shell flex min-h-[70svh] items-center pb-24 pt-12 md:pt-20">
      <SectionHead
        as="h1"
        eyebrow={t("eyebrow")}
        title={t.rich("title", richTags)}
        intro={t("intro")}
        action={
          <div className="flex flex-wrap items-center gap-3">
            <Link href="/" className="btn btn-solid">
              {t("home")}
              <Arrow />
            </Link>
            <Link href="/projects" className="btn btn-ghost">
              {nav("work")}
            </Link>
            <Link href="/archive" className="btn btn-ghost">
              {nav("archive")}
            </Link>
          </div>
        }
      />
    </section>
  );
};

export default NotFound;
