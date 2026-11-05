import { setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import Link from "next/link";
import { ThanksTemplate } from "@/components/templates/PageTemplates";
import { pageSeo } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return pageSeo({ locale, pathname: "/participa/gracias", title: "Gracias" });
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }){
  setRequestLocale((await params).locale);
  return (
    <ThanksTemplate title="Gracias" kicker="Participa">
      <p>Muchas gracias por escribirnos. Te respondemos a la brevedad.</p>
      <p>
        <Link href="/" className="text-[var(--brand-flame-text)]">
          Volver al inicio
        </Link>
        {" · "}
        <Link href="/participa" className="text-[var(--brand-flame-text)]">
          Participa
        </Link>
      </p>
    </ThanksTemplate>
  );
}
