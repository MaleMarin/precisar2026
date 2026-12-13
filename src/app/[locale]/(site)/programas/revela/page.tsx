import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { pageSeo } from "@/lib/seo";
import { Link } from "@/i18n/navigation";
import { FooterContactLink } from "@/components/FooterContactLink";
import shell from "@/components/programs/ProgramShell.module.css";
import styles from "./RevelaPage.module.css";
import RevelaConfigurator from "./RevelaConfigurator";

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
function FormatPlan({index}:{index:number}) {
  return <svg className={styles.formatPlan} viewBox="0 0 320 205" aria-hidden="true">
    <rect width="320" height="205" rx="3" fill="#e4ebed"/>
    {index<3?<><path d="M30 185V20H290V185H200M120 185H30" fill="#f5f2ec" stroke="#8da9ba" strokeWidth="2" strokeDasharray="5 4"/>
      {Array.from({length:index===0?2:index===1?3:6},(_,i)=>{const x=index===2&&i>2?(i===3?30:i===4?278:130):48+i*78;const y=index===2&&i>2?(i===5?163:95):30;return <rect key={i} x={x} y={y} width={index===2&&(i===3||i===4)?12:65} height={index===2&&(i===3||i===4)?48:10} rx="1" fill="#023661"/>})}
      {Array.from({length:index===0?1:3},(_,i)=><rect key={i} x={index===0?130:55+i*83} y="48" width="46" height="23" rx="2" fill="#db5227"/>)}
      {Array.from({length:index===0?2:index===1?3:4},(_,i)=>{const x=index===0?65+i*145:index===1?48+i*83:i%2===0?55:220;const y=index===2&&i>=2?130:88;return <g key={i}><rect x={x} y={y} width="45" height="40" rx="3" fill="#023661"/><rect x={x+7} y={y+7} width="31" height="19" rx="2" fill="#c2dce8"/></g>})}
      {index===2?<><circle cx="160" cy="120" r="47" fill="#cbdce6" stroke="#023661"/>{[0,60,120,180,240,300].map(a=><rect key={a} x="153" y="77" width="14" height="10" rx="2" fill="#db5227" transform={"rotate("+a+" 160 120)"}/>)}</>:index===1?<rect x="105" y="145" width="110" height="26" rx="4" fill="#cbdce6" stroke="#023661"/>:null}
      <path d="M160 195v-34m-6 8 6-8 6 8" stroke="#db5227" strokeWidth="2" fill="none"/>
    </>:index===3?<><rect x="36" y="20" width="248" height="165" rx="8" fill="#023661"/><rect x="44" y="28" width="232" height="149" rx="4" fill="#f5f2ec"/><rect x="52" y="36" width="105" height="62" fill="#cbdce6"/><rect x="164" y="36" width="104" height="62" fill="#d8e3e9"/><rect x="52" y="105" width="105" height="64" fill="#db5227"/><rect x="164" y="105" width="104" height="64" fill="#023661"/>{[0,1,2].map(i=><rect key={i} x={70+i*8} y={48+i*4} width="55" height="33" rx="2" fill={["#023661","#db5227","#f5f2ec"][i]} stroke="#023661"/>)}<circle cx="230" cy="66" r="17" fill="#db5227"/><rect x="174" y="45" width="31" height="36" fill="none" stroke="#023661" strokeWidth="3"/><rect x="83" y="114" width="43" height="46" fill="#f5f2ec"/><path d="M90 125h29m-29 8h29m-29 8h22" stroke="#023661" strokeWidth="2"/><rect x="190" y="117" width="52" height="38" rx="3" fill="#cbdce6"/><path d="M210 124l15 12-15 12z" fill="#023661"/></>:<><rect x="35" y="25" width="203" height="130" rx="5" fill="#023661"/><rect x="44" y="34" width="185" height="111" fill="#f5f2ec"/><rect x="65" y="49" width="142" height="16" fill="#db5227"/>{[0,1,2].map(i=><rect key={i} x={60+i*51} y="80" width="45" height="45" rx="3" fill="#cbdce6"/>)}<path d="M120 155v18h-30m30 0h30" stroke="#023661" strokeWidth="5"/><rect x="220" y="75" width="61" height="110" rx="8" fill="#023661"/><rect x="226" y="83" width="49" height="90" rx="3" fill="#f5f2ec"/><rect x="232" y="94" width="37" height="15" fill="#db5227"/><rect x="232" y="118" width="37" height="20" fill="#cbdce6"/><rect x="232" y="143" width="37" height="20" fill="#cbdce6"/></>}
  </svg>;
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
  const designTitle = locale === "en" ? "Design your Revela" : locale === "pt" ? "Desenhe sua Revela" : "Diseña tu Revela";
  const diagramLabel = locale === "en" ? "Conceptual layout · not to scale" : locale === "pt" ? "Distribuição conceitual · sem escala" : "Distribución conceptual · no está a escala";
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
      <a href="#que-es">{ui.about}</a><a href="#experiencias">{ui.experiences}</a><a href="#aprendizaje">{ui.method}</a><a href="#formatos">{ui.formats}</a><a href="#colabora">{designTitle}</a>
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
            <TopicIcon index={i}/><div><h3>{heading(group.title.replace(/\n/g," "))}</h3></div>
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
        {installations.map((f,i)=>{const model=tech[i];return <article className={styles.installCard} key={f.name}>
          <figure className={styles.installFigure}>
            <FormatPlan index={i}/>
            <div className={styles.planLegend}>
              <span><i data-kind="panel"/>{locale==="en"?"Panels":locale==="pt"?"Painéis":"Paneles"}</span>
              <span><i data-kind="video"/>{locale==="en"?"Audiovisual":locale==="pt"?"Audiovisual":"Audiovisual"}</span>
              <span><i data-kind="station"/>{locale==="en"?"Interactive stations":locale==="pt"?"Estações interativas":"Estaciones interactivas"}</span>
            </div>
            <figcaption className={styles.diagramCaption}>{diagramLabel}</figcaption>
          </figure>
          <div className={styles.installContent}>
            <h4>{heading(f.name)}</h4>
            <p className={styles.tagline}>{heading(f.tagline)}</p>
            <Paras items={f.paras}/>
            {model && <>
              <dl className={styles.formatFacts}>
                <div><dt>{ui.space}</dt><dd>{model.espacio}</dd></div>
                <div><dt>{ui.setup}</dt><dd>{model.instalacion}</dd></div>
                <div><dt>{ui.duration}</dt><dd>{model.duracion}</dd></div>
                <div><dt>{ui.capacity}</dt><dd>{model.audiencia}</dd></div>
              </dl>
              <details className={styles.more}><summary>{locale==="en"?"Equipment and components":locale==="pt"?"Equipamentos e componentes":"Equipamiento y componentes"}</summary><Bullets items={model.items}/></details>
            </>}
          </div>
        </article>})}
      </div>
      <p className={styles.formatDisclaimer}>{ui.estimated}</p>
      <h3 className={styles.subhead}>{ui.beyond}</h3>
      <div className={styles.continuing}>{continuing.map(f=><article className={styles.formatCard} key={f.name}><FormatPlan index={f===formats[0]?3:4}/><p className={styles.diagramCaption}>{diagramLabel}</p><p className={styles.status}>{f.status ?? ui.status}</p><h4>{heading(f.name)}</h4><p className={styles.tagline}>{heading(f.tagline)}</p><Paras items={f.paras}/></article>)}</div>
      <div className={styles.community}><h3>{ui.community}</h3><Paras items={[s06.paras[0],s07.paras[1],s08.paras[0]]}/><details className={styles.more}><summary>{ui.modalities}</summary><Bullets items={s06.list ?? []}/></details><details className={styles.more}><summary>{ui.topicsMore}</summary><Bullets items={s07.list ?? []}/><p>{s07.closing}</p></details><details className={styles.more}><summary>{ui.multiply}</summary><Paras items={s08.paras.slice(1)}/></details></div>
    </Chapter>

    <Chapter id="colabora" number="05" title={designTitle} tone="blue">
      <RevelaConfigurator locale={locale} topics={groups.map(g=>({title:g.title,names:g.groups.flatMap(x=>x.items).map(x=>typeof x==="string"?x:heading(x.name))}))} formats={formats.map(f=>f.name)}/>
      <h3 className={styles.subhead}>{ui.collaboration}</h3>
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
