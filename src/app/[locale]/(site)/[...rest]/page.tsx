import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

/** Rutas desconocidas bajo `[locale]` (con o sin prefijo) → 404 localizado, sin redirigir. */
export default async function LocaleCatchAllPage({ params }: { params: Promise<{ locale: string }> }){
  setRequestLocale((await params).locale);
  notFound();
}
