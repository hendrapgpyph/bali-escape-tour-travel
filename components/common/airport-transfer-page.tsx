import Link from "next/link";
import { ArrowUpRight, Clock3, Info, Plane, ShieldCheck, Users } from "lucide-react";
import airportTransfers from "@/src/data/airport-transfers.json";
import { SectionTitle } from "@/components/layout/site-shell";
import { money, whatsappHref } from "@/lib/site-utils";
import { text, type Locale } from "@/lib/localization";

export default function AirportTransferPage({ locale }: { locale: Locale }) {
  const perks = [
    {
      icon: Plane,
      title: locale === "en" ? "Flight Tracking" : "Pantau Jadwal Pesawat",
      desc: locale === "en" ? "We monitor delays so your driver is always ready." : "Kami memantau jadwal mendarat agar supir selalu siap.",
    },
    {
      icon: ShieldCheck,
      title: locale === "en" ? "Fixed All-In Rate" : "Harga Tetap All-In",
      desc: locale === "en" ? "Includes private AC car, driver, fuel & parking." : "Termasuk mobil privat ber-AC, supir, BBM & parkir.",
    },
    {
      icon: Users,
      title: locale === "en" ? "Meet & Greet Sign" : "Penjemputan Papan Nama",
      desc: locale === "en" ? "Direct welcome right outside the arrivals gate." : "Disambut langsung di pintu kedatangan bandara.",
    },
  ];

  return (
    <main className="inner-page">
      <div
        className="page-banner"
        style={{
          backgroundImage: `linear-gradient(90deg, rgba(5, 42, 61, 0.82) 0%, rgba(5, 42, 61, 0.35) 100%), url('https://commons.wikimedia.org/wiki/Special:FilePath/I_Gusti_Ngurah_Rai_Airport,_2022.jpg?width=1600')`,
        }}
      >
        <div className="page-banner-copy">
          <div className="breadcrumbs">
            <Link href={`/${locale}`}>{locale === "en" ? "Home" : "Beranda"}</Link>
            <span>/</span>
            <span>Airport Transfer</span>
          </div>
          <span className="eyebrow">
            {locale === "en" ? "NGURAH RAI INTERNATIONAL AIRPORT (DPS)" : "BANDARA INTERNASIONAL NGURAH RAI (DPS)"}
          </span>
          <h1>{locale === "en" ? "Bali Airport Transfer" : "Antar Jemput Bandara Bali"}</h1>
          <p>
            {locale === "en"
              ? "Private door-to-door pickup and drop-off between Ngurah Rai Airport and your Bali hotel or villa. Clear fixed prices per car with zero hidden fees."
              : "Layanan antar-jemput privat dari dan ke Bandara I Gusti Ngurah Rai langsung menuju hotel atau vila Anda di Bali. Harga tetap per mobil tanpa biaya tersembunyi."}
          </p>
        </div>
      </div>

      <section className="section listing-section">
        <div className="transfer-perks-grid">
          {perks.map((p, idx) => {
            const Icon = p.icon;
            return (
              <div className="transfer-perk-card" key={idx}>
                <span className="highlight-icon">
                  <Icon size={18} />
                </span>
                <div>
                  <h3>{p.title}</h3>
                  <p>{p.desc}</p>
                </div>
              </div>
            );
          })}
        </div>

        <SectionTitle
          eyebrow={locale === "en" ? "TRANSPARENT ZONE PRICING" : "TARIF ZONA TRANSPARAN"}
          title={locale === "en" ? "Airport Transfer Pricelist" : "Daftar Harga Airport Transfer"}
        />

        <div className="transfer-grid">
          {airportTransfers.map((zone) => (
            <article className="transfer-card" key={zone.id}>
              <div className="transfer-card-top">
                <span className="transfer-tag">{text(zone.tag, locale)}</span>
                <span className="tour-duration">
                  <Clock3 size={12} />
                  {text(zone.estimate, locale)}
                </span>
              </div>
              <h3>{zone.destination}</h3>
              <p>{text(zone.description, locale)}</p>
              <div className="transfer-card-footer">
                <div className="transfer-price">
                  <small>{locale === "en" ? "One-way private car" : "Sekali jalan · mobil privat"}</small>
                  <div>
                    <strong>{money(zone.price)}</strong>
                    <span>/{locale === "en" ? "car" : "mobil"}</span>
                  </div>
                </div>
                <a
                  className="button button-orange transfer-book-btn"
                  href={whatsappHref(
                    locale === "en"
                      ? `Hello, I’d like to book an Airport Transfer for ${zone.destination} (${money(zone.price)}/car).`
                      : `Halo, saya ingin memesan Airport Transfer tujuan ${zone.destination} (${money(zone.price)}/mobil).`
                  )}
                >
                  {locale === "en" ? "Book Now" : "Pesan"}
                  <ArrowUpRight size={15} />
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="general-notes-card transfer-notes-card">
          <div className="general-notes-head">
            <span className="general-notes-icon">
              <Info size={18} />
            </span>
            <div>
              <span className="eyebrow">{locale === "en" ? "TRANSFER INFORMATION" : "INFORMASI TRANSFER"}</span>
              <h2>{locale === "en" ? "Need another destination or a larger minibus?" : "Butuh tujuan lain atau mobil grup lebih besar?"}</h2>
            </div>
          </div>
          <p className="transfer-notes-text">
            {locale === "en"
              ? "Prices above cover private standard car transfer (up to 4–5 passengers with luggage), petrol, airport parking, and local driver. Travelling to Sanur, Lovina, Amed, or need a 10-seater Toyota Hiace? Send us your flight details and hotel location on WhatsApp for an instant quote."
              : "Harga di atas sudah termasuk mobil privat standar (hingga 4–5 penumpang beserta bagasi), BBM, parkir bandara, dan supir lokal. Menuju Sanur, Lovina, Amed, atau membutuhkan Toyota Hiace 10 penumpang? Kirim detail penerbangan & lokasi hotel Anda via WhatsApp untuk penawaran cepat."}
          </p>
          <a
            className="button button-orange"
            href={whatsappHref(
              locale === "en"
                ? "Hello! I’d like to ask for a custom Bali Airport Transfer quote."
                : "Halo! Saya ingin menanyakan tarif Airport Transfer untuk tujuan lain di Bali."
            )}
          >
            {locale === "en" ? "Ask Custom Transfer via WhatsApp" : "Tanya Tujuan Lain via WhatsApp"}
            <ArrowUpRight size={16} />
          </a>
        </div>
      </section>
    </main>
  );
}
