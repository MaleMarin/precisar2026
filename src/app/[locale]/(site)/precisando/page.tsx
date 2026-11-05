import { setRequestLocale } from "next-intl/server";
import { redirectToHomeStackSection } from "@/lib/redirect-home-section";

type Props = { params: Promise<{ locale: string }> };

export default async function PrecisandoIndexRedirect({ params }: Props) {
  setRequestLocale((await params).locale);
  const { locale } = await params;
  redirectToHomeStackSection(locale, "precisando");
}
