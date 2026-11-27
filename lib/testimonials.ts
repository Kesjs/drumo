import type { Locale } from "@/lib/i18n";

export interface Testimonial {
  id: string;
  name: string;
  initials: string;
  avatar: string;
  location: string;
  category: string;
  score: string;
  quote: string;
  rating: number;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "andrei-b",
    name: "Andrei M.",
    initials: "AM",
    avatar: "/media/testimonial-andrei.jpg",
    location: "Cluj-Napoca",
    category: "Categoria B",
    score: "25 / 26",
    rating: 5,
    quote:
      "Fotografiile făcute pe drumuri reale din România ajută mult mai mult decât schemele clasice. Evaluarea adaptivă m-a pus să repet exact regulile de prioritate unde mai greșeam.",
  },
  {
    id: "elena-b",
    name: "Elena D.",
    initials: "ED",
    avatar: "/media/testimonial-elena.jpg",
    location: "Milano (Diaspora)",
    category: "Categoria B",
    score: "24 / 26",
    rating: 4.5,
    quote:
      "Faptul că am putut plăti în tranșe și că am avut toate capitolele deschise din prima seară mi-a permis să învăț după program, în română, și să dau examenul de acasă.",
  },
  {
    id: "radu-c",
    name: "Radu P.",
    initials: "RP",
    avatar: "/media/testimonial-radu.jpg",
    location: "Timișoara",
    category: "Categoria C",
    score: "24 / 26",
    rating: 4,
    quote:
      "Totul e clar înainte să plătești: vezi taxa categoriei, capitolele dedicate pentru camioane și primești rapid pe e-mail atestatul cu cod QR verificabil.",
  },
  {
    id: "ioana-a2",
    name: "Ioana S.",
    initials: "IS",
    avatar: "/media/testimonial-ioana.jpg",
    location: "București",
    category: "Categoria A2",
    score: "19 / 20",
    rating: 5,
    quote:
      "Citirea audio m-a ajutat să parcurg lecțiile în drum spre birou, iar examenul cu cronometru de 60 de secunde te obișnuiește exact cu ritmul real al sălii.",
  },
  {
    id: "mihai-ce",
    name: "Mihai V.",
    initials: "MV",
    avatar: "/media/testimonial-mihai.jpg",
    location: "Brașov",
    category: "Categoria CE",
    score: "25 / 26",
    rating: 4.5,
    quote:
      "Explicațiile legale de după fiecare întrebare fac diferența: înțelegi de ce o variantă e corectă, nu doar o memorezi pentru chestionar.",
  },
  {
    id: "cristina-b",
    name: "Cristina L.",
    initials: "CL",
    avatar: "/media/testimonial-cristina.jpg",
    location: "Londra (Diaspora)",
    category: "Categoria B",
    score: "23 / 26",
    rating: 4,
    quote:
      "Verificarea KYC a fost simplă, iar faptul că documentele se șterg automat după 30 de zile mi-a dat încredere de la început.",
  },
  {
    id: "vlad-d",
    name: "Vlad T.",
    initials: "VT",
    avatar: "/media/testimonial-vlad.png",
    location: "Iași",
    category: "Categoria D",
    score: "24 / 26",
    rating: 5,
    quote:
      "Am prezentat atestatul cu cod QR la evaluarea internă a angajatorului; verificarea online a durat câteva secunde, fără cont.",
  },
];

const LOCALIZED_QUOTES: Record<Exclude<Locale, "ro">, Record<string, { category: string; quote: string }>> = {
  fr: {
    "andrei-b": {
      category: "Catégorie B",
      quote:
        "Les photos prises sur de vraies routes aident bien plus que les schémas classiques. L'évaluation adaptative m'a fait réviser exactement les règles de priorité où j'hésitais.",
    },
    "elena-b": {
      category: "Catégorie B",
      quote:
        "Pouvoir payer en tranches et accéder à tous les chapitres dès le premier soir m'a permis d'étudier après le travail et de passer l'examen depuis chez moi.",
    },
    "radu-c": {
      category: "Catégorie C",
      quote:
        "Tout est clair avant de payer : vous voyez le tarif, les chapitres dédiés aux camions et vous recevez vite votre attestation avec code QR vérifiable.",
    },
    "ioana-a2": {
      category: "Catégorie A2",
      quote:
        "La lecture audio m'a aidée dans les transports, et le chronomètre de 60 secondes par question prépare parfaitement au rythme réel de la salle.",
    },
    "mihai-ce": {
      category: "Catégorie CE",
      quote:
        "Les explications juridiques après chaque question font la différence : on comprend pourquoi une réponse est juste au lieu de la réciter par cœur.",
    },
    "cristina-b": {
      category: "Catégorie B",
      quote:
        "La vérification KYC était simple, et savoir que les pièces sont automatiquement supprimées après 30 jours m'a rassurée dès le départ.",
    },
    "vlad-d": {
      category: "Catégorie D",
      quote:
        "J'ai présenté l'attestation avec code QR lors de l'évaluation employeur ; la vérification en ligne a pris quelques secondes, sans créer de compte.",
    },
  },
  en: {
    "andrei-b": {
      category: "Category B",
      quote:
        "Real road photographs help much more than generic diagrams. Adaptive review drilled the exact priority rules where I kept slipping.",
    },
    "elena-b": {
      category: "Category B",
      quote:
        "Being able to pay in installments and unlock every chapter on evening one let me study after work and sit the supervised test from home.",
    },
    "radu-c": {
      category: "Category C",
      quote:
        "Everything is transparent before you pay: exact category fee, dedicated truck modules, and fast delivery of your QR-verifiable certificate.",
    },
    "ioana-a2": {
      category: "Category A2",
      quote:
        "Audio lessons let me study during my commute, and the 60-second timer trains you for real exam-room pacing.",
    },
    "mihai-ce": {
      category: "Category CE",
      quote:
        "The legal explanation after each question makes all the difference: you understand the law instead of blindly memorizing answers.",
    },
    "cristina-b": {
      category: "Category B",
      quote:
        "KYC verification was smooth, and knowing documents auto-delete after 30 days gave me confidence from the start.",
    },
    "vlad-d": {
      category: "Category D",
      quote:
        "I showed my QR certificate during an employer evaluation; online verification took just seconds with no login needed.",
    },
  },
  es: {
    "andrei-b": {
      category: "Categoría B",
      quote:
        "Las fotografías de carreteras reales ayudan muchísimo más que los esquemas clásicos. La evaluación adaptativa me hizo repasar justo donde fallaba.",
    },
    "elena-b": {
      category: "Categoría B",
      quote:
        "Poder pagar en cuotas y tener todos los capítulos abiertos desde la primera noche me permitió estudiar tras el trabajo y examinarme desde casa.",
    },
    "radu-c": {
      category: "Categoría C",
      quote:
        "Todo queda claro antes de pagar: ves la tarifa exacta, los temas de camiones y recibes rápido tu certificado PDF con código QR.",
    },
    "ioana-a2": {
      category: "Categoría A2",
      quote:
        "La lectura en audio me ayudó en el trayecto al trabajo, y el cronómetro de 60 segundos prepara exactamente para el ritmo real.",
    },
    "mihai-ce": {
      category: "Categoría CE",
      quote:
        "Las explicaciones legales tras cada pregunta marcan la diferencia: entiendes el porqué de la norma y no memorizas al azar.",
    },
    "cristina-b": {
      category: "Categoría B",
      quote:
        "La verificación KYC fue sencilla y saber que los documentos se borran automáticamente tras 30 días da total tranquilidad.",
    },
    "vlad-d": {
      category: "Categoría D",
      quote:
        "Presenté el certificado con QR ante mi empresa; la verificación online duró apenas unos segundos y sin necesidad de cuenta.",
    },
  },
};

export function getTestimonials(locale: Locale = "ro"): Testimonial[] {
  if (locale === "ro") return TESTIMONIALS;
  const map = LOCALIZED_QUOTES[locale];
  return TESTIMONIALS.map((item) => {
    const tr = map[item.id];
    return tr ? { ...item, category: tr.category, quote: tr.quote } : item;
  });
}
