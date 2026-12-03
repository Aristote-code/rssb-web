"use client";

import * as React from "react";
import { SearchField } from "@/components/ui/search-field";
import type { Lang } from "@/lib/i18n";

/** The task search: a GET form to /[lang]/search?q= (works without scripts too). */
export function HeroSearch({ lang, label, placeholder, submit }: { lang: Lang; label: string; placeholder: string; submit: string }) {
  const formRef = React.useRef<HTMLFormElement>(null);
  return (
    <form ref={formRef} action={`/${lang}/search`} method="get" className="site-hero-search w-full">
      <SearchField
        name="q"
        size="lg"
        label={label}
        hideLabel={false}
        placeholder={placeholder}
        submitLabel={submit}
        submitVariant="secondary"
        onSearch={() => formRef.current?.requestSubmit()}
      />
    </form>
  );
}
