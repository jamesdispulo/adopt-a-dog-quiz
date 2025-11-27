const RESULTS_MAP = {
  blep: { title: "You’re cheerful!", contents: "You find joy in everything and brighten up any space." },
  burger: { title: "You’re bold!", contents: "You stand out and never shy away from being yourself." },
  cart: { title: "You’re creative!", contents: "You think differently and surprise people constantly." },
  nerd: { title: "You’re thoughtful!", contents: "You pay attention to details and care about learning." },
  shy: { title: "You’re gentle!", contents: "You’re kind, soft-spoken, and easy to trust." },
  sleepy: { title: "You’re calm and chill!", contents: "You move at your own pace and never rush anything." }
};

let answers = {};
let locked = false;

const choices = document.querySelectorAll(".choice");

choices.forEach(choice => {
  choice.addEventListener("click", selectChoice);
});

function selectChoice(event) {
  if (locked) return;

  const choice = event.currentTarget;
  const questionId = choice.dataset.questionId;
  const choiceId = choice.dataset.choiceId;

  const allChoices = document.querySelectorAll(`.choice[data-question-id="${questionId}"]`);

  allChoices.forEach(c => {
    c.classList.remove("selected");
    c.style.opacity = "0.6";
    c.querySelector(".checkbox").src = "images/unchecked.png";
  });

  choice.classList.add("selected");
  choice.style.opacity = "1";
  choice.querySelector(".checkbox").src = "images/checked.png";

  answers[questionId] = choiceId;

  if (Object.keys(answers).length === document.querySelectorAll('.question').length) {
    locked = true;
    showResult();
  }
}

function showResult() {
  const resultDiv = document.getElementById("results");
  const resultKey = Object.values(answers)[0];
  const result = RESULTS_MAP[resultKey];

  resultDiv.innerHTML = `
    <h1>${result.title}</h1>
    <p>${result.contents}</p>
    <button class="btn restart" id="restart">Restart Quiz</button>
  `;

  document.getElementById("restart").addEventListener("click", restartQuiz);
}

function restartQuiz() {
  answers = {};
  locked = false;

  choices.forEach(choice => {
    choice.classList.remove("selected");
    choice.style.opacity = "1";
    choice.querySelector(".checkbox").src = "images/unchecked.png";
  });

  document.getElementById("results").innerHTML = "";
  document.getElementById("top-heading").scrollIntoView({ behavior: "smooth" });
}




