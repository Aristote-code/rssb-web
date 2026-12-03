"use client";

import { usePathname } from "next/navigation";
import { LanguageSwitcher, type LanguageOption } from "@/components/ui/language-switcher";
import { languages, type Lang } from "@/lib/i18n";

const options: LanguageOption[] = languages.map((l) => ({ value: l.code, label: l.name, short: l.code.toUpperCase() }));

/** The site languages as links to the same page in each language (the path is kept). */
export function LanguageLinks({ lang, label, className }: { lang: Lang; label: string; className?: string }) {
  const pathname = usePathname() ?? `/${lang}`;
  const rest = pathname.replace(/^\/[a-z]{2}(?=\/|$)/, "");
  return (
    <LanguageSwitcher
      variant="inline"
      value={lang}
      languages={options}
      label={label}
      setDocumentLang={false}
      getHref={(code) => `/${code}${rest}`}
      className={className}
    />
  );
}
