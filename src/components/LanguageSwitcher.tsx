"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LOCALE_COOKIE, type Locale } from "@/lib/i18n";

export function LanguageSwitcher({ currentLocale }: { currentLocale: Locale }) {
  const pathname = usePathname();

  const buildHref = (targetLocale: Locale) => {
    const segments = pathname.split("/");
    if (segments[1] === "es" || segments[1] === "en") {
      segments[1] = targetLocale;
      return segments.join("/") || `/${targetLocale}`;
    }
    return `/${targetLocale}${pathname}`;
  };

  const handleSelect = (targetLocale: Locale) => {
    document.cookie = `${LOCALE_COOKIE}=${targetLocale}; path=/; max-age=31536000; SameSite=Lax`;
  };

  return (
    <div className="inline-flex items-center gap-1 rounded-full border border-neutral-300 bg-white/80 p-1 text-xs font-medium backdrop-blur">
      {(["es", "en"] as const).map((locale) => {
        const active = currentLocale === locale;
        return (
          <Link
            key={locale}
            href={buildHref(locale)}
            onClick={() => handleSelect(locale)}
            className={`rounded-full px-3 py-1 uppercase transition-colors ${
              active
                ? "bg-neutral-900 text-white"
                : "text-neutral-600 hover:text-neutral-900"
            }`}
          >
            {locale}
          </Link>
        );
      })}
    </div>
  );
}
