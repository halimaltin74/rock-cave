import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowUpRight,
  Check,
  ChevronRight,
  Globe2,
  Instagram,
  Mail,
  MapPinned,
  MessageCircle,
  Phone,
  Users,
} from "lucide-react";
import {
  amenityIcons,
  copy,
  hotel,
  locales,
  reservationPhoneUrl,
  rooms,
  whatsappUrl,
  type Locale,
} from "@/lib/content";

type PageProps = {
  params: { locale: Locale };
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export function generateMetadata({ params }: PageProps): Metadata {
  const isTr = params.locale === "tr";

  return {
    title: isTr
      ? "Göreme Rock Cave | Göreme Mağara Oteli"
      : "Göreme Rock Cave | Göreme Cave Hotel",
    description: isTr
      ? "Göreme Rock Cave için mağara ve taş süitler, teras, kahvaltı, Wi-Fi, otopark ve doğrudan rezervasyon."
      : "Cave and stone suites in central Göreme with terrace, breakfast, Wi-Fi, parking and direct reservation.",
    alternates: {
      canonical: `/${params.locale}`,
      languages: {
        tr: "/tr",
        en: "/en",
      },
    },
  };
}

function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

export default function LocalePage({ params }: PageProps) {
  const locale = isLocale(params.locale) ? params.locale : "tr";
  const t = copy[locale];
  const otherLocale = locale === "tr" ? "en" : "tr";
  const RatingIcon = amenityIcons.rating;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Hotel",
    name: hotel.name,
    alternateName: hotel.alternativeName,
    url: hotel.website,
    image: rooms.map((room) => room.image),
    telephone: hotel.phone,
    email: hotel.email,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Göreme",
      addressRegion: "Nevşehir",
      addressCountry: "TR",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: hotel.lat,
      longitude: hotel.lng,
    },
    amenityFeature: [
      "Breakfast",
      "Wi-Fi",
      "Terrace",
      "Airport transfer",
      "Parking",
    ].map((name) => ({
      "@type": "LocationFeatureSpecification",
      name,
      value: true,
    })),
    sameAs: [hotel.instagram],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main className="min-h-screen overflow-hidden bg-pearl">
        <header className="fixed inset-x-0 top-0 z-50 border-b border-ink/10 glass-nav">
          <div className="container-x flex h-16 items-center justify-between gap-4">
            <Link href={`/${locale}`} className="flex items-baseline gap-2">
              <span className="font-serif text-2xl font-semibold leading-none tracking-normal text-ink">
                Göreme Rock
              </span>
              <span className="hidden text-xs font-semibold uppercase tracking-[0.24em] text-moss sm:inline">
                Cave
              </span>
            </Link>
            <nav className="hidden items-center gap-7 text-sm font-medium text-ink/72 md:flex">
              {t.nav.map((item, index) => (
                <a key={item} href={`#${["rooms", "experiences", "reviews", "location"][index]}`} className="transition hover:text-clay">
                  {item}
                </a>
              ))}
            </nav>
            <div className="flex items-center gap-2">
              <Link
                href={`/${otherLocale}`}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink/15 text-ink transition hover:border-clay hover:text-clay"
                aria-label="Change language"
              >
                <Globe2 className="h-4 w-4" />
              </Link>
              <a
                href={reservationPhoneUrl}
                className="inline-flex h-10 items-center gap-2 rounded-full bg-ink px-4 text-sm font-semibold text-white shadow-soft transition hover:bg-clay"
              >
                <Phone className="h-4 w-4" />
                <span className="hidden sm:inline">{t.book}</span>
              </a>
            </div>
          </div>
        </header>

        <section className="hero-grid grid bg-ink pt-16 lg:grid-cols-[52%_48%]">
          <div className="flex items-center text-white">
            <div className="hero-copy mx-auto w-[min(620px,calc(100%-32px))] py-16 lg:mr-10 lg:py-24">
              <p className="mb-4 inline-flex rounded-full border border-white/25 bg-white/12 px-4 py-2 text-sm font-medium backdrop-blur">
                {t.heroLabel}
              </p>
              <h1 className="font-serif text-[4rem] font-semibold leading-[0.9] tracking-normal text-balance sm:text-7xl lg:text-[7.4rem]">
                {t.heroTitle}
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-white/88">
                {t.heroText}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={reservationPhoneUrl}
                  className="pulse-cta inline-flex h-12 items-center gap-2 rounded-full bg-white px-5 text-sm font-bold text-ink transition hover:-translate-y-0.5 hover:bg-copper"
                >
                  {t.heroCta}
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href="#rooms"
                  className="inline-flex h-12 items-center gap-2 rounded-full border border-white/35 px-5 text-sm font-bold text-white transition hover:bg-white/15"
                >
                  {t.secondaryCta}
                  <ChevronRight className="h-4 w-4" />
                </a>
              </div>

              <div className="hero-panel mt-9 rounded-lg border border-white/14 bg-white/[0.07] p-5">
                <div className="grid grid-cols-2 gap-3 text-sm text-white/82">
                {t.trust.map((item) => (
                  <div key={item} className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-copper" />
                    <span>{item}</span>
                  </div>
                ))}
                </div>
                <div className="mt-5 grid gap-2 border-t border-white/15 pt-5 text-sm">
                  <a href={`tel:${hotel.phone.replaceAll(" ", "")}`} className="flex items-center gap-2 text-white/88">
                    <Phone className="h-4 w-4 text-copper" />
                    {hotel.phone}
                  </a>
                  <a href={whatsappUrl} className="flex items-center gap-2 text-white/88">
                    <MessageCircle className="h-4 w-4 text-copper" />
                    {hotel.whatsapp}
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className="hero-photo-wrap relative min-h-[520px] overflow-hidden lg:min-h-[calc(min(840px,92vh)-4rem)]">
            <Image
              src="/rock-cave-goreme-hero.jpeg"
              alt="Göreme Rock Cave hotel facade"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 48vw"
              className="hero-photo"
            />
          </div>
        </section>

        <section className="border-b border-ink/10 bg-mist py-10">
          <div className="container-x grid gap-8 md:grid-cols-[0.9fr_1.1fr] md:items-center">
            <h2 className="reveal-soft font-serif text-4xl font-semibold leading-tight text-ink md:text-5xl">
              {t.quickTitle}
            </h2>
            <p className="reveal-soft text-base leading-8 text-ink/70">{t.quickText}</p>
          </div>
        </section>

        <section id="rooms" className="section-pad">
          <div className="container-x">
            <div className="mb-9 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div className="reveal-soft">
                <p className="text-sm font-bold uppercase tracking-[0.22em] text-clay">
                  {hotel.name}
                </p>
                <h2 className="mt-2 font-serif text-5xl font-semibold leading-tight text-ink md:text-6xl">
                  {t.roomsTitle}
                </h2>
              </div>
              <p className="reveal-soft max-w-xl text-base leading-8 text-ink/68">{t.roomsText}</p>
            </div>
            <div className="room-rail flex gap-5 overflow-x-auto pb-4">
              {rooms.map((room) => (
              <article
                key={room.name}
                  className="room-card reveal-soft w-[82vw] shrink-0 overflow-hidden rounded-lg border border-ink/10 bg-white shadow-soft sm:w-[420px]"
                >
                  <div className="relative aspect-[4/3]">
                    <Image
                      src={room.image}
                      alt={`${room.name} at Ada Cave Suites`}
                      fill
                      sizes="(max-width: 640px) 82vw, 420px"
                      className="object-cover"
                    />
                    <div className="room-detail-gallery absolute inset-x-3 bottom-3 rounded-lg border border-white/22 bg-ink/64 p-2 shadow-soft backdrop-blur-xl">
                      <p className="mb-2 px-1 text-xs font-bold uppercase tracking-[0.18em] text-white/78">
                        {locale === "tr" ? "Detay fotoğrafları" : "Detail photos"}
                      </p>
                      <div className="grid grid-cols-3 gap-2">
                        {room.gallery.map((image, index) => (
                          <div
                            key={image}
                            className="relative aspect-square overflow-hidden rounded-md border border-white/18 bg-white/10"
                          >
                            <Image
                              src={image}
                              alt={`${room.name} detail ${index + 1}`}
                              fill
                              sizes="120px"
                              className="room-detail-photo object-cover"
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="p-5">
                    <div className="mb-3 flex items-center justify-between gap-4 text-sm text-ink/62">
                      <span>{room.tag[locale]}</span>
                      <span className="inline-flex items-center gap-1">
                        <Users className="h-4 w-4" />
                        {room.guests} {t.guests}
                      </span>
                    </div>
                    <h3 className="font-serif text-3xl font-semibold text-ink">
                      {room.name}
                    </h3>
                    <a
                      href={whatsappUrl}
                      className="mt-5 inline-flex h-11 items-center gap-2 rounded-full bg-moss px-4 text-sm font-bold text-white transition hover:bg-clay"
                    >
                      {t.roomCta}
                      <MessageCircle className="h-4 w-4" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-ink py-16 text-white">
          <div className="container-x grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
            <div className="reveal-soft">
              <p className="text-sm font-bold uppercase tracking-[0.22em] text-copper">
                {t.book}
              </p>
              <h2 className="mt-2 font-serif text-5xl font-semibold leading-tight">
                {t.amenitiesTitle}
              </h2>
              <p className="mt-5 leading-8 text-white/68">{t.amenitiesText}</p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {t.amenities.map(([key, title, text]) => {
                const Icon = amenityIcons[key as keyof typeof amenityIcons];
                return (
                  <div key={key} className="reveal-soft rounded-lg border border-white/10 bg-white/[0.06] p-5 transition hover:-translate-y-1 hover:bg-white/[0.09]">
                    <Icon className="h-6 w-6 text-copper" />
                    <h3 className="mt-4 text-lg font-bold">{title}</h3>
                    <p className="mt-2 text-sm leading-6 text-white/66">{text}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section id="experiences" className="section-pad bg-mist">
          <div className="container-x grid gap-9 lg:grid-cols-[1fr_1fr] lg:items-center">
            <div className="reveal-soft relative min-h-[520px] overflow-hidden rounded-lg">
              <Image
                src="https://adacavesuites.com/en/assets/img/amenities/2.jpg"
                alt="Cappadocia experience near Ada Cave Suites"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="reveal-soft">
              <h2 className="font-serif text-5xl font-semibold leading-tight text-ink md:text-6xl">
                {t.experiencesTitle}
              </h2>
              <div className="mt-8 grid gap-4">
                {t.experiences.map(([title, text], index) => (
                  <div key={title} className="border-b border-ink/12 pb-4">
                    <div className="flex items-start gap-4">
                      <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-clay text-sm font-bold text-white">
                        {index + 1}
                      </span>
                      <div>
                        <h3 className="text-xl font-bold text-ink">{title}</h3>
                        <p className="mt-2 leading-7 text-ink/65">{text}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="reviews" className="section-pad">
          <div className="container-x">
            <div className="reveal-soft mx-auto max-w-3xl text-center">
              <p className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.22em] text-clay">
                <RatingIcon className="h-4 w-4" />
                Tripadvisor
              </p>
              <h2 className="mt-3 font-serif text-5xl font-semibold leading-tight text-ink md:text-6xl">
                {t.reviewsTitle}
              </h2>
              <p className="mt-5 leading-8 text-ink/68">{t.reviewsText}</p>
            </div>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {t.reviews.map(([title, text]) => (
                <article key={title} className="reveal-soft rounded-lg border border-ink/10 bg-white p-6 shadow-soft transition hover:-translate-y-1 hover:border-clay/40">
                  <div className="mb-4 flex gap-1 text-copper">
                    {Array.from({ length: 5 }).map((_, index) => (
                      <RatingIcon key={index} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <h3 className="text-xl font-bold text-ink">{title}</h3>
                  <p className="mt-3 leading-7 text-ink/66">{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="location" className="bg-moss py-16 text-white">
          <div className="container-x grid gap-8 md:grid-cols-[1fr_0.8fr] md:items-center">
            <div className="reveal-soft">
              <p className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.22em] text-copper">
                <MapPinned className="h-4 w-4" />
                Göreme
              </p>
              <h2 className="mt-3 font-serif text-5xl font-semibold leading-tight">
                {t.locationTitle}
              </h2>
              <p className="mt-5 max-w-2xl leading-8 text-white/74">{t.locationText}</p>
            </div>
            <div className="reveal-soft rounded-lg border border-white/14 bg-white/10 p-5">
              <div className="space-y-4 text-sm text-white/82">
                <p className="flex items-center gap-2">
                  <MapPinned className="h-4 w-4 text-copper" />
                  {hotel.address}
                </p>
                <a className="flex items-center gap-2" href={`mailto:${hotel.email}`}>
                  <Mail className="h-4 w-4 text-copper" />
                  {hotel.email}
                </a>
                <a className="flex items-center gap-2" href={hotel.instagram}>
                  <Instagram className="h-4 w-4 text-copper" />
                  @adacavesuites
                </a>
              </div>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${hotel.lat},${hotel.lng}`}
                className="mt-6 inline-flex h-11 items-center gap-2 rounded-full bg-white px-4 text-sm font-bold text-ink transition hover:bg-copper"
              >
                Google Maps
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </section>

        <section className="bg-copper py-10 text-ink">
          <div className="container-x flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <div className="max-w-3xl">
              <h2 className="font-serif text-4xl font-semibold leading-tight">
                {t.calloutTitle}
              </h2>
              <p className="mt-3 leading-7 text-ink/76">{t.calloutText}</p>
            </div>
            <a
              href={reservationPhoneUrl}
              className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-ink px-5 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-moss"
            >
              <Phone className="h-4 w-4" />
              {hotel.phone}
            </a>
          </div>
        </section>

        <footer className="bg-ink py-10 text-white">
          <div className="container-x flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="font-serif text-3xl font-semibold">{hotel.name}</p>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-white/56">{t.footerNote}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a href={reservationPhoneUrl} className="inline-flex h-11 items-center gap-2 rounded-full bg-white px-4 text-sm font-bold text-ink">
                {t.book}
                <Phone className="h-4 w-4" />
              </a>
              <a href={whatsappUrl} className="inline-flex h-11 items-center gap-2 rounded-full border border-white/20 px-4 text-sm font-bold">
                {t.whatsapp}
                <MessageCircle className="h-4 w-4" />
              </a>
            </div>
          </div>
        </footer>
      </main>
    </>
  );
}
