
const clinicalCases = {
  measles: {
    title: "Корь",
    age: "5 лет",
    symptoms: "Температура, кашель, насморк, конъюнктивит, сыпь.",
    question: "Какие дополнительные вопросы необходимо задать матери?"
  },

  rubella: {
    title: "Краснуха",
    age: "7 лет",
    symptoms: "Умеренная лихорадка, сыпь, увеличение затылочных лимфатических узлов.",
    question: "Как отличить краснуху от кори?"
  },

  mumps: {
    title: "Эпидемический паротит",
    age: "8 лет",
    symptoms: "Лихорадка, болезненность и припухлость околоушной области.",
    question: "Какие осложнения необходимо исключить?"
  },

  pertussis: {
    title: "Коклюш",
    age: "4 года",
    symptoms: "Приступообразный кашель, возможная рвота после приступа.",
    question: "Как уточнить характер кашля?"
  },

  chickenpox: {
    title: "Ветряная оспа",
    age: "6 лет",
    symptoms: "Высыпания в виде пузырьков на коже, возможна лихорадка.",
    question: "Как оценить характер высыпаний?"
  }
};

function showCase(name) {
  const item = clinicalCases[name];
  if (!item) return;

  document.getElementById("moduleContent").innerHTML = `
    <h2>${item.title}</h2>
    <p><b>Возраст:</b> ${item.age}</p>
    <p><b>Симптомы:</b> ${item.symptoms}</p>
    <h3>Вопрос студенту</h3>
    <p>${item.question}</p>
    <button onclick="openModule('cases')">Назад</button>
  `;
}
