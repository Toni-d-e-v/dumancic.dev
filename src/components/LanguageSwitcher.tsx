import { LANG_KEY } from "@/i18n/remember";
import { localeName, locales, routes, type Locale, type LocalePaths, type PageKey } from "@/i18n/routes";

function remember(l: Locale) {
  try {
    localStorage.setItem(LANG_KEY, l);
  } catch {}
}

/**
 * Obični linkovi na istu stranicu u drugom jeziku. Gdje prijevoda nema,
 * link vodi na naslovnicu jezika. Klik se pamti (i18n/remember).
 */
export function LanguageSwitcher({ locale, page, paths, label }: { locale: Locale; page?: PageKey; paths?: LocalePaths; label: string }) {
  return (
    <div className="dd-lang" role="group" aria-label={label}>
      {locales.map((l) =>
        l === locale ? (
          <span key={l} className="is-active" aria-current="true" title={localeName[l]}>
            {l.toUpperCase()}
          </span>
        ) : (
          // puni <a>: svaki jezik ima svoj root layout pa je ionako potrebno novo učitavanje
          <a key={l} href={paths?.[l] ?? routes[page ?? "home"][l]} onClick={() => remember(l)} hrefLang={l} lang={l} title={localeName[l]} aria-label={localeName[l]}>
            {l.toUpperCase()}
          </a>
        ),
      )}
    </div>
  );
}
