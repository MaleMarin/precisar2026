import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { pageSeo } from "@/lib/seo";
import { Link } from "@/i18n/navigation";
import { FooterContactLink } from "@/components/FooterContactLink";
import shell from "@/components/programs/ProgramShell.module.css";
import styles from "./RevelaPage.module.css";
import HubCylinder from "./HubCylinder";

type Item = { name: string; text: string };
type LinkItem = Item & { href: string };
type Format = { name: string; tagline: string; paras: string[]; status?: string };
type Block = {
  label: string;
  title: string;
  paras: string[];
  list?: string[];
  steps?: Item[];
  formats?: Format[];
  links?: LinkItem[];
  closing?: string;
  note?: string;
  button?: string;
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "programsHub" });
  return pageSeo({
    locale,
    pathname: "/programas/revela",
    title: t("metaTitle"),
    description: t("metaDescription"),
  });
}

function Heading({ id, block }: { id: string; block: Block }) {
  return (
    <>
      <p className={styles.label}>{block.label}</p>
      <h2 id={id} className={styles.title}>
        {block.title}
      </h2>
    </>
  );
}

function Paras({ items }: { items: string[] }) {
  return (
    <div className={styles.body}>
      {items.map((p) => (
        <p key={p}>{p}</p>
      ))}
    </div>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className={styles.list}>
      {items.map((i) => (
        <li key={i}>{i}</li>
      ))}
    </ul>
  );
}

/** Sección de dos columnas: título a la izquierda, texto a la derecha. */
function TwoCol({
  id,
  block,
  tone,
  children,
}: {
  id: string;
  block: Block;
  tone: "cream" | "dark" | "navy";
  children?: React.ReactNode;
}) {
  return (
    <section className={`${styles.section} ${styles[tone]}`} aria-labelledby={id}>
      <div className={`${styles.inner} ${styles.grid}`}>
        <div>
          <Heading id={id} block={block} />
        </div>
        <div>
          <Paras items={block.paras} />
          {block.list ? <Bullets items={block.list} /> : null}
          {block.closing ? <p className={styles.para}>{block.closing}</p> : null}
          {children}
        </div>
      </div>
    </section>
  );
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  setRequestLocale((await params).locale);
  const t = await getTranslations("programsHub");
  const page = t.raw("page") as Record<string, Block> & {
    introTitle: string;
    intro: string[];
    introStrong: string;
    closing: { title: string; desc: string; by: string; motto: string };
  };
  const { s01, s02, s03, s04, s05, s06, s07, s08, s09, s10, s11, s12, s13 } = page;

  return (
    <div className={shell.page} data-program="hub">
      <header className={shell.hero} aria-labelledby="hub-hero-title">
        <div className={shell.heroInner}>
          <p className={shell.heroEyebrow}>{t("heroEyebrow")}</p>
          <h1 id="hub-hero-title" className={shell.heroTitle}>
            {t("heroTitle")}
          </h1>
          <p className={shell.heroSub}>{t("heroSub")}</p>
        </div>
      </header>

      <section className={`${styles.section} ${styles.cream}`} aria-labelledby="revela-intro">
        <div className={`${styles.inner} ${styles.grid}`}>
          <p id="revela-intro" className={styles.introTitle}>
            {page.introTitle}
          </p>
          <div>
            <Paras items={page.intro} />
            <p className={styles.lead}>{page.introStrong}</p>
          </div>
        </div>
      </section>

      <TwoCol id="revela-01" block={s01} tone="dark" />

      <section className={`${styles.section} ${styles.cream}`} aria-labelledby="revela-02">
        <div className={`${styles.inner} ${styles.grid}`}>
          <div>
            <Heading id="revela-02" block={s02} />
          </div>
          <Paras items={s02.paras} />
        </div>
      </section>

      <section aria-label={t("interactiveAria")} style={{ background: "var(--surface-dark)" }}>
        <HubCylinder />
        <p className={styles.note}>{s02.note}</p>
      </section>

      <section className={`${styles.section} ${styles.cream}`} aria-labelledby="revela-03">
        <div className={styles.inner}>
          <div className={styles.grid}>
            <div>
              <Heading id="revela-03" block={s03} />
            </div>
            <Paras items={s03.paras} />
          </div>
          <div className={`${styles.cards} ${styles.cards3}`}>
            {s03.steps!.map((step, i) => (
              <div key={step.name} className={styles.card}>
                <span className={styles.cardNum}>{String(i + 1).padStart(2, "0")}</span>
                <h3 className={styles.cardTitle}>{step.name}</h3>
                <p className={styles.cardText}>{step.text}</p>
              </div>
            ))}
          </div>
          <p className={styles.lead}>{s03.closing}</p>
        </div>
      </section>

      <TwoCol id="revela-04" block={s04} tone="navy" />

      <section className={`${styles.section} ${styles.cream}`} aria-labelledby="revela-05">
        <div className={styles.inner}>
          <div className={styles.grid}>
            <div>
              <Heading id="revela-05" block={s05} />
            </div>
            <Paras items={s05.paras} />
          </div>
          <div className={`${styles.cards} ${styles.cards3}`}>
            {s05.formats!.map((f) => (
              <div key={f.name} className={styles.card}>
                <h3 className={styles.cardTitle}>{f.name}</h3>
                <p className={styles.cardTagline}>{f.tagline}</p>
                {f.paras.map((p) => (
                  <p key={p} className={styles.cardText}>
                    {p}
                  </p>
                ))}
                {f.status ? <span className={styles.status}>{f.status}</span> : null}
              </div>
            ))}
          </div>
        </div>
      </section>

      <TwoCol id="revela-06" block={s06} tone="dark" />
      <TwoCol id="revela-07" block={s07} tone="cream" />
      <TwoCol id="revela-08" block={s08} tone="navy" />

      <section className={`${styles.section} ${styles.cream}`} aria-labelledby="revela-09">
        <div className={styles.inner}>
          <div className={styles.grid}>
            <div>
              <Heading id="revela-09" block={s09} />
            </div>
            <Paras items={s09.paras} />
          </div>
          <div className={`${styles.cards} ${styles.cards3}`}>
            {s09.links!.map((l) => {
              const inner = (
                <>
                  <h3 className={styles.cardTitle}>{l.name}</h3>
                  <p className={styles.cardText}>{l.text}</p>
                </>
              );
              return l.href.startsWith("http") ? (
                <a key={l.name} href={l.href} className={`${styles.card} ${styles.linkCard}`}>
                  {inner}
                </a>
              ) : (
                <Link key={l.name} href={l.href} className={`${styles.card} ${styles.linkCard}`}>
                  {inner}
                </Link>
              );
            })}
          </div>
          <p className={styles.lead}>{s09.closing}</p>
        </div>
      </section>

      <TwoCol id="revela-10" block={s10} tone="dark" />
      <TwoCol id="revela-11" block={s11} tone="cream" />

      <section className={`${styles.section} ${styles.flame}`} aria-labelledby="hub-cta-title">
        <div className={`${styles.inner} ${styles.grid}`}>
          <div>
            <Heading id="hub-cta-title" block={s12} />
          </div>
          <div>
            <Paras items={s12.paras} />
            <ul className={styles.steps}>
              {s12.steps!.map((step) => (
                <li key={step.name}>
                  <strong>{step.name}</strong> {step.text}
                </li>
              ))}
            </ul>
            <p className={styles.para}>{s12.closing}</p>
            <FooterContactLink className={styles.button}>{s12.button}</FooterContactLink>
          </div>
        </div>
      </section>

      <TwoCol id="revela-13" block={s13} tone="navy">
        <FooterContactLink className={styles.button}>{s13.button}</FooterContactLink>
      </TwoCol>

      <section className={`${styles.section} ${styles.dark} ${styles.closing}`} aria-label={page.closing.title}>
        <h2 className={styles.closingTitle}>{page.closing.title}</h2>
        <p>{page.closing.desc}</p>
        <p>{page.closing.by}</p>
        <p className={styles.motto}>{page.closing.motto}</p>
      </section>
    </div>
  );
}
