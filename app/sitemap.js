import { routing } from "@i18n/routing";
import { getAllPosts } from "@lib/blog";
import { CASE_STUDIES } from "@lib/projects";
import { SITE } from "@lib/site";

// One entry per page and locale, each listing its other-language version.
const STATIC_PATHS = ["", "/projects", "/archive", "/parcours", "/blog"];

export default function sitemap() {
  const entry = (path, lastModified) =>
    routing.locales.map((locale) => ({
      url: `${SITE.url}/${locale}${path}`,
      ...(lastModified && { lastModified }),
      alternates: {
        languages: Object.fromEntries(routing.locales.map((l) => [l, `${SITE.url}/${l}${path}`])),
      },
    }));

  return [
    ...STATIC_PATHS.flatMap((path) => entry(path)),
    ...CASE_STUDIES.flatMap((study) => entry(`/projects/${study.slug}`)),
    // Published notes only (drafts are filtered out by getAllPosts).
    ...getAllPosts({ locale: routing.defaultLocale }).flatMap((post) =>
      entry(`/blog/${post.slug}`, new Date(post.date))
    ),
  ];
}
