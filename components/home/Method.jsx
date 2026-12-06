import { getTranslations } from "next-intl/server";
import Reveal from "../ui/Reveal";
import SectionHead from "../ui/SectionHead";
import { richTags } from "../ui/rich";
import FlowIcon from "./FlowIcon";
import MethodTimeline from "./MethodTimeline";

const STEPS = [
  { key: "hand", slug: "sportspass" },
  { key: "switch", slug: "sama-chef" },
  { key: "native", slug: "taalib", today: true },
];
const PIPELINE = ["idea", "design", "build", "verify", "ship"];

const Method = async () => {
  const t = await getTranslations("Method");
  const tw = await getTranslations("Work");

  const steps = STEPS.map(({ key, slug, today }) => ({
    key,
    slug,
    today: Boolean(today),
    era: t(`steps.${key}.era`),
    project: t(`steps.${key}.project`),
    text: t(`steps.${key}.text`),
  }));

  return (
    <section className="section shell">
      <SectionHead eyebrow={t("eyebrow")} title={t.rich("title", richTags)} intro={t("intro")} />

      <MethodTimeline items={steps} cta={tw("viewCase")} />

      <Reveal className="mt-20 md:mt-28">
        <p className="eyebrow mb-8">{t("pipelineTitle")}</p>
      </Reveal>
      <ol className="flow">
        {PIPELINE.map((key, i) => (
          <Reveal as="li" key={key} delay={i * 70} className="flow__step">
            <span className="flow__icon">
              <FlowIcon name={key} />
            </span>
            <div className="flex flex-col gap-1.5">
              <h4 className="text-lg font-medium tracking-tight">{t(`pipeline.${key}.title`)}</h4>
              <p className="text-sm leading-relaxed text-muted">{t(`pipeline.${key}.text`)}</p>
            </div>
          </Reveal>
        ))}
      </ol>
    </section>
  );
};

export default Method;
