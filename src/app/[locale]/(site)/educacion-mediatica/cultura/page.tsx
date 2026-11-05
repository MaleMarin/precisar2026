import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { pageSeo } from "@/lib/seo";
import { MediaticaEjeHero } from "@/components/educacion-mediatica/MediaticaEjeHero";
import { CulturaMediaticaTabs } from "./CulturaMediaticaTabs";
import styles from "./CulturaInterior.module.css";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "educacionMediaticaSeccion.cultura" });
  return pageSeo({
    locale,
    pathname: "/educacion-mediatica/cultura",
    title: t("metaTitle"),
    description: t("metaDescription"),
  });
}

export default async function CulturaEducacionMediaticaPage({ params }: { params: Promise<{ locale: string }> }){
  setRequestLocale((await params).locale);
  const tBase = await getTranslations("educacionMediaticaSeccion");
  const t = await getTranslations("educacionMediaticaSeccion.cultura");
  const paras = t.raw("paras") as string[];

  return (
    <article className="prec-page">
      <MediaticaEjeHero
        current="cultura"
        tone="void"
        title={t("heroTitle")}
        intro={t("heroIntro")}
      />

      <section className={styles.bodySection} aria-label={tBase("ariaContent")}>
        <div className={styles.bodyInner}>
          {paras.map((p, i) => (
            <p key={i} className={styles.bodyText}>
              {p}
            </p>
          ))}
        </div>
      </section>

      <CulturaMediaticaTabs />
    </article>
  );
}
