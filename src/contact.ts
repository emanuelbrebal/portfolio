/** E-mail público, lido de VITE_CONTACT_EMAIL para não ficar escrito no código. */
export const CONTACT_EMAIL: string = import.meta.env.VITE_CONTACT_EMAIL ?? "";

/** Currículo em PDF: public/curriculo.pdf, gerado por cv/make_cv.py. */
export const CV_URL = "/curriculo.pdf";
