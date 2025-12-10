// Chatbox Animado para Niños
const chatboxContainer = document.getElementById('chatbox-container');
const chatboxBubble = document.getElementById('chatbox-bubble');
const chatboxBody = document.getElementById('chatbox-body');
const chatboxHeader = document.getElementById('chatbox-header');
const chatboxToggle = document.getElementById('chatbox-toggle');
const chatMessages = document.getElementById('chat-messages');
const chatInput = document.getElementById('chat-input');
const sendBtn = document.getElementById('send-btn');

let isOpen = false;

// Base de conocimiento educativa
const knowledgeBase = {
    'qué son los números enteros': {
        answer: 'Los números enteros son todos los números positivos, negativos y el cero. Incluyen: ...-3, -2, -1, 0, 1, 2, 3... ¡Son como una línea que va hacia arriba y hacia abajo! 📈📉',
        emoji: '🔢'
    },
    'cómo se suman enteros': {
        answer: 'Para sumar enteros: Si tienen el mismo signo, sumas los números y mantienes el signo. Si tienen signos diferentes, restas y usas el signo del número mayor. Ejemplo: (-5) + (-3) = -8 o (-5) + 3 = -2 ✨',
        emoji: '➕'
    },
    'cómo se restan enteros': {
        answer: 'Para restar enteros, cambias el signo del segundo número y luego sumas. Ejemplo: 7 - (-3) = 7 + 3 = 10. ¡Es como cambiar la resta por una suma! 🎯',
        emoji: '➖'
    },
    'cómo se multiplican enteros': {
        answer: 'Para multiplicar enteros: Si ambos tienen el mismo signo, el resultado es positivo. Si tienen signos diferentes, el resultado es negativo. Ejemplo: (-4) × (-2) = 8 o (-4) × 2 = -8 🌟',
        emoji: '✖️'
    },
    'cómo se dividen enteros': {
        answer: 'Para dividir enteros, usas la misma regla que en la multiplicación: mismo signo = positivo, signos diferentes = negativo. Ejemplo: (-12) ÷ (-3) = 4 o (-12) ÷ 3 = -4 🎓',
        emoji: '➗'
    },
    'qué es un número negativo': {
        answer: 'Un número negativo es menor que cero. Se representa con un signo menos (-). Por ejemplo: -5, -10, -100. Se usan para representar temperaturas bajo cero, deudas, o posiciones bajo el nivel del mar! ❄️',
        emoji: '❄️'
    },
    'qué es un número positivo': {
        answer: 'Un número positivo es mayor que cero. Puede escribirse con o sin el signo más (+). Ejemplos: 5, +10, 100. Representan cantidades, ganancias, o posiciones sobre el nivel del mar! ☀️',
        emoji: '☀️'
    },
    'hola': {
        answer: '¡Hola! 👋 Soy tu amigo matemático. Estoy aquí para ayudarte con los números enteros. ¿Qué te gustaría saber?',
        emoji: '👋'
    },
    'gracias': {
        answer: '¡De nada! 😊 Me encanta ayudarte. Si tienes más preguntas sobre números enteros, ¡pregúntame!',
        emoji: '😊'
    }
};

// Respuestas aleatorias cuando no encuentra la respuesta
const randomResponses = [
    '¡Buena pregunta! 🤔 Déjame pensar... Puedo ayudarte con sumas, restas, multiplicaciones y divisiones de enteros. ¿Qué operación te interesa?',
    'Hmm, no estoy seguro de esa pregunta específica. 😅 Pero puedo ayudarte con operaciones básicas de números enteros. ¡Pregúntame sobre sumas, restas, multiplicaciones o divisiones!',
    '¡Interesante! 💡 Puedo explicarte sobre números positivos, negativos, y cómo hacer operaciones con ellos. ¿Qué te gustaría saber?',
    'No estoy seguro de eso, pero puedo ayudarte con muchas cosas sobre números enteros. 🎯 Prueba preguntando sobre operaciones básicas o qué son los números enteros.'
];

// Abrir/cerrar chatbox
chatboxBubble.addEventListener('click', () => {
    if (!isOpen) {
        openChatbox();
    }
});

chatboxToggle.addEventListener('click', () => {
    closeChatbox();
});

// Abrir chatbox con animación
function openChatbox() {
    isOpen = true;
    chatboxContainer.classList.add('open');
    chatboxBubble.style.display = 'none';
    chatInput.focus();
    
    // Animación de entrada
    setTimeout(() => {
        chatboxBody.style.display = 'flex';
        chatboxHeader.style.display = 'flex';
    }, 100);
}

// Cerrar chatbox
function closeChatbox() {
    isOpen = false;
    chatboxContainer.classList.remove('open');
    chatboxBody.style.display = 'none';
    chatboxHeader.style.display = 'none';
    
    setTimeout(() => {
        chatboxBubble.style.display = 'flex';
    }, 300);
}

// Enviar mensaje
function sendMessage() {
    const message = chatInput.value.trim().toLowerCase();
    
    if (message === '') return;
    
    // Agregar mensaje del usuario
    addMessage(message, 'user');
    chatInput.value = '';
    
    // Simular "escribiendo..."
    setTimeout(() => {
        const response = getResponse(message);
        addMessage(response.answer, 'bot', response.emoji);
    }, 800);
}

// Obtener respuesta
function getResponse(message) {
    // Buscar en la base de conocimiento
    for (const key in knowledgeBase) {
        if (message.includes(key)) {
            return knowledgeBase[key];
        }
    }
    
    // Respuesta aleatoria si no encuentra
    return {
        answer: randomResponses[Math.floor(Math.random() * randomResponses.length)],
        emoji: '🤖'
    };
}

// Agregar mensaje al chat
function addMessage(text, type, emoji = '🤖') {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${type}-message`;
    
    if (type === 'bot') {
        messageDiv.innerHTML = `
            <div class="message-avatar">${emoji}</div>
            <div class="message-content">
                <p>${text}</p>
            </div>
        `;
    } else {
        messageDiv.innerHTML = `
            <div class="message-content user-content">
                <p>${text}</p>
            </div>
        `;
    }
    
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
    
    // Animación de entrada
    setTimeout(() => {
        messageDiv.style.opacity = '1';
        messageDiv.style.transform = 'translateY(0)';
    }, 10);
}

// Event listeners
sendBtn.addEventListener('click', sendMessage);
chatInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        sendMessage();
    }
});

// Botones de preguntas rápidas
document.querySelectorAll('.quick-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        if (!isOpen) {
            openChatbox();
        }
        setTimeout(() => {
            chatInput.value = btn.dataset.question;
            sendMessage();
        }, 300);
    });
});

// Animación del avatar
const avatarFace = document.querySelector('.avatar-face');
const faces = ['😊', '😄', '🤓', '😎', '🥳'];
let currentFaceIndex = 0;

setInterval(() => {
    avatarFace.textContent = faces[currentFaceIndex];
    currentFaceIndex = (currentFaceIndex + 1) % faces.length;
}, 2000);

// Animación de pulso en el bubble
setInterval(() => {
    chatboxBubble.classList.add('pulse');
    setTimeout(() => {
        chatboxBubble.classList.remove('pulse');
    }, 1000);
}, 5000);

