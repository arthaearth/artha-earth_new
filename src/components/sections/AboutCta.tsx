import { localePath, type Lang } from "@/i18n";
import { Divider } from "../ui/Divider";

const TEXT = {
  uk: { label: "Запис на консультацію", cta: "Записатися на консультацію" },
  ru: { label: "Запись на консультацию", cta: "Записаться на консультацию" },
};

/** Заклик наприкінці «Про мене»: без заголовка, одне акуратне посилання на повну форму заявки на головній (#booking). */
export function AboutCta({ lang }: { lang: Lang }) {
  const t = TEXT[lang];
  return (
    <section id="about-cta" aria-label={t.label} className="relative bg-canvas px-gutter-sm py-8 text-center md:px-gutter-md xl:px-gutter">
      <Divider className="absolute inset-x-0 top-0" />
      <a
        data-reveal="slide"
        href={localePath(lang, "/", "#booking")}
        className="inline-flex min-h-touch items-center gap-2 text-body font-medium text-accent-soft transition hover:brightness-125 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-soft"
      >
        <span className="underline underline-offset-8">{t.cta}</span>
        <span aria-hidden="true">→</span>
      </a>
    </section>
  );
}
