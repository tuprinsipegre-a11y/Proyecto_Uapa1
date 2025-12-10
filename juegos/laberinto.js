// Operaciones para el laberinto
const operations = [
    { question: "-7 + 12", answer: 5 },
    { question: "-3 × 5", answer: -15 },
    { question: "20 ÷ -4", answer: -5 },
    { question: "-15 - 10", answer: -25 },
    { question: "8 + (-12)", answer: -4 },
    { question: "-6 × (-4)", answer: 24 },
    { question: "-18 ÷ 3", answer: -6 },
    { question: "15 - (-8)", answer: 23 },
    { question: "-9 + 15", answer: 6 },
    { question: "12 × (-3)", answer: -36 },
    { question: "-24 ÷ 6", answer: -4 },
    { question: "-5 - (-12)", answer: 7 },
    { question: "10 + (-15)", answer: -5 },
    { question: "-4 × (-7)", answer: 28 },
    { question: "-30 ÷ (-5)", answer: 6 }
];

let currentPosition = 0;
let shields = 0;
let potions = 0;
let points = 0;
let correctStreak = 0;
let totalCells = 10;
let usedOperations = [];

function initGame() {
    currentPosition = 0;
    shields = 0;
    potions = 0;
    points = 0;
    correctStreak = 0;
    usedOperations = [];
    updateDisplay();
    generateQuestion();
    updateMazeVisual();
}

function generateQuestion() {
    let availableOps = operations.filter(op => !usedOperations.includes(op.question));
    if (availableOps.length === 0) {
        usedOperations = [];
        availableOps = operations;
    }
    
    const randomOp = availableOps[Math.floor(Math.random() * availableOps.length)];
    usedOperations.push(randomOp.question);
    
    document.getElementById('operation').textContent = randomOp.question;
    document.getElementById('operation').dataset.answer = randomOp.answer;
    document.getElementById('answer-input').value = '';
    document.getElementById('answer-input').focus();
    document.getElementById('feedback').textContent = '';
}

function checkAnswer() {
    const userAnswer = parseInt(document.getElementById('answer-input').value);
    const correctAnswer = parseInt(document.getElementById('operation').dataset.answer);
    const feedbackEl = document.getElementById('feedback');
    
    if (isNaN(userAnswer)) {
        feedbackEl.textContent = '⚠️ Por favor ingresa un número';
        feedbackEl.className = 'feedback warning';
        return;
    }
    
    if (userAnswer === correctAnswer) {
        feedbackEl.textContent = '✅ ¡Correcto! Avanzas una casilla';
        feedbackEl.className = 'feedback correct';
        correctStreak++;
        points += 10;
        currentPosition++;
        
        // Bonificaciones por racha
        if (correctStreak >= 3) {
            shields++;
            feedbackEl.textContent += ' 🛡️ ¡Escudo obtenido!';
        }
        if (correctStreak >= 5) {
            potions++;
            feedbackEl.textContent += ' 🧪 ¡Poción obtenida!';
        }
        
        if (currentPosition >= totalCells) {
            setTimeout(showVictory, 500);
            return;
        }
    } else {
        feedbackEl.textContent = `❌ Incorrecto. La respuesta es ${correctAnswer}. Retrocedes una casilla.`;
        feedbackEl.className = 'feedback incorrect';
        correctStreak = 0;
        currentPosition = Math.max(0, currentPosition - 1);
    }
    
    updateDisplay();
    updateMazeVisual();
    setTimeout(() => {
        generateQuestion();
    }, 2000);
}

function updateDisplay() {
    document.getElementById('position').textContent = currentPosition;
    document.getElementById('shields').textContent = shields;
    document.getElementById('potions').textContent = potions;
    document.getElementById('points').textContent = points;
}

function updateMazeVisual() {
    for (let i = 0; i < totalCells; i++) {
        const cell = document.getElementById(`cell-${i}`);
        cell.classList.remove('active', 'completed');
        
        if (i < currentPosition) {
            cell.classList.add('completed');
        } else if (i === currentPosition) {
            cell.classList.add('active');
        }
    }
}

function showVictory() {
    document.getElementById('final-points').textContent = points;
    document.getElementById('final-shields').textContent = shields;
    document.getElementById('final-potions').textContent = potions;
    document.getElementById('victory-modal').style.display = 'flex';
}

function restartGame() {
    document.getElementById('victory-modal').style.display = 'none';
    initGame();
}

// Event listeners
document.getElementById('submit-btn').addEventListener('click', checkAnswer);
document.getElementById('answer-input').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        checkAnswer();
    }
});

// Inicializar juego
initGame();

