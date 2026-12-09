// Basic consent mode: only contact Google after the visitor accepts analytics.
if (location.origin === "https://veeso.gr") {
  const measurementId = "G-GX6016KEZ3";
  const preferenceKey = "veeso.analytics";
  const disableKey = "ga-disable-" + measurementId;
  const settings = document.getElementById("analytics-settings");
  const panel = document.getElementById("analytics-panel");
  const accept = document.getElementById("analytics-accept");
  const decline = document.getElementById("analytics-decline");
  let configured = false;
  let returnFocus = false;

  function storedChoice() {
    try {
      return localStorage.getItem(preferenceKey);
    } catch {
      return null;
    }
  }

  function showPanel(open) {
    panel.hidden = !open;
    settings.setAttribute("aria-expanded", String(open));
  }

  function applyChoice(choice) {
    const granted = choice === "granted";
    window[disableKey] = !granted;
    if (configured) {
      window.gtag("consent", "update", {analytics_storage: granted ? "granted" : "denied"});
    } else if (granted) {
      configured = true;
      window.dataLayer = window.dataLayer || [];
      window.gtag = function () { window.dataLayer.push(arguments); };
      window.gtag("consent", "default", {
        analytics_storage: "granted", ad_storage: "denied",
        ad_user_data: "denied", ad_personalization: "denied"
      });
      window.gtag("js", new Date());
      window.gtag("config", measurementId, {
        allow_google_signals: false, allow_ad_personalization_signals: false
      });
      const tag = document.createElement("script");
      tag.async = true;
      tag.src = "https://www.googletagmanager.com/gtag/js?id=" + measurementId;
      document.head.append(tag);
    }
    if (choice === "denied") {
      for (const name of ["_ga", "_ga_" + measurementId.slice(2)]) {
        document.cookie = name + "=; Max-Age=0; Path=/";
        document.cookie = name + "=; Max-Age=0; Path=/; Domain=veeso.gr";
      }
    }
    showPanel(choice !== "granted" && choice !== "denied");
  }

  function saveChoice(choice) {
    try {
      localStorage.setItem(preferenceKey, choice);
    } catch {
      // The choice still applies to this page when browser storage is unavailable.
    }
    applyChoice(choice);
    if (returnFocus) settings.focus();
    returnFocus = false;
  }

  settings.hidden = false;
  settings.addEventListener("click", () => {
    returnFocus = true;
    showPanel(true);
    accept.focus();
  });
  accept.addEventListener("click", () => saveChoice("granted"));
  decline.addEventListener("click", () => saveChoice("denied"));
  window.addEventListener("storage", event => {
    if (event.key === preferenceKey || event.key === null) applyChoice(storedChoice());
  });
  window.addEventListener("pageshow", event => {
    if (event.persisted) applyChoice(storedChoice());
  });
  applyChoice(storedChoice());
}
