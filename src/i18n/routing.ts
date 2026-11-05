import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["es", "pt", "en"],
  defaultLocale: "es",
  localePrefix: "as-needed",
  localeDetection: false,
  /** Sin cookie de idioma: el idioma va en la URL y así las páginas se pueden guardar en la red de Vercel. */
  localeCookie: false,
  /** Los hreflang salen de `pageSeo` / metadata (URLs apex), no del host de la petición. */
  alternateLinks: false,
});
