export type Service = {
  slug: string
  name: string
  short: string
  benefits: string[]
  bullets: string[]
  image?: string
  icon?: string
  faqs?: { q: string; a: string }[]
  seo?: string
  hidden?: boolean
}

export const SERVICES: Service[] = [
  {
    slug: "comarch-xl",
    icon: "/icons/comarch-xl.svg",
    name: "Comarch ERP XL",
    short: "ERP dla produkcji, handlu i usług – elastyczny i skalowalny.",
    benefits: [
      "Mapowanie procesów i szybkie wdrożenie",
      "Rozszerzenia szyte na miarę",
      "Integracje z MES, WMS i BI"
    ],
    bullets: [
      "On-premise lub w zdalnej serwerowni",
      "Raporty KPI dla zarządu",
      "Automatyzacje obiegów (BPM)"
    ],
    faqs: [
      { q: "Dla kogo jest Comarch XL?", a: "Dla firm produkcyjnych, handlowych i usługowych, które potrzebują ERP rosnącego z biznesem." },
      { q: "Czy działa w chmurze?", a: "Tak. Możemy wdrożyć lokalnie lub w zdalnej serwerowni na maszynach wirtualnych dobranych do obciążenia." }
    ],
    seo: "Wdrożenia Comarch XL nastawione na efekt: krótszy czas realizacji, mniej pracy ręcznej i czytelne KPI dla kierownictwa."
  },
  {
    slug: "comarch-optima",
    icon: "/icons/comarch-optima.svg",
    name: "Comarch ERP Optima",
    short: "Księgowość, Kadry i Płace, Handel — szybki start dla MŚP.",
    benefits: [
      "Gotowe moduły i konfiguracje",
      "Integracje z e-commerce i bankami",
      "Automatyzacje księgowe i magazynowe"
    ],
    bullets: [
      "Analiza, wdrożenie, szkolenia",
      "Migracje danych i obieg dokumentów",
      "Stałe wsparcie i SLA"
    ],
    faqs: [
      { q: "Jak szybko można wystartować?", a: "Często w kilka tygodni, bazując na sprawdzonych szablonach i szkoleniach." },
      { q: "Co automatyzujecie?", a: "Księgowanie, magazyn, importy/eksporty, integracje z bankiem i sklepem internetowym." }
    ],
    seo: "Szybkie, bezpieczne wdrożenia Optima: gotowe moduły i proste w użyciu rozwiązania dla działów sprzedaży i finansów."
  },
  {
    slug: "comarch-esklep",
    icon: "/icons/comarch-esklep.svg",
    name: "Comarch e-Sklep",
    short: "Sklep internetowy zintegrowany z ERP — stany i zamówienia zawsze aktualne.",
    benefits: ["Dwukierunkowa synchronizacja","Płatności i dostawy","Dobre wyniki Core Web Vitals"],
    bullets: ["Migracje i indywidualne motywy","Obsługa B2C i B2B w jednym","Integracje marketplace"]
  },
  {
    slug: "comarch-mobile",
    icon: "/icons/comarch-mobile.svg",
    name: "Comarch Mobile",
    short: "Mobilna sprzedaż, serwis i magazyn — praca w terenie bez przestojów.",
    benefits: ["Aplikacje dla handlowców i serwisu","Synchronizacja i bezpieczeństwo","Integracje z ERP i WMS"],
    bullets: ["Trasy, cenniki, promocje","Karty prac i rozliczanie czasu","Raporty i analityka"]
  },
  {
    slug: "wms",
    icon: "/icons/wms.svg",
    name: "Comarch WMS",
    short: "Magazyn, który nadąża — reguły, kolejki, terminale.",
    benefits: ["Optymalizacja przyjęć i wydań","Obsługa partii/serii i lokalizacji","Integracje z automatyką"],
    bullets: ["Ścieżki kompletacji i slotting","KPI dla kierownika","Integracje z kurierami"]
  },
  {
    slug: "bpm",
    icon: "/icons/bpm.svg",
    name: "BPM (DMS)",
    short: "Elektroniczny obieg dokumentów i automatyzacja zadań.",
    benefits: ["Modelowanie procesów BPMN","Akceptacje, SLA i wyjątki","Integracje z e-podpisem i ERP"],
    bullets: ["Rejestr faktur i umów","Powiadomienia i audyt","OCR i deskryptory danych"]
  },
  {
    slug: "ksef",
    icon: "/icons/ksef.svg",
    name: "KSeF",
    short: "Legalne i bezpieczne e-fakturowanie z KSeF.",
    benefits: ["Zgodność z przepisami","Obsługa wyjątków i błędów","Monitorowanie i archiwizacja"],
    bullets: ["Integracje z ERP i DMS","Uprawnienia i tokeny","Alerty statusów dokumentów"]
  },
  {
    slug: "tna",
    icon: "/icons/tna.svg",
    name: "TNA (RCP)",
    short: "Rejestracja czasu pracy i rozliczanie grafików.",
    benefits: ["Czytniki/karty + aplikacje","Integracja z HRM i Kadry/Płace","Raporty obecności i nadgodzin"],
    bullets: ["Import grafików i zdarzeń","Obsługa delegacji","Pulpity kierowników"]
  },
  {
    slug: "hrm",
    icon: "/icons/hrm.svg",
    name: "HRM",
    short: "Self-service pracowników i menedżerów.",
    benefits: ["Wnioski i obieg dokumentów","Oceny i szkolenia","Integracje z kadrami/płacami"],
    bullets: ["Portal pracownika i kadry","Zgody RODO i e-teczki","Powiadomienia i raporty"]
  },
  {
    slug: "bi",
    icon: "/icons/bi.svg",
    name: "Business Intelligence",
    short: "Decyzje oparte na danych — kokpity KPI i prognozy.",
    benefits: ["Modele danych i hurtownie","Dashboardy KPI dla zarządu","Alerty i planowanie"],
    bullets: ["Power BI / BI Point","Wiele źródeł danych","Szablony raportów"]
  },
  {
    slug: "comarch-b2b",
    icon: "/icons/comarch-b2b.svg",
    name: "Comarch B2B",
    short: "Platforma zamówień dla partnerów i sieci dystrybucji.",
    benefits: ["Cenniki klientowskie i stany","Obsługa reklamacji i serwisu","Integracje z ERP i kurierami"],
    bullets: ["Wielojęzyczność/wielowalutowość","Uprawnienia i role","Wersje mobilne i PWA"]
  },
  {
    slug: "dodatki-comarch-xl",
    icon: "/icons/dodatki-comarch-xl.svg",
    name: "Dodatki do Comarch XL",
    short: "Rozszerzenia dopasowane do Twoich procesów.",
    benefits: ["Dodatki, raporty, integracje API","Wydajność i bezpieczeństwo","Dokumentacja i utrzymanie"],
    bullets: ["Analiza techniczna","Testy automatyczne","Code-review"]
  },
  {
    slug: "integracje",
    icon: "/icons/integracje.svg",
    name: "Integracje",
    short: "Łączymy ERP z e-commerce, bankami, kurierami, automatyką.",
    benefits: ["Stabilne konektory i kolejki","Monitorowanie i retry","Bezpieczne API i SSO"],
    bullets: ["Allegro, Amazon, marketplace","MES, WMS, TMS, CRM","Webhooki i ETL"]
  },
  {
    slug: "automatyzacje",
    icon: "/icons/automatyzacje.svg",
    name: "Automatyzacje",
    short: "Mniej klikania — więcej wyniku.",
    benefits: ["Planery zadań i zdarzenia","Reguły biznesowe i wyjątki","Logi, audyt i SLA"],
    bullets: ["Monitory stanów i alerty","Szablony procesów","ROI i time-to-value"]
  },
  {
    slug: "enova365",
    icon: "/icons/enova365.svg",
    name: "enova365",
    short: "Wdrożenia i integracje enova365 — jeśli to najlepszy wybór.",
    benefits: ["Analiza dopasowania","Migracje i szkolenia","Integracje z architekturą"],
    bullets: ["Neutralne doradztwo ERP","Hybryda i chmura","Wsparcie powdrożeniowe"],
    hidden: true
  }
]

export const visibleServices = SERVICES.filter(s => !s.hidden)
