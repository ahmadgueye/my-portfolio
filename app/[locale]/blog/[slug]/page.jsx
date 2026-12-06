import MarkdownContent from "@components/MarkdownContent";
import PostToc from "@components/blog/PostToc";
import ReadingProgress from "@components/blog/ReadingProgress";
import Arrow from "@components/ui/Arrow";
import Title from "@components/ui/Title";
import { Link, routing } from "@i18n/routing";
import { formatPostDate, getAllPosts, getHeadings, getPostBySlug, getPostSlugs } from "@lib/blog";
import { SITE } from "@lib/site";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    getPostSlugs(locale).map((slug) => ({ locale, slug }))
  );
}

export async function generateMetadata({ params }) {
  const { locale, slug } = params;
  const post = getPostBySlug(slug, locale);
  if (!post || post.draft) return {};
  return {
    title: post.title,
    description: post.description,
    openGraph: post.cover ? { images: [post.cover] } : undefined,
  };
}

const BlogPostPage = async ({ params }) => {
  const { locale, slug } = params;
  setRequestLocale(locale);
  const t = await getTranslations("Blog");
  const th = await getTranslations("Hero");
  const tn = await getTranslations("Nav");
  const post = getPostBySlug(slug, locale);

  if (!post || post.draft) notFound();

  const headings = getHeadings(post.content);
  // Next note: the next older one, wrapping to the newest; none when this is the only note.
  const posts = getAllPosts({ locale });
  const index = posts.findIndex((p) => p.slug === slug);
  const next = posts.length > 1 ? posts[(index + 1) % posts.length] : null;

  return (
    <article className="pb-8">
      <ReadingProgress targetId="post-body" />

      <div className="shell pt-10 md:pt-16">
        <Link href="/blog" className="link-arrow rise mb-10 text-muted hover:text-foreground">
          <Arrow direction="left" />
          {t("back")}
        </Link>

        <header className="rise rise-1 mb-10 flex max-w-4xl flex-col gap-5">
          <span className="eyebrow">
            {formatPostDate(post.date, locale)} · {post.readingTime}
          </span>
          <Title as="h1" className="display text-[clamp(2.1rem,1.3rem+3vw,3.75rem)]">{post.title}</Title>
          {post.description && <p className="lead max-w-2xl text-lg">{post.description}</p>}
        </header>

        {post.cover && (
          <div className="rise rise-2 mb-14 overflow-hidden rounded-[1.25rem] border border-border bg-[var(--surface-2)]">
            <img src={post.cover} alt="" className="aspect-[21/9] w-full object-cover" />
          </div>
        )}

        <div className="post-layout">
          {headings.length > 1 && (
            <aside className="post-layout__toc">
              <PostToc headings={headings} label={t("toc")} />
            </aside>
          )}

          <div id="post-body" className="post-layout__body">
            <MarkdownContent content={post.content} />

            {/* Who wrote this, and a way to reach out. */}
            <div className="post-author">
              <img src="/assets/me-laptop.webp" alt="" className="post-author__photo" />
              <div className="flex flex-col gap-1">
                <p className="font-medium tracking-tight">{SITE.name}</p>
                <p className="text-sm text-muted">
                  {th("role")} {th("at")} {SITE.company.name}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-muted">{t("authorText")}</p>
              </div>
              <a href="#contact" className="btn btn-ghost btn-sm self-start">
                {tn("cta")}
              </a>
            </div>
          </div>
        </div>
      </div>

      {next && (
        <nav className="mt-16 border-t border-border" aria-label={t("next")}>
          <Link href={`/blog/${next.slug}`} className="shell group flex items-end justify-between gap-6 py-14 md:py-20">
            <span className="flex flex-col gap-3">
              <span className="eyebrow">{t("next")}</span>
              <span className="display max-w-4xl text-[clamp(1.75rem,1.1rem+2.4vw,3.25rem)] transition-colors group-hover:text-[var(--accent)]">
                {next.title}
              </span>
            </span>
            <span className="icon-btn h-12 w-12 shrink-0 transition-transform group-hover:translate-x-1">
              <Arrow className="h-4 w-4" />
            </span>
          </Link>
        </nav>
      )}
    </article>
  );
};

export default BlogPostPage;
