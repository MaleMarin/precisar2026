import { setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import { UnaPreguntaAlDiaExperience } from "./UnaPreguntaAlDiaExperience";

export const metadata: Metadata = {
  title: "Una pregunta al día · Saberes",
  description:
    "Treinta preguntas para explorar tu vida digital: tarjeta del día, reverso para reflexionar y descarga en PDF.",
};

export default async function UnaPreguntaAlDiaPage({ params }: { params: Promise<{ locale: string }> }){
  setRequestLocale((await params).locale);
  return <UnaPreguntaAlDiaExperience />;
}
