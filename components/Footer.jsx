import { SITE } from "@lib/site";
import { getTranslations } from "next-intl/server";
import Arrow from "./ui/Arrow";
import CopyEmail from "./CopyEmail";
import MailDemo from "./MailDemo";
import Reveal from "./ui/Reveal";
import { richTags } from "./ui/rich";
import { splitTitle } from "./ui/split";

const Footer = async () => {
  const t = await getTranslations("Contact");

  const title = splitTitle(t.rich("title", richTags));
  const demo = t.raw("demo");

  return (
    <footer id="contact" className="border-t border-border">
      <div className="shell grid items-center gap-14 py-20 md:py-28 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-16">
        <Reveal style={{ "--words": title.count }} className="flex flex-col gap-8">
          <p className="eyebrow eyebrow-accent">{t("eyebrow")}</p>
          <h2 className="display max-w-4xl text-[clamp(2.25rem,1.2rem+4vw,4.5rem)]">
            {title.nodes}
          </h2>
          <p className="lead split-follow max-w-xl">{t("text")}</p>
          <div className="split-follow flex flex-wrap items-center gap-3">
            <a href={`mailto:${SITE.email}`} className="btn btn-solid">
              {t("emailMe")}
              <Arrow />
            </a>
            <CopyEmail email={SITE.email} label={t("copy")} copiedLabel={t("copied")} />
          </div>
        </Reveal>

        <Reveal delay={150}>
          <MailDemo email={SITE.email} labels={demo} messages={demo.messages} />
        </Reveal>
      </div>

      <div className="shell flex flex-col gap-4 border-t border-border py-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {SITE.name}. {t("rights")}
        </p>
        <div className="flex items-center gap-5">
          {SITE.socials.map((social) => (
            <a
              key={social.name}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline hover:text-foreground"
            >
              {social.name}
            </a>
          ))}
          <a href="#main" className="link-arrow text-xs text-muted hover:text-foreground">
            {t("backTop")}
            <Arrow direction="up" />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
