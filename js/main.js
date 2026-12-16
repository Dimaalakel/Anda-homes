// Language selection works even when browser storage is unavailable.
function initLanguage() {
  const root = document.documentElement;
  function applyLanguage(lang) {
    const copy = translations[lang];
    root.dir = lang === "ar" ? "rtl" : "ltr";
    root.lang = lang;
    document.title = copy.pageTitle;
    document.querySelectorAll("[data-text]").forEach((element) => {
      element.textContent = copy[element.dataset.text];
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

function initPortfolio() {
  const dialog = document.querySelector("dialog");
  const image = dialog.querySelector("img");
  const caption = dialog.querySelector("#caption");
  document.querySelectorAll(".view").forEach((button) => {
    button.addEventListener("click", () => {
      image.src = button.querySelector("img").src;
      caption.textContent = button
        .closest("article")
        .querySelector("h3").textContent;
      image.alt = caption.textContent;
      dialog.showModal();
    });
  });
  dialog
    .querySelector("button")
    .addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
}

initLanguage();
initNavigation();
initSlider();
initPortfolio();
