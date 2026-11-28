import { readFile, writeFile } from "node:fs/promises";

const [template, translationsJSON] = await Promise.all([
  readFile(new URL("site.html", import.meta.url), "utf8"),
  readFile(new URL("translations.json", import.meta.url), "utf8"),
]);
const translations = JSON.parse(translationsJSON);
const origin = "https://badgex.keai.dev";
const languages = [
  { id: "en", tag: "en", name: "English" },
  { id: "de", tag: "de", name: "Deutsch" },
  { id: "fr", tag: "fr", name: "Français" },
  { id: "it", tag: "it", name: "Italiano" },
  { id: "zh", tag: "zh-Hans", name: "简体中文" },
  { id: "tw", tag: "zh-Hant", name: "繁體中文" },
  { id: "ja", tag: "ja", name: "日本語" },
  { id: "ko", tag: "ko", name: "한국어" },
  { id: "pt", tag: "pt", name: "Português" },
  { id: "es", tag: "es", name: "Español" },
  { id: "ru", tag: "ru", name: "Русский" },
];

function escapeHtml(value) {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
}

await Promise.all(languages.map(async language => {
  const localized = translations[language.id];
  const languageMetadata = [
    `<link rel="canonical" href="${origin}${language.id === "en" ? "/" : `/${language.id}`}">`,
    ...languages.map(option => `<link rel="alternate" hreflang="${option.tag}" href="${origin}${option.id === "en" ? "/" : `/${option.id}`}" data-locale="${option.id}">`),
    `<link rel="alternate" hreflang="x-default" href="${origin}/">`,
  ].join("\n  ");
  const options = languages.map(option => {
    const current = option.id === language.id ? ' aria-current="page"' : "";
    return `<li><a href="/${option.id}" lang="${option.tag}" data-language="${option.id}"${current}>${option.name}</a></li>`;
  }).join("");
  const languageMenu = `<details class="language-menu">
      <summary aria-label="${escapeHtml(localized.languageLabel)} · ${language.name}"><span lang="${language.tag}">${language.name}</span></summary>
      <ul>${options}</ul>
    </details>`;
  const markup = { languageMetadata, languageMenu };
  const imageFile = ["zh", "tw"].includes(language.id) ? "context-chatgpt.png" : "context-chatgpt-en.png";
  const strings = { ...localized, languageTag: language.tag, imageFile };
  const html = template.replace(/\{\{(\w+)\}\}/g, (_, key) => {
    if (Object.hasOwn(markup, key)) return markup[key];
    if (!Object.hasOwn(strings, key)) throw new Error(`Missing ${language.id} translation for ${key}`);
    return escapeHtml(strings[key]);
  });
  await writeFile(new URL(`../public/${language.id}.html`, import.meta.url), html);
  if (language.id === "en") await writeFile(new URL("../public/index.html", import.meta.url), html);
}));
