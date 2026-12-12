import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { pageSeo } from "@/lib/seo";
import { Link } from "@/i18n/navigation";
import { FooterContactLink } from "@/components/FooterContactLink";
import shell from "@/components/programs/ProgramShell.module.css";
import styles from "./RevelaPage.module.css";

type Item = { name: string; text: string };
type Group = { title: string; sub?: string; body: string; groups: { label: string; items: (string | Item)[] }[] };
type Format = { name: string; tagline: string; paras: string[]; status?: string };
type Technical = { id: string; nombre: string; items: string[]; espacio: string; instalacion: string; duracion: string; audiencia: string };
type Block = { label: string; title: string; paras: string[]; list?: string[]; steps?: Item[]; formats?: Format[]; links?: (Item & { href: string })[]; closing?: string; note?: string; button?: string };
type Story = Record<`s${string}`, Block> & { introTitle: string; intro: string[]; introStrong: string };

const heading = (value: string) => value.trim().replace(/\.+$/, "");
const copy = {
  es: {
    about:"Qué es Revela", experiences:"Qué puedes descubrir", method:"Cómo aprendemos", formats:"Lleva Revela a tu espacio", contact:"Colabora con Revela",
    intro:"Lo que ocurre detrás de lo que vemos", topics:["Información y contexto","Algoritmos y recomendaciones","Inteligencia artificial","Datos y privacidad","Atención y emociones","Creatividad y participación"],
    catalog:"Seis temas, 18 experiencias", catalogIntro:"Elige un tema y abre cada experiencia para conocer qué propone y qué podrás aprender.", project:"Experiencias en desarrollo", question:"Una pequeña revelación", example:"Ejemplo ficticio · Un mismo hecho, dos titulares", headlineA:"Más tiempo para leer", headlineB:"La biblioteca cambia su horario", reveal:"Descubre el contexto", explanation:"La biblioteca imaginaria amplía su horario de cierre en una hora. Los dos titulares se refieren al mismo hecho, pero destacan aspectos distintos. Antes de compartir, pregunta qué falta saber.",
    steps:"Una forma de aprender que puedes llevar a tu vida", accessible:"Revela para todos", accessibleMore:"Cómo trabajamos la accesibilidad", formatsTitle:"Una experiencia, distintas formas de llegar", install:"Instalaciones itinerantes", beyond:"El aprendizaje continúa", specs:"Ver ficha técnica", estimated:"Estimaciones de diseño, sujetas a validación. No son cifras de participación efectiva.", space:"Espacio", setup:"Montaje", duration:"Duración", capacity:"Capacidad diaria estimada",
    community:"Adaptamos las experiencias a cada comunidad", modalities:"Modalidades de participación", topicsMore:"Adaptación territorial", multiply:"Formación y recursos", learn:"Escuchar, evaluar y mejorar", learnMore:"Conoce nuestro enfoque de evaluación", resources:"Sigue descubriendo con Precisar", collaboration:"Construyamos juntos nuevas experiencias", partnerships:"Alianzas y colaboración", status:"Propuesta en desarrollo", close:"Conversemos"
  },
  en: {
    about:"What is Revela?", experiences:"What you can discover", method:"How we learn", formats:"Bring Revela to your space", contact:"Collaborate with Revela",
    intro:"What happens behind what we see", topics:["Information and context","Algorithms and recommendations","Artificial intelligence","Data and privacy","Attention and emotions","Creativity and participation"],
    catalog:"Six topics, 18 experiences", catalogIntro:"Choose a topic and open each experience to see what it proposes and what you can learn.", project:"Experiences in development", question:"A small revelation", example:"Fictional example · One event, two headlines", headlineA:"More time to read", headlineB:"Library changes its opening hours", reveal:"Discover the context", explanation:"The fictional library extends its closing time by one hour. Both headlines refer to the same event but highlight different aspects. Before sharing, ask what else you need to know.",
    steps:"A way of learning you can take into daily life", accessible:"Revela for everyone", accessibleMore:"How we approach accessibility", formatsTitle:"One experience, many ways to reach people", install:"Travelling installations", beyond:"Learning continues", specs:"View technical details", estimated:"Design estimates, subject to validation. These are not actual attendance figures.", space:"Space", setup:"Setup", duration:"Duration", capacity:"Estimated daily capacity",
    community:"Experiences adapted to each community", modalities:"Ways to participate", topicsMore:"Local adaptation", multiply:"Training and resources", learn:"Listen, evaluate and improve", learnMore:"Explore our evaluation approach", resources:"Keep discovering with Precisar", collaboration:"Let's build new experiences together", partnerships:"Partnerships and collaboration", status:"Proposal in development", close:"Let's talk"
  },
  pt: {
    about:"O que é Revela", experiences:"O que você pode descobrir", method:"Como aprendemos", formats:"Leve Revela ao seu espaço", contact:"Colabore com Revela",
    intro:"O que acontece por trás do que vemos", topics:["Informação e contexto","Algoritmos e recomendações","Inteligência artificial","Dados e privacidade","Atenção e emoções","Criatividade e participação"],
    catalog:"Seis temas, 18 experiências", catalogIntro:"Escolha um tema e abra cada experiência para conhecer sua proposta e o que você pode aprender.", project:"Experiências em desenvolvimento", question:"Uma pequena revelação", example:"Exemplo fictício · Um fato, dois títulos", headlineA:"Mais tempo para ler", headlineB:"Biblioteca muda seu horário", reveal:"Descubra o contexto", explanation:"A biblioteca fictícia estende seu horário de fechamento em uma hora. Os dois títulos se referem ao mesmo fato, mas destacam aspectos diferentes. Antes de compartilhar, pergunte o que falta saber.",
    steps:"Uma forma de aprender que você pode levar para a vida", accessible:"Revela para todos", accessibleMore:"Como trabalhamos a acessibilidade", formatsTitle:"Uma experiência, diferentes formas de chegar", install:"Instalações itinerantes", beyond:"A aprendizagem continua", specs:"Ver ficha técnica", estimated:"Estimativas de projeto, sujeitas à validação. Não representam participação efetiva.", space:"Espaço", setup:"Montagem", duration:"Duração", capacity:"Capacidade diária estimada",
    community:"Experiências adaptadas a cada comunidade", modalities:"Modalidades de participação", topicsMore:"Adaptação territorial", multiply:"Formação e recursos", learn:"Escutar, avaliar e melhorar", learnMore:"Conheça nossa abordagem de avaliação", resources:"Continue descobrindo com Precisar", collaboration:"Vamos construir novas experiências juntos", partnerships:"Parcerias e colaboração", status:"Proposta em desenvolvimento", close:"Vamos conversar"
  }
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "programsHub" });
  return pageSeo({ locale, pathname: "/programas/revela", title: t("metaTitle"), description: t("metaDescription") });
}

function Paras({ items }: { items: string[] }) {
  return <div className={styles.body}>{items.map((p, i) => <p key={i}>{p}</p>)}</div>;
}
function Bullets({ items }: { items: string[] }) {
  return <ul className={styles.list}>{items.map((item, i) => <li key={i}>{item}</li>)}</ul>;
}
function Chapter({ id, number, title, children, tone = "cream" }: { id: string; number: string; title: string; children: React.ReactNode; tone?: "cream" | "blue" }) {
  return <section id={id} className={`${styles.chapter} ${styles[tone]}`} aria-labelledby={id + "-title"}>
    <div className={styles.inner}>
      <div className={styles.chapterHead}><span aria-hidden="true" className={styles.number}>{number}</span><h2 id={id + "-title"}>{heading(title)}</h2></div>
      {children}
    </div>
  </section>;
}
function TopicIcon({ index }: { index: number }) {
  return <svg aria-hidden="true" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={styles.topicIcon}>
    {index === 0 ? <><rect x="5" y="8" width="38" height="31" rx="2"/><path d="M5 30l12-11 8 7 8-12 10 16"/><path d="M13 4v10M35 34v10"/></> :
     index === 1 ? <><circle cx="8" cy="24" r="4"/><circle cx="39" cy="10" r="4"/><circle cx="39" cy="24" r="4"/><circle cx="39" cy="38" r="4"/><path d="M12 24h10m0 0V10h13M22 24h13m-13 0v14h13"/></> :
     index === 2 ? <><rect x="6" y="6" width="36" height="36" rx="3"/><path d="M24 11v26M11 24h26M15 15l18 18m0-18L15 33"/><circle cx="24" cy="24" r="7" fill="currentColor"/></> :
     index === 3 ? <><rect x="8" y="19" width="32" height="24" rx="3"/><path d="M16 19v-7a8 8 0 0 1 16 0v7M24 28v7"/><circle cx="24" cy="27" r="2"/></> :
     index === 4 ? <><circle cx="24" cy="24" r="18"/><path d="M24 12v13l8 5M7 7l5 5M36 12l5-5"/></> :
     <><path d="M24 5v38M5 24h38M10 10l28 28M38 10L10 38"/><circle cx="24" cy="24" r="9" fill="currentColor"/></>}
  </svg>;
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("programsHub");
  const ui = copy[locale as keyof typeof copy] ?? copy.es;
  const page = t.raw("page") as Story;
  const {s01,s02,s03,s04,s05,s06,s07,s08,s09,s10,s11,s12,s13} = page;
  const groups = t.raw("cylinder.sections") as Group[];
  const tech = t.raw("modelos.items") as Technical[];
  const formats = s05.formats ?? [];
  const installations = formats.slice(1,4);
  const continuing = [formats[0],formats[4]].filter(Boolean);
  return <div className={`${shell.page} ${styles.page}`} data-program="hub">
    <header className={styles.hero} aria-labelledby="revela-title">
      <div className={`${styles.inner} ${styles.heroGrid}`}>
        <div>
          <p className={styles.eyebrow}>{t("heroEyebrow")}</p>
          <h1 id="revela-title" className={styles.wordmark}>{heading(t("heroTitle"))}</h1>
          <p className={styles.slogan}>{heading(t("heroSub"))}</p>
          <p className={styles.descriptor}>{heading(page.introTitle)}</p>
          <div className={styles.actions}><a className={styles.primary} href="#experiencias">{ui.experiences} <span aria-hidden="true">↓</span></a><a className={styles.secondary} href="#formatos">{ui.formats}</a></div>
        </div>
        <div className={styles.example}>
          <p className={styles.exampleKicker}>{ui.question}</p>
          <p className={styles.exampleCaption}>{ui.example}</p>
          <div className={styles.headlines}><p>{ui.headlineA}</p><p>{ui.headlineB}</p></div>
          <details className={styles.reveal}><summary>{ui.reveal}</summary><p>{ui.explanation}</p></details>
        </div>
      </div>
    </header>
    <nav className={styles.nav} aria-label={ui.about}><div className={styles.navInner}>
      <a href="#que-es">{ui.about}</a><a href="#experiencias">{ui.experiences}</a><a href="#aprendizaje">{ui.method}</a><a href="#formatos">{ui.formats}</a><a href="#colabora">{ui.contact}</a>
    </div></nav>

    <Chapter id="que-es" number="01" title={ui.about}>
      <div className={styles.split}>
        <h3 className={styles.statement}>{heading(s01.title)}</h3>
        <div><Paras items={[page.intro[0],...s01.paras]}/><p className={styles.lead}>{heading(page.introStrong)}</p></div>
      </div>
    </Chapter>

    <Chapter id="experiencias" number="02" title={ui.catalog} tone="blue">
      <div className={styles.catalogIntro}><Paras items={[s02.paras[0],ui.catalogIntro]}/><p className={styles.projectStatus}>{ui.project}</p></div>
      <div className={styles.topicGrid}>
        {groups.map((group,i) => <article className={styles.topic} key={group.title}>
          <div className={styles.topicHeader}>
            <TopicIcon index={i}/><div><p className={styles.topicLabel}>{ui.topics[i]}</p><h3>{heading(group.title.replace(/\n/g," "))}</h3></div>
          </div>
          {group.sub && <p className={styles.topicQuestion}>{group.sub}</p>}
          <p className={styles.topicBody}>{group.body}</p>
          <div className={styles.topicItems}>
            {group.groups.flatMap(g=>g.items).map((item,j) => typeof item === "string" ? <p key={j}>{item}</p> :
              <details className={styles.item} key={item.name}><summary>{heading(item.name)}<span aria-hidden="true">+</span></summary><p>{item.text}</p></details>)}
          </div>
        </article>)}
      </div>
      <p className={styles.note}>{s02.note}</p>
    </Chapter>

    <Chapter id="aprendizaje" number="03" title={ui.method}>
      <div className={styles.split}><h3 className={styles.statement}>{heading(s03.title)}</h3><Paras items={s03.paras}/></div>
      <ol className={styles.methodGrid}>{(s03.steps ?? []).map((step,i)=><li key={step.name}><span className={styles.stepNumber}>{String(i+1).padStart(2,"0")}</span><h3>{heading(step.name)}</h3><p>{step.text}</p></li>)}</ol>
      <p className={styles.lead}>{s03.closing}</p>
      <div className={styles.inclusion}><div><p className={styles.smallLabel}>{ui.accessible}</p><h3>{heading(s04.title)}</h3></div><div><Paras items={s04.paras.slice(0,2)}/><details className={styles.more}><summary>{ui.accessibleMore}</summary><Bullets items={s04.list ?? []}/><p>{s04.closing}</p></details></div></div>
    </Chapter>

    <Chapter id="formatos" number="04" title={ui.formatsTitle}>
      <div className={styles.split}><h3 className={styles.statement}>{heading(s05.title)}</h3><Paras items={s05.paras}/></div>
      <h3 className={styles.subhead}>{ui.install}</h3>
      <div className={styles.installGrid}>
        {installations.map((f,i)=>{const model=tech[i];return <article className={styles.formatCard} key={f.name}>
          <div className={styles.formatDrawing} data-size={i} aria-hidden="true"><span/><span/><span/><span/></div>
          <h4>{heading(f.name)}</h4><p className={styles.tagline}>{heading(f.tagline)}</p><Paras items={f.paras}/>
          {model && <details className={styles.more}><summary>{ui.specs}</summary><p className={styles.noteLight}>{ui.estimated}</p><dl className={styles.specs}><dt>{ui.space}</dt><dd>{model.espacio}</dd><dt>{ui.setup}</dt><dd>{model.instalacion}</dd><dt>{ui.duration}</dt><dd>{model.duracion}</dd><dt>{ui.capacity}</dt><dd>{model.audiencia}</dd></dl><Bullets items={model.items}/></details>}
        </article>})}
      </div>
      <h3 className={styles.subhead}>{ui.beyond}</h3>
      <div className={styles.continuing}>{continuing.map(f=><article className={styles.formatCard} key={f.name}><p className={styles.status}>{f.status ?? ui.status}</p><h4>{heading(f.name)}</h4><p className={styles.tagline}>{heading(f.tagline)}</p><Paras items={f.paras}/></article>)}</div>
      <div className={styles.community}><h3>{ui.community}</h3><Paras items={[s06.paras[0],s07.paras[1],s08.paras[0]]}/><details className={styles.more}><summary>{ui.modalities}</summary><Bullets items={s06.list ?? []}/></details><details className={styles.more}><summary>{ui.topicsMore}</summary><Bullets items={s07.list ?? []}/><p>{s07.closing}</p></details><details className={styles.more}><summary>{ui.multiply}</summary><Paras items={s08.paras.slice(1)}/></details></div>
    </Chapter>

    <Chapter id="colabora" number="05" title={ui.collaboration} tone="blue">
      <div className={styles.split}><h3 className={styles.statement}>{heading(s12.title)}</h3><Paras items={s12.paras}/></div>
      <ol className={styles.contactGrid}>{(s12.steps ?? []).map((step,i)=><li key={step.name}><span className={styles.stepNumber}>{String(i+1).padStart(2,"0")}</span><h3>{heading(step.name)}</h3><p>{step.text}</p></li>)}</ol>
      <p>{s12.closing}</p><FooterContactLink className={styles.primary}>{heading(s12.button ?? ui.formats)}</FooterContactLink>
      <details className={styles.more}><summary>{ui.partnerships}</summary><Paras items={s13.paras}/><FooterContactLink className={styles.secondary}>{heading(s13.button ?? ui.contact)}</FooterContactLink></details>
      <details className={styles.more}><summary>{ui.learn}</summary><h3>{heading(s10.title)}</h3><Paras items={s10.paras}/><h3>{heading(s11.title)}</h3><Paras items={s11.paras}/></details>
    </Chapter>

    <section className={`${styles.resources} ${styles.cream}`} aria-labelledby="recursos-title"><div className={styles.inner}>
      <h2 id="recursos-title">{ui.resources}</h2><p>{s09.paras[0]}</p>
      <div className={styles.resourceGrid}>{(s09.links ?? []).map(l=>{const body=<><h3>{heading(l.name)} <span aria-hidden="true">↗</span></h3><p>{l.text}</p></>;return l.href.startsWith("http")?<a className={styles.resourceCard} href={l.href} key={l.name}>{body}</a>:<Link className={styles.resourceCard} href={l.href} key={l.name}>{body}</Link>})}</div>
    </div></section>
  </div>;
}
