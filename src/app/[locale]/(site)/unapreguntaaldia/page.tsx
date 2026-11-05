import { setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { PreguntaDiaCards } from "@/components/saberes/PreguntaDiaCards";
import { pageSeo } from "@/lib/seo";
import { PDF_DOWNLOAD_UI } from "@/lib/pdfDownloads";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return pageSeo({
    locale,
    pathname: "/unapreguntaaldia",
    title: "30 preguntas para explorar tu vida digital · Una Pregunta al Día",
    description:
      "Treinta preguntas para explorar tu vida digital: tarjetas con frente y reverso. Descarga el PDF para compartir en clase, trabajo o familia.",
  });
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }){
  setRequestLocale((await params).locale);
  return (
    <PageShell title="Una Pregunta al Día" kicker="Recurso" bare>
      <div className="prose-precisar max-w-none space-y-6">
        <div className="space-y-3">
          <p className="text-xl font-semibold leading-snug tracking-tight text-[var(--fg)] sm:text-2xl">
            30 preguntas para explorar tu vida digital
          </p>
          <p className="text-lg text-[var(--muted)]">
            Treinta días, treinta preguntas sobre cómo vives en línea. No para juzgarte. Para que te conozcas un poco
            mejor.
          </p>
        </div>

        <div className="space-y-4">
          <h2 className="!mt-2 text-xl font-semibold tracking-tight text-[var(--fg)]">
            Cada tarjeta tiene dos caras
          </h2>
          <p>
            En el frente, la pregunta del día. En el reverso, algo para ir más lejos: una idea, un pequeño
            desafío, otra manera de mirar lo que haces todos los días con una pantalla.
          </p>
        </div>
      </div>

      <PreguntaDiaCards pdf={PDF_DOWNLOAD_UI.saberes30Preguntas} />
    </PageShell>
  );
}
