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
    modeDescription.textContent = individual ? "每个 App 的角标独立显示" : "将有角标的 App 收进 BadgeX";
    setOverview(!individual);
  });
}

const release = document.querySelector('meta[name="badgex-download"]').content.trim();
if (release) {
  for (const link of document.querySelectorAll("[data-download-link]")) link.href = release;
  document.querySelector("[data-release-button]").hidden = false;
  document.querySelector("[data-release-state]").hidden = true;
}
