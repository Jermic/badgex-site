(() => {
  const storageKey = "badgex-language";
  const locales = new Set(Array.from(document.querySelectorAll("link[data-locale]"), link => link.dataset.locale));
  const url = new URL(window.location.href);

  function supportedLocale(tag) {
    const [language, scriptOrRegion] = tag.toLowerCase().split("-");
    if (language === "zh") {
      return ["hant", "tw", "hk", "mo"].includes(scriptOrRegion) ? "tw" : "zh";
    }
    return language !== "tw" && locales.has(language) ? language : undefined;
  }

  if (url.pathname === "/" && url.searchParams.get("lang") !== "en") {
    let preferred;
    try {
      preferred = localStorage.getItem(storageKey);
    } catch {
      // Browser language still works when storage is unavailable.
    }
    const systemLocale = (navigator.languages?.length ? navigator.languages : [navigator.language])
      .map(supportedLocale)
      .find(Boolean);
    if (preferred === "zh-hant") preferred = "tw";
    const locale = locales.has(preferred) ? preferred : systemLocale;
    if (locale && locale !== "en") {
      url.pathname = `/${locale}`;
      window.location.replace(url);
      return;
    }
  }

  document.addEventListener("click", event => {
    const link = event.target.closest("[data-language]");
    if (!link || event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const locale = link.dataset.language;
    const destination = new URL(link.href);
    if (["#features", "#questions", "#download"].includes(url.hash)) destination.hash = url.hash;
    try {
      localStorage.setItem(storageKey, locale);
    } catch {
      // The Explicit language paths still work when storage is unavailable.
    }
    event.preventDefault();
    window.location.assign(destination);
  });
})();
