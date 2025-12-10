const operations = [
    { question: "-8 + 13", answer: 5 },
    { question: "5 × (-4)", answer: -20 },
    { question: "-36 ÷ 9", answer: -4 },
    { question: "12 + (-15)", answer: -3 },
    { question: "-7 × (-6)", answer: 42 },
    { question: "24 ÷ (-8)", answer: -3 },
    { question: "-10 - (-18)", answer: 8 },
    { question: "9 + (-12)", answer: -3 },
    { question: "-5 × 8", answer: -40 },
    { question: "-45 ÷ 5", answer: -9 },
    { question: "15 - (-7)", answer: 22 },
    { question: "-6 + 14", answer: 8 }
];

let currentRound = 1;
let playerStrength = 100;
let opponentStrength = 100;
let swords = 0;
let armors = 0;
let totalRounds = 5;
let usingSword = false;
let usingArmor = false;

function initGame() {
    currentRound = 1;
    playerStrength = 100;
    opponentStrength = 100;
    swords = 0;
    armors = 0;
    usingSword = false;
    usingArmor = false;
    updateDisplay();
    generateQuestion();
    updateHealthBars();
}

function generateQuestion() {
    const randomOp = operations[Math.floor(Math.random() * operations.length)];
    document.getElementById('operation').textContent = randomOp.question;
    document.getElementById('operation').dataset.answer = randomOp.answer;
    document.getElementById('answer-input').value = '';
    document.getElementById('answer-input').focus();
    document.getElementById('feedback').textContent = '';
    document.getElementById('hint').textContent = '';
    usingArmor = false;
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
        let damage = 20;
        if (usingSword) {
            damage = 40;
            swords--;
            usingSword = false;
            updatePowerUps();
        }
        
        opponentStrength = Math.max(0, opponentStrength - damage);
        feedbackEl.textContent = `✅ ¡Acierto! Infliges ${damage} de daño`;
        feedbackEl.className = 'feedback correct';
        
        // Obtener poder aleatorio
        if (Math.random() < 0.3) {
            if (Math.random() < 0.5) {
                swords++;
                feedbackEl.textContent += ' ⚔️ ¡Espada obtenida!';
            } else {
                armors++;
                feedbackEl.textContent += ' 🛡️ ¡Armadura obtenida!';
            }
            updatePowerUps();
        }
        
        if (opponentStrength <= 0) {
            setTimeout(nextRound, 1500);
            return;
        }
    } else {
        const damage = 15;
        playerStrength = Math.max(0, playerStrength - damage);
        feedbackEl.textContent = `❌ Incorrecto. La respuesta es ${correctAnswer}. Recibes ${damage} de daño.`;
        feedbackEl.className = 'feedback incorrect';
        
        if (playerStrength <= 0) {
            setTimeout(gameOver, 1500);
            return;
        }
    }
    
    // Ataque del oponente
    setTimeout(() => {
        const opponentDamage = Math.floor(Math.random() * 10) + 10;
        playerStrength = Math.max(0, playerStrength - opponentDamage);
        feedbackEl.textContent += ` ⚔️ El oponente te ataca por ${opponentDamage} de daño`;
        
        if (playerStrength <= 0) {
            setTimeout(gameOver, 1500);
            return;
        }
        
        updateDisplay();
        updateHealthBars();
        setTimeout(generateQuestion, 2000);
    }, 1500);
    
    updateDisplay();
    updateHealthBars();
}

function nextRound() {
    currentRound++;
    if (currentRound > totalRounds) {
        showVictory();
        return;
    }
    
    opponentStrength = 100;
    playerStrength = Math.min(100, playerStrength + 20); // Recuperar un poco de salud
    
    updateDisplay();
    updateHealthBars();
    generateQuestion();
}

function gameOver() {
    alert('💀 Has sido derrotado. ¡Inténtalo de nuevo!');
    restartGame();
}

function useSword() {
    if (swords > 0) {
        usingSword = true;
        document.getElementById('use-sword').disabled = true;
        document.getElementById('feedback').textContent = '⚔️ Espada activada - Próximo ataque será doble';
        document.getElementById('feedback').className = 'feedback correct';
    }
}

function useArmor() {
    if (armors > 0 && !usingArmor) {
        usingArmor = true;
        armors--;
        const answer = parseInt(document.getElementById('operation').dataset.answer);
        const hint = document.getElementById('hint');
        
        // Dar pista basada en la respuesta
        if (answer > 0) {
            hint.textContent = '💡 Pista: La respuesta es un número positivo';
        } else if (answer < 0) {
            hint.textContent = '💡 Pista: La respuesta es un número negativo';
        } else {
            hint.textContent = '💡 Pista: La respuesta es cero';
        }
        
        updatePowerUps();
    }
}

function updateDisplay() {
    document.getElementById('round').textContent = currentRound;
    document.getElementById('player-strength').textContent = playerStrength;
    document.getElementById('opponent-strength').textContent = opponentStrength;
    document.getElementById('swords').textContent = swords;
    document.getElementById('armors').textContent = armors;
}

function updateHealthBars() {
    document.getElementById('player-health').style.width = playerStrength + '%';
    document.getElementById('opponent-health').style.width = opponentStrength + '%';
    
    // Cambiar color según la salud
    const playerHealth = document.getElementById('player-health');
    const opponentHealth = document.getElementById('opponent-health');
    
    playerHealth.style.backgroundColor = playerStrength > 50 ? '#50C878' : playerStrength > 25 ? '#FFA500' : '#FF6B6B';
    opponentHealth.style.backgroundColor = opponentStrength > 50 ? '#FF6B6B' : opponentStrength > 25 ? '#FFA500' : '#50C878';
}

function updatePowerUps() {
    document.getElementById('sword-count').textContent = swords;
    document.getElementById('armor-count').textContent = armors;
    document.getElementById('use-sword').disabled = swords === 0 || usingSword;
    document.getElementById('use-armor').disabled = armors === 0;
}

function showVictory() {
    document.getElementById('final-rounds').textContent = totalRounds;
    document.getElementById('final-strength').textContent = playerStrength;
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

document.getElementById('use-sword').addEventListener('click', useSword);
document.getElementById('use-armor').addEventListener('click', useArmor);

// Inicializar juego
initGame();

