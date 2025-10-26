const questions = [
    {
        question: "Which is largest animal in the world?",
        answers:[
            {text:"Shark", correct: false},
            {text:"Blue Whale", correct: true},
            {text:"Elephant", correct: false},
            {text:"Giraffe", correct: false},
        ]
    },
    {
        question: "Which is smallest continent in the world?",
        answers:[
            {text:"Asia", correct: false},
            {text:"Austria", correct: false},
            {text:"Antarctica", correct: false},
            {text:"Australia", correct: true},
        ]
    },
    {
        question: "What is the smallest planet in our sollar system?",
        answers:[
            {text:"Jupitor", correct: false},
            {text:"Mars", correct: false},
            {text:"Mercury", correct: true},
            {text:"Earth", correct: false},
        ]
    },
    {
        question: "How many days are there in the July?",
        answers:[
            {text:"30", correct: false},
            {text:"31", correct: true},
            {text:"29", correct: false},
            {text:"none", correct: false},
        ]
    },
    {
        question: "Where is the smallest bone  of the human body located?",
        answers:[
            {text:"Nose", correct: false},
            {text:"Finger", correct: false},
            {text:"Brain", correct: false},
            {text:"Ear", correct: true},
        ]
    },
    {
        question: "Which is the denset forest in the world?",
        answers:[
            {text:"Southest Asia", correct: false},
            {text:"Congo Basin", correct: false},
            {text:"Amazon Rainforest", correct: true},
            {text:"Taiga", correct: false},
        ]
    },
    {
        question: "Which country is known for Land of Rising Sun?",
        answers:[
            {text:"Brazil", correct: false},
            {text:"South Asia", correct: false},
            {text:"China", correct: false},
            {text:"Japan", correct: true},
        ]
    },
    {
        question: "Hardest Substance on the earth?",
        answers:[
            {text:"Diamond", correct: true},
            {text:"Graphene", correct: false},
            {text:"Silicon-Carbide", correct: false},
            {text:"Titanium", correct: false},
        ]
    },
    {
        question: "Which Bird lays largest eggs?",
        answers:[
            {text:"Eagle", correct: false},
            {text:"Ostrich", correct: true},
            {text:"Hawk", correct: false},
            {text:"Falcon", correct: false},
        ]
    },
    {
        question: "Largest Island in the world?",
        answers:[
            {text:"Greenland", correct: true},
            {text:"Borneo", correct: false},
            {text:"Astola", correct: false},
            {text:"Phuket", correct: false},
        ]
    },
]

const questionElement = document.getElementById("questions");
const answerBtns = document.getElementById("ans-btns");
const nextBtn = document.getElementById("nxt-btn");

let currQsIdx = 0;
let score = 0;

function startQuiz(){
    currQsIdx = 0;
    score = 0;
    nextBtn.innerHTML = "Next";
    showQuestions();
}
function showQuestions(){
    resetState();

    let currQuestion = questions[currQsIdx];
    let questionNo = currQsIdx + 1;
    questionElement.innerHTML = questionNo + "." + currQuestion.question;

    currQuestion.answers.forEach(answers =>{
        const button = document.createElement("button");
        button.innerHTML = answers.text;
        button.classList.add("btn");
        answerBtns.appendChild(button);

        if(answers.correct){
            button.dataset.correct = answers.correct;
        }
        button.addEventListener("click", selectAnswer);
    })
}

function resetState(){
    nextBtn.style.visibility = "hidden";
    while(answerBtns.firstChild){
        answerBtns.removeChild(answerBtns.firstChild);
    }
}

function selectAnswer(e){
    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.correct === "true";
    if(isCorrect){
        selectedBtn.classList.add("correct");
        score++;
    }else{
        selectedBtn.classList.add("incorrect")
    }
    Array.from(answerBtns.children).forEach(button =>{
        if(button.dataset.correct === "true"){
            button.classList.add("correct");
        }
        button.disabled = true;
    })
    nextBtn.style.visibility = "visible";
}

function showScore(){
    resetState();
    questionElement.innerHTML = `You scored ${score} out of ${questions.length}`;
    nextBtn.innerHTML = "Play Again";
    nextBtn.style.visibility = "visible";
}

function handleNextButton(){
    currQsIdx++;
    if(currQsIdx < questions.length){
        showQuestions();
    }else{
        showScore();
    }
}

nextBtn.addEventListener("click", () =>{
    if(currQsIdx < questions.length){
        handleNextButton();
    }else{
        startQuiz();
    }
})


startQuiz();