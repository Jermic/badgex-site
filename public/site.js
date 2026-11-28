const overview = document.querySelector("#sample-overview");
const badge = document.querySelector("#badge-control");
const total = document.querySelector("#badge-total");
const appItems = document.querySelectorAll(".status-app");
const modes = document.querySelectorAll("[data-mode]");
const modeDescription = document.querySelector("#mode-description");

function setOverview(expanded) {
  overview.hidden = !expanded;
  badge.setAttribute("aria-expanded", String(expanded));
}

badge.addEventListener("click", () => setOverview(overview.hidden));
for (const mode of modes) {
  mode.addEventListener("click", () => {
    const individual = mode.dataset.mode === "individual";
    for (const item of modes) item.setAttribute("aria-pressed", String(item === mode));
    for (const app of appItems) app.hidden = !individual;
    total.hidden = individual;
    modeDescription.textContent = individual ? modeDescription.dataset.individual : modeDescription.dataset.summary;
    setOverview(!individual);
  });
}

const defaultDownload = document.querySelector('meta[name="badgex-download"]').content.trim();
const downloadLinks = document.querySelectorAll("[data-download-link]");
if (defaultDownload) {
  for (const link of downloadLinks) link.href = defaultDownload;
  document.querySelector("[data-release-button]").hidden = false;
  document.querySelector("[data-release-state]").hidden = true;
  showLatestVersion();
}

async function showLatestVersion() {
  try {
    const response = await fetch("https://api.github.com/repos/Jermic/badgex-site/releases/latest", {
      cache: "no-cache",
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) return;
    const { tag_name: tag, assets } = await response.json();
    if (!/^v?\d+\.\d+\.\d+$/.test(tag) || !Array.isArray(assets)) return;

    const versionDownload = `https://github.com/Jermic/badgex-site/releases/download/${tag}/BadgeX.dmg`;
    if (!assets.some(asset => asset.state === "uploaded" && asset.browser_download_url === versionDownload)) return;

    for (const link of downloadLinks) link.href = versionDownload;
    const version = document.querySelector("[data-release-version]");
    version.textContent = tag.startsWith("v") ? tag : `v${tag}`;
    version.hidden = false;
  } catch {
    // Keep the stable latest-release link when GitHub metadata is unavailable.
  }
}
