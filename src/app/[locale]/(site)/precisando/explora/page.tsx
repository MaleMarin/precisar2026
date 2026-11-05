import { setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import Link from "next/link";
import { articlesSortedByDate } from "@/data/articles";
import { articleYearLabel } from "@/lib/article-date";
import { pageSeo } from "@/lib/seo";
import styles from "./ExploraPage.module.css";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return pageSeo({
    locale,
    pathname: "/precisando/explora",
    title: "Explora · Precisando · Precisar",
    description:
      "Todos los textos de Precisando: análisis, informes y educación mediática. El nuevo recorrido editorial de Precisar.",
  });
}

export default async function PrecisandoExploraPage({ params }: { params: Promise<{ locale: string }> }){
  setRequestLocale((await params).locale);
  const posts = articlesSortedByDate();

  return (
    <article className={styles.root}>
      <div className="prec-container">
        <header className={styles.intro}>
          <p className={styles.kicker}>Precisando · Índice</p>
          <h1 className={styles.title}>Explora</h1>
        </header>

        <ul className={styles.grid}>
          {posts.map((a) => (
            <li key={a.slug}>
              <Link
                href={`/precisando/${encodeURI(a.slug)}`}
                className={styles.card}
                target="_blank"
                rel="noopener noreferrer"
              >
                <div className={styles.cardMeta}>
                  <span className={styles.cardCat}>{a.category}</span>
                  <time className={styles.cardDate} dateTime={articleYearLabel(a.pubDate)}>
                    {articleYearLabel(a.pubDate)}
                  </time>
                </div>
                <h2 className={styles.cardTitle}>{a.title}</h2>
                <p className={styles.cardExcerpt}>{a.excerpt}</p>
                <span className={styles.cardCta}>Leer artículo →</span>
              </Link>
            </li>
          ))}
        </ul>

        <p className={styles.footerNote}>
          También puedes filtrar por categoría o ver la paginación desde la{" "}
          <Link href="/precisando/pagina/2">vista por páginas</Link> (p. ej. página 2 en adelante) o{" "}
          <Link href="/precisando/categoria/informes">una categoría</Link>.
        </p>
      </div>
    </article>
  );
}
