import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { SiteChrome } from "@/components/SiteChrome";
import { NotFoundPage, notFoundMetadata } from "@/components/not-found/not-found-page";
import { routing } from "@/i18n/routing";

/**
 * Sin headers(): leerlos aquí volvía dinámicas TODAS las páginas del sitio (se armaban en cada visita).
 * Las rutas con idioma usan su propio not-found localizado; este queda en el idioma por defecto.
 */
async function resolveRootNotFoundLocale(): Promise<(typeof routing.locales)[number]> {
  return routing.defaultLocale;
}

export async function generateMetadata(): Promise<Metadata> {
  const locale = await resolveRootNotFoundLocale();
  setRequestLocale(locale);
  return notFoundMetadata();
}

export default async function RootNotFound() {
  const locale = await resolveRootNotFoundLocale();
  setRequestLocale(locale);
  const messages = await getMessages();

  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      <SiteChrome>
        <NotFoundPage />
      </SiteChrome>
    </NextIntlClientProvider>
  );
}
