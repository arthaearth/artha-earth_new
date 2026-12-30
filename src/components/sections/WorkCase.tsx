import Image from "next/image";
import { DocumentRenderer, type DocumentRendererProps } from "@keystatic/core/renderer";
import { localePath, type Lang } from "@/i18n";
import { CATEGORY_LABEL, type WorkItem } from "@/lib/work";
import { Divider } from "../ui/Divider";
import { Text } from "../ui/Text";
import { IntroSequence } from "../motion/IntroSequence";

const TEXT = {
  uk: { back: "Усі кейси", draft: "Чернетка", preview: "Режим превʼю: цей кейс бачите лише ви.", exit: "Вийти з превʼю", cta: "Записатися на консультацію" },
  ru: { back: "Все кейсы", draft: "Черновик", preview: "Режим превью: этот кейс видите только вы.", exit: "Выйти из превью", cta: "Записаться на консультацию" },
};

/** Вигляд тексту кейсу: заголовки, абзаци, списки, цитати й картинки зі стилями сайту. */
const renderers: DocumentRendererProps["renderers"] = {
  block: {
    heading: ({ level, children }) => {
      const Tag = (level === 2 ? "h2" : "h3") as "h2" | "h3";
      return <Tag className="mt-10 max-w-sub font-display text-title font-medium italic text-accent first:mt-0">{children}</Tag>;
    },
    paragraph: ({ children, textAlign }) => <p style={{ textAlign }} className="mt-5 max-w-sub text-body-sm text-ink-soft text-lift md:text-body">{children}</p>,
    blockquote: ({ children }) => <blockquote className="mt-8 max-w-sub border-l border-line pl-6 font-display text-quote italic text-accent">{children}</blockquote>,
    list: ({ type, children }) => {
      const Tag = type === "ordered" ? "ol" : "ul";
      return <Tag className={["mt-5 grid max-w-sub gap-2 pl-6 text-body-sm text-ink-soft md:text-body", type === "ordered" ? "list-decimal" : "list-disc"].join(" ")}>{children.map((c, i) => <li key={i}>{c}</li>)}</Tag>;
    },
    image: ({ src, alt }) => (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={src} alt={alt} loading="lazy" className="mt-8 h-auto w-full rounded-card shadow-card-emboss" />
    ),
    divider: () => <Divider className="mt-10 max-w-56" />,
  },
  inline: {
    link: ({ href, children }) => <a href={href} className="text-accent-soft underline underline-offset-4 hover:brightness-125 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-soft">{children}</a>,
  },
};

type Props = {
  lang: Lang;
  item: WorkItem;
  content: DocumentRendererProps["document"];
  /** Режим превʼю: смуга зверху й кнопка виходу. */
  preview?: boolean;
};

/** Сторінка кейсу: обкладинка, заголовок, текст з Keystatic і заклик записатися. */
export function WorkCase({ lang, item, content, preview }: Props) {
  const t = TEXT[lang];
  return (
    <main>
      {preview && (
        <div role="status" className="fixed inset-x-0 bottom-0 z-50 flex flex-wrap items-center justify-center gap-4 bg-canvas-deep px-gutter-sm py-3 text-body-sm text-ink-soft md:px-gutter-md">
          <span>{item.draft ? `${t.draft}. ` : ""}{t.preview}</span>
          <form method="post" action="/api/preview/end">
            <button type="submit" className="min-h-touch text-nav font-medium uppercase text-accent-soft underline underline-offset-4 hover:brightness-125 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-soft">{t.exit}</button>
          </form>
        </div>
      )}
      <article aria-labelledby="case-title" className="relative isolate overflow-hidden bg-canvas px-gutter-sm pb-18 pt-header-compact md:px-gutter-md md:pb-26 xl:px-gutter">
        <div aria-hidden="true" className="absolute inset-0 -z-10">
          <Image src="/images/hero-forest.jpg" alt="" fill sizes="100vw" className="object-cover opacity-45" />
          <div className="absolute inset-0 bg-linear-to-b from-canvas via-canvas/70 to-canvas" />
        </div>
        <IntroSequence>
        <div className="pt-8 md:pt-12">
          <a data-intro="text" href={localePath(lang, "/work")} className="inline-flex min-h-touch items-center text-nav font-medium uppercase text-accent-soft hover:underline hover:underline-offset-8 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-soft">← {t.back}</a>
          <Text variant="eyebrow" className="mt-6" data-intro="label">
            {CATEGORY_LABEL[lang][item.category] ?? item.category}
            {item.year ? ` · ${item.year}` : ""}
          </Text>
          <Text variant="display" as="h1" id="case-title" className="mt-3 max-w-hero text-balance" data-intro="title">{item.title}</Text>
          <Divider className="mt-6 max-w-56" data-intro="divider" />
          <Text variant="lead" className="mt-6 max-w-lead" data-intro="text">{item.summary}</Text>
        </div>
        {item.cover && (
          <div className="relative mt-10 aspect-cover w-full overflow-hidden rounded-card shadow-card-emboss" data-intro="media">
            <div data-parallax className="absolute inset-0">
              <Image src={item.cover} alt={item.coverAlt} fill priority sizes="100vw" className="object-cover" />
            </div>
          </div>
        )}
        </IntroSequence>
        <div className="mt-10 md:mt-14" data-reveal="slide">
          <DocumentRenderer document={content} renderers={renderers} componentBlocks={{}} />
        </div>
        <a href={localePath(lang, "/", "#booking")} className="mt-12 inline-flex min-h-touch items-center text-nav font-medium uppercase text-accent-soft underline underline-offset-8 hover:brightness-125 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-soft">{t.cta} →</a>
      </article>
    </main>
  );
}
