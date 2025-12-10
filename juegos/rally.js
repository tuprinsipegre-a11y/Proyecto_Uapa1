const operations = [
    { question: "-5 + (-7)", answer: -12 },
    { question: "12 - 18", answer: -6 },
    { question: "-16 + 24", answer: 8 },
    { question: "-8 + (-5)", answer: -13 },
    { question: "15 - 20", answer: -5 },
    { question: "-10 + 15", answer: 5 },
    { question: "7 - 12", answer: -5 },
    { question: "-20 + 25", answer: 5 },
    { question: "-9 + (-6)", answer: -15 },
    { question: "18 - 25", answer: -7 },
    { question: "-14 + 20", answer: 6 },
    { question: "10 - 15", answer: -5 },
    { question: "-11 + (-9)", answer: -20 },
    { question: "22 - 18", answer: 4 },
    { question: "-7 + 12", answer: 5 }
];

let currentPosition = 0;
let turns = 0;
let points = 0;
let totalCells = 20;
let direction = 1; // 1 = adelante, -1 = atrás

function initGame() {
    currentPosition = 0;
    turns = 0;
    points = 0;
    direction = 1;
    updateDisplay();
    updatePlayerMarker();
    generateQuestion();
}

function generateQuestion() {
    const randomOp = operations[Math.floor(Math.random() * operations.length)];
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
        feedbackEl.textContent = '✅ ¡Correcto! Avanzas';
        feedbackEl.className = 'feedback correct';
        points += 10;
        turns++;
        
        // Avanzar
        let moveDistance = 1;
        currentPosition = Math.min(totalCells, currentPosition + (moveDistance * direction));
        
        // Verificar casilla especial
        if (currentPosition < totalCells) {
            const cell = document.querySelector(`[data-position="${currentPosition}"]`);
            if (cell) {
                const cellType = cell.dataset.type;
                handleSpecialCell(cellType, feedbackEl);
            }
        }
        
        if (currentPosition >= totalCells) {
            setTimeout(showVictory, 1000);
            return;
        }
    } else {
        feedbackEl.textContent = `❌ Incorrecto. La respuesta es ${correctAnswer}.`;
        feedbackEl.className = 'feedback incorrect';
        turns++;
        // No avanza si falla
    }
    
    updateDisplay();
    updatePlayerMarker();
    setTimeout(generateQuestion, 2000);
}

function handleSpecialCell(cellType, feedbackEl) {
    switch(cellType) {
        case 'turbo':
            currentPosition = Math.min(totalCells, currentPosition + 2);
            feedbackEl.textContent += ' ⚡ ¡Turbo! Avanzas 2 casillas extra';
            updatePlayerMarker();
            break;
        case 'pantano':
            currentPosition = Math.max(0, currentPosition - 1);
            feedbackEl.textContent += ' 🐊 ¡Pantano! Retrocedes 1 casilla';
            updatePlayerMarker();
            break;
        case 'reversa':
            direction *= -1;
            feedbackEl.textContent += ' 🔄 ¡Reversa! Cambias de dirección';
            break;
    }
}

function updateDisplay() {
    document.getElementById('position').textContent = currentPosition;
    document.getElementById('turns').textContent = turns;
    document.getElementById('points').textContent = points;
}

function updatePlayerMarker() {
    const marker = document.getElementById('player-marker');
    const cells = document.querySelectorAll('.track-cell');
    const targetCell = cells[currentPosition + 1] || cells[cells.length - 1]; // +1 porque el inicio es posición 0
    
    if (targetCell) {
        const rect = targetCell.getBoundingClientRect();
        const container = document.querySelector('.race-track');
        const containerRect = container.getBoundingClientRect();
        
        marker.style.left = (rect.left - containerRect.left + rect.width / 2 - 20) + 'px';
        marker.style.top = (rect.top - containerRect.top - 30) + 'px';
    }
}

function showVictory() {
    document.getElementById('final-turns').textContent = turns;
    document.getElementById('final-points').textContent = points;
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
window.addEventListener('load', () => {
    initGame();
    setTimeout(updatePlayerMarker, 100); // Asegurar que el marcador se posicione después del render
});

