import Link from "next/link";
import { ArrowRight, CarFront, Clock3, Sunrise } from "lucide-react";
import tours from "@/src/data/tours.json";
import site from "@/src/data/site.json";
import { money, tourHref } from "@/lib/site-utils";
import { text, type Locale } from "@/lib/localization";
import { LazyImage } from "@/components/ui/lazy-image";

export default function TourDirectory({ locale }: { locale: Locale }) {
  return (
    <main className="inner-page">
      <div
        className="page-banner"
        style={{
          backgroundImage: `linear-gradient(90deg, rgba(5, 42, 61, 0.78) 0%, rgba(5, 42, 61, 0.32) 100%), url('${site.ctaImage}')`,
        }}
      >
        <div className="page-banner-copy">
          <div className="breadcrumbs">
            <Link href={`/${locale}`}>{locale === "en" ? "Home" : "Beranda"}</Link>
            <span>/</span>
            <span>{locale === "en" ? "Tour Packages" : "Paket Tur"}</span>
          </div>
          <span className="eyebrow">BALI ESCAPE · {locale === "en" ? "TOUR PACKAGES" : "PAKET TUR"}</span>
          <h1>{locale === "en" ? "Find your kind of Bali." : "Temukan Bali versi Anda."}</h1>
          <p>{locale === "en" ? "Explore all of our curated private Bali tours with flexible itineraries and transparent per-car pricing." : "Jelajahi seluruh paket tur privat pilihan kami dengan itinerary fleksibel dan harga transparan per mobil."}</p>
        </div>
      </div>
      <section className="section listing-section">
        <div className="tour-grid">
          {tours.map((t, i) => (
            <Link
              className="tour-card"
              data-aos="fade-up"
              data-aos-delay={(i % 3) * 100}
              suppressHydrationWarning
              href={tourHref(locale, t.slug)}
              key={t.id}
            >
              <div className="tour-card-img-wrap">
                <LazyImage src={t.thumbnail} alt={text(t.title, locale)} />
                {t.price && (
                  <span className="tour-price-badge">
                    {money(t.price)}
                    <small>/{t.priceUnit ? text(t.priceUnit, locale) : (locale === "en" ? "car" : "mobil")}</small>
                  </span>
                )}
              </div>
              <div className="tour-card-copy">
                <div className="tour-card-meta">
                  <span className="eyebrow">{t.is_populer ? (locale === "en" ? "POPULAR TOUR" : "TUR POPULER") : (locale === "en" ? "BALI TOUR" : "TUR BALI")}</span>
                  <div className="tour-badges-row">
                    {t.duration && (
                      <span className="tour-duration">
                        <Clock3 size={12} />
                        {text(t.duration, locale)}
                      </span>
                    )}
                    {t.startTime && (
                      <span className="tour-start-time">
                        <Sunrise size={12} />
                        {t.startTime}
                      </span>
                    )}
                  </div>
                </div>
                <h3>{text(t.title, locale)}</h3>
                <p>{text(t.shortDescription, locale)}</p>
                {t.priceIncludeCar?.hiace && (
                  <div className="tour-hiace-note">
                    <CarFront size={13} />
                    <span>
                      {locale === "en" ? "Hiace (10 pax):" : "Opsi Hiace (10 org):"} <strong>{money(t.priceIncludeCar.hiace)}</strong>
                    </span>
                  </div>
                )}
                <div className="tour-card-footer">
                  <div className="tour-price-info">
                    <small>{locale === "en" ? "Starts from" : "Mulai dari"}</small>
                    <strong>{money(t.price)}</strong>
                    <span>/{t.priceUnit ? text(t.priceUnit, locale) : (locale === "en" ? "car" : "mobil")}</span>
                  </div>
                  <span className="text-link">
                    {locale === "en" ? "Explore" : "Detail"}
                    <ArrowRight size={15} />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
