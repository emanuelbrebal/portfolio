/** Idioma da página, definido no <html lang> de index.html (pt-BR) e en/index.html (en). */
export const EN = document.documentElement.lang === "en";

/** Texto no idioma da página: t("português", "english"). */
export const t = (pt: string, en: string) => (EN ? en : pt);
