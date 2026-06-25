const questions = [
  {
    question: "Who was the first Prime Minister of India?",
    options: ["Indra Gandhi", "Rajendra Prasad", "JawaharLal Nehru", "Pratibha Patil"],
    answer: "JawaharLal Nehru"
  },
  {
    question: "Who was the first person to step on the moon?",
    options: ["Neil Armstrong", "Kalpana Chawla", "Rajendra Prasad", "Buzz Aldrin"],
    answer: "Neil Armstrong"
  },
  {
    question: "Which team won its first IPL trophy in 2025?",
    options: ["KKR", "RCB", "CSK", "PBKS"],
    answer: "RCB"
  }
];

let current = 0;
let score = 0;
let answered = false;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const resultEl = document.getElementById("result");
const nextBtn = document.getElementById("nextBtn");

function loadQuestion() {
  answered = false;
  nextBtn.disabled = true;
  nextBtn.style.opacity = 0.5;

  const q = questions[current];
  questionEl.textContent = q.question;
  optionsEl.innerHTML = "";

  q.options.forEach(option => {
    const li = document.createElement("li");
    const btn = document.createElement("button");
    btn.textContent = option;
    btn.onclick = () => checkAnswer(btn, option, q.answer);
    li.appendChild(btn);
    optionsEl.appendChild(li);
  });
}

function checkAnswer(btn, selected, correct) {
  if (answered) return;
  answered = true;

  const buttons = optionsEl.querySelectorAll("button");

  buttons.forEach(b => {
    b.disabled = true;
    if (b.textContent === correct) {
      b.classList.add("correct");
    }
    if (b !== btn && b.textContent !== correct) {
      b.classList.add("disabled");
    }
  });

  if (selected === correct) {
    btn.classList.add("correct");
    score++;
  } else {
    btn.classList.add("wrong");
  }

  nextBtn.disabled = false;
  nextBtn.style.opacity = 1;
}

function nextQuestion() {
  current++;
  if (current < questions.length) {
    loadQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  questionEl.style.display = "none";
  optionsEl.style.display = "none";
  nextBtn.style.display = "none";
  resultEl.textContent = `You scored ${score} out of ${questions.length}!`;
}

nextBtn.onclick = nextQuestion;
loadQuestion();