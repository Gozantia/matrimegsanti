import { notFound } from "next/navigation";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { isValidLocale, SUPPORTED_LOCALES, type Locale } from "@/lib/i18n";

export function generateStaticParams() {
  return SUPPORTED_LOCALES.map((lang) => ({ lang }));
}

const COPY: Record<
  Locale,
  {
    eyebrow: string;
    title: string;
    subtitle: string;
    venue: string;
    studioLink: string;
  }
> = {
  es: {
    eyebrow: "Cimientos del proyecto · Fase 1",
    title: "Megan & Santiago",
    subtitle:
      "Sitio web de boda bilingüe (ES / EN) con Sanity CMS y despliegue en Vercel.",
    venue: "Casa Prado, Prado Centro · Medellín, Colombia",
    studioLink: "Abrir Sanity Studio (/studio)",
  },
  en: {
    eyebrow: "Project Foundation · Phase 1",
    title: "Megan & Santiago",
    subtitle:
      "Bilingual wedding website (ES / EN) powered by Sanity CMS and deployed on Vercel.",
    venue: "Casa Prado, Prado Centro · Medellín, Colombia",
    studioLink: "Open Sanity Studio (/studio)",
  },
};

export default async function LangHomePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isValidLocale(lang)) {
    notFound();
  }

  const t = COPY[lang];

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-neutral-50 px-6 py-16 text-center text-neutral-900">
      <div className="mb-8">
        <LanguageSwitcher currentLocale={lang} />
      </div>

      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700">
        {t.eyebrow}
      </p>
      <h1 className="mb-4 text-4xl font-semibold tracking-tight sm:text-5xl">
        {t.title}
      </h1>
      <p className="mb-2 max-w-md text-base text-neutral-600">{t.subtitle}</p>
      <p className="mb-8 text-sm font-medium text-neutral-500">{t.venue}</p>

      <a
        href="/studio"
        className="rounded-full bg-neutral-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-neutral-700"
      >
        {t.studioLink}
      </a>
    </main>
  );
}
