import { defaultLang, languages, ui, type Lang, type UIKey } from "./ui";

export const getLang = (currentLocale: string | undefined): Lang =>
  currentLocale && currentLocale in languages ? (currentLocale as Lang) : defaultLang;

/** Returns a translator; `{name}` placeholders are filled from `params`. */
export const useTranslations = (lang: Lang) =>
  (key: UIKey, params: Record<string, string | number> = {}) =>
    ui[lang][key].replace(/\{(\w+)\}/g, (_, name) => String(params[name] ?? `{${name}}`));

/** Prefixes a site-relative path with the language segment ("/team" -> "/en/team"). */
export const localizePath = (path: string, lang: Lang): string => {
  if (lang === defaultLang) return path;
  return path === "/" ? `/${lang}` : `/${lang}${path}`;
};

/** Removes the language segment from a path ("/en/team" -> "/team"). */
const stripLang = (path: string): string => {
  for (const lang of Object.keys(languages)) {
    if (lang === defaultLang) continue;
    if (path === `/${lang}` || path === `/${lang}/`) return "/";
    if (path.startsWith(`/${lang}/`)) return path.slice(lang.length + 1);
  }
  return path;
};

// Pages whose translations live at a different path than the Slovak original
const translatedPaths: Record<string, Partial<Record<Lang, string>>> = {
  "/courses/course1_sk": { en: "/courses/course1_eng" },
  "/courses/course1_eng": { sk: "/courses/course1_sk" },
};

/** Path of the current page in another language, used by the language switcher. */
export const getAlternatePath = (pathname: string, targetLang: Lang): string => {
  const path = stripLang(pathname).replace(/(.)\/$/, "$1");
  return localizePath(translatedPaths[path]?.[targetLang] ?? path, targetLang);
};
