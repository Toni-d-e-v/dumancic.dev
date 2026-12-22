import type { Locale, ServiceKey } from "@/i18n/routes";
import type { ServiceContent } from "./types";
import { en } from "./en";
import { hr } from "./hr";
import { de } from "./de";

const byLocale: Record<Locale, ServiceContent[]> = { en, hr, de };

export const getServices = (locale: Locale) => byLocale[locale];
export const getService = (locale: Locale, key: ServiceKey) => byLocale[locale].find((s) => s.key === key)!;
export type { ServiceContent, Faq, Point } from "./types";
