import "server-only";
import type { Locale } from "@/types";
import ar from "./dictionaries/ar";
import en, { type Dictionary } from "./dictionaries/en";

const dictionaries: Record<Locale, Dictionary> = { ar, en };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

export type { Dictionary };
