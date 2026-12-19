// Language selection works even when browser storage is unavailable.
function initLanguage() {
  const root = document.documentElement;
  function applyLanguage(lang) {
    const copy = translations[lang];
    root.dir = lang === "ar" ? "rtl" : "ltr";
    root.lang = lang;
    document.title = copy.pageTitle;
    document.querySelectorAll("[data-text]").forEach((element) => {
      const key = element.dataset.text;
      element.textContent = copy[key] ?? translations.en[key] ?? element.textContent;
    });
    document
      .querySelectorAll("[data-label]")
      .forEach((button) =>
        button.setAttribute("aria-label", copy[button.dataset.label]),
      );
  }
  let initial = "en";
  try {
    if (localStorage.getItem("lang") === "ar") initial = "ar";
  } catch {
    /* Keep the English default. */
  }
  applyLanguage(initial);
  document.querySelector("#language").addEventListener("click", () => {
    applyLanguage(root.lang === "en" ? "ar" : "en");
    try {
      localStorage.setItem("lang", root.lang);
    } catch {
      /* Use the selection for this page only. */
    }
  });
}

function initNavigation() {
  const toggle = document.querySelector("#menu");
  const links = document.querySelector("#links");
  function setOpen(open) {
    links.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
  }
  toggle.addEventListener("click", () =>
    setOpen(!links.classList.contains("open")),
  );
  document.querySelector("header").addEventListener("click", (event) => {
    if (event.target.closest("a")) setOpen(false);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setOpen(false);
  });
}

function initServiceLinks() {
  function openService() {
    const service = document.getElementById(location.hash.slice(1));
    if (service?.matches("#services details")) service.open = true;
  }
  window.addEventListener("hashchange", openService);
  document.querySelectorAll('footer a[href^="#service-"]').forEach((link) =>
    link.addEventListener("click", () => {
      document.getElementById(link.hash.slice(1)).open = true;
    }),
  );
  openService();
}

initLanguage();
initNavigation();
initSlider();

initServiceLinks();
