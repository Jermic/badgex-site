import { readFile, writeFile } from "node:fs/promises";

const [template, translationsJSON] = await Promise.all([
  readFile(new URL("site.html", import.meta.url), "utf8"),
  readFile(new URL("translations.json", import.meta.url), "utf8"),
]);
const translations = JSON.parse(translationsJSON);
const origin = "https://badgex.keai.dev";
const languages = [
  { id: "en", tag: "en", href: "/", file: "index.html", name: "English", image: "context-chatgpt-en.png" },
  { id: "zh", tag: "zh-Hans", href: "/zh", file: "zh.html", name: "简体中文", image: "context-chatgpt.png" },
  { id: "zh-hant", tag: "zh-Hant", href: "/zh-hant", file: "zh-hant.html", name: "繁體中文", image: "context-chatgpt.png" },
];

function escapeHtml(value) {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
}

await Promise.all(languages.map(language => {
  const localized = translations[language.id];
  const languageMetadata = [
    `<link rel="canonical" href="${origin}${language.href}">`,
    ...languages.map(option => `<link rel="alternate" hreflang="${option.tag}" href="${origin}${option.href}">`),
    `<link rel="alternate" hreflang="x-default" href="${origin}/">`,
  ].join("\n  ");
  const options = languages.map(option => {
    const href = option.id === "en" ? "/?lang=en" : option.href;
    const current = option.id === language.id ? ' aria-current="page"' : "";
    return `<li><a href="${href}" lang="${option.tag}" data-language="${option.id}"${current}>${option.name}</a></li>`;
  }).join("");
  const languageMenu = `<details class="language-menu">
      <summary aria-label="${escapeHtml(localized.languageLabel)} · ${language.name}"><span lang="${language.tag}">${language.name}</span></summary>
      <ul>${options}</ul>
    </details>`;
  const markup = { languageMetadata, languageMenu };
  const strings = { ...localized, languageTag: language.tag, imageFile: language.image };
  const html = template.replace(/\{\{(\w+)\}\}/g, (_, key) => {
    if (Object.hasOwn(markup, key)) return markup[key];
    if (!Object.hasOwn(strings, key)) throw new Error(`Missing ${language.id} translation for ${key}`);
    return escapeHtml(strings[key]);
  });
  return writeFile(new URL(`../public/${language.file}`, import.meta.url), html);
}));
