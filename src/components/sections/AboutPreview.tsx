import Image from "next/image";
import { localePath, type Lang } from "@/i18n";
import { SectionEdge } from "../decor/SectionEdge";
import { Divider } from "../ui/Divider";
import { Text } from "../ui/Text";
import { ABOUT_BY_LANG } from "./aboutText";

/** «Про мене» на головній: два речення, фото й посилання на сторінку /about. Повна історія живе тільки там. */
export function AboutPreview({ lang }: { lang: Lang }) {
  const { PERSON, SHORT, UI } = ABOUT_BY_LANG[lang];
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="relative isolate flex min-h-view scroll-mt-header-compact flex-col justify-center overflow-hidden bg-paper px-gutter-sm pb-18 md:px-gutter-md md:pb-26 xl:px-gutter"
    >
      <div aria-hidden="true" className="absolute inset-0 -z-20">
        <Image src="/images/hero-forest.jpg" alt="" fill sizes="100vw" className="object-cover object-left-bottom opacity-15 mix-blend-multiply sepia saturate-300 brightness-150 lg:opacity-30" />
        <div className="absolute inset-0 bg-linear-to-l from-paper via-paper/75 via-45% to-paper/0" />
        <div className="absolute inset-0 bg-linear-to-b from-paper via-paper/80 via-20% to-paper/0 to-60%" />
      </div>
      <SectionEdge to="canvas" />
      <div className="grid items-center gap-8 pt-8 md:grid-cols-2 md:gap-10 md:pt-section-sm lg:gap-16 lg:pt-16 xl:gap-24">
        <div className="min-w-0 md:order-2">
          <Text variant="eyebrow" onPaper>{PERSON.eyebrow}</Text>
          <Text variant="heading" as="h2" onPaper id="about-title" className="mt-4 font-medium">{PERSON.name}</Text>
          <p className="mt-2 text-body-sm font-medium text-ink-on-paper text-etched">{PERSON.role}</p>
          <Divider onPaper className="mt-6 max-w-56" />
          <div className="mt-6 grid gap-3">
            {SHORT.map((t, i) => (
              <Text key={t} variant={i === 0 ? "lead" : "body"} onPaper className="font-medium text-ink-on-paper">{t}</Text>
            ))}
          </div>
          <a
            href={localePath(lang, "/about")}
            className="mt-6 inline-flex min-h-touch items-center gap-2 text-body-sm font-semibold text-accent-deep hover:brightness-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-deep"
          >
            <span className="underline underline-offset-4">{UI.shortLink}</span>
            <span aria-hidden="true">→</span>
          </a>
        </div>
        <figure className="md:order-1">
          <div className="relative aspect-3/4 w-full max-w-md overflow-hidden border-6 border-paper shadow-photo ring-1 ring-line/40">
            <Image src="/images/about-photo.jpg" alt={UI.photoAlt} fill sizes="(min-width: 1024px) 32vw, 100vw" className="object-cover" />
          </div>
        </figure>
      </div>
    </section>
  );
}
