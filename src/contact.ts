import { t } from "./lang";

/** E-mail público, lido de VITE_CONTACT_EMAIL para não ficar escrito no código. */
export const CONTACT_EMAIL: string = import.meta.env.VITE_CONTACT_EMAIL ?? "";

/** Currículo em PDF, gerado por cv/make_cv.py. O nome é o do arquivo baixado. */
export const CV_URL = t("/curriculo.pdf", "/resume.pdf");
export const CV_NAME = t("CV Emanuel Brebal - Desenvolvedor Full-stack.pdf", "Emanuel Brebal - Full-stack Developer.pdf");
