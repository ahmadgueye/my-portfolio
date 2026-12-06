import { Link } from "@i18n/routing";
import { formatPostDate, getAllPosts } from "@lib/blog";
import { COMPANY_LOGOS, logoSize } from "@lib/logos";
import { getLocale, getTranslations } from "next-intl/server";
import Arrow from "../ui/Arrow";
import Reveal from "../ui/Reveal";
import SectionHead from "../ui/SectionHead";
import { richTags } from "../ui/rich";

// Two stacked blocks: my path (experience, then education, kept apart because they overlap\n// in time), then the latest note.
// Only the latest note on the home page while the blog is small.
// Fixed-height slot so wordmarks and square marks keep the names aligned.
const CompanyLogo = ({ logo }) => (
  <span className="steps__logo" aria-hidden="true">
    <span
      className="logo-mark"
      style={{ ...logoSize(logo.ratio, 34, 30), WebkitMaskImage: `url(${logo.src})`, maskImage: `url(${logo.src})` }}
    />
  </span>
);

const PathAndNotes = async () => {
  const tp = await getTranslations("PathTeaser");
  const tn = await getTranslations("Notes");
  const locale = await getLocale();
  const work = tp.raw("work");
  const education = tp.raw("education");
  const [post] = getAllPosts({ locale });

  return (
    <section className="section shell">
      <SectionHead eyebrow={tp("eyebrow")} title={tp.rich("title", richTags)} intro={tp("text")} />

      <Reveal as="p" className="eyebrow mb-5">{tp("workTitle")}</Reveal>
      <ol className="steps">
        {work.map((step, i) => (
          <Reveal as="li" key={step.place} delay={i * 70} className={`steps__item ${step.current ? "steps__item--now" : ""}`}>
            {COMPANY_LOGOS[step.place] && <CompanyLogo logo={COMPANY_LOGOS[step.place]} />}
            <span className={`mono text-xs ${step.current ? "text-[var(--accent)]" : "text-muted"}`}>{step.period}</span>
            <h3 className="steps__name">{step.place}</h3>
            <p className="text-sm leading-relaxed text-muted">{step.role}</p>
          </Reveal>
        ))}
      </ol>

      <Reveal as="p" className="eyebrow mb-5 mt-14">{tp("educationTitle")}</Reveal>
      <ol className="studies">
        {education.map((item, i) => (
          <Reveal as="li" key={item.place} delay={i * 70} className="studies__item">
            <span className="mono text-xs text-muted">{item.period}</span>
            <h3 className="font-medium tracking-tight">{item.place}</h3>
            <p className="text-sm leading-relaxed text-muted">{item.role}</p>
          </Reveal>
        ))}
      </ol>

      <Reveal className="mt-12">
        <Link href="/parcours" className="btn btn-ghost">
          {tp("cta")}
          <Arrow />
        </Link>
      </Reveal>

      {post && (
        <Reveal className="note">
          <div className="note__head">
            <p className="eyebrow">{tn("latest")}</p>
            <Link href="/blog" className="link-arrow text-muted hover:text-foreground">
              {tn("cta")}
              <Arrow />
            </Link>
          </div>
          <Link href={`/blog/${post.slug}`} className="note__link group">
            <span className="eyebrow">
              {formatPostDate(post.date, locale)} · {post.readingTime}
            </span>
            <span className="note__title">{post.title}</span>
            {post.description && <span className="note__desc">{post.description}</span>}
            <span className="note__more">
              <Arrow />
            </span>
          </Link>
        </Reveal>
      )}
    </section>
  );
};

export default PathAndNotes;
