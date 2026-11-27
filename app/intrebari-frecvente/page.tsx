import Link from "next/link";
import { ArrowUpRightIcon, ChevronDownIcon } from "@heroicons/react/24/outline";
import { PublicHeader, PublicFooter } from "@/components/site-chrome";
import { PageHero } from "@/components/page-hero";
import { getCurrentUser } from "@/lib/data/store";
import { btnPrimary, btnGhostDark } from "@/lib/ui";
import { getServerLocale } from "@/lib/i18n-server";
import type { Locale } from "@/lib/i18n";

export const metadata = { title: "Întrebări frecvente" };
export const dynamic = "force-dynamic";

const FAQ_COPY: Record<
  Locale,
  {
    heroTitle: string;
    heroSubtitle: string;
    ctaCats: string;
    ctaAsk: string;
    sidebarTitle: string;
    sidebarNote: string;
    sidebarLink: string;
    groups: { id: string; title: string; items: { q: string; a: string }[] }[];
  }
> = {
  ro: {
    heroTitle: "Întrebări frecvente, răspunsuri directe.",
    heroSubtitle:
      "Tot ce trebuie să știi despre taxele unice pe categorii, plata în tranșe, examenul supravegheat și verificarea publică a atestatului.",
    ctaCats: "Vezi categoriile și prețurile",
    ctaAsk: "Pune o întrebare directă",
    sidebarTitle: "Capitole",
    sidebarNote: "Nu ai găsit răspunsul căutat?",
    sidebarLink: "Scrie-ne prin formularul de contact",
    groups: [
      {
        id: "categorii-taxe",
        title: "Categorii, prețuri și plată în tranșe",
        items: [
          {
            q: "Cum sunt stabilite taxele și de ce nu există abonament lunar?",
            a: "PermiStart funcționează cu o singură taxă per categorie de permis (toate cele 15 categorii europene: AM–DE), fără costuri recurente.",
          },
          {
            q: "Cum funcționează plata în tranșe?",
            a: "Prima tranșă deblochează imediat toate cursurile pe capitole, testele și evaluarea adaptivă. Examenul teoretic devine accesibil după achitarea integrală.",
          },
          {
            q: "Cum pot solicita rambursarea?",
            a: "Politica completă de rambursare este afișată înainte de fiecare plată și în pagina Rambursări.",
          },
        ],
      },
      {
        id: "cursuri-examen",
        title: "Pregătire și sala de examen supravegheată",
        items: [
          {
            q: "De ce să mă pregătesc și să dau testul pe PermiStart?",
            a: "Parcursul combină lecții bazate pe legislația rutieră din România cu fotografii reale, audio integral, evaluare adaptivă și examen supravegheat.",
          },
          {
            q: "Ce se întâmplă în sala de examen?",
            a: "Întrebările sunt extrase aleatoriu, fiecare întrebare are cronometru strict (60s), cameră activă și jurnalizare a integrității.",
          },
        ],
      },
      {
        id: "atestat-gdpr",
        title: "Atestat cu cod QR și protecția datelor (GDPR)",
        items: [
          {
            q: "Ce reprezintă atestatul de reușită PermiStart și cum se verifică?",
            a: "Atestatul PDF (cu serie unică DR-XXXX-XXXX și cod QR verificabil public) confirmă pregătirea pe platformă. Nu este permis de conducere oficial.",
          },
          {
            q: "În cât timp primesc atestatul după ce sunt admis?",
            a: "Atestatul este livrat pe e-mail în cel mult 3 zile (72 de ore) de la finalizarea examenului.",
          },
          {
            q: "Ce faceți cu fotografia actului de identitate și selfie-ul?",
            a: "Sunt utilizate exclusiv pentru KYC înaintea examenului, stocate criptat și șterse automat la cel mult 30 de zile.",
          },
        ],
      },
    ],
  },
  fr: {
    heroTitle: "Questions fréquentes, réponses directes.",
    heroSubtitle:
      "Tout ce qu'il faut savoir sur les tarifs uniques par catégorie, le paiement en tranches, l'examen surveillé et la vérification QR.",
    ctaCats: "Voir catégories et tarifs",
    ctaAsk: "Poser une question directe",
    sidebarTitle: "Thèmes",
    sidebarNote: "Vous ne trouvez pas votre réponse ?",
    sidebarLink: "Écrivez-nous via le formulaire de contact",
    groups: [
      {
        id: "categorii-taxe",
        title: "Catégories, tarifs et paiement en tranches",
        items: [
          {
            q: "Comment sont fixés les tarifs et pourquoi n'y a-t-il pas d'abonnement ?",
            a: "PermiStart applique un tarif unique par catégorie (toutes les 15 catégories européennes AM–DE), sans aucun prélèvement récurrent.",
          },
          {
            q: "Comment fonctionne le paiement en tranches ?",
            a: "La première tranche débloque immédiatement les cours par chapitres, l'audio et l'évaluation adaptative. L'examen final s'ouvre une fois le solde réglé.",
          },
          {
            q: "Comment demander un remboursement ?",
            a: "La politique complète (14 jours) est consultable avant tout paiement et sur la page Remboursements.",
          },
        ],
      },
      {
        id: "cursuri-examen",
        title: "Formation et salle d'examen surveillée",
        items: [
          {
            q: "Pourquoi se former sur PermiStart ?",
            a: "Le parcours associe des cours basés sur le Code de la route, de vraies photos d'intersections, la narration audio et une évaluation adaptative.",
          },
          {
            q: "Comment se déroule l'examen en ligne ?",
            a: "Tirage aléatoire sécurisé, chronomètre strict (60s/question) sans retour arrière, caméra active et journal d'intégrité.",
          },
        ],
      },
      {
        id: "atestat-gdpr",
        title: "Attestation QR et protection des données (RGPD)",
        items: [
          {
            q: "Que certifie l'attestation PermiStart ?",
            a: "Le PDF avec numéro DR-XXXX-XXXX et code QR vérifiable confirme votre réussite sur notre plateforme. Il ne remplace pas le permis délivré par les autorités.",
          },
          {
            q: "Sous quel délai l'attestation est-elle envoyée ?",
            a: "Elle est envoyée automatiquement par e-mail sous 3 jours ouvrables maximum (72 heures).",
          },
          {
            q: "Que faites-vous de ma pièce d'identité et de mon selfie ?",
            a: "Ils servent uniquement à vérifier votre identité avant l'examen, sont chiffrés et supprimés automatiquement au bout de 30 jours.",
          },
        ],
      },
    ],
  },
  en: {
    heroTitle: "Frequently asked questions, direct answers.",
    heroSubtitle:
      "Everything you need to know about single per-category fees, installment payments, proctored exams, and public QR verification.",
    ctaCats: "View categories & fees",
    ctaAsk: "Ask a direct question",
    sidebarTitle: "Topics",
    sidebarNote: "Didn't find the answer?",
    sidebarLink: "Write to us via the contact form",
    groups: [
      {
        id: "categorii-taxe",
        title: "Categories, pricing & installments",
        items: [
          {
            q: "How are fees set and why is there no subscription?",
            a: "PermiStart uses one flat fee per driving category (all 15 EU categories AM–DE) with zero recurring charges.",
          },
          {
            q: "How do installments work?",
            a: "The first installment unlocks all chapters, audio lessons, and adaptive tests immediately. The final exam unlocks once paid in full.",
          },
          {
            q: "How do I request a refund?",
            a: "Full 14-day refund rules are shown prior to payment and on our Refunds page.",
          },
        ],
      },
      {
        id: "cursuri-examen",
        title: "Preparation & proctored exam room",
        items: [
          {
            q: "Why prepare and test on PermiStart?",
            a: "You get structured highway-code lessons, authentic road photography, full audio narration, and adaptive training on your weak spots.",
          },
          {
            q: "What happens inside the exam room?",
            a: "Questions are drawn randomly with a strict 60s timer, active camera, and integrity logging.",
          },
        ],
      },
      {
        id: "atestat-gdpr",
        title: "QR certificate & GDPR protection",
        items: [
          {
            q: "What is the PermiStart certificate and how is it verified?",
            a: "The PDF certificate (unique DR-XXXX-XXXX serial and QR code) proves your platform score. It is not an official government driver's license.",
          },
          {
            q: "How soon do I receive the certificate?",
            a: "Within at most 3 days (72 hours) by email once you pass the proctored exam.",
          },
          {
            q: "What happens to my ID document and selfie?",
            a: "Used solely for pre-exam KYC verification, stored encrypted, and auto-deleted within 30 days.",
          },
        ],
      },
    ],
  },
  es: {
    heroTitle: "Preguntas frecuentes, respuestas directas.",
    heroSubtitle:
      "Todo lo que necesitas saber sobre tarifas únicas por categoría, pagos en cuotas, examen supervisado y verificación QR.",
    ctaCats: "Ver categorías y tarifas",
    ctaAsk: "Enviar una consulta directa",
    sidebarTitle: "Capítulos",
    sidebarNote: "¿No encuentras tu respuesta?",
    sidebarLink: "Escríbenos mediante el formulario de contacto",
    groups: [
      {
        id: "categorii-taxe",
        title: "Categorías, precios y pago en cuotas",
        items: [
          {
            q: "¿Cómo se fijan las tarifas y por qué no hay suscripción?",
            a: "PermiStart funciona con un único pago por categoría (todas las 15 categorías europeas AM–DE), sin cargos mensuales.",
          },
          {
            q: "¿Cómo funciona el pago en cuotas?",
            a: "La primera cuota desbloquea todos los capítulos, audios y tests adaptativos al instante. El examen final se abre al completar el pago.",
          },
          {
            q: "¿Cómo solicito un reembolso?",
            a: "La política completa de 14 días aparece antes del pago y en la página Reembolsos.",
          },
        ],
      },
      {
        id: "cursuri-examen",
        title: "Formación y examen supervisado",
        items: [
          {
            q: "¿Por qué estudiar en PermiStart?",
            a: "Combina temario oficial con fotos reales de tráfico, audio completo y entrenamiento adaptativo en tus puntos débiles.",
          },
          {
            q: "¿Cómo es la sala de examen?",
            a: "Preguntas aleatorias con cronómetro de 60s, cámara activa y registro de integridad.",
          },
        ],
      },
      {
        id: "atestat-gdpr",
        title: "Certificado QR y protección RGPD",
        items: [
          {
            q: "¿Qué acredita el certificado PermiStart?",
            a: "El PDF con código QR y serie DR-XXXX-XXXX acredita tu preparación en la plataforma. No sustituye al carné oficial de las autoridades.",
          },
          {
            q: "¿Cuándo recibo el certificado?",
            a: "Por correo electrónico en un máximo de 3 días (72 horas) tras aprobar.",
          },
          {
            q: "¿Qué hacéis con mi DNI y selfie?",
            a: "Solo sirven para la verificación KYC previa al examen, se cifran y se eliminan automáticamente a los 30 días.",
          },
        ],
      },
    ],
  },
};

export default async function FaqPage() {
  const [user, locale] = await Promise.all([getCurrentUser(), getServerLocale()]);
  const c = FAQ_COPY[locale];

  return (
    <>
      <PublicHeader loggedIn={Boolean(user)} />
      <main>
        <PageHero
          title={c.heroTitle}
          subtitle={c.heroSubtitle}
          image={{
            src: "/media/marcaje-apold.webp",
            alt: "Marcaje rutiere de trecere pentru pietoni și bandă dedicată în Apold",
            objectPosition: "object-[50%_55%]",
          }}
          actions={
            <>
              <Link href="/categorii" className={btnPrimary}>
                {c.ctaCats}
              </Link>
              <Link href="/contact" className={btnGhostDark}>
                {c.ctaAsk}
              </Link>
            </>
          }
        />

        <section className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
          <div className="grid gap-12 lg:grid-cols-[0.34fr_0.66fr] lg:items-start">
            <aside className="rounded-xl border border-line bg-white p-6 lg:sticky lg:top-24">
              <h2 className="font-cond text-2xl font-bold text-asphalt">{c.sidebarTitle}</h2>
              <nav aria-label={c.sidebarTitle} className="mt-4 flex flex-col divide-y divide-line border-y border-line">
                {c.groups.map((g) => (
                  <a
                    key={g.id}
                    href={`#${g.id}`}
                    className="flex min-h-[44px] items-center justify-between gap-2 py-2.5 text-sm font-medium text-asphalt hover:text-sign"
                  >
                    <span>{g.title}</span>
                    <ArrowUpRightIcon className="h-4 w-4 shrink-0 text-mute" aria-hidden="true" />
                  </a>
                ))}
              </nav>
              <p className="mt-5 text-xs text-mute">
                {c.sidebarNote}{" "}
                <Link href="/contact" className="font-semibold text-sign underline underline-offset-4">
                  {c.sidebarLink}
                </Link>
                .
              </p>
            </aside>

            <div className="space-y-12">
              {c.groups.map((group) => (
                <section key={group.id} id={group.id} className="scroll-mt-24">
                  <h2 className="font-cond text-2xl font-bold text-asphalt sm:text-3xl">{group.title}</h2>
                  <div className="mt-4 rounded-xl border border-line bg-white px-6">
                    {group.items.map((item) => (
                      <details key={item.q} className="group border-b border-line py-4 last:border-b-0">
                        <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-4 text-base font-semibold text-asphalt sm:text-lg">
                          <span>{item.q}</span>
                          <ChevronDownIcon
                            className="h-5 w-5 shrink-0 text-mute transition-transform group-open:rotate-180"
                            aria-hidden="true"
                          />
                        </summary>
                        <p className="mt-2 max-w-[65ch] text-sm leading-relaxed text-mute sm:text-base">{item.a}</p>
                      </details>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          </div>
        </section>
      </main>
      <PublicFooter />
    </>
  );
}
