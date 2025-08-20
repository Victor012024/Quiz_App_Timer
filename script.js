const allQuestions = {
  science: [
    {
      question: "What gas do plants absorb from the air?",
      choices: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Helium"],
      answer: "Carbon Dioxide",
    },
    {
      question: "What is the boiling point of water?",
      choices: ["90°C", "100°C", "110°C", "120°C"],
      answer: "100°C",
    },
    {
      question: "Which part of the cell contains DNA?",
      choices: ["Nucleus", "Mitochondria", "Ribosome", "Cytoplasm"],
      answer: "Nucleus",
    },
    {
      question: "What planet is known as the Morning Star?",
      choices: ["Mars", "Venus", "Saturn", "Mercury"],
      answer: "Venus",
    },
    {
      question: "Which organ purifies blood in the human body?",
      choices: ["Heart", "Lungs", "Kidneys", "Liver"],
      answer: "Kidneys",
    },
    {
      question: "What do bees collect and use to create honey?",
      choices: ["Dew", "Nectar", "Pollen", "Sap"],
      answer: "Nectar",
    },
    {
      question: "What is the hardest natural substance on Earth?",
      choices: ["Iron", "Gold", "Diamond", "Quartz"],
      answer: "Diamond",
    },
    {
      question: "What part of the body controls balance?",
      choices: ["Eyes", "Nose", "Ears", "Brain"],
      answer: "Ears",
    },
    {
      question: "What is the chemical symbol for salt?",
      choices: ["NaCl", "H2O", "KCl", "CO2"],
      answer: "NaCl",
    },
    {
      question: "Which scientist developed the theory of relativity?",
      choices: ["Newton", "Galileo", "Einstein", "Darwin"],
      answer: "Einstein",
    },
  ],

  math: [
    {
      question: "What is the square root of 64?",
      choices: ["6", "7", "8", "9"],
      answer: "8",
    },
    {
      question: "What is 7 × 8?",
      choices: ["56", "48", "54", "64"],
      answer: "56",
    },
    {
      question: "What is 25% of 200?",
      choices: ["50", "25", "20", "75"],
      answer: "50",
    },
    {
      question: "What is the value of π (pi) to 2 decimal places?",
      choices: ["3.12", "3.14", "3.16", "3.18"],
      answer: "3.14",
    },
    {
      question: "How many sides does a hexagon have?",
      choices: ["5", "6", "7", "8"],
      answer: "6",
    },
    {
      question: "What is the next prime number after 7?",
      choices: ["8", "9", "10", "11"],
      answer: "11",
    },
    {
      question: "What is 12²?",
      choices: ["124", "144", "122", "132"],
      answer: "144",
    },
    {
      question: "What is the result of 9 ÷ 3?",
      choices: ["1", "2", "3", "4"],
      answer: "3",
    },
    {
      question: "What is the smallest even number?",
      choices: ["0", "1", "2", "3"],
      answer: "0",
    },
    {
      question: "What is 15 + 17?",
      choices: ["31", "32", "33", "34"],
      answer: "32",
    },
  ],

  history: [
    {
      question: "Who was the first President of the United States?",
      choices: [
        "Abraham Lincoln",
        "George Washington",
        "John Adams",
        "Thomas Jefferson",
      ],
      answer: "George Washington",
    },
    {
      question: "In which year did World War II end?",
      choices: ["1940", "1942", "1945", "1950"],
      answer: "1945",
    },
    {
      question: "Which civilization built the pyramids?",
      choices: ["Greeks", "Romans", "Egyptians", "Mayans"],
      answer: "Egyptians",
    },
    {
      question: "Who was known as the Maid of Orléans?",
      choices: [
        "Cleopatra",
        "Joan of Arc",
        "Queen Elizabeth",
        "Catherine the Great",
      ],
      answer: "Joan of Arc",
    },
    {
      question: "What wall divided Berlin during the Cold War?",
      choices: ["Great Wall", "Berlin Wall", "Iron Curtain", "Wall of Europe"],
      answer: "Berlin Wall",
    },
    {
      question: "What ship sank in 1912 after hitting an iceberg?",
      choices: ["Olympic", "Titanic", "Britannic", "Lusitania"],
      answer: "Titanic",
    },
    {
      question: "Who discovered America in 1492?",
      choices: [
        "Marco Polo",
        "Christopher Columbus",
        "Leif Erikson",
        "Amerigo Vespucci",
      ],
      answer: "Christopher Columbus",
    },
    {
      question: "Where was Nelson Mandela imprisoned?",
      choices: ["Alcatraz", "Robben Island", "Devil’s Island", "Isla Gorgona"],
      answer: "Robben Island",
    },
    {
      question: "Who wrote the Declaration of Independence?",
      choices: [
        "George Washington",
        "Benjamin Franklin",
        "Thomas Jefferson",
        "John Hancock",
      ],
      answer: "Thomas Jefferson",
    },
    {
      question: "What empire did Genghis Khan lead?",
      choices: ["Roman", "Persian", "Mongol", "Ottoman"],
      answer: "Mongol",
    },
  ],
};

const container = document.querySelector(".container");
const quizScreen = document.querySelector(".quiz-screen");

const resultScreen = document.getElementById("result-screen");
const loadBtn = document.querySelector(".load-btn");

const categorySelect = document.getElementById("category-select");
const questionCount = document.getElementById("question-count");

const quizTimer = document.querySelector(".timer");
const questionBox = document.getElementById("question-box");

const choicesBox = document.getElementById("choices-box");
const score = document.getElementById("score");

quizScreen.classList.add("hidden");

let currentQuestions = [];
let questionIndex = 0;

loadBtn.addEventListener("click", () => {
  let categoryValue = categorySelect.value;
  let countValue = questionCount.value;
  if (countValue > 10) {
    alert("Questions are limited to only 10");
    categorySelect.value = "";
    questionCount.value = "";
    return;
  }
  if (!categoryValue || !countValue) {
    alert("Enter category and question to continue");
  } else {
    quizScreen.classList.remove("hidden");
    container.classList.add("hidden");
    showQuiz();
  }
});

categorySelect.addEventListener("change", showQuiz);

function showQuiz() {
  const scores = [];
  let quizScore = 0;
  const selectedCategory = categorySelect.value;
  let selectedQuestionCount = parseInt(questionCount.value);
  currentQuestions = allQuestions[selectedCategory].slice(
    0,
    selectedQuestionCount
  );
  if (selectedQuestionCount > 10) {
    alert("Questions are limited to only 10");
    questionCount.value = "";
    categorySelect.value = "";
    return;
  }
  questionBox.textContent = currentQuestions[questionIndex].question;
  choicesBox.innerHTML = "";
  handleChoices();
  __startTimer();

  choicesBox.addEventListener("click", function (e) {
    if (e.target.matches(".choice-btn")) {
      const selectedChoice = e.target.getAttribute("data-choice");
      const result = {
        question: currentQuestions[questionIndex].question,
        selected: selectedChoice,
        correct: currentQuestions[questionIndex].answer,
      };
      scores.push(result);
      console.log(scores);

      function calculateScore() {
        if (result.selected === result.correct) {
          quizScore++;
          score.textContent = `${quizScore} / ${currentQuestions.length}`;
        } else if (result.selected !== result.correct) {
          score.textContent = `${quizScore} / ${currentQuestions.length}`;
        }
      }
      calculateScore();
      questionIndex++;
      if (questionIndex >= currentQuestions.length) {
        resultScreen.classList.remove("hidden");
        quizScreen.classList.add("hidden");
        return;
      }

      questionBox.textContent = currentQuestions[questionIndex].question;
      choicesBox.innerHTML = "";
      handleChoices();
    }
  });
  quizScreen.classList.remove("hidden");
  container.classList.add("hidden");
}

function __startTimer() {
  let timeLeft = 61;
  let timeInterval = setInterval(() => {
    timeLeft--;
    quizTimer.textContent = `Time Left: ${timeLeft}s`;
    if (timeLeft === 0) {
      clearInterval(timeInterval);
      resultScreen.classList.remove("hidden");
      quizScreen.classList.add("hidden");
      container.classList.add("hidden");
    }
  }, 1000);
}

function handleChoices() {
  currentQuestions[questionIndex].choices.forEach((choice) => {
    const choiceBtn = document.createElement("button");
    choiceBtn.textContent = choice;
    choiceBtn.classList.add("choice-btn");
    choiceBtn.setAttribute("data-choice", choice);
    choicesBox.appendChild(choiceBtn);
  });
}

