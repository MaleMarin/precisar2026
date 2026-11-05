import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { InstitutionalTemplate } from "@/components/templates/PageTemplates";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "marco.comunicacion" });
  return { title: t("title"), description: t("description") };
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }){
  setRequestLocale((await params).locale);
  const t = await getTranslations("marco");
  const tComunicacion = await getTranslations("marco.comunicacion");
  const paras = tComunicacion.raw("paras") as string[];
  const items = tComunicacion.raw("listItems") as string[];

  return (
    <InstitutionalTemplate title={tComunicacion("title")} kicker={t("sharedKicker")}>
      {paras.map((p, i) => (
        <p key={i}>{p}</p>
      ))}
      <h2>{tComunicacion("listTitle")}</h2>
      <ul>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <p>{tComunicacion("closing")}</p>
    </InstitutionalTemplate>
  );
}
