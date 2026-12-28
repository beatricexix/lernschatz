window.addEventListener("DOMContentLoaded", () => {
  const lessons = [
    { de: "der Schatz", ro: "comoara" },
    { de: "lernen", ro: "a invata" },
    { de: "das Buch", ro: "cartea" }
  ];

  let index = 0;
  let showTranslation = false;

  const statusEl = document.getElementById("status");
  const progressEl = document.getElementById("progress-fill");
  const cardEl = document.getElementById("card");
  const flipBtn = document.getElementById("btn-flip");
  const nextBtn = document.getElementById("btn-test");

  if (!cardEl) return;

  function renderLesson() {
    const item = lessons[index];
    if (statusEl) statusEl.textContent = "Lectia " + (index + 1) + " din " + lessons.length;
    if (progressEl) progressEl.style.width = (((index + 1) / lessons.length) * 100) + "%";
    cardEl.innerHTML =
      '<div class="card-word">' + item.de + '</div>' +
      '<div class="card-translation">' + (showTranslation ? item.ro : "Apasa Arata traducerea") + '</div>';
    if (flipBtn) flipBtn.textContent = showTranslation ? "Ascunde" : "Arata traducerea";
  }

  flipBtn?.addEventListener("click", () => {
    showTranslation = !showTranslation;
    renderLesson();
  });

  nextBtn?.addEventListener("click", () => {
    index = (index + 1) % lessons.length;
    showTranslation = false;
    renderLesson();
  });

  renderLesson();
});