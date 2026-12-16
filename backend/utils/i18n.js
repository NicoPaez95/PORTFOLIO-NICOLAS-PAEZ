/* backend/utils/i18n.js */
const SUPPORTED_LANGUAGES = ["es", "en"];

const normalizeLang = (lang) =>
    SUPPORTED_LANGUAGES.includes(lang) ? lang : "es";

/**
 * Resolves a bilingual object { es, en } or array { es: [...], en: [...] }
 * to the specified language, with an automatic fallback to "es".
 *
 * Resuelve un objeto { es, en } o array bilingüe { es: [...], en: [...] }
 * al idioma indicado, con respaldo automático a "es".
 */
const pickLang = (value, lang = "es", fallback = "") => {
    if (value == null) return fallback;

    // If it is a direct string or number, it is already resolved / Si es un string o número directo, ya viene resuelto
    if (typeof value !== "object") return value;

    const activeLang = normalizeLang(lang);

    // Bilingual array case: { es: [...], en: [...] } / Caso array bilingüe: { es: [...], en: [...] }
    if (Array.isArray(value[activeLang])) return value[activeLang];
    if (Array.isArray(value.es)) return value.es;

    // Bilingual text case: { es: "...", en: "..." } / Caso texto bilingüe: { es: "...", en: "..." }
    if (
        value[activeLang] !== undefined &&
        value[activeLang] !== null &&
        value[activeLang] !== ""
    ) {
        return value[activeLang];
    }
    if (value.es !== undefined && value.es !== null && value.es !== "") {
        return value.es;
    }

    return fallback;
};

module.exports = {
    SUPPORTED_LANGUAGES,
    normalizeLang,
    pickLang
};