const lessons = [
  { de: "der Schatz", ro: "comoara" },
  { de: "lernen", ro: "a învăța" },
  { de: "das Buch", ro: "cartea" }
];

let index = 0;
const statusEl = document.getElementById("status");
const btn = document.getElementById("btn-test");

const cardEl = document.createElement("div");
cardEl.id = "card";
document.getElementById("app").appendChild(cardEl);

function renderLesson() {
  const item = lessons[index];
  statusEl.textContent = Lecția  din ;
  cardEl.innerHTML = <strong></strong><br><span></span>;
}

btn.addEventListener("click", () => {
  renderLesson();
  index = (index + 1) % lessons.length;
  btn.textContent = "Următorul card";
});
