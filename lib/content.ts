import {
  BedDouble,
  Bus,
  CalendarCheck,
  Car,
  Coffee,
  MapPin,
  Mountain,
  Sparkles,
  Star,
  Utensils,
  Wifi,
} from "lucide-react";

export const locales = ["tr", "en"] as const;
export type Locale = (typeof locales)[number];

export const reservationPhoneUrl = "tel:+903842713577";
export const whatsappUrl =
  "https://wa.me/905013485324?text=Hello,%20I%20would%20like%20to%20rent%20a%20room%20at%20your%20hotel,%20can%20I%20get%20information?";

export const hotel = {
  name: "Göreme Rock Cave",
  alternativeName: "Ada Cave Suites",
  phone: "+90 (384) 271 35 77",
  whatsapp: "+90 (501) 348 5324",
  email: "info@adacavesuites.com",
  address: "Göreme, Nevşehir, Türkiye",
  lat: 38.6449045,
  lng: 34.8293339,
  website: "https://adacavesuites.com",
  instagram: "https://www.instagram.com/adacavesuites/",
};

export const rooms = [
  {
    name: "Deluxe Cave Suites",
    image: "https://adacavesuites.com/en/assets/img/rooms/1.jpg",
    gallery: [
      "https://adacavesuites.com/en/assets/img/deluxe-cave-suite/1.jpg",
      "https://adacavesuites.com/en/assets/img/deluxe-cave-suite/2.jpg",
      "https://adacavesuites.com/en/assets/img/deluxe-cave-suite/3.jpg",
    ],
    guests: "2",
    tag: { tr: "Mağara süit", en: "Cave suite" },
  },
  {
    name: "Deluxe Stone Rooms",
    image: "https://adacavesuites.com/en/assets/img/rooms/2.jpg",
    gallery: [
      "https://adacavesuites.com/en/assets/img/deluxe-stone-room/1.jpg",
      "https://adacavesuites.com/en/assets/img/deluxe-stone-room/2.jpg",
      "https://adacavesuites.com/en/assets/img/deluxe-stone-room/3.jpg",
    ],
    guests: "2",
    tag: { tr: "Taş oda", en: "Stone room" },
  },
  {
    name: "Deluxe Stone Suite",
    image: "https://adacavesuites.com/en/assets/img/rooms/3.jpg",
    gallery: [
      "https://adacavesuites.com/en/assets/img/deluxe-stone-suite/1.jpg",
      "https://adacavesuites.com/en/assets/img/deluxe-stone-suite/2.jpg",
      "https://adacavesuites.com/en/assets/img/deluxe-stone-suite/3.jpg",
    ],
    guests: "2",
    tag: { tr: "Taş süit", en: "Stone suite" },
  },
  {
    name: "Family Stone Suite",
    image: "https://adacavesuites.com/en/assets/img/rooms/4.jpg",
    gallery: [
      "https://adacavesuites.com/en/assets/img/family-stone-suite/1.jpg",
      "https://adacavesuites.com/en/assets/img/family-stone-suite/2.jpg",
      "https://adacavesuites.com/en/assets/img/family-stone-suite/3.jpg",
    ],
    guests: "4",
    tag: { tr: "Aile süiti", en: "Family suite" },
  },
  {
    name: "King Cave Suite",
    image: "https://adacavesuites.com/en/assets/img/rooms/5.jpg",
    gallery: [
      "https://adacavesuites.com/en/assets/img/king-cave-suite/1.jpg",
      "https://adacavesuites.com/en/assets/img/king-cave-suite/2.jpg",
      "https://adacavesuites.com/en/assets/img/king-cave-suite/3.jpg",
    ],
    guests: "2",
    tag: { tr: "Premium mağara", en: "Premium cave" },
  },
  {
    name: "Queen Cave Suite",
    image: "https://adacavesuites.com/en/assets/img/rooms/6.jpg",
    gallery: [
      "https://adacavesuites.com/en/assets/img/queen-cave-suite/1.jpg",
      "https://adacavesuites.com/en/assets/img/queen-cave-suite/2.jpg",
      "https://adacavesuites.com/en/assets/img/queen-cave-suite/3.jpg",
    ],
    guests: "2",
    tag: { tr: "Mağara süit", en: "Cave suite" },
  },
  {
    name: "Stone Rooms",
    image: "https://adacavesuites.com/en/assets/img/rooms/7.jpg",
    gallery: [
      "https://adacavesuites.com/en/assets/img/stone-room/1.jpg",
      "https://adacavesuites.com/en/assets/img/stone-room/2.jpg",
      "https://adacavesuites.com/en/assets/img/stone-room/3.jpg",
    ],
    guests: "2",
    tag: { tr: "Taş oda", en: "Stone room" },
  },
  {
    name: "Superior Stone Suites",
    image: "https://adacavesuites.com/en/assets/img/rooms/8.jpg",
    gallery: [
      "https://adacavesuites.com/en/assets/img/superior-stone-suite/1.jpg",
      "https://adacavesuites.com/en/assets/img/superior-stone-suite/2.jpg",
      "https://adacavesuites.com/en/assets/img/superior-stone-suite/3.jpg",
    ],
    guests: "2",
    tag: { tr: "Superior süit", en: "Superior suite" },
  },
  {
    name: "Triple Stone Suite",
    image: "https://adacavesuites.com/en/assets/img/rooms/9.jpg",
    gallery: [
      "https://adacavesuites.com/en/assets/img/triple-stone-suite/1.jpg",
      "https://adacavesuites.com/en/assets/img/triple-stone-suite/2.jpg",
      "https://adacavesuites.com/en/assets/img/triple-stone-suite/3.jpg",
    ],
    guests: "3",
    tag: { tr: "Üç kişilik", en: "Triple suite" },
  },
];

export const amenityIcons = {
  breakfast: Coffee,
  wifi: Wifi,
  terrace: Mountain,
  airport: Bus,
  tours: MapPin,
  atv: Sparkles,
  night: Utensils,
  parking: Car,
  booking: CalendarCheck,
  rooms: BedDouble,
  rating: Star,
};

export const copy = {
  tr: {
    nav: ["Odalar", "Deneyimler", "Yorumlar", "Konum"],
    book: "Oteli Ara",
    whatsapp: "WhatsApp",
    heroLabel: "Göreme merkezde mağara ve taş süitler",
    heroTitle: "Göreme Rock Cave",
    heroText:
      "Kapadokya'nın kaya dokusunu modern konforla buluşturan, teras manzarası ve doğrudan rezervasyon akışıyla tasarlanmış premium konaklama deneyimi.",
    heroCta: "Oteli Ara",
    secondaryCta: "Odaları Gör",
    trust: ["Resmi site doğrulandı", "Ücretsiz kahvaltı", "Wi-Fi", "Otopark", "Teras"],
    quickTitle: "Göreme'de konum, manzara ve hızlı rezervasyon tek ekranda.",
    quickText:
      "Araştırmada Ada Cave Suites ile ilişkili görünen tesis, bu sitede misafire dönük marka olarak Göreme Rock Cave adıyla sunulur.",
    roomsTitle: "Suites & Rooms",
    roomsText:
      "Resmi sitede listelenen dokuz oda kategorisi. Fotoğraflar resmi Ada Cave Suites kaynaklarından referanslanır.",
    guests: "misafir",
    roomCta: "Bu odayı sor",
    amenitiesTitle: "Konaklamayı Kolaylaştıran Detaylar",
    amenitiesText:
      "Kahvaltıdan havalimanı transferine, tur planlamasından otoparka kadar rezervasyon kararını hızlandıran temel bilgiler.",
    amenities: [
      ["breakfast", "Kahvaltı", "Güne terasta Kapadokya ritmiyle başlayın."],
      ["wifi", "Wi-Fi", "Odalar ve ortak alanlar için bağlantı."],
      ["terrace", "Teras", "Göreme'nin kaya dokusuna bakan açık alan."],
      ["airport", "Transfer", "Havalimanı ulaşımı için destek."],
      ["tours", "Turlar", "Vadi, müze ve balon deneyimleri için yönlendirme."],
      ["atv", "ATV turu", "Kapadokya rotaları için aktivite desteği."],
      ["night", "Türk gecesi", "Akşam deneyimleri için concierge desteği."],
      ["parking", "Otopark", "Araçla gelen misafirler için pratik çözüm."],
    ],
    experiencesTitle: "Kapadokya Planı",
    experiences: [
      ["Göreme Open Air Museum", "Kaya kiliseleri ve freskleriyle bölgenin en güçlü kültür durağı."],
      ["Love Valley", "Gün batımı, yürüyüş ve fotoğraf rotaları için klasik Göreme vadisi."],
      ["Göreme National Park", "UNESCO çevresinde vadiler, panoramik tepeler ve yürüyüş hatları."],
      ["Göreme Roman Castle", "Merkezde kısa yürüyüşle erişilen kaya oluşumu ve seyir noktası."],
    ],
    reviewsTitle: "Misafir Sinyalleri",
    reviewsText:
      "Tripadvisor ve otel listeleme kaynaklarında konum, hizmet, temizlik ve kahvaltı başlıkları öne çıkıyor.",
    reviews: [
      ["Konum", "Göreme merkez deneyimine yakınlık ve teras manzarası sık vurgulanan güçlü taraf."],
      ["Hizmet", "Yorum snippet'lerinde yardımsever ekip ve hızlı iletişim öne çıkıyor."],
      ["Kahvaltı", "Kahvaltı ve temiz oda deneyimi rezervasyon güvenini destekleyen tekrar eden başlıklar."],
    ],
    locationTitle: "Göreme'nin İçinde",
    locationText:
      "Resmi kaynaklarda Göreme / Nevşehir olarak geçen tesis, vadiler ve açık hava müzesi için kısa sürüş mesafesinde konumlanır.",
    footerNote:
      "Bu demo sitede Instagram görselleri indirilmedi veya gömülmedi. Oda görselleri resmi adacavesuites.com URL'lerinden referanslanır.",
    calloutTitle: "Sen ara, Reservoice rezervasyonu yapsın.",
    calloutText:
      "İnternetten rezervasyon yerine doğrudan otel numarasıyla iletişime geç. Reservoice ekibi rezervasyon sürecini senin adına kolaylaştırsın.",
  },
  en: {
    nav: ["Rooms", "Experiences", "Reviews", "Location"],
    book: "Call Hotel",
    whatsapp: "WhatsApp",
    heroLabel: "Cave and stone suites in central Göreme",
    heroTitle: "Göreme Rock Cave",
    heroText:
      "A premium Cappadocia stay shaped around cave texture, modern comfort, terrace views and a direct reservation flow.",
    heroCta: "Call Hotel",
    secondaryCta: "View Rooms",
    trust: ["Official site verified", "Free breakfast", "Wi-Fi", "Parking", "Terrace"],
    quickTitle: "Location, views and booking clarity in one mobile-first page.",
    quickText:
                "The Göreme Rock Cave name is used as the guest-facing brand for this site; Ada Cave Suites remains noted as an alternate researched identity.",
    roomsTitle: "Suites & Rooms",
    roomsText:
      "Nine room categories listed by the official site. Images are referenced from official Ada Cave Suites sources.",
    guests: "guests",
    roomCta: "Ask for this room",
    amenitiesTitle: "Details That Make Booking Easier",
    amenitiesText:
      "The decision-critical basics, from breakfast and airport transfer to tour planning and parking.",
    amenities: [
      ["breakfast", "Breakfast", "Start the day with a Cappadocia terrace rhythm."],
      ["wifi", "Wi-Fi", "Connection for rooms and shared spaces."],
      ["terrace", "Terrace", "Outdoor space facing Göreme's rock texture."],
      ["airport", "Transfer", "Support for airport transportation."],
      ["tours", "Tours", "Guidance for valleys, museums and balloon experiences."],
      ["atv", "ATV tour", "Activity support for Cappadocia routes."],
      ["night", "Turkish night", "Concierge support for evening experiences."],
      ["parking", "Parking", "Practical arrival for guests with cars."],
    ],
    experiencesTitle: "Cappadocia Plan",
    experiences: [
      ["Göreme Open Air Museum", "A major cultural stop with rock churches and frescoes."],
      ["Love Valley", "A classic Göreme valley for sunset, walks and photography."],
      ["Göreme National Park", "UNESCO-area valleys, panoramic hills and walking routes."],
      ["Göreme Roman Castle", "A central rock formation and lookout reached by a short walk."],
    ],
    reviewsTitle: "Guest Signals",
    reviewsText:
      "Tripadvisor and hotel listing sources repeatedly surface location, service, cleanliness and breakfast.",
    reviews: [
      ["Location", "Central Göreme access and terrace views are frequently highlighted strengths."],
      ["Service", "Review snippets emphasize helpful staff and fast communication."],
      ["Breakfast", "Breakfast and clean rooms are recurring confidence signals for bookings."],
    ],
    locationTitle: "Inside Göreme",
    locationText:
      "Official sources place the hotel in Göreme / Nevşehir, a short drive from valleys and the open air museum.",
    footerNote:
      "Instagram images were not downloaded or embedded in this demo. Room images are referenced from official adacavesuites.com URLs.",
    calloutTitle: "You call, Reservoice handles the booking.",
    calloutText:
      "Instead of an online booking flow, guests contact the hotel directly by phone while Reservoice supports the reservation process.",
  },
} as const;
