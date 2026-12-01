
function openModule(module) {
  const content = document.getElementById("moduleContent");

  const modules = {
    voice: `
      <h2>Голосовой симулятор</h2>
      <p>Выберите клинический сценарий.</p>
      <button onclick="startVoiceScenario()">Начать диалог</button>
      <div id="voiceArea"></div>
    `,
    cases: `
      <h2>Клинические случаи</h2>
      <button onclick="showCase('measles')">Корь</button>
      <button onclick="showCase('mumps')">Паротит</button>
    `,
    knowledge: `
      <h2>База знаний по педиатрии</h2>
      <p>Изучение инфекционных заболеваний.</p>
    `,
    tests: `
      <h2>Тестирование</h2>
      <p>Проверка знаний студентов.</p>
    `
  };

  content.innerHTML = modules[module] || "Модуль не найден";
}
