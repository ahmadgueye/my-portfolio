import Arrow from "@components/ui/Arrow";
import Reveal from "@components/ui/Reveal";
import SectionHead from "@components/ui/SectionHead";
import { richTags } from "@components/ui/rich";
import { Link } from "@i18n/routing";
import { formatPostDate, getAllPosts } from "@lib/blog";
import { getTranslations, setRequestLocale } from "next-intl/server";

export async function generateMetadata({ params }) {
  const t = await getTranslations({ locale: params.locale, namespace: "Blog" });
  return { title: t("eyebrow"), description: t("description") };
}

// Latest note in large, the others as rows (same row language as the archive).
const Blog = async ({ params }) => {
  const { locale } = params;
  setRequestLocale(locale);
  const t = await getTranslations("Blog");
  const [latest, ...older] = getAllPosts({ locale });

  return (
    <>
      <section className="shell pb-6 pt-12 md:pt-20">
        <SectionHead as="h1" eyebrow={t("eyebrow")} title={t.rich("title", richTags)} intro={t("description")} />
      </section>

      <section className="shell pb-24">
        {!latest ? (
          <p className="text-sm text-muted">{t("empty")}</p>
        ) : (
          <>
            <Reveal>
              <Link href={`/blog/${latest.slug}`} className="post-feature group">
                {latest.cover && (
                  <span className="post-feature__media">
                    <img src={latest.cover} alt="" />
                  </span>
                )}
                <span className="flex flex-col gap-4">
                  <span className="eyebrow eyebrow-accent">{t("latest")}</span>
                  <span className="eyebrow">
                    {formatPostDate(latest.date, locale)} · {latest.readingTime}
                  </span>
                  <span className="post-feature__title">{latest.title}</span>
                  {latest.description && <span className="lead">{latest.description}</span>}
                  <span className="link-arrow mt-2">
                    {t("more")}
                    <Arrow />
                  </span>
                </span>
              </Link>
            </Reveal>

            {older.length > 0 && (
              <ul className="post-rows">
                {older.map((post, i) => (
                  <Reveal as="li" key={post.slug} delay={i * 50}>
                    <Link href={`/blog/${post.slug}`} className="post-row group">
                      <span className="mono text-xs text-muted">{formatPostDate(post.date, locale)}</span>
                      <span className="flex flex-col gap-1">
                        <span className="post-row__title">{post.title}</span>
                        {post.description && <span className="text-sm text-muted">{post.description}</span>}
                      </span>
                      <span className="post-row__end">
                        <span className="text-sm text-muted">{post.readingTime}</span>
                        <Arrow />
                      </span>
                    </Link>
                  </Reveal>
                ))}
              </ul>
            )}
          </>
        )}
      </section>
    </>
  );
};

export default Blog;
