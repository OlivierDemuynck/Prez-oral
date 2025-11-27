const questions = [
    {
        questions: "A quoi correspond le R dans CRUD ?",
        answers: [
            { text : "RATE", correct: false},
            { text : "RAY", correct: false},
            { text : "READ", correct: true},
            { text : "ROLE", correct: false},
        ]
    },
    {
        questions: "A quoi correspond le C dans CRUD ?",
        answers: [
            { text : "COLLECT", correct: false},
            { text : "CALL", correct: false},
            { text : "CSS", correct: false},
            { text : "CREATE", correct: true},
        ]
    },
    {
        questions: "A quoi correspond le U dans CRUD ?",
        answers: [
            { text : "URL", correct: false},
            { text : "UPDATE", correct: true},
            { text : "USER", correct: false},
            { text : "UNIQUE", correct: false},
        ]
    },
    {
        questions: "A quoi sert le D dans CRUD ?",
        answers: [
            { text : "DISCOVER", correct: false},
            { text : "DELETE", correct: true},
            { text : "DECORATE", correct: false},
            { text : "DENY", correct: false},
        ]
    },
    {
        questions: "Quel logiciel avons-nous utilisé pour coder en Python ?",
        answers: [
            { text : "PyCharm", correct: true},
            { text : "VSCode", correct: false},
            { text : "Python.code", correct: false},
            { text : "CodingZone", correct: false},
        ]
    },

    /* ---- Nouvelle questions basées sur ton projet ---- */

    {
        questions: "Quel format étions-nous obligés d'utiliser pour stocker la liste avant la base de données ?",
        answers: [
            { text : "XML", correct: false},
            { text : "YAML", correct: false},
            { text : "JSON", correct: true},
            { text : "PDF", correct: false},
        ]
    },
    {
        questions: "Quel framework Python avons-nous utilisé pour créer notre API RESTful ?",
        answers: [
            { text : "Flask", correct: true},
            { text : "Django", correct: false},
            { text : "FastAPI", correct: false},
            { text : "Laravel", correct: false},
        ]
    },
    {
        questions: "Quel outil avons-nous utilisé pour tester les requêtes HTTP de l’API ?",
        answers: [
            { text : "Figma", correct: false},
            { text : "Photoshop", correct: false},
            { text : "Postman", correct: true},
            { text : "Excel", correct: false},
        ]
    },
    {
        questions: "Quel langage avons-nous appris avant de passer à SQLAlchemy ?",
        answers: [
            { text : "PHP", correct: false},
            { text : "SQL avec SQLite3", correct: true},
            { text : "Java", correct: false},
            { text : "Ruby", correct: false},
        ]
    },
    {
        questions: "Quel est l’avantage principal de SQLAlchemy ?",
        answers: [
            { text : "Il utilise la POO pour gérer la base de données", correct: true},
            { text : "Il remplace JavaScript", correct: false},
            { text : "Il crée automatiquement des sites web", correct: false},
            { text : "Il remplace Python", correct: false},
        ]
    },
    {
        questions: "Quel est le langage utilisé pour créer l’interface web de l’API ?",
        answers: [
            { text : "JavaScript", correct: true},
            { text : "C++", correct: false},
            { text : "C#", correct: false},
            { text : "Bash", correct: false},
        ]
    },
    {
        questions: "Quel outil notre tuteur nous a conseillé d’utiliser pour générer l’interface web ?",
        answers: [
            { text : "Google", correct: false},
            { text : "L'ia", correct: true},
            { text : "Paint", correct: false},
            { text : "Word", correct: false},
        ]
    },
    {
        questions: "Pourquoi avons-nous utilisé Flask sans render_template ?",
        answers: [
            { text : "Pour lier directement le JavaScript à l’API", correct: true},
            { text : "Parce que render_template est payant", correct: false},
            { text : "Parce que Flask ne supporte pas HTML", correct: false},
            { text : "Pour utiliser PHP à la place", correct: false},
        ]
    },
    {
        questions: "Quel type d’API avons-nous construit ?",
        answers: [
            { text : "FTP API", correct: false},
            { text : "RESTful API", correct: true},
            { text : "Graphic API", correct: false},
            { text : "System API", correct: false},
        ]
    },
    {
        questions: "Dans quel ordre avons-nous appris les technologies ?",
        answers: [
            { text : "Python → CRUD → Flask → Postman → SQLite3 → SQLAlchemy → JavaScript", correct: true},
            { text : "Java → PHP → C# → HTML", correct: false},
            { text : "JavaScript → SQL → Python", correct: false},
            { text : "C++ → Bash → Ruby", correct: false},
        ]
    },

    {
        questions: "Que signifie le mot 'CRUD' ?",
        answers: [
            { text : "Create, Read, Update, Delete", correct: true},
            { text : "Code, Run, Upload, Download", correct: false},
            { text : "Copy, Replace, Undo, Drop", correct: false},
            { text : "Create, Remove, Undo, Delete", correct: false},
        ]
    },
    {
        questions: "Quel langage avons-nous utilisé pour apprendre la Programmation Orientée Objet ?",
        answers: [
            { text : "Python", correct: true},
            { text : "JavaScript", correct: false},
            { text : "C", correct: false},
            { text : "HTML", correct: false},
        ]
    },
    {
        questions: "Que permet de faire Postman ?",
        answers: [
            { text : "Tester des requêtes HTTP", correct: true},
            { text : "Créer des bases de données", correct: false},
            { text : "Compiler du Python", correct: false},
            { text : "Créer des interfaces web", correct: false},
        ]
    },
    {
        questions: "SQLite est une base de données…",
        answers: [
            { text : "Locale et légère", correct: true},
            { text : "Basée sur le cloud", correct: false},
            { text : "Obligatoirement payante", correct: false},
            { text : "Réservée à Linux", correct: false},
        ]
    },
    {
        questions: "Pourquoi avons-nous réécrit du code en passant à SQLAlchemy ?",
        answers: [
            { text : "Car SQLAlchemy utilise la POO", correct: true},
            { text : "Parce que Python était trop lent", correct: false},
            { text : "Parce que Flask ne marchait plus", correct: false},
            { text : "Parce que JSON n'était plus supporté", correct: false},
        ]
    },
    {
        questions: "Quel rôle a JavaScript dans notre projet final ?",
        answers: [
            { text : "Créer une interface web connectée à l’API", correct: true},
            { text : "Compiler du Python", correct: false},
            { text : "Gérer la base de données SQLite", correct: false},
            { text : "Remplacer Flask", correct: false},
        ]
    },
    {
        questions: "Quel est le rôle d'une API REST ?",
        answers: [
            { text : "Communiquer entre différentes applications", correct: true},
            { text : "Créer des pages HTML", correct: false},
            { text : "Compiler du code Python", correct: false},
            { text : "Créer des bases SQLite", correct: false},
        ]
    },

];

 const questionElement = document.getElementById("question");
 const answerButton = document.getElementById("answer-buttons");
 const nextButton = document.getElementById("Next-btn");

 let currentQuestionIndex = 0;
 let score = 0;

 function startQuiz(){
    currentQuestionIndex = 0;
    score = 0;
    nextButton.innerHTML = "Next";
    showQuestion();
 }

 function showQuestion(){
    resetState();
    let currentQuestion = questions[currentQuestionIndex];
    let questionNo = currentQuestionIndex + 1;
    questionElement.innerHTML = questionNo + ". " + currentQuestion.
    questions;

    currentQuestion.answers.forEach(answer => {
         const button = document.createElement("button");
         button.innerHTML = answer.text;
         button.classList.add("btn");
         answerButton.appendChild(button);
         if(answer.correct){
            button.dataset.correct = answer.correct;
         }
         button.addEventListener("click", selectAnswer);
    });


 }

function resetState(){
    nextButton.style.display = "none";
    while(answerButton.firstChild){
        answerButton.removeChild(answerButton.firstChild);
    }
}

function selectAnswer(e){
    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.correct === "true";
    if(isCorrect){
        selectedBtn.classList.add("correct");
        score++
    }else{
        selectedBtn.classList.add("incorrect");
    }
    Array.from(answerButton.children).forEach(button => {
        if(button.dataset.correct === "true"){
            button.classList.add("correct");

        }
        button.disabled = true;
    });
    nextButton.style.display = "block"; 

}

function showScore(){
    resetState();
    questionElement.innerHTML = `You scored ${score} out of ${questions.length}! ;`
    nextButton.innerHTML = "Play Again";
    nextButton.style.display = "block";
}


function handleNextButton(){
    currentQuestionIndex++;
    if(currentQuestionIndex < questions.length){
        showQuestion();
    }else{
        showScore();
    }
}

nextButton.addEventListener("click", ()=>{
    if(currentQuestionIndex < questions.length){
      handleNextButton(); 
    }else{
        startQuiz();
    }
});
startQuiz();