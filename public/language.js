(() => {
  const storageKey = "badgex-language";
  const localePaths = { en: "/", zh: "/zh", "zh-hant": "/zh-hant" };
  const url = new URL(window.location.href);

  function supportedLocale(tag) {
    const normalized = tag.toLowerCase();
    if (/^en(?:-|$)/.test(normalized)) return "en";
    if (!/^zh(?:-|$)/.test(normalized)) return undefined;
    if (/^zh-hans(?:-|$)/.test(normalized)) return "zh";
    return /^zh-(?:hant|tw|hk|mo)(?:-|$)/.test(normalized) ? "zh-hant" : "zh";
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
    const locale = Object.hasOwn(localePaths, preferred) ? preferred : systemLocale;
    if (locale && locale !== "en") {
      url.pathname = localePaths[locale];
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
      destination.searchParams.delete("lang");
    } catch {
      // The English link carries an explicit language choice if storage is unavailable.
    }
    event.preventDefault();
    window.location.assign(destination);
  });
})();
