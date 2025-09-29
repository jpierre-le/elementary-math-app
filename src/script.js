const additionBtn = document.getElementById('addition');
const subtractionBtn = document.getElementById('subtraction');
// const multiplicationBtn = document.getElementById('multiplication');
// const multiplicationOptions = document.getElementById('multiplicationOptions');
const game = document.getElementById('game');
const shapes = document.getElementById('shapes');
const optionsContainer = document.createElement('div');
const scoreDisplay = document.getElementById('score');
const praiseMessages = [
    'おめでとう！',
    'かっこいい！',
    'すごい！',
    'やったね！',
    'せいかい！'
];

let operation = '';
let num1 = 0;
let num2 = 0;
let score = 0;
// let dan = null;

additionBtn.addEventListener('click', () => {
    // multiplicationOptions.hidden = true;
    startGame('addition');
});
subtractionBtn.addEventListener('click', () => {
    // multiplicationOptions.hidden = true;
    startGame('subtraction');
});
// multiplicationBtn.addEventListener('click', () => {
//     game.hidden = true;
//     multiplicationOptions.hidden = false;
// });
// multiplicationOptions.addEventListener('click', (e) => startMultiplicationGame(e));
optionsContainer.addEventListener('click', checkAnswer);

function startGame(op) {
    operation = op;
    game.hidden = false;
    // dan = null;  // Reset dan when switching operations
    generateProblem();
}

// function startMultiplicationGame(e) {
//     if (e.target.tagName === 'BUTTON') {
//         dan = e.target.id === 'danAll' ? null : parseInt(e.target.id.replace('dan', ''), 10);
//         operation = 'multiplication';
//         game.hidden = false;
//         generateProblem();
//     }
// }

function generateProblem() {
    num1 = Math.floor(Math.random() * 10) + 1;
    num2 = Math.floor(Math.random() * 10) + 1;

    // if (dan !== null) {
    //     num1 = dan;
    // }

    if (operation === 'subtraction' && num1 < num2) {
        [num1, num2] = [num2, num1];
    }

    shapes.innerHTML = `
        <div class="shape">${num1}</div>
        <div class="shape">${operation === 'addition' ? '+' : '-'}</div>
        <div class="shape">${num2}</div>
        <div class="shape">=</div>
        <div class="shape">?</div>
    `;
    generateOptions();
}

function generateOptions() {
    let correctAnswer;
    if (operation === 'addition') {
        correctAnswer = num1 + num2;
    } else if (operation === 'subtraction') {
        correctAnswer = num1 - num2;
    } 
    // else if (operation === 'multiplication') {
    //     correctAnswer = num1 * num2;
    // }

    let option1, option2;
    do {
        option1 = correctAnswer + Math.floor(Math.random() * 3) - 1;
        option2 = correctAnswer + Math.floor(Math.random() * 3) + 2;
    } while (
        option1 === correctAnswer ||
        option2 === correctAnswer ||
        option1 === option2 ||
        (operation === 'subtraction' && (option1 < 0 || option2 < 0))
    );

    const options = [correctAnswer, option1, option2];
    options.sort(() => Math.random() - 0.5);

    optionsContainer.innerHTML = '';
    optionsContainer.classList.add('options');

    options.forEach(option => {
        const btn = document.createElement('button');
        btn.classList.add('option');
        btn.textContent = option;
        optionsContainer.appendChild(btn);
    });

    game.appendChild(optionsContainer);
}

function checkAnswer(e) {
    if (e.target.classList.contains('option')) {
        const userAnswer = parseInt(e.target.textContent, 10);  // この行を追加
        let correctAnswer;
        if (operation === 'addition') {
            correctAnswer = num1 + num2;
        } else if (operation === 'subtraction') {
            correctAnswer = num1 - num2;
        } 
        // else if (operation === 'multiplication') {
        //     correctAnswer = num1 * num2;
        // }
      
        if (userAnswer === correctAnswer) {  // userAnswer を使用
            score++;
            scoreDisplay.textContent = `スコア: ${score}`;
            showFeedback(true);
        } else {
            showFeedback(false);
        }

        generateProblem();
    }
}


function showFeedback(isCorrect) {
    if (isCorrect) {
        displayConfetti(20);
        displayPraiseMessage();
    } else {
        const feedback = document.createElement('div');
        feedback.classList.add('feedback');
        feedback.textContent = 'もう一度！';
        document.body.appendChild(feedback);

        setTimeout(() => {
            document.body.removeChild(feedback);
        }, 1000);
    }
}

function displayPraiseMessage() {
    const praiseIndex = Math.floor(Math.random() * praiseMessages.length);
    const praise = document.createElement('div');
    praise.classList.add('praise');
    praise.textContent = praiseMessages[praiseIndex];
    document.body.appendChild(praise);

    setTimeout(() => {
        document.body.removeChild(praise);
    }, 1000);
}

function displayConfetti(count) {
    for (let i = 0; i < count; i++) {
        const confetti = document.createElement('div');
        confetti.classList.add('confetti');
        confetti.style.left = `${Math.random() * 100}vw`;
        confetti.style.animationDuration = `${Math.random() * 1 + 0.5}s`;
        confetti.style.animationDelay = `${Math.random() * 2}s`;
        document.body.appendChild(confetti);

        setTimeout(() => {
            document.body.removeChild(confetti);
        }, 2000);
    }
}
