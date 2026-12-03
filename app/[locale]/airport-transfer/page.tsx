import AirportTransferPage from "@/components/common/airport-transfer-page";
import type { Locale } from "@/components/layout/site-shell";
import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { BreadcrumbSchema } from "@/components/seo/structured-data";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isId = locale === "id";

  return buildMetadata({
    title: isId
      ? "Antar Jemput Bandara Bali (Airport Transfer DPS)"
      : "Bali Airport Transfer — Ngurah Rai (DPS) Private Pickup",
    description: isId
      ? "Layanan antar-jemput Bandara I Gusti Ngurah Rai Bali harga tetap per mobil termasuk supir & BBM. Tujuan Jimbaran, Nusa Dua, Seminyak, Canggu, Uluwatu, dan Ubud mulai Rp 300.000."
      : "Reliable private Bali airport pickup and drop-off from Ngurah Rai International Airport (DPS). Fixed prices per car to Jimbaran, Nusa Dua, Seminyak, Canggu, Uluwatu, and Ubud starting from IDR 300,000.",
    path: `/${locale}/airport-transfer`,
    locale: locale as Locale,
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/I_Gusti_Ngurah_Rai_Airport,_2022.jpg?width=1200",
    keywords: [
      "Bali airport transfer",
      "Ngurah Rai airport pickup",
      "Bali private airport taxi",
      "DPS airport transfer to Ubud",
      "airport transfer Canggu Seminyak",
      "antar jemput bandara bali",
      "jemput bandara ngurah rai",
    ],
  });
}

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const isId = locale === "id";

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: isId ? "Beranda" : "Home", url: `/${locale}` },
          { name: "Airport Transfer", url: `/${locale}/airport-transfer` },
        ]}
      />
      <AirportTransferPage locale={locale as Locale} />
    </>
  );
}
