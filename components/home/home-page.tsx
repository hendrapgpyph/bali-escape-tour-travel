import Link from "next/link";
import { ArrowRight, CarFront, Check, ChevronDown, Clock3, Compass, HeartHandshake, MoveUpRight, Palmtree, Plane, ShieldCheck, Sparkles, Star, Sunrise } from "lucide-react";
import tours from "@/src/data/tours.json";
import cars from "@/src/data/cars.json";
import airportTransfers from "@/src/data/airport-transfers.json";
import pages from "@/src/data/pages.json";
import site from "@/src/data/site.json";
import { ReasonIcon, SectionTitle } from "@/components/layout/site-shell";
import { money, tourHref, whatsappHref } from "@/lib/site-utils";
import { text, type Locale } from "@/lib/localization";
import { LazyImage } from "@/components/ui/lazy-image";

export default function HomePage({ locale }: { locale: Locale }) {
  const copy = pages.home;
  const popularList = tours.filter((t) => t.is_populer);
  const featuredTours = (popularList.length > 0 ? popularList : tours).slice(0, 3);
  const minTransferPrice = Math.min(...airportTransfers.map((a) => a.price));

  const trustHighlights = [
    {
      icon: Palmtree,
      title: locale === "en" ? "Handpicked Tours" : "Tur Pilihan Terbaik",
      desc: locale === "en" ? "100% Curated Experiences" : "Pengalaman Terkurasi",
    },
    {
      icon: ShieldCheck,
      title: locale === "en" ? "Private Fleet" : "Armada Privat",
      desc: locale === "en" ? "Clean AC Cars & Drivers" : "Mobil Bersih & Sopir Ahli",
    },
    {
      icon: Star,
      title: locale === "en" ? "4.9/5 Guest Rating" : "Rating 4.9/5 Bintang",
      desc: locale === "en" ? "Trusted by Travelers" : "Dipercaya Wisatawan",
    },
    {
      icon: HeartHandshake,
      title: locale === "en" ? "Direct WhatsApp" : "Respon WhatsApp",
      desc: locale === "en" ? "Instant Booking Support" : "Bantuan Cepat & Ramah",
    },
  ];

  return (
    <main>
      {/* Immersive Panoramic Hero Section */}
      <section
        className="hero"
        style={{
          backgroundImage: `linear-gradient(90deg, rgba(5, 42, 61, 0.62) 0%, rgba(5, 42, 61, 0.15) 75%), url('${site.heroImage}')`,
        }}
      >
        <div className="hero-content hero-fade-in" suppressHydrationWarning>
          <span className="hero-kicker">
            <Sparkles size={14} />
            {text(copy.eyebrow, locale)}
          </span>
          <h1>
            {text(copy.heroLine1, locale)}
            <br />
            <em>{text(copy.heroLine2, locale)}</em>
          </h1>
          <p>{text(copy.heroDescription, locale)}</p>
          <div className="hero-cta-group">
            <a className="button button-orange" href="#tours">
              {text(copy.browse, locale)}
              <ArrowRight size={16} />
            </a>
            <a
              className="button button-glass"
              href={whatsappHref(locale === "en" ? "Hello! Let’s plan my custom Bali trip." : "Halo! Saya ingin merencanakan tur kustom di Bali.")}
            >
              {locale === "en" ? "Chat on WhatsApp" : "Tanya via WhatsApp"}
            </a>
          </div>
        </div>

        <div className="hero-note">
          <span>08° 20′ S</span>
          <i />
        </div>
        <div className="hero-bottom-label">BALI · INDONESIA</div>

        {/* Animated Scroll Indicator at Center Bottom */}
        <a
          href="#highlights"
          className="hero-scroll-indicator"
          aria-label="Scroll down to explore"
        >
          <span className="scroll-text">SCROLL</span>
          <div className="scroll-arrow-wrap">
            <ChevronDown size={17} className="scroll-arrow-icon" />
          </div>
        </a>
      </section>

      {/* Floating Trust & Highlights Bar bridging Hero and Tour Grid */}
      <div id="highlights" className="hero-highlights-wrapper hero-fade-in-up" suppressHydrationWarning>
        <div className="hero-highlights-strip">
          {trustHighlights.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div key={idx} className="hero-highlight-item">
                <span className="highlight-icon">
                  <Icon size={18} />
                </span>
                <div className="highlight-text">
                  <strong>{item.title}</strong>
                  <small>{item.desc}</small>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Popular Tours Section (Top 3 is_populer Tours) */}
      <section className="section categories-section categories-overlap" id="tours">
        <div className="section-head">
          <SectionTitle
            eyebrow={locale === "en" ? "FIND YOUR KIND OF BALI" : "TEMUKAN BALI VERSI ANDA"}
            title={text(copy.popular, locale)}
          />
          <Link className="text-link" href={`/${locale}/tours`}>
            {text(copy.viewAll, locale)}
            <ArrowRight size={15} />
          </Link>
        </div>
        <div className="tour-grid">
          {featuredTours.map((t, i) => (
            <Link
              className="tour-card"
              data-aos="fade-up"
              data-aos-delay={i * 100}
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
                  <span className="eyebrow">{locale === "en" ? "POPULAR TOUR" : "TUR POPULER"}</span>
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

      {/* Why Choose Us Section */}
      <section className="why-section section">
        <div className="why-copy">
          <span className="eyebrow">{locale === "en" ? "A LITTLE MORE LOCAL" : "LEBIH DEKAT DENGAN LOKAL"}</span>
          <h2>{text(copy.why, locale)}</h2>
          <p>{text(copy.whyText, locale)}</p>
          <Link className="button button-orange" href={`/${locale}/about-us`}>
            {locale === "en" ? "Our story" : "Cerita kami"}
            <ArrowRight size={15} />
          </Link>
          <div className="why-metrics">
            <div className="why-metric-item">
              <strong>10k+</strong>
              <small>{locale === "en" ? "Happy Guests" : "Wisatawan Puas"}</small>
            </div>
            <div className="why-metric-item">
              <strong>100%</strong>
              <small>{locale === "en" ? "Local Experts" : "Pemandu Lokal"}</small>
            </div>
            <div className="why-metric-item">
              <strong>4.9★</strong>
              <small>{locale === "en" ? "Guest Rating" : "Rating Bintang"}</small>
            </div>
          </div>
        </div>
        <div className="reason-grid">
          {copy.reasons.map((r, i) => (
            <div
              className="reason-card"
              data-aos="fade-up"
              data-aos-delay={i * 75}
              suppressHydrationWarning
              key={r.title.en}
            >
              <span className="reason-icon">
                <ReasonIcon name={r.icon} />
              </span>
              <h3>{text(r.title, locale)}</h3>
              <p>{text(r.text, locale)}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Car Rental / Pricelist Section (2 Vehicles) */}
      <section className="section cars-section">
        <div className="section-head">
          <SectionTitle
            eyebrow={locale === "en" ? "ALL-INCLUSIVE FLEET & PRICELIST" : "PRICELIST LENGKAP & SUPIR"}
            title={text(copy.cars, locale)}
          />
          <Link className="text-link" href={`/${locale}/car-rental`}>
            {locale === "en" ? "View car pricelist" : "Lihat semua pricelist"}
            <ArrowRight size={15} />
          </Link>
        </div>
        <div className="car-grid car-grid-2">
          {cars.map((car, i) => (
            <article className="car-card" data-aos="fade-up" data-aos-delay={i * 100} suppressHydrationWarning key={car.id}>
              <div className="car-image">
                <LazyImage src={car.image} alt={text(car.title, locale)} />
                <span className="car-tag">
                  <Clock3 size={12} />
                  {locale === "en" ? "INCL. DRIVER & FUEL" : "TERMASUK DRIVER & BBM"}
                </span>
                {car.type && (
                  <span className="car-type-badge">
                    {text(car.type, locale)} · {car.capacity} {locale === "en" ? "pax" : "org"}
                  </span>
                )}
              </div>
              <div className="car-info">
                <h3>{text(car.title, locale)}</h3>
                <p>{text(car.description, locale)}</p>
                <ul className="feature-list">
                  {car.features.map((f) => (
                    <li key={f.en}>
                      <Check size={14} />
                      {text(f, locale)}
                    </li>
                  ))}
                </ul>
                <div className="car-price">
                  <strong>{money(car.price)}</strong>
                  <span>/{locale === "en" ? "day (incl. driver)" : "hari (termasuk supir)"}</span>
                  <a
                    href={whatsappHref(
                      locale === "en"
                        ? `Hello, I’m interested in renting the ${text(car.title, locale)} (${money(car.price)}/day) with private driver.`
                        : `Halo, saya tertarik sewa ${text(car.title, locale)} (${money(car.price)}/hari) lengkap dengan supir.`
                    )}
                    aria-label={`Book ${text(car.title, locale)}`}
                  >
                    <MoveUpRight size={18} />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Airport Transfer Promo Section */}
      <section className="section airport-promo-section" data-aos="fade-up" suppressHydrationWarning>
        <div className="airport-promo-card">
          <div className="airport-promo-copy">
            <span className="airport-promo-eyebrow">
              <Plane size={14} />
              {text(copy.airportTransfer.eyebrow, locale)}
            </span>
            <h2>{text(copy.airportTransfer.title, locale)}</h2>
            <p>{text(copy.airportTransfer.description, locale)}</p>
            <div className="airport-promo-price-row">
              <div className="airport-promo-price">
                <small>{locale === "en" ? "Starts from" : "Mulai dari"}</small>
                <strong>{money(minTransferPrice)}</strong>
                <span>/{locale === "en" ? "car · all-in" : "mobil · terima beres"}</span>
              </div>
              <Link className="button button-orange" href={`/${locale}/airport-transfer`}>
                {text(copy.airportTransfer.cta, locale)}
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>

          <div className="airport-promo-routes">
            <div className="airport-routes-header">
              <span>{locale === "en" ? "POPULAR ZONES FROM DPS AIRPORT" : "RUTE POPULER DARI BANDARA DPS"}</span>
            </div>
            <ul>
              {airportTransfers.map((item) => (
                <li key={item.id}>
                  <span className="route-dest">{item.destination}</span>
                  <span className="route-dots" />
                  <strong className="route-price">{money(item.price)}</strong>
                </li>
              ))}
            </ul>
            <div className="airport-routes-note">
              <Check size={14} />
              <span>
                {locale === "en"
                  ? "Private AC car, driver, fuel & airport parking included"
                  : "Termasuk mobil privat ber-AC, supir, BBM & parkir bandara"}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section
        className="cta-section"
        style={{
          backgroundImage: `linear-gradient(90deg, rgba(6, 45, 62, 0.72), rgba(6, 45, 62, 0.25)), url('${site.ctaImage}')`,
        }}
      >
        <div className="cta-content" data-aos="fade-up" suppressHydrationWarning>
          <span className="eyebrow">
            <Compass size={13} />
            {locale === "en" ? "TAILORED TO YOUR PACE" : "SESUAI RITME ANDA"}
          </span>
          <h2>{text(copy.cta, locale)}</h2>
          <p>{text(copy.ctaText, locale)}</p>
          <a
            className="button button-orange"
            href={whatsappHref(locale === "en" ? "Hello! I’d like to plan a Bali adventure." : "Halo! Saya ingin merencanakan petualangan Bali.")}
          >
            {locale === "en" ? "Book Your Adventure" : "Pesan Petualangan Anda"}
            <ArrowRight size={16} />
          </a>
        </div>
      </section>
    </main>
  );
}
