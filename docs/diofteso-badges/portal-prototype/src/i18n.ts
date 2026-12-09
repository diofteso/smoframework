import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import english from "./locales/en.json";
import vietnamese from "./locales/vi.json";

type Dictionary = Record<string, string>;
const en: Dictionary = { ...english };
const vi: Dictionary = { ...vietnamese };
// Aliases keep module-level label data and recorded system events localisable.
for (const [key, value] of Object.entries(english)) {
  if (!(value in en)) en[value] = value;
  if (!(value in vi))
    vi[value] = vietnamese[key as keyof typeof vietnamese] || key;
}
let language = "en";
try {
  language = localStorage.getItem("diofteso.locale") === "vi" ? "vi" : "en";
} catch {
  /* Default to English. */
}
void i18n.use(initReactI18next).init({
  resources: { en: { translation: en }, vi: { translation: vi } },
  lng: language,
  fallbackLng: "en",
  supportedLngs: ["en", "vi"],
  keySeparator: false,
  nsSeparator: false,
  interpolation: { escapeValue: false },
  returnNull: false,
});
i18n.on("languageChanged", (value) => {
  if (typeof document !== "undefined") document.documentElement.lang = value;
  try {
    localStorage.setItem("diofteso.locale", value);
  } catch {
    /* The selected language still works in memory. */
  }
});
if (typeof document !== "undefined") document.documentElement.lang = language;

const normalise = (value: string) => value.trim().replace(/\s+/g, " ");
const escapeRegex = (value: string) =>
  value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const patterns: { regex: RegExp; key: string; names: string[] }[] = [];
for (const [key, translated] of Object.entries(english)) {
  if (!key.includes("{{")) continue;
  for (const value of [key, translated]) {
    const names: string[] = [];
    const parts = normalise(value)
      .split(/(\{\{\w+\}\})/)
      .map((part) => {
        if (/^\{\{\w+\}\}$/.test(part)) {
          names.push(part.slice(2, -2));
          return "(.+?)";
        }
        return escapeRegex(part);
      });
    patterns.push({ regex: new RegExp(`^${parts.join("")}$`), key, names });
  }
}

/** Translate interface strings, never applicant-authored Markdown or profile data. */
export function tr(input: string, values?: Record<string, unknown>): string {
  const key = normalise(input);
  if (i18n.exists(key))
    return String(i18n.t(key, { ...values, defaultValue: input }));
  for (const pattern of patterns) {
    const match = key.match(pattern.regex);
    if (match)
      return String(
        i18n.t(
          pattern.key,
          Object.fromEntries(
            pattern.names.map((name, index) => [name, match[index + 1]]),
          ),
        ),
      );
  }
  return input;
}

export default i18n;
