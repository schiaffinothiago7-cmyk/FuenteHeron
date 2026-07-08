const questions = [
  {
    prompt: '¿Qué elemento permite que el aire comprima el agua en la cámara inferior?',
    options: ['El depósito superior', 'El chorro', 'La base de cristal', 'El suelo'],
    answer: 'El depósito superior'
  },
  {
    prompt: '¿Qué ocurre cuando el agua desciende por el tubo?',
    options: ['Se evapora', 'Se comprime el aire', 'Se vuelve más densa', 'Se congela'],
    answer: 'Se comprime el aire'
  },
  {
    prompt: '¿Qué hace que aparezca el chorro?',
    options: ['La presión del aire', 'El ruido del agua', 'La luz del sol', 'El color del recipiente'],
    answer: 'La presión del aire'
  }
];

let currentQuestion = 0;
let score = 0;

const questionText = document.getElementById('question-text');
const choicesContainer = document.getElementById('choices');
const feedback = document.getElementById('feedback');
const progressFill = document.getElementById('progress-fill');
const progressText = document.getElementById('progress-text');
const nextButton = document.getElementById('next-button');
const restartButton = document.getElementById('restart-button');

function renderQuestion() {
  const question = questions[currentQuestion];
  questionText.textContent = question.prompt;
  choicesContainer.innerHTML = '';
  feedback.textContent = '';
  nextButton.classList.add('is-hidden');
  restartButton.classList.add('is-hidden');

  question.options.forEach((option) => {
    const button = document.createElement('button');
    button.className = 'choice';
    button.textContent = option;
    button.addEventListener('click', () => checkAnswer(button, option));
    choicesContainer.appendChild(button);
  });

  const progressPercent = (currentQuestion / questions.length) * 100;
  progressFill.style.width = `${progressPercent}%`;
  progressText.textContent = `${currentQuestion}/${questions.length}`;
}

function checkAnswer(button, selectedOption) {
  const correctAnswer = questions[currentQuestion].answer;
  const buttons = Array.from(choicesContainer.querySelectorAll('.choice'));

  buttons.forEach((item) => {
    item.disabled = true;
    if (item.textContent === correctAnswer) {
      item.classList.add('is-correct');
    } else if (item === button) {
      item.classList.add('is-wrong');
    }
  });

  if (selectedOption === correctAnswer) {
    score += 1;
    feedback.textContent = 'Muy bien. El mecanismo responde con precisión.';
  } else {
    feedback.textContent = 'Casi. La presión del aire es la clave.';
  }

  if (currentQuestion < questions.length - 1) {
    nextButton.classList.remove('is-hidden');
  } else {
    restartButton.classList.remove('is-hidden');
  }

  progressFill.style.width = `${((currentQuestion + 1) / questions.length) * 100}%`;
  progressText.textContent = `${currentQuestion + 1}/${questions.length}`;
}

nextButton.addEventListener('click', () => {
  currentQuestion += 1;
  renderQuestion();
});

restartButton.addEventListener('click', () => {
  currentQuestion = 0;
  score = 0;
  restartButton.classList.add('is-hidden');
  renderQuestion();
});

if (questionText) {
  renderQuestion();
}
