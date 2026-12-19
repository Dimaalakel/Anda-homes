function initSlider() {
  const hero = document.querySelector("#home");
  const slides = hero.querySelectorAll("#photo img");
  const position = hero.querySelector("#position");
  const progress = hero.querySelector("#progress");
  const format = (value) => String(value).padStart(2, "0");
  hero.querySelector("#total").textContent = format(slides.length);
  let current = 0;
  const intervalMs = 5000;
  let timer;
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");

  function scheduleSlide() {
    clearTimeout(timer);
    if (motion.matches || document.hidden || slides.length < 2) return;
    timer = setTimeout(() => showSlide(current + 1), intervalMs);
  }

  motion.addEventListener("change", scheduleSlide);
  document.addEventListener("visibilitychange", scheduleSlide);

  function showSlide(index) {
    current = (index + slides.length) % slides.length;
    slides.forEach((image, i) =>
      image.classList.toggle("current", i === current),
    );
    position.textContent = format(current + 1);
    progress.style.width = ((current + 1) / slides.length) * 100 + "%";
    scheduleSlide();
  }
  // Ignore vertical scroll gestures and reverse the swipe direction in Arabic.
  let start;
  hero.addEventListener(
    "touchstart",
    (event) => {
      start = event.touches[0];
    },
    { passive: true },
  );
  hero.addEventListener("touchend", (event) => {
    if (!start) return;
    const end = event.changedTouches[0];
    const dx = start.clientX - end.clientX;
    const dy = start.clientY - end.clientY;
    if (Math.abs(dx) > Math.max(65, Math.abs(dy))) {
      const direction = document.documentElement.dir === "rtl" ? -1 : 1;
      showSlide(current + direction * Math.sign(dx));
    }
    start = null;
  });
  showSlide(0);
}
