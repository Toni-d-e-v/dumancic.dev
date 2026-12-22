import { pageKeys, routes, workPath } from "./routes";

/** Ključ u localStorageu; upisuje ga samo klik na prekidač jezika. */
export const LANG_KEY = "dd-lang";

/**
 * Skripta za engleske stranice, izvršava se prije prvog iscrtavanja. Jezik je
 * onaj koji je posjetitelj odabrao, a bez odabira jezik preglednika. Vodi na
 * istu stranicu u tom jeziku, ako postoji.
 *
 * Samo s engleskih adresa: /hr i /de uvijek ostaju kakve jesu, pa podijeljeni
 * linkovi i tražilice vide točno ono što su otvorili.
 */
export const languageScript = (() => {
  const map = Object.fromEntries(pageKeys.map((k) => [routes[k].en, [routes[k].hr, routes[k].de]]));
  return `try{var l=localStorage.getItem('${LANG_KEY}');if(!l){var n=(navigator.language||'').slice(0,2).toLowerCase();l=/^(hr|bs|sr|sh)$/.test(n)?'hr':n=='de'?'de':'en'}if(l=='hr'||l=='de'){var p=location.pathname,m=${JSON.stringify(map)}[p],t=m&&m[l=='hr'?0:1];if(!t&&/^\\/work(\\/|$)/.test(p))t=(l=='hr'?'${workPath("hr")}':'${workPath("de")}')+p.slice(5);if(t){window.__ddMoving=1;location.replace(t+location.search+location.hash)}}}catch(e){}`;
})();
