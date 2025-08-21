const questions = [
    {
        question: 'Which is the largest animal in the world',
        answers: [
            { text: "Shark", correct: false },
            { text: "Blue Whele", correct: true },
            { text: "Elephent", correct: false },
            { text: "Girrafe", correct: false },
        ]
    },
    {
        question: 'Which is the largest Continent in the world',
        answers: [
            { text: "Urepw", correct: false },
            { text: "Amrica", correct: false },
            { text: "Asia", correct: true },
            { text: "Africa", correct: false },
        ]
    },

    {
        question: 'Which is the cleanest city in India',
        answers: [
            { text: "Ranchi", correct: false },
            { text: "Delhi", correct: false },
            { text: "Surat", correct: false },
            { text: "Indore", correct: true },
        ]
    },

    {
        question: 'how much state in India',
        answers: [
            { text: "28", correct: true },
            { text: "29", correct: false },
            { text: "27", correct: false },
            { text: "30", correct: false },
        ]
    },
];

const questionElement = document.getElementById("question")
const answerButtons = document.getElementById("answer-buttons")
const nextButton = document.getElementById("next-btn")

let currentQuestionIndex = 0;
let score = 0;


function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    nextButton.innerHTML = "Next";
    showQuestion();
}

function showQuestion() {
    resetState();
    let currentQuestion = questions[currentQuestionIndex];
    let questionNo = currentQuestionIndex + 1;
    questionElement.innerHTML = questionNo + "." + currentQuestion.question;

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.innerHTML = answer.text;
        button.classList.add("btn");
        answerButtons.appendChild(button);
        if (answer.correct) {
            button.dataset.correct = answer.correct;
        }
        button.addEventListener('click', selectAnswer);
    });
}


function resetState() {
    nextButton.style.display = "none";
    while (answerButtons.firstChild) {
        answerButtons.removeChild(answerButtons.firstChild);
    }
}

function selectAnswer(e) {
    const selectBtn = e.target;
    const isCorrect = selectBtn.dataset.correct === "true";
    if (isCorrect) {
        selectBtn.classList.add("correct");
        score++;
    }
    else {
        selectBtn.classList.add("incorrect");
    }
    Array.from(answerButtons.children).forEach(button => {
        if (button.dataset.correct == "true") {
            button.classList.add("correct");
        }
        button.disabled = true;
    });
    nextButton.style.display = "block"
}

function showScore() {
    resetState();
    questionElement.innerHTML = `You Score ${score} out of ${questions.length}!`;
    nextButton.innerHTML = "Play Again";
    nextButton.style.display = "Block"
}
function handleNextButton() {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        showScore();
    }
};

nextButton.addEventListener("click", () => {
    if (currentQuestionIndex < questions.length) {
        handleNextButton();
    } else {
        startQuiz();
    }
})

startQuiz();