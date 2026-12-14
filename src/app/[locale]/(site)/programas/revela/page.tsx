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
// Original, illustrative axonometric views of the modular exhibition furniture.
function InstallationView({index}:{index:number}) {
  type P = [number,number,number];
  const point=(x:number,y:number,z=0)=>[260+(x-y)*0.91,216+(x+y)*0.39-z];
  const pts=(v:P[])=>v.map(p=>point(...p).join(",")).join(" ");
  const poly=(v:P[],fill:string,stroke="none")=><polygon points={pts(v)} fill={fill} stroke={stroke} strokeWidth=".8"/>;
  const box=(x:number,y:number,w:number,d:number,h:number,c:string,side="#123f60",top="#c2d8e2")=><g>
    {poly([[x,y,h],[x+w,y,h],[x+w,y+d,h],[x,y+d,h]],top)}
    {poly([[x,y+d,0],[x+w,y+d,0],[x+w,y+d,h],[x,y+d,h]],c)}
    {poly([[x+w,y,0],[x+w,y+d,0],[x+w,y+d,h],[x+w,y,h]],side)}
  </g>;
  const panel=(x:number,y:number,w:number,kind:number)=><g>
    {box(x-4,y-2,w+8,16,5,"#8da7b5","#698b9f","#d6e0e3")}
    {box(x,y,w,6,105,"#023661","#315d78","#7497aa")}
    {poly([[x+3,y+6,5],[x+w-3,y+6,5],[x+w-3,y+6,100],[x+3,y+6,100]],"#f6f2e9")}
    {poly([[x+3,y+6,76],[x+w-3,y+6,76],[x+w-3,y+6,100],[x+3,y+6,100]],kind===1?"#023661":"var(--revela-flame)")}
    {kind===1?<>{poly([[x+7,y+6,29],[x+w-7,y+6,29],[x+w-7,y+6,70],[x+7,y+6,70]],"#023661")}{poly([[x+10,y+6,32],[x+w-10,y+6,32],[x+w-10,y+6,67],[x+10,y+6,67]],"#b8d5e0")}{poly([[x+12,y+6,35],[x+w-12,y+6,35],[x+w-12,y+6,45],[x+12,y+6,45]],"var(--revela-flame)")}</>:<>
      {poly([[x+7,y+6,44],[x+w-7,y+6,44],[x+w-7,y+6,70],[x+7,y+6,70]],kind===2?"#c1d7df":"var(--revela-flame)")}
      {[18,25,32,38].map((z,i)=><g key={i}>{poly([[x+7,y+6,z],[x+w-7-i*2,y+6,z],[x+w-7-i*2,y+6,z+2],[x+7,y+6,z+2]],"#6d8a9c")}</g>)}
    </>}
  </g>;
  const station=(x:number,y:number)=><g>
    {box(x-3,y-3,34,27,4,"#8da7b5","#6b8a9e","#d1e0e6")}
    {box(x+7,y+4,14,14,48,"#023661","#315d78","#9dbbca")}
    {box(x,y,28,21,63,"#023661","#315d78","#e5edf0")}
    {poly([[x+3,y+21,43],[x+25,y+21,43],[x+25,y+21,60],[x+3,y+21,60]],"#b5d8e5")}
    {poly([[x+6,y+21,45],[x+22,y+21,45],[x+22,y+21,50],[x+6,y+21,50]],"var(--revela-flame)")}
  </g>;
  const person=(x:number,y:number,coat:string,scale=1)=>{
    const [px,py]=point(x,y);
    return <g transform={"translate("+px+" "+py+") scale("+scale+")"}>
      <ellipse cx="0" cy="0" rx="11" ry="4" fill="#54768a" opacity=".2"/>
      <path d="M-4 -26L-6 0M5 -26L7 0" fill="none" stroke="#244b64" strokeWidth="5" strokeLinecap="round"/>
      <path d="M-8 -52Q0 -57 8 -52L10 -25Q0 -21 -10 -25Z" fill={coat}/>
      <path d="M-8 -48L-14 -31M8 -48L13 -34" fill="none" stroke={coat} strokeWidth="5" strokeLinecap="round"/>
      <circle cx="0" cy="-63" r="8" fill="#c79475"/><path d="M-8 -64a8 8 0 0 1 16 0v-3a8 8 0 0 0 -16 0Z" fill="#34536b"/>
    </g>;
  };
  const configs=[
    {w:122,d:106,panels:[[9,7,31,0],[45,7,31,1],[81,7,31,2]],stations:[[18,43],[77,45]],people:[[61,82]]},
    {w:186,d:137,panels:[[7,7,25,0],[35,7,25,1],[63,7,25,2],[91,7,25,1],[119,7,25,0],[147,7,25,1]],stations:[[15,48],[79,45],[145,48]],people:[[54,81],[125,98]]},
    {w:218,d:195,panels:[[8,7,20,0],[30,7,20,2],[52,7,20,1],[74,7,20,0],[96,7,20,1],[118,7,20,2],[140,7,20,0],[162,7,20,1],[184,7,20,2]],stations:[[12,50],[173,50],[12,115],[173,115]],people:[[52,76],[145,88],[94,157]]}
  ];
  const cfg=configs[index]??configs[0];
  // Each view is fitted to the same artboard; illustrative, not a measured floor plan.
  const centerX=260+(cfg.w-cfg.d)*.91/2;
  const centerY=216+(cfg.w+cfg.d)*.39/2-50;
  const fit=index===0?1.22:index===1?.96:.82;
  return <svg className={styles.formatPlan} viewBox="0 0 520 350" aria-hidden="true">
    <rect width="520" height="350" rx="5" fill="#e8eef0"/>
    <g transform={"translate(260 169) scale("+fit+") translate("+(-centerX)+" "+(-centerY)+")"}>
      <g opacity=".15" transform="translate(0 12)">{poly([[-7,-7,0],[cfg.w+7,-7,0],[cfg.w+7,cfg.d+7,0],[-7,cfg.d+7,0]],"#023661")}</g>
      {poly([[0,0,0],[cfg.w,0,0],[cfg.w,cfg.d,0],[0,cfg.d,0]],"#f6f2e9","#9bb1be")}
      {poly([[0,cfg.d,0],[cfg.w,cfg.d,0],[cfg.w,cfg.d,-7],[0,cfg.d,-7]],"#b3c6cf")}
      {poly([[cfg.w,0,0],[cfg.w,cfg.d,0],[cfg.w,cfg.d,-7],[cfg.w,0,-7]],"#829eae")}
      {cfg.panels.map(([x,y,w,k],i)=><g key={i}>{panel(x,y,w,k)}</g>)}
      {cfg.stations.map(([x,y],i)=><g key={i}>{station(x,y)}</g>)}
      {index===2&&<g>{box(82,83,53,39,27,"#023661","#315d78","#d9e4e8")}{box(78,130,60,12,19,"var(--revela-flame)","var(--revela-flame)","var(--revela-flame)")}{box(66,85,12,40,19,"var(--revela-flame)","var(--revela-flame)","var(--revela-flame)")}{box(139,85,12,40,19,"var(--revela-flame)","var(--revela-flame)","var(--revela-flame)")}</g>}
      {cfg.people.map(([x,y],i)=><g key={i}>{person(x,y,["var(--revela-flame)","#527c91","#d1a58c"][i],.91)}</g>)}
    </g>
  </svg>;
}
function FormatPlan({index}:{index:number}) {
  if(index<3)return <InstallationView index={index}/>;
  return <svg className={styles.formatPlan} viewBox="0 0 320 205" aria-hidden="true">
    <rect width="320" height="205" rx="3" fill="#e4ebed"/>
    {index<3?<><path d="M30 185V20H290V185H200M120 185H30" fill="#f5f2ec" stroke="#8da9ba" strokeWidth="2" strokeDasharray="5 4"/>
      {Array.from({length:index===0?2:index===1?3:6},(_,i)=>{const x=index===2&&i>2?(i===3?30:i===4?278:130):48+i*78;const y=index===2&&i>2?(i===5?163:95):30;return <rect key={i} x={x} y={y} width={index===2&&(i===3||i===4)?12:65} height={index===2&&(i===3||i===4)?48:10} rx="1" fill="#023661"/>})}
      {Array.from({length:index===0?1:3},(_,i)=><rect key={i} x={index===0?130:55+i*83} y="48" width="46" height="23" rx="2" fill="var(--revela-flame)"/>)}
      {Array.from({length:index===0?2:index===1?3:4},(_,i)=>{const x=index===0?65+i*145:index===1?48+i*83:i%2===0?55:220;const y=index===2&&i>=2?130:88;return <g key={i}><rect x={x} y={y} width="45" height="40" rx="3" fill="#023661"/><rect x={x+7} y={y+7} width="31" height="19" rx="2" fill="#c2dce8"/></g>})}
      {index===2?<><circle cx="160" cy="120" r="47" fill="#cbdce6" stroke="#023661"/>{[0,60,120,180,240,300].map(a=><rect key={a} x="153" y="77" width="14" height="10" rx="2" fill="var(--revela-flame)" transform={"rotate("+a+" 160 120)"}/>)}</>:index===1?<rect x="105" y="145" width="110" height="26" rx="4" fill="#cbdce6" stroke="#023661"/>:null}
      <path d="M160 195v-34m-6 8 6-8 6 8" stroke="var(--revela-flame)" strokeWidth="2" fill="none"/>
    </>:index===3?<><rect x="36" y="20" width="248" height="165" rx="8" fill="#023661"/><rect x="44" y="28" width="232" height="149" rx="4" fill="#f5f2ec"/><rect x="52" y="36" width="105" height="62" fill="#cbdce6"/><rect x="164" y="36" width="104" height="62" fill="#d8e3e9"/><rect x="52" y="105" width="105" height="64" fill="var(--revela-flame)"/><rect x="164" y="105" width="104" height="64" fill="#023661"/>{[0,1,2].map(i=><rect key={i} x={70+i*8} y={48+i*4} width="55" height="33" rx="2" fill={["#023661","var(--revela-flame)","#f5f2ec"][i]} stroke="#023661"/>)}<circle cx="230" cy="66" r="17" fill="var(--revela-flame)"/><rect x="174" y="45" width="31" height="36" fill="none" stroke="#023661" strokeWidth="3"/><rect x="83" y="114" width="43" height="46" fill="#f5f2ec"/><path d="M90 125h29m-29 8h29m-29 8h22" stroke="#023661" strokeWidth="2"/><rect x="190" y="117" width="52" height="38" rx="3" fill="#cbdce6"/><path d="M210 124l15 12-15 12z" fill="#023661"/></>:<><rect x="35" y="25" width="203" height="130" rx="5" fill="#023661"/><rect x="44" y="34" width="185" height="111" fill="#f5f2ec"/><rect x="65" y="49" width="142" height="16" fill="var(--revela-flame)"/>{[0,1,2].map(i=><rect key={i} x={60+i*51} y="80" width="45" height="45" rx="3" fill="#cbdce6"/>)}<path d="M120 155v18h-30m30 0h30" stroke="#023661" strokeWidth="5"/><rect x="220" y="75" width="61" height="110" rx="8" fill="#023661"/><rect x="226" y="83" width="49" height="90" rx="3" fill="#f5f2ec"/><rect x="232" y="94" width="37" height="15" fill="var(--revela-flame)"/><rect x="232" y="118" width="37" height="20" fill="#cbdce6"/><rect x="232" y="143" width="37" height="20" fill="#cbdce6"/></>}
  </svg>;
}
function TopicIcon({ index }: { index: number }) {
  const icons = [
    <g key="news"><path d="M4 7H2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v14a2 2 0 0 1-2 2"/><path d="M8 7h10M8 11h10M8 15h4M8 18h4M15 15h3M15 18h3"/></g>,
    <g key="filter"><path d="M3 6h18M6 12h12M10 18h4"/></g>,
    <g key="ai"><path d="M12 18V5a3 3 0 0 0-5.7-1.3A3.7 3.7 0 0 0 4 10.5a4 4 0 0 0 1.5 7.2A3.3 3.3 0 0 0 12 18ZM8 7c0 2-1 3-3 4M8 15c0-2 1-3 4-3M12 6h5l2-2M12 12h6M12 18h5l2 2"/><circle cx="20" cy="3" r="1"/><circle cx="20" cy="12" r="1"/><circle cx="20" cy="21" r="1"/></g>,
    <g key="privacy"><path d="M12 22c5-2.3 8-5.5 8-11V5l-8-3-8 3v6c0 5.5 3 8.7 8 11Z"/><path d="m9 12 2 2 4-4"/></g>,
    <g key="attention"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></g>,
    <g key="participation"><path d="M8 16H3l1.5-3A7 7 0 0 1 3 9V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v4M10 20h7l4 2-1-4a2 2 0 0 0 1-2v-4a2 2 0 0 0-2-2h-9a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2Z"/></g>
  ];
  return <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={styles.topicIcon}>
    {icons[index] ?? icons[0]}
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
  const diagramLabel = locale === "en" ? "Conceptual illustration · configuration to be confirmed" : locale === "pt" ? "Ilustração conceitual · configuração a confirmar" : "Ilustración conceptual · configuración por confirmar";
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
