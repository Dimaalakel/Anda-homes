function initSlider() {
  const hero = document.querySelector("#home");
  const slides = hero.querySelectorAll("#photo img");
  const [previous, next] = hero.querySelectorAll(".controls button");
  const position = hero.querySelector("#position");
  const progress = hero.querySelector("#progress");
  const format = (value) => String(value).padStart(2, "0");
  hero.querySelector("#total").textContent = format(slides.length);
  let current = 0;
  const intervalMs = 5000;
  let timer;
  let paused = false;

  const playback = document.createElement("button");
  playback.type = "button";
  next.after(playback);
  const count = hero.querySelector("#count");

  function scheduleSlide() {
    clearTimeout(timer);
    if (paused || document.hidden || slides.length < 2) return;
    timer = setTimeout(() => showSlide(current + 1), intervalMs);
  }

  function updatePlayback() {
    const arabic = document.documentElement.lang === "ar";
    const play = arabic ? "تشغيل العرض" : "Play slideshow";
    const pause = arabic ? "إيقاف العرض مؤقتاً" : "Pause slideshow";
    playback.title = paused ? play : pause;
    playback.setAttribute("aria-label", playback.title);
    playback.textContent = paused ? "▶" : "Ⅱ";
    count.setAttribute("aria-live", paused ? "polite" : "off");
  }

  playback.addEventListener("click", () => {
    paused = !paused;
    updatePlayback();
    scheduleSlide();
  });
  document.querySelector("#language").addEventListener("click", updatePlayback);
  document.addEventListener("visibilitychange", scheduleSlide);
  updatePlayback();

  function showSlide(index) {
    current = (index + slides.length) % slides.length;
    slides.forEach((image, i) =>
      image.classList.toggle("current", i === current),
    );
    position.textContent = format(current + 1);
    progress.style.width = ((current + 1) / slides.length) * 100 + "%";
    scheduleSlide();
  }
  previous.addEventListener("click", () => showSlide(current - 1));
  next.addEventListener("click", () => showSlide(current + 1));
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
