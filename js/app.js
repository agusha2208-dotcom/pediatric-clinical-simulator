
function openModule(module) {
  const content = document.getElementById("moduleContent");

  if (!content) {
    alert("Не найден блок moduleContent в index.html");
    return;
  }

  if (module === "voice") {
    content.innerHTML = `
      <h2>🎤 Голосовой симулятор</h2>
      <p>Вы — врач-педиатр. Проведите опрос виртуальной мамы.</p>
      <button onclick="startVoiceScenario()">Начать диалог</button>
      <div id="voiceArea"></div>
    `;
  }

  else if (module === "cases") {
    content.innerHTML = `
      <h2>Клинические случаи</h2>
      <button onclick="showCase('measles')">Корь</button>
      <button onclick="showCase('rubella')">Краснуха</button>
      <button onclick="showCase('mumps')">Паротит</button>
      <button onclick="showCase('pertussis')">Коклюш</button>
      <button onclick="showCase('chickenpox')">Ветряная оспа</button>
    `;
  }

  else if (module === "knowledge") {
    content.innerHTML = `
      <h2>База знаний по педиатрии</h2>
      <h3>Воздушно-капельные инфекции</h3>
      <p>Корь, краснуха, эпидемический паротит,
      коклюш и ветряная оспа.</p>
      <p>Изучите пути передачи, клинические
      проявления, осложнения и профилактику.</p>
    `;
  }

  else if (module === "tests") {
    showTests();
  }

  content.scrollIntoView({ behavior: "smooth" });
}

const questions = [
  {
    q: "Какой возбудитель вызывает корь?",
    answers: ["Вирус кори", "Бактерия", "Грибок"],
    correct: 0
  },
  {
    q: "Какой характерный симптом наблюдается при эпидемическом паротите?",
    answers: [
      "Припухлость околоушных слюнных желез",
      "Боль в животе",
      "Сыпь на ладонях"
    ],
    correct: 0
  },
  {
    q: "Как обычно проявляется коклюш?",
    answers: [
      "Приступообразным кашлем",
      "Только насморком",
      "Болью в суставах"
    ],
    correct: 0
  },
  {
    q: "Какой элемент характерен для ветряной оспы?",
    answers: [
      "Пузырьковые высыпания",
      "Только синяки",
      "Пигментные пятна"
    ],
    correct: 0
  },
  {
    q: "Какой признак может наблюдаться при краснухе?",
    answers: [
      "Увеличение затылочных лимфатических узлов",
      "Паралич конечностей",
      "Кровотечение из носа"
    ],
    correct: 0
  }
];

function showTests() {
  const content = document.getElementById("moduleContent");

  content.innerHTML = `
    <h2>📝 Тестирование по педиатрии</h2>
    <p>Проверьте свои знания. Всего 5 вопросов.</p>
    <div id="questionArea"></div>
    <p id="testResult"></p>
    <button onclick="nextQuestion()">Следующий вопрос</button>
  `;

  window.testIndex = 0;
  window.testScore = 0;
  renderQuestion();
}

function renderQuestion() {
  const q = questions[window.testIndex];
  const area = document.getElementById("questionArea");

  if (!q || !area) return;

  area.innerHTML = `
    <h3>Вопрос ${window.testIndex + 1} из ${questions.length}</h3>
    <p>${q.q}</p>
    ${q.answers.map((answer, i) => `
      <p>
        <button onclick="checkAnswer(${i})">${answer}</button>
      </p>
    `).join("")}
    <p id="answerFeedback"></p>
  `;

  window.answered = false;
}

function checkAnswer(selected) {
  if (window.answered) return;

  window.answered = true;

  const q = questions[window.testIndex];
  const feedback = document.getElementById("answerFeedback");

  if (selected === q.correct) {
    window.testScore++;
    feedback.textContent = "Правильно! Молодец.";
  } else {
    feedback.textContent = "Неправильно. Повторите материал.";
  }
}

function nextQuestion() {
  if (!window.answered) {
    alert("Сначала выберите ответ.");
    return;
  }

  window.testIndex++;

  if (window.testIndex >= questions.length) {
    document.getElementById("questionArea").innerHTML = `
      <h2>Тест завершён!</h2>
      <h3>Ваш результат: ${window.testScore} из ${questions.length}</h3>
      <button onclick="showTests()">Пройти ещё раз</button>
    `;
    document.getElementById("testResult").textContent =
      "Результат учебного тестирования";
    return;
  }

  renderQuestion();
}
