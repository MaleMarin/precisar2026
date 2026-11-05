import { setRequestLocale } from "next-intl/server";
import { ConsultaObservatorioLive } from "@/components/consulta-observatorio/ConsultaObservatorioLive";

export default async function ConsultaObservatorioLocalePage({ params }: { params: Promise<{ locale: string }> }){
  setRequestLocale((await params).locale);
  return (
    <main id="contenido-principal" tabIndex={-1} className="flex h-full min-h-screen w-full min-w-0 flex-1 flex-col">
      <ConsultaObservatorioLive />
    </main>
  );
}
