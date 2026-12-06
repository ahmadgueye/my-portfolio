"use client";

import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@i18n/routing";
import { useTransition } from "react";

const LanguageSwitcher = () => {
  const t = useTranslations("Language");
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();

  const switchLocale = (nextLocale) => {
    if (nextLocale === locale) return;
    startTransition(() => {
      router.replace(pathname, { locale: nextLocale });
    });
  };

  // Plain "FR / EN" text: the current language in full colour, the other one muted.
  return (
    <div className="lang" role="group" aria-label={t("label")}>
      {["fr", "en"].map((code, i) => (
        <span key={code} className="contents">
          {i > 0 && (
            <span className="lang__sep" aria-hidden="true">
              /
            </span>
          )}
          <button
            type="button"
            disabled={isPending}
            onClick={() => switchLocale(code)}
            aria-pressed={locale === code}
            className="lang__btn"
          >
            {t(code)}
          </button>
        </span>
      ))}
    </div>
  );
};

export default LanguageSwitcher;
