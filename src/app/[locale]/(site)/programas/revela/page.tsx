import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { pageSeo } from "@/lib/seo";
import { Link } from "@/i18n/navigation";
import { FooterContactLink } from "@/components/FooterContactLink";
import shell from "@/components/programs/ProgramShell.module.css";
import styles from "./RevelaPage.module.css";
import HubCylinder from "./HubCylinder";

type Item = { name: string; text: string };
type ExperienceGroup = { title: string; sub?: string; body: string; groups: { label: string; items: (string | Item)[] }[] };
type TechnicalFormat = { id: string; items: string[]; espacio: string; instalacion: string; duracion: string; audiencia: string };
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
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("programsHub");
  if (!t.has("page")) {
    return (
      <div className={shell.page} data-program="hub">
        <header className={shell.hero} aria-labelledby="hub-hero-title">
          <div className={shell.heroInner}>
            <p className={shell.heroEyebrow}>{t("heroEyebrow")}</p>
            <h1 id="hub-hero-title" className={shell.heroTitle}>{t("heroTitle")}</h1>
            <p className={shell.heroSub}>{t("heroSub")}</p>
          </div>
        </header>
        <section className={`${shell.queEs} ${shell.padSection}`}>
          <div className={shell.inner}>
            <p className={shell.bodyText}>{t("body1")}</p>
            <p className={shell.bodyText}>{t("body2")}</p>
          </div>
        </section>
        <section aria-label={t("interactiveAria")}><HubCylinder /></section>
        <section className={shell.cta}>
          <div className={shell.ctaInner}>
            <h2 className={shell.ctaTitle}>{t("ctaTitle")}</h2>
            <FooterContactLink className={shell.ctaBtn}>{t("ctaTitle")}</FooterContactLink>
          </div>
        </section>
      </div>
    );
  }
  const page = t.raw("page") as Record<string, Block> & {
    introTitle: string;
    intro: string[];
    introStrong: string;
    closing: { title: string; desc: string; by: string; motto: string };
  };
  const { s01, s02, s03, s04, s05, s06, s07, s08, s09, s10, s11, s12, s13 } = page;
  const experiences = t.raw("cylinder.sections") as ExperienceGroup[];
  const technical = t.raw("modelos.items") as TechnicalFormat[];
  const ui = locale === "pt" ? {
    explore:"Explorar as experiências", contact:"Leve Revela ao seu espaço", index:"Nesta página", method:"Como aprendemos", formats:"Formatos", inclusion:"Acessibilidade", catalog:"Ver experiências", carousel:"Explorar no carrossel", specs:"Especificações técnicas", estimated:"Estimativas de projeto, sujeitas à validação. Não representam participação efetiva.", space:"Espaço", setup:"Montagem", duration:"Duração", capacity:"Capacidade estimada por dia", panelNote:"Quantidade e disposição de painéis e cartazes a confirmar."
  } : locale === "en" ? {
    explore:"Explore the experiences", contact:"Bring Revela to your space", index:"On this page", method:"How we learn", formats:"Formats", inclusion:"Accessibility", catalog:"View experiences", carousel:"Explore in the carousel", specs:"Technical specifications", estimated:"Design estimates, subject to validation. These are not actual attendance figures.", space:"Space", setup:"Setup", duration:"Duration", capacity:"Estimated daily capacity", panelNote:"The number and arrangement of panels and posters are to be confirmed."
  } : {
    explore:"Explora las experiencias", contact:"Lleva Revela a tu espacio", index:"En esta página", method:"Cómo aprendemos", formats:"Formatos", inclusion:"Accesibilidad", catalog:"Ver experiencias", carousel:"Explorar en el carrusel", specs:"Especificaciones técnicas", estimated:"Estimaciones de diseño, sujetas a validación. No corresponden a cifras de participación efectiva.", space:"Espacio", setup:"Montaje", duration:"Duración", capacity:"Capacidad diaria estimada", panelNote:"Cantidad y disposición de paneles y carteles por confirmar."
  };
  const formatNames: Record<string, string> = { pixel:s05.formats?.[1]?.name ?? "Pixel", vector:s05.formats?.[2]?.name ?? "Vector", holo:s05.formats?.[3]?.name ?? "Holo" };

  return (
    <div className={shell.page} data-program="hub">
      <header className={`${shell.hero} ${styles.revelaHero}`} aria-labelledby="hub-hero-title">
        <div className={`${shell.heroInner} ${styles.heroLayout}`}>
          <div className={styles.heroCopy}>
            <p className={shell.heroEyebrow}>{t("heroEyebrow")}</p>
            <h1 id="hub-hero-title" className={`${shell.heroTitle} ${styles.heroName}`}>{t("heroTitle")}</h1>
            <p className={styles.heroSlogan}>{t("heroSub")}</p>
            <p className={styles.heroDescriptor}>{page.introTitle}</p>
            <div className={styles.heroActions}>
              <a href="#revela-02" className={styles.primaryAction}>{ui.explore} <span aria-hidden="true">↓</span></a>
              <a href="#hub-cta-title" className={styles.secondaryAction}>{ui.contact}</a>
            </div>
          </div>
          <div className={styles.heroArtwork} aria-hidden="true">
            <div className={styles.artFrameA} /><div className={styles.artFrameB} /><div className={styles.artFrameC} />
            <div className={styles.artCenter}>?</div><div className={styles.artDot} />
          </div>
        </div>
      </header>
      <nav className={styles.sectionNav} aria-label={ui.index}>
        <div className={styles.navInner}>
          <a href="#revela-02">{ui.explore}</a><a href="#revela-03">{ui.method}</a>
          <a href="#revela-04">{ui.inclusion}</a><a href="#revela-05">{ui.formats}</a>
          <a href="#hub-cta-title">{ui.contact}</a>
        </div>
      </nav>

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

      <section className={styles.catalog} aria-label={t("interactiveAria")}>
        <div className={styles.inner}>
          <div className={styles.experienceGrid}>
            {experiences.map((group, i) => (
              <details key={group.title} className={styles.experienceCard} data-theme={i % 3}>
                <summary className={styles.experienceSummary}>
                  <span className={styles.expNumber}>{String(i + 1).padStart(2, "0")}</span>
                  <span className={styles.expArt} data-art={i} aria-hidden="true"><i /><i /><i /></span>
                  <span className={styles.expTitle}>{group.title.replace(/\n/g, " ")}</span>
                  {group.sub ? <span className={styles.expQuestion}>{group.sub}</span> : null}
                  <span className={styles.expLink}>{ui.catalog} <span aria-hidden="true">+</span></span>
                </summary>
                <div className={styles.expDetails}>
                  <p>{group.body}</p>
                  {group.groups.map((g) => (
                    <div key={g.label}>
                      <h3>{g.label}</h3>
                      <ul>{g.items.map((item, index) => (
                        <li key={index}>{typeof item === "string" ? item : <><strong>{item.name}</strong> {item.text}</>}</li>
                      ))}</ul>
                    </div>
                  ))}
                </div>
              </details>
            ))}
          </div>
          <p className={styles.catalogNote}>{s02.note}</p>
          <details className={styles.optionalCarousel}>
            <summary>{ui.carousel}</summary><HubCylinder />
          </details>
        </div>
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
          <details className={styles.techDetails}>
            <summary>{ui.specs}</summary>
            <p className={styles.para}>{ui.estimated}</p>
            <div className={styles.techGrid}>
              {technical.map((f) => (
                <article key={f.id} className={styles.techCard}>
                  <h3 className={styles.cardTitle}>{formatNames[f.id]}</h3>
                  <dl>
                    <dt>{ui.space}</dt><dd>{f.espacio}</dd>
                    <dt>{ui.setup}</dt><dd>{f.instalacion}</dd>
                    <dt>{ui.duration}</dt><dd>{f.duracion}</dd>
                    <dt>{ui.capacity}</dt><dd>{f.audiencia}</dd>
                  </dl>
                  <ul>{f.items.map((item) => <li key={item}>{item}</li>)}</ul>
                  {f.id === "holo" ? <p className={styles.cardText}>{ui.panelNote}</p> : null}
                </article>
              ))}
            </div>
          </details>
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
