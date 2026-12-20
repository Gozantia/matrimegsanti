export const SUPPORTED_LOCALES = ["es", "en"] as const;
export type Locale = (typeof SUPPORTED_LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "en";
export const LOCALE_COOKIE = "NEXT_LOCALE";

const SPANISH_SPEAKING_COUNTRIES = new Set([
  "CO",
  "ES",
  "MX",
  "AR",
  "CL",
  "PE",
  "EC",
  "VE",
  "UY",
  "PY",
  "BO",
  "CR",
  "PA",
  "DO",
  "GT",
  "HN",
  "SV",
  "NI",
]);

export function isValidLocale(value: string | undefined): value is Locale {
  return value === "es" || value === "en";
}

export function detectLocale({
  cookieLocale,
  countryCode,
  acceptLanguage,
}: {
  cookieLocale?: string;
  countryCode?: string | null;
  acceptLanguage?: string | null;
}): Locale {
  if (isValidLocale(cookieLocale)) {
    return cookieLocale;
  }

  if (countryCode) {
    return SPANISH_SPEAKING_COUNTRIES.has(countryCode.toUpperCase())
      ? "es"
      : "en";
  }

  if (acceptLanguage) {
    const preferred = acceptLanguage.split(",")[0]?.trim().toLowerCase();
    if (preferred?.startsWith("es")) {
      return "es";
    }
  }

  return DEFAULT_LOCALE;
}
