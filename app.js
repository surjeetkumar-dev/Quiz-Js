const questions = [
    {
        question: "Which Is The Largest Animal In The World",
        answer: [
            {
                text: "Shark", correct: false
            },
            {
                text: "Blue Whale", correct: true
            },
            {
                text: "Bhark", correct: false
            },
            {
                text: "Monkey", correct: false
            },
        ]

    },
    {
        question: "Which Is The Largest Animal In The World",
        answer: [
            {
                text: "Shark", correct: false
            },
            {
                text: "Blue Whale", correct: true
            },
            {
                text: "Bhark", correct: false
            },
            {
                text: "Monkey", correct: false
            },
        ]

    },
    {
        question: "Which Is The Largest Animal In The World",
        answer: [
            {
                text: "Shark", correct: false
            },
            {
                text: "Blue Whale", correct: true
            },
            {
                text: "Bhark", correct: false
            },
            {
                text: "Monkey", correct: false
            },
        ]

    },
    {
        question: "Which Is The Largest Animal In The World",
        answer: [
            {
                text: "Shark", correct: false
            },
            {
                text: "Blue Whale", correct: true
            },
            {
                text: "Bhark", correct: false
            },
            {
                text: "Monkey", correct: false
            },
        ]

    },
];

const questionElement = document.getElementById("question")
const answerbuttons = document.getElementById("answer-buttons")
const nextButton = document.getElementById("next-btn");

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
    questionElement.innerHTML = questionNo + ". " + currentQuestion.question; // ya question text hai


    currentQuestion.answer.forEach(answer => {
        const button = document.createElement("button");
        button.innerHTML = answer.text;
        button.classList.add("btn");
        answerbuttons.appendChild(button);
        if (answer.correct) {
            button.dataset.correct = answer.correct;
        }
        button.addEventListener("click", selectAnswer);

    })
}


function resetState() {
    nextButton.style.display = "none";
    while (answerbuttons.firstChild) {
        answerbuttons.removeChild(answerbuttons.firstChild)
    }
}


function selectAnswer(event) {
    const selectBtn = event.target;
    const isCorrect = selectBtn.dataset.correct === "true";
    if (isCorrect) {
        selectBtn.classList.add("correct");
        score++;

    } else {
        selectBtn.classList.add("inncorrect");
    }
    Array.from(answerbuttons.children).forEach(button => {
        if (button.dataset.correct === "true") {
            button.classList.add("correct");
        }
        button.disabled = true;
    });

    nextButton.style.display = "block";
}


function showScore() {
    resetState();
    questionElement.innerHTML = `you scored ${score} out of ${question.length}`;
    nextButton.innerHTML = "Play Again";
    nextButton.style.display = "block";
}

function handelNextButton() {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        showScore();
    }
}

nextButton.addEventListener("click", () => {
    if (currentQuestionIndex < questions.length) {
        handelNextButton();
    } else {
        startQuiz();
    }
})

startQuiz();