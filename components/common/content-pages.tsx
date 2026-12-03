"use client";

import { useState } from "react";
import Link from "next/link";
import sanitizeHtml from "sanitize-html";
import { ArrowRight, ArrowUpRight, CarFront, Check, Clock3, Info, MapPin, Sunrise, Users, ZoomIn } from "lucide-react";
import tours from "@/src/data/tours.json";
import cars from "@/src/data/cars.json";
import generalNotes from "@/src/data/general-notes.json";
import pages from "@/src/data/pages.json";
import site from "@/src/data/site.json";
import { SectionTitle } from "@/components/layout/site-shell";
import { money, tourHref, whatsappHref } from "@/lib/site-utils";
import { text, type Locale } from "@/lib/localization";
import { LazyImage } from "@/components/ui/lazy-image";
import { ImageLightbox } from "@/components/ui/image-lightbox";

export function TourPage({ locale, slug }: { locale: Locale; slug: string }) {
  const [lightboxImage, setLightboxImage] = useState<{ src: string; title?: string; description?: string } | null>(null);
  const [selectedVehicle, setSelectedVehicle] = useState<"standard" | "hiace">("standard");

  const tour = tours.find((t) => t.slug === slug);
  if (!tour)
    return (
      <main className="not-found">
        <span className="eyebrow">404</span>
        <h1>{locale === "en" ? "We couldn’t find that tour." : "Tur tidak ditemukan."}</h1>
        <Link className="button button-orange" href={`/${locale}`}>
          {locale === "en" ? "Back home" : "Kembali"}
        </Link>
      </main>
    );

  const hasHiace = Boolean(tour.priceIncludeCar && tour.priceIncludeCar.hiace);
  const activePrice =
    selectedVehicle === "hiace" && tour.priceIncludeCar?.hiace
      ? tour.priceIncludeCar.hiace
      : tour.price;
  const activeVehicleLabel =
    selectedVehicle === "hiace" && hasHiace
      ? locale === "en"
        ? "Toyota Hiace (up to 10 guests)"
        : "Toyota Hiace (hingga 10 orang)"
      : locale === "en"
      ? "Standard Car · Toyota Rush (up to 5 guests)"
      : "Mobil Standar · Toyota Rush (hingga 5 orang)";

  const related = tours.filter((t) => t.id !== tour.id).slice(0, 3);
  const safeHtml = sanitizeHtml(text(tour.content, locale), {
    allowedTags: sanitizeHtml.defaults.allowedTags.concat(["img"]),
    allowedAttributes: {
      ...sanitizeHtml.defaults.allowedAttributes,
      img: ["src", "alt", "width", "height"],
      a: ["href", "name", "target"],
    },
    allowedSchemes: ["http", "https", "mailto"],
  });

  return (
    <main className="inner-page">
      <div
        className="detail-banner"
        style={{
          backgroundImage: `linear-gradient(0deg,rgba(4,35,49,.78),rgba(4,35,49,.12)),url('${tour.banner}')`,
        }}
      >
        <div className="detail-title">
          <div className="breadcrumbs">
            <Link href={`/${locale}`}>{locale === "en" ? "Home" : "Beranda"}</Link>
            <span>/</span>
            <Link href={`/${locale}/tours`}>{locale === "en" ? "Tour Packages" : "Paket Tur"}</Link>
          </div>
          <span className="eyebrow">{locale === "en" ? "PRIVATE TOUR PACKAGE · BALI" : "PAKET TUR PRIVAT · BALI"}</span>
          <h1>{text(tour.title, locale)}</h1>
          <p>{text(tour.shortDescription, locale)}</p>
          <div className="detail-meta-pills">
            {tour.price && (
              <div className="detail-price-pill">
                <span className="detail-price-from">{locale === "en" ? "Starts from" : "Mulai dari"}</span>
                <strong className="detail-price-val">{money(tour.price)}</strong>
                <span className="detail-price-unit">/{tour.priceUnit ? text(tour.priceUnit, locale) : (locale === "en" ? "car" : "mobil")}</span>
              </div>
            )}
            {tour.duration && (
              <div className="detail-duration-pill">
                <Clock3 size={15} />
                <span>{text(tour.duration, locale)}</span>
              </div>
            )}
            {tour.startTime && (
              <div className="detail-duration-pill detail-start-pill">
                <Sunrise size={15} />
                <span>
                  {locale === "en" ? `Start ${tour.startTime} WITA` : `Berangkat ${tour.startTime} WITA`}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      <article className="article-layout">
        <div>
          <div className="article-content" dangerouslySetInnerHTML={{ __html: safeHtml }} />

          {tour.itinerary && tour.itinerary.length > 0 && (
            <section className="tour-experience-section">
              <div className="experience-head">
                <span className="eyebrow">
                  {locale === "en" ? "WHAT'S INCLUDED & ITINERARY" : "RENCANA PERJALANAN & DESTINASI"}
                </span>
                <h2>{locale === "en" ? "Places you'll visit" : "Destinasi yang akan dikunjungi"}</h2>
              </div>
              <div className="experience-grid">
                {tour.itinerary.map((item, i) => (
                  <div
                    className="experience-card clickable"
                    key={i}
                    onClick={() =>
                      setLightboxImage({
                        src: item.thumbnail,
                        title: text(item.title, locale),
                        description: text(item.description, locale),
                      })
                    }
                  >
                    <div className="experience-thumb">
                      <LazyImage src={item.thumbnail} alt={text(item.title, locale)} />
                      <span className="experience-thumb-badge" title={locale === "en" ? "Click to view photo" : "Klik untuk perbesar"}>
                        <ZoomIn size={14} />
                      </span>
                    </div>
                    <div className="experience-body">
                      <h3>{text(item.title, locale)}</h3>
                      <p>{text(item.description, locale)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Static General Notes shown uniformly across every tour */}
          <section className="general-notes-section">
            <div className="general-notes-card">
              <div className="general-notes-head">
                <span className="general-notes-icon">
                  <Info size={18} />
                </span>
                <div>
                  <span className="eyebrow">{text(generalNotes.subtitle, locale)}</span>
                  <h2>{text(generalNotes.title, locale)}</h2>
                </div>
              </div>
              <ul className="general-notes-list">
                {generalNotes.items.map((note, idx) => (
                  <li key={idx}>
                    <Check size={15} />
                    <span>{text(note, locale)}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </div>

        <aside className="booking-card">
          {tour.price && (
            <div className="booking-price-header">
              <span className="eyebrow">{locale === "en" ? "PRIVATE TOUR PRICING" : "HARGA PAKET TUR PRIVAT"}</span>
              <div className="booking-main-price">
                <strong>{money(activePrice)}</strong>
                <span>/{tour.priceUnit ? text(tour.priceUnit, locale) : (locale === "en" ? "car" : "mobil")}</span>
              </div>
              <span className="booking-price-sub">
                {locale === "en" ? "✓ Incl. Car, Petrol & Local Driver" : "✓ Termasuk Mobil, BBM & Supir Lokal"}
              </span>

              <div className="booking-meta-chips">
                {tour.duration && (
                  <div className="booking-duration">
                    <Clock3 size={14} />
                    <span>
                      {locale === "en" ? "Duration:" : "Durasi:"} <strong>{text(tour.duration, locale)}</strong>
                    </span>
                  </div>
                )}
                {tour.startTime && (
                  <div className="booking-duration booking-start-chip">
                    <Sunrise size={14} />
                    <span>
                      {locale === "en" ? "Start Time:" : "Jam Jemput:"} <strong>{tour.startTime} WITA</strong>
                    </span>
                  </div>
                )}
              </div>

              {/* Interactive Vehicle Price Selector (Standard vs Hiace) */}
              {hasHiace && (
                <div className="booking-car-selector">
                  <span className="booking-selector-label">
                    {locale === "en" ? "Choose Your Vehicle" : "Pilih Kendaraan"}
                  </span>
                  <button
                    type="button"
                    className={`booking-car-option ${selectedVehicle === "standard" ? "is-active" : ""}`}
                    onClick={() => setSelectedVehicle("standard")}
                  >
                    <div className="car-option-left">
                      <CarFront size={16} />
                      <div>
                        <strong>{locale === "en" ? "Standard Car (Rush)" : "Mobil Standar (Rush)"}</strong>
                        <small>{locale === "en" ? "Up to 5 guests" : "Maks. 5 penumpang"}</small>
                      </div>
                    </div>
                    <span className="car-option-price">{money(tour.price)}</span>
                  </button>

                  <button
                    type="button"
                    className={`booking-car-option ${selectedVehicle === "hiace" ? "is-active" : ""}`}
                    onClick={() => setSelectedVehicle("hiace")}
                  >
                    <div className="car-option-left">
                      <Users size={16} />
                      <div>
                        <strong>Toyota Hiace</strong>
                        <small>{locale === "en" ? "Up to 10 guests · Special Rate" : "Maks. 10 penumpang · Harga Khusus"}</small>
                      </div>
                    </div>
                    <span className="car-option-price">{money(tour.priceIncludeCar!.hiace)}</span>
                  </button>
                </div>
              )}

              <div className="booking-divider" />
            </div>
          )}

          <span className="eyebrow">BALI ESCAPE</span>
          <h3>{locale === "en" ? "Make this your Bali story" : "Jadikan ini kisah Bali Anda"}</h3>
          <p>{locale === "en" ? "Entrance tickets are excluded. Chat with our team to customize pickup times or stops." : "Harga belum termasuk tiket masuk wisata. Hubungi kami untuk atur jam jemput atau rute khusus."}</p>
          <a
            className="button button-orange full-button"
            href={whatsappHref(
              locale === "en"
                ? `Hello, I’m interested in booking ${text(tour.title, locale)} with ${activeVehicleLabel} (${money(activePrice)}/car). Could you share availability?`
                : `Halo, saya tertarik memesan ${text(tour.title, locale)} dengan ${activeVehicleLabel} (${money(activePrice)}/mobil). Apakah tersedia?`
            )}
          >
            {locale === "en" ? "Book this tour" : "Pesan tur ini"}
            <ArrowUpRight size={16} />
          </a>
          <small>
            <MapPin size={13} /> Bali, Indonesia
          </small>
        </aside>
      </article>

      {related.length > 0 && (
        <section className="section related-section">
          <SectionTitle
            eyebrow={locale === "en" ? "KEEP EXPLORING" : "LANJUTKAN JELAJAH"}
            title={locale === "en" ? "You might also love" : "Mungkin Anda juga suka"}
          />
          <div className="tour-grid">
            {related.map((t) => (
              <Link className="tour-card" key={t.id} href={tourHref(locale, t.slug)}>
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
                    <span className="eyebrow">{locale === "en" ? "BALI TOUR" : "TUR BALI"}</span>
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
                  <div className="tour-card-footer">
                    <div className="tour-price-info">
                      <small>{locale === "en" ? "Starts from" : "Mulai dari"}</small>
                      <strong>{money(t.price)}</strong>
                      <span>/{t.priceUnit ? text(t.priceUnit, locale) : (locale === "en" ? "car" : "mobil")}</span>
                    </div>
                    <span className="text-link">
                      {locale === "en" ? "Discover" : "Jelajahi"}
                      <ArrowRight size={15} />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Lightbox / Fancybox Modal */}
      <ImageLightbox
        isOpen={!!lightboxImage}
        onClose={() => setLightboxImage(null)}
        image={lightboxImage}
      />
    </main>
  );
}

export function CarRentalPage({ locale }: { locale: Locale }) {
  return (
    <main className="inner-page">
      <div className="simple-banner">
        <span className="eyebrow">
          {locale === "en" ? "BALI PRIVATE CAR PRICELIST · ALL INCLUSIVE" : "PRICELIST MOBIL BALI · SUDAH TERMASUK SUPIR"}
        </span>
        <h1>{locale === "en" ? "Car Pricelist" : "Pricelist Mobil"}</h1>
        <p>
          {locale === "en"
            ? "All prices include clean AC private car, professional local driver, fuel, and parking fees."
            : "Semua harga sudah termasuk mobil privat ber-AC, supir lokal berpengalaman, BBM, dan biaya parkir."}
        </p>
      </div>
      <section className="section listing-section">
        <div className="car-grid car-grid-2">
          {cars.map((car) => (
            <article className="car-card rental-card" key={car.id}>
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
                <h2>{text(car.title, locale)}</h2>
                <p>{text(car.description, locale)}</p>
                <ul className="feature-list">
                  {car.features.map((f) => (
                    <li key={f.en}>
                      <Check size={15} />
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
                        ? `Hello, I’d like to book ${text(car.title, locale)} (${money(car.price)}/day) with driver.`
                        : `Halo, saya ingin memesan sewa ${text(car.title, locale)} (${money(car.price)}/hari) termasuk supir.`
                    )}
                    aria-label={`Book ${text(car.title, locale)}`}
                  >
                    <ArrowUpRight size={18} />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

export function AboutPage({ locale }: { locale: Locale }) {
  const p = pages.about;
  return (
    <main className="inner-page">
      <div
        className="about-hero"
        style={{
          backgroundImage: `linear-gradient(90deg,rgba(4,39,57,.72),rgba(4,39,57,.08)),url('${site.ctaImage}')`,
        }}
      >
        <span className="eyebrow">A LOCAL WAY TO SEE BALI</span>
        <h1>{text(p.title, locale)}</h1>
        <p>{text(p.intro, locale)}</p>
      </div>
      <section className="story-section section">
        <div className="story-image">
          <LazyImage
            src="https://commons.wikimedia.org/wiki/Special:FilePath/Tanah-Lot_Bali_Indonesia_Pura-Tanah-Lot-01.jpg?width=1100"
            alt="Bali coastline"
          />
        </div>
        <div>
          <span className="eyebrow">{locale === "en" ? "OUR STORY" : "CERITA KAMI"}</span>
          <h2>{locale === "en" ? "A little local insight goes a long way." : "Wawasan lokal membawa perjalanan lebih jauh."}</h2>
          <p>{text(p.story, locale)}</p>
          <Link className="button button-orange" href={`/${locale}/contact`}>
            {locale === "en" ? "Let’s plan together" : "Rencanakan bersama"}
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </main>
  );
}

export function ContactPage({ locale }: { locale: Locale }) {
  const p = pages.contact;
  return (
    <main className="inner-page">
      <div className="simple-banner">
        <span className="eyebrow">WE’RE HERE TO HELP</span>
        <h1>{text(p.title, locale)}</h1>
        <p>{text(p.text, locale)}</p>
      </div>
      <section className="contact-layout section">
        <div className="contact-info">
          <a
            className="contact-row"
            href={whatsappHref(locale === "en" ? "Hello! I’d like to plan a Bali trip." : "Halo! Saya ingin merencanakan perjalanan ke Bali.")}
          >
            <span className="reason-icon">
              <MapPin />
            </span>
            <span>
              <small>WHATSAPP</small>
              <b>{site.whatsapp}</b>
            </span>
            <ArrowUpRight />
          </a>
          <a className="contact-row" href={`mailto:${site.email}`}>
            <span className="reason-icon">
              <MapPin />
            </span>
            <span>
              <small>EMAIL</small>
              <b>{site.email}</b>
            </span>
            <ArrowUpRight />
          </a>
          <div className="contact-row">
            <span className="reason-icon">
              <MapPin />
            </span>
            <span>
              <small>{locale === "en" ? "ADDRESS" : "ALAMAT"}</small>
              <b>{site.address}</b>
            </span>
          </div>
          {site.mapEmbedUrl ? (
            <iframe
              className="map-placeholder map-frame"
              title={locale === "en" ? "Bali office map" : "Peta kantor Bali"}
              src={site.mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          ) : (
            <div className="map-placeholder">
              <MapPin size={28} />
              <span>{locale === "en" ? "Map embed can be configured in src/data/site.json" : "Peta dapat dikonfigurasi di src/data/site.json"}</span>
            </div>
          )}
        </div>
        <div className="contact-photo" style={{ backgroundImage: `url('${site.heroImage}')` }}>
          <span>{locale === "en" ? "See you in Bali" : "Sampai jumpa di Bali"}</span>
        </div>
      </section>
    </main>
  );
}
