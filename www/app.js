const lessons = [
  { de: "der Schatz", ro: "comoara" },
  { de: "lernen", ro: "a învăța" },
  { de: "das Buch", ro: "cartea" }
];

let index = 0;
let showTranslation = false;

const statusEl = document.getElementById("status");
const progressEl = document.getElementById("progress-fill");
const cardEl = document.getElementById("card");
const flipBtn = document.getElementById("btn-flip");
const nextBtn = document.getElementById("btn-test");

function renderLesson() {
  const item = lessons[index];
  statusEl.textContent = Lecția  din ;
  progressEl.style.width = ${((index + 1) / lessons.length) * 100}%;
  cardEl.innerHTML = 
    <div class="card-word"></div>
    <div class="card-translation"></div>
  ;
  flipBtn.textContent = showTranslation ? "Ascunde" : "Arată traducerea";
}

flipBtn.addEventListener("click", () => {
  showTranslation = !showTranslation;
  renderLesson();
});

nextBtn.addEventListener("click", () => {
  index = (index + 1) % lessons.length;
  showTranslation = false;
  renderLesson();
});

renderLesson();
