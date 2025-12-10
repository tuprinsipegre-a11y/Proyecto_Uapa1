const rooms = [
    {
        name: "Sala del Clima",
        icon: "🌡️",
        description: "Resuelve problemas relacionados con cambios de temperatura usando números enteros.",
        problems: [
            { 
                text: "La temperatura era de 15°C y bajó 23 grados. ¿Cuál es la nueva temperatura?", 
                answer: -8,
                explanation: "15 - 23 = -8°C"
            },
            { 
                text: "En la mañana la temperatura era -5°C y subió 12 grados. ¿Cuál es la temperatura ahora?", 
                answer: 7,
                explanation: "-5 + 12 = 7°C"
            },
            { 
                text: "La temperatura bajó de 8°C a -15°C. ¿Cuántos grados cambió?", 
                answer: -23,
                explanation: "-15 - 8 = -23°C (cambio negativo significa que bajó)"
            },
            { 
                text: "Si la temperatura es -10°C y sube 25 grados, ¿cuál es la nueva temperatura?", 
                answer: 15,
                explanation: "-10 + 25 = 15°C"
            }
        ]
    },
    {
        name: "Sala del Banco",
        icon: "🏦",
        description: "Calcula saldos bancarios y transacciones usando números enteros.",
        problems: [
            { 
                text: "Tienes $500 en tu cuenta y retiras $750. ¿Cuál es tu saldo?", 
                answer: -250,
                explanation: "500 - 750 = -$250"
            },
            { 
                text: "Tu saldo es -$200 y depositas $450. ¿Cuál es tu nuevo saldo?", 
                answer: 250,
                explanation: "-200 + 450 = $250"
            },
            { 
                text: "Tienes $300, gastas $150 y luego $200. ¿Cuál es tu saldo final?", 
                answer: -50,
                explanation: "300 - 150 - 200 = -$50"
            },
            { 
                text: "Tu cuenta tiene -$100 y recibes un depósito de $350. ¿Cuál es el saldo?", 
                answer: 250,
                explanation: "-100 + 350 = $250"
            }
        ]
    },
    {
        name: "Sala del Abismo",
        icon: "⛰️",
        description: "Resuelve problemas sobre movimientos bajo tierra y profundidades.",
        problems: [
            { 
                text: "Un buzo está a 15 metros bajo el nivel del mar y desciende 8 metros más. ¿A qué profundidad está?", 
                answer: -23,
                explanation: "-15 - 8 = -23 metros"
            },
            { 
                text: "Una mina está a 30 metros bajo tierra. Si suben 12 metros, ¿a qué profundidad están?", 
                answer: -18,
                explanation: "-30 + 12 = -18 metros"
            },
            { 
                text: "Un túnel baja de -5 metros a -25 metros. ¿Cuántos metros descendió?", 
                answer: -20,
                explanation: "-25 - (-5) = -20 metros"
            },
            { 
                text: "Un elevador está en el piso -3 y sube 7 pisos. ¿En qué piso queda?", 
                answer: 4,
                explanation: "-3 + 7 = piso 4"
            }
        ]
    }
];

let currentRoom = 0;
let currentProblem = 0;
let keys = 0;
let points = 0;
let problemsSolved = [0, 0, 0]; // Problemas resueltos por sala

function initGame() {
    currentRoom = 0;
    currentProblem = 0;
    keys = 0;
    points = 0;
    problemsSolved = [0, 0, 0];
    updateDisplay();
    loadRoom();
    updateRoomIndicators();
}

function loadRoom() {
    const room = rooms[currentRoom];
    document.getElementById('room-icon').textContent = room.icon;
    document.getElementById('room-title').textContent = room.name;
    document.getElementById('room-description').textContent = room.description;
    
    // Seleccionar problema aleatorio de la sala
    const availableProblems = room.problems.filter((_, idx) => 
        !problemsSolved[currentRoom] || idx !== currentProblem
    );
    const problem = availableProblems[Math.floor(Math.random() * availableProblems.length)];
    currentProblem = room.problems.indexOf(problem);
    
    document.getElementById('problem-text').textContent = problem.text;
    document.getElementById('problem-text').dataset.answer = problem.answer;
    document.getElementById('problem-text').dataset.explanation = problem.explanation;
    document.getElementById('answer-input').value = '';
    document.getElementById('answer-input').focus();
    document.getElementById('feedback').textContent = '';
}

function checkAnswer() {
    const userAnswer = parseInt(document.getElementById('answer-input').value);
    const correctAnswer = parseInt(document.getElementById('problem-text').dataset.answer);
    const explanation = document.getElementById('problem-text').dataset.explanation;
    const feedbackEl = document.getElementById('feedback');
    
    if (isNaN(userAnswer)) {
        feedbackEl.textContent = '⚠️ Por favor ingresa un número';
        feedbackEl.className = 'feedback warning';
        return;
    }
    
    if (userAnswer === correctAnswer) {
        feedbackEl.innerHTML = `✅ ¡Correcto! ${explanation}`;
        feedbackEl.className = 'feedback correct';
        points += 20;
        problemsSolved[currentRoom]++;
        
        // Si resolvió 2 problemas en esta sala, obtiene una llave
        if (problemsSolved[currentRoom] >= 2 && keys === currentRoom) {
            keys++;
            feedbackEl.innerHTML += '<br>🗝️ ¡Has obtenido una llave!';
        }
        
        // Avanzar a la siguiente sala si tiene la llave
        if (keys > currentRoom && currentRoom < rooms.length - 1) {
            setTimeout(() => {
                currentRoom++;
                currentProblem = 0;
                loadRoom();
                updateRoomIndicators();
            }, 2000);
        } else if (keys === rooms.length) {
            setTimeout(showVictory, 2000);
            return;
        } else {
            setTimeout(loadRoom, 2000);
        }
    } else {
        feedbackEl.innerHTML = `❌ Incorrecto. La respuesta correcta es ${correctAnswer}.<br>${explanation}`;
        feedbackEl.className = 'feedback incorrect';
    }
    
    updateDisplay();
}

function updateDisplay() {
    document.getElementById('current-room').textContent = rooms[currentRoom].name;
    document.getElementById('keys').textContent = keys;
    document.getElementById('points').textContent = points;
}

function updateRoomIndicators() {
    document.querySelectorAll('.room-indicator').forEach((indicator, idx) => {
        indicator.classList.remove('active', 'completed');
        if (idx < currentRoom) {
            indicator.classList.add('completed');
        } else if (idx === currentRoom) {
            indicator.classList.add('active');
        }
    });
}

function showVictory() {
    document.getElementById('final-points').textContent = points;
    document.getElementById('final-keys').textContent = keys;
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

