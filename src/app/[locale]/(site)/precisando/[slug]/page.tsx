import { getTranslations, setRequestLocale } from "next-intl/server";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { notFound, permanentRedirect, redirect } from "next/navigation";
import { ArticleMarkdown } from "@/components/ArticleMarkdown";
import { ArticleJsonLd } from "@/components/precisando/ArticleJsonLd";
import { ARTICLES, articleBySlug } from "@/data/articles";
import { PRECISANDO_SLUG_ALIASES } from "@/data/slug-aliases";
import { loadArticleMarkdown } from "@/lib/load-article-markdown";
import { PRECISANDO_ARTICLES_UNDER_CONSTRUCTION } from "@/lib/precisando-access";
import { articleDateTime, articleDisplayDate } from "@/lib/article-date";
import { pageSeo } from "@/lib/seo";
import { absoluteLocaleUrl, localePath, FOOTER_MEDIA, SITE } from "@/lib/site";
import { ArticleTemplate } from "@/components/templates/PageTemplates";

type Props = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { locale, slug: raw } = await params;
  const slug = decodeURIComponent(raw);
  if (PRECISANDO_ARTICLES_UNDER_CONSTRUCTION) {
    return { title: "Precisando", robots: { index: false, follow: false } };
  }
  const post = articleBySlug(slug);
  if (!post) return { title: "No encontrado" };
  const path = `/precisando/${post.slug}`;
  const ogImage = post.socialImage
    ? [
        {
          url: new URL(post.socialImage, SITE.url).toString(),
          width: post.socialImageWidth ?? 1200,
          height: post.socialImageHeight ?? 630,
          alt: post.socialImageAlt ?? post.coverAlt ?? post.title,
        },
        ...(post.slug === "pisa-2025-chile-comprension-democracia"
          ? [
              {
                url: new URL("/covers/pisa-2025-og.jpg", SITE.url).toString(),
                width: 1200,
                height: 630,
                alt: post.socialImageAlt ?? post.title,
              },
            ]
          : []),
      ]
    : undefined;

  return pageSeo({
    locale,
    pathname: path,
    title: post.seoTitle ?? post.title,
    description: post.seoDescription ?? post.excerpt,
    ogTitle: post.ogTitle,
    ogDescription: post.ogDescription,
    twitterTitle: post.twitterTitle,
    twitterDescription: post.twitterDescription,
    type: "article",
    publishedTime: post.pubDate,
    images: ogImage,
    robots: { index: true, follow: true },
  });
}

export default async function PrecisandoArticulo({ params }: Props) {
  setRequestLocale((await params).locale);
  const { locale, slug: raw } = await params;
  if (PRECISANDO_ARTICLES_UNDER_CONSTRUCTION) {
    redirect(`${localePath(locale, "/")}#precisando`);
  }
  const slug = decodeURIComponent(raw);

  const canonicalFromAlias = PRECISANDO_SLUG_ALIASES[slug];
  if (canonicalFromAlias && canonicalFromAlias !== slug) {
    permanentRedirect(localePath(locale, `/precisando/${encodeURI(canonicalFromAlias)}`));
  }

  const post = articleBySlug(slug);
  if (!post) notFound();

  if (post.slug !== slug) {
    permanentRedirect(localePath(locale, `/precisando/${encodeURI(post.slug)}`));
  }

  const tPrecisando = await getTranslations("homePrecisando");
  const md = loadArticleMarkdown(post.slug);
  const canonical = absoluteLocaleUrl(locale, `/precisando/${post.slug}`);
  const schemaImage = post.socialImage ?? "/opengraph-image";

  return (
    <ArticleTemplate
      title={post.title}
      kicker={`Precisando · ${post.category}`}
      date={articleDisplayDate(post.pubDate, locale)}
      dateTime={articleDateTime(post.pubDate)}
    >
      <ArticleJsonLd
        headline={post.ogTitle ?? post.title}
        description={post.seoDescription ?? post.excerpt}
        url={canonical}
        image={new URL(schemaImage, SITE.url).toString()}
        datePublished={post.pubDate}
        dateModified={post.pubDate}
        publisherLogo={new URL(FOOTER_MEDIA.logoWordmark, SITE.url).toString()}
      />
      {post.coverImage ? (
        <figure className="not-prose mx-auto w-full max-w-4xl">
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm border border-[var(--border)] bg-[var(--surface)]">
            <Image
              src={post.coverImage}
              alt={post.coverAlt ?? ""}
              fill
              priority
              className="object-contain object-center"
              sizes="(max-width: 1024px) 100vw, 56rem"
            />
          </div>
        </figure>
      ) : null}
      {md ? (
        <ArticleMarkdown source={md} />
      ) : (
        <p className="prose-precisar mt-10 max-w-2xl text-[var(--muted)]">{post.excerpt}</p>
      )}
      {post.downloadUrl ? (
        <div
          className="not-prose mt-14 max-w-4xl rounded-sm border border-[var(--border)] bg-[var(--surface)] px-5 py-4 md:px-6 md:py-5"
          aria-label="Descarga asociada al artículo"
        >
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--muted)]">
            Documento
          </p>
          <a
            href={post.downloadUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex items-center gap-2 font-[family-name:var(--font-display)] text-base font-medium text-[var(--brand-flame-text)] underline decoration-1 underline-offset-4 transition-opacity hover:opacity-85"
          >
            {post.downloadLabel ?? "Descargar archivo"}
            <span aria-hidden className="text-lg">
              ↓
            </span>
          </a>
        </div>
      ) : null}
      <div className="mt-14 max-w-3xl" aria-label="Cierre editorial">
          <p className="text-[1.05rem] leading-relaxed text-[var(--muted)]">Un abrazo.</p>
        <p className="mt-1 font-[family-name:var(--font-display)] text-lg font-medium text-[var(--fg)]">
          Equipo Precisar
        </p>
        <Link
          href="/precisando/explora"
          className="mt-8 inline-flex items-center font-[family-name:var(--font-display)] text-lg font-medium text-[var(--brand-flame-text)] underline decoration-1 underline-offset-4 transition-opacity hover:opacity-85"
        >
          {tPrecisando("seeAll")}
        </Link>
      </div>
    </ArticleTemplate>
  );
}
