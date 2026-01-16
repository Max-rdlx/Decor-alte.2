// Chatbot de Servicios - JavaScript
const faq = {
    "quiero informacion sobre decoraciones": "Ofrecemos decoración integral para eventos, incluyendo diseño temático, montaje y coordinación. Adaptamos nustros servicios a tu presupuesto y necesidades específicas.",
    "Qué servicios ofrecen?": "Ofrecemos decoración integral de eventos, centros de mesa, arreglos especiales como arcos y guirnaldas, y piñatas decoradas personalizadas para bodas, cumpleaños, bautizos y eventos corporativos.",
    "¿Hacen decoraciones para bodas?": "Sí, realizamos decoraciones completas para bodas, incluyendo diseño temático, montaje y desmontaje. Estilos: clásico, boho, rústico, moderno o minimalista.",
    "¿Qué incluyen en la decoración de eventos?": "Incluye diseño personalizado, coordinación con proveedores, montaje completo el día del evento y desmontaje posterior. todo esto adaptado a tu presupuesto y necesidades.",
    "¿Cómo es el proceso de decoración para un evento?": "Consulta inicial, propuesta visual con 3 opciones, revisión y ajuste, planificación del día, montaje y supervisión.",
    "¿Ofrecen centros de mesa?": "Sí, centros de mesa con flores naturales, preservadas o artificiales, combinados con velas, recipientes de cristal, madera o yute. Personalizables según tema y presupuesto.",
    "¿Pueden hacer centros de mesa con flores?": "Sí, usamos flores naturales o preservadas para centros de mesa. Consideramos armonía con el tema, iluminación integrada, altura y texturas para una estética impecable.",
    "¿Qué materiales usan para centros de mesa?": "Flores naturales/preservadas/artificiales, velas, recipientes de cristal/madera, yute y otros adornos. Optamos por sostenibilidad con opciones reutilizables.",
    "¿Hacen arreglos especiales como arcos?": "Sí, diseñamos arcos para ceremonia, fondos fotográficos y estructuras personalizadas con armazones metálicos o madera. Incluimos iluminación y ambientación.",
    "¿Incluyen iluminación en los arreglos?": "Sí, integramos guirnaldas de luces, focos direccionables y elementos lumínicos para crear atmósferas cálidas o dramáticas.",
    "¿Cuánto tiempo lleva el montaje de arreglos especiales?": " como tal no hay un tiempo aproximado, depende del tamaño y complejidad del arreglo. Coordinamos con el cliente para asegurar montaje oportuno.",
    "¿Ofrecen piñatas decoradas?": "Sí, piñatas personalizadas para cumpleaños, fiestas infantiles y eventos especiales. Diseños temáticos con decoración única y de alta calidad.",
    "¿Pueden personalizar piñatas?": "Sí, según el gusto del cliente, con temas específicos y alta calidad.",
    "¿Trabajan con flores naturales o artificiales?": "Usamos flores naturales, preservadas o artificiales según la duración del evento y presupuesto. Preferimos opciones sostenibles.",
    "¿Cómo cotizan los servicios?": "Cotizamos por WhatsApp, considerando presupuesto, ubicación, transporte y detalles específicos. Todas las cotizaciones son personalizadas.",
    "¿Hacen decoraciones para eventos corporativos?": "Sí, para inauguraciones, aniversarios y eventos empresariales, con propuestas temáticas y coordinación completa.",
    "¿Incluyen desmontaje en el servicio?": "Sí, el desmontaje posterior al evento está incluido en nuestros paquetes.",
    "¿Pueden coordinar con otros proveedores?": "Sí, coordinamos con catering, iluminación, sonido, mobiliario y fotografía para un evento integral.",
    "¿Ofrecen asesoría en presupuesto?": "Sí, asesoramos en optimización de recursos y soluciones personalizadas según presupuesto.",
    "¿Trabajan en jardines o espacios al aire libre?": "Sí, realizamos montajes en salones, jardines y espacios al aire libre.",
    "¿Cuánto cuesta un centro de mesa?": "Precios orientativos desde opciones económicas hasta premium. Descuentos por volumen y paquetes con entrega/montaje.",
    "¿Pueden incluir elementos simbólicos en los centros de mesa?": "Sí, personalizamos con iniciales, fechas o elementos simbólicos para hacerlos memorables.",
    "¿Ofrecen mantenimiento durante el evento?": "Sí, podemos permanecer para pequeñas reparaciones o ajustes en arreglos especiales si se solicita.",
    "¿Qué estilos temáticos ofrecen?": "Clásico, boho, rústico, moderno, minimalista, vintage y otros según el evento y sus necesidades.",
    "¿Hacen guirnaldas decorativas?": "Sí, guirnaldas con flores, luces y elementos decorativos para ambientar espacios.",
    "¿Incluyen velas en los centros de mesa?": "Sí, velas LED o tradicionales para iluminación integrada y ambiente cálido.",
    "¿Pueden adaptar diseños a presupuestos bajos?": "Sí, nos adaptamos a cualquier presupuesto con soluciones creativas y eficientes.",
    "¿Ofrecen muestras o bocetos?": "Sí, muestras físicas o bocetos digitales para centros de mesa y arreglos.",
    "¿Cuánto tiempo de anticipación necesitan?": "Recomendamos al menos 2-4 semanas para eventos grandes; consultamos para plazos cortos.",
    "¿Trabajan en toda la zona?": "Sí, servicio en toda la zona con cotización de transporte incluida.",
    "¿Cómo contactar para una cotización?": "Contáctanos por WhatsApp al 523324972888 para cotizaciones personalizadas.",
    "¿Tienen experiencia en eventos infantiles?": "Sí, con piñatas decoradas y decoraciones temáticas para cumpleaños y fiestas infantiles.",
    "¿Usan materiales sostenibles?": "Sí, optamos por flores preservadas, reutilizables y elementos eco-friendly sin sacrificar belleza.",
    "¿Pueden hacer fondos fotográficos?": "Sí, estructuras y arcos personalizados para fotos memorables.",
    "¿Incluyen transporte en el precio?": "El transporte se cotiza por separado según ubicación y tamaño del proyecto.",
    "¿Hacen decoraciones para bautizos?": "Sí, decoraciones personalizadas para bautizos y celebraciones religiosas.",
    "¿Qué tipos de flores usan?": "Flores de temporada, preservadas o artificiales de alta calidad, según disponibilidad y estilo.",
    "¿Pueden incorporar colores específicos?": "Sí, adaptamos paletas de colores al tema del evento.",
    "¿Ofrecen servicio de entrega y montaje?": "Sí, incluimos entrega y montaje en todos nuestros paquetes.",
    "¿Tienen testimonios de clientes?": "Sí, referencias disponibles; por ejemplo, 'DecorAlte hizo de nuestra boda un sueño y varias mas'.",
    "¿Cómo eligen el estilo para un evento?": "En consulta inicial entendemos necesidades, estilo y presupuesto para proponer opciones.",
    "¿Hacen decoraciones para aniversarios?": "Sí, para aniversarios personales o empresariales con temas personalizados.",
    "¿Qué hago si mi pregunta no está en la lista?": "Si tu pregunta no está en la lista, por favor contáctanos directamente por WhatsApp al 523324972888 y con gusto te atenderemos.",
    "¿Pueden ayudarme a planear todo el evento?": "Sí, ofrecemos servicios integrales de decoración y coordinación para asegurar que tu evento sea un éxito.",
    "¿Pueden personalizar piñatas?": "Sí, según el gusto del cliente, con temas específicos y alta calidad.",
    "¿Cómo puedo saber qué días ya están ocupados o reservados?": "puedes consultarnos directamente por WhatsApp al 523324972888 para verificar disponibilidad en las fechas que te interesen pero ten en cuenta que las reservaciones se hacen con anticipación.",
};

const questions = Object.keys(faq);

// Algoritmo de Levenshtein Distance para búsqueda difusa
function levenshteinDistance(a, b) {
    const matrix = [];
    for (let i = 0; i <= b.length; i++) {
        matrix[i] = [i];
    }
    for (let j = 0; j <= a.length; j++) {
        matrix[0][j] = j;
    }
    for (let i = 1; i <= b.length; i++) {
        for (let j = 1; j <= a.length; j++) {
            if (b.charAt(i - 1) === a.charAt(j - 1)) {
                matrix[i][j] = matrix[i - 1][j - 1];
            } else {
                matrix[i][j] = Math.min(
                    matrix[i - 1][j - 1] + 1,
                    matrix[i][j - 1] + 1,
                    matrix[i - 1][j] + 1
                );
            }
        }
    }
    return matrix[b.length][a.length];
}

// Encontrar la pregunta más similar
function findClosestMatch(input) {
    let minDistance = Infinity;
    let closest = null;
    questions.forEach(q => {
        const dist = levenshteinDistance(input.toLowerCase(), q.toLowerCase());
        if (dist < minDistance) {
            minDistance = dist;
            closest = q;
        }
    });
    return minDistance <= 3 ? closest : null;
}

// Buscar preguntas por palabra clave
function searchByKeyword(keyword) {
    const lowerKeyword = keyword.toLowerCase();
    const matches = questions.filter(q => 
        q.toLowerCase().includes(lowerKeyword) || 
        faq[q].toLowerCase().includes(lowerKeyword)
    );
    return matches;
}

// Mostrar resultados de búsqueda
function displaySearchResults(keyword, matches) {
    if (matches.length === 0) {
        addMessage(`No encontré preguntas relacionadas con "${keyword}". ¿Podrías reformular tu búsqueda?`, 'bot');
        return;
    }

    addMessage(`Encontré ${matches.length} opciónes relacionadas con "${keyword}":`, 'bot');
    
    const resultsContainer = document.createElement('div');
    resultsContainer.className = 'search-results';
    
    matches.forEach((question, index) => {
        const resultDiv = document.createElement('div');
        resultDiv.className = 'search-result-item';
        resultDiv.innerHTML = `<span class="result-number">${index + 1}.</span> <span class="result-text">${question}</span>`;
        resultDiv.style.cursor = 'pointer';
        resultDiv.onclick = () => {
            addMessage(question, 'user');
            addMessage(faq[question], 'bot');
            resultsContainer.remove();
        };
        resultsContainer.appendChild(resultDiv);
    });
    
    document.getElementById('chat-messages').appendChild(resultsContainer);
    document.getElementById('chat-messages').scrollTop = document.getElementById('chat-messages').scrollHeight;
}

// Agregar mensaje al chat
function addMessage(text, sender) {
    const messages = document.getElementById('chat-messages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}`;
    messageDiv.textContent = text;
    messages.appendChild(messageDiv);
    messages.scrollTop = messages.scrollHeight;
}

// Enviar mensaje
function sendMessage() {
    const input = document.getElementById('user-input');
    const userMessage = input.value.trim();
    if (!userMessage) return;
    
    addMessage(userMessage, 'user');
    input.value = '';

    const response = faq[userMessage];
    if (response) {
        addMessage(response, 'bot');
    } else {
        // Primero intenta buscar por palabra clave
        const keywordMatches = searchByKeyword(userMessage);
        if (keywordMatches.length > 0) {
            displaySearchResults(userMessage, keywordMatches);
        } else {
            // Si no hay coincidencias por palabra, busca similitud
            const suggestion = findClosestMatch(userMessage);
            if (suggestion) {
                addMessage(`¿Te refieres a: "${suggestion}"?`, 'bot');
                const suggestionDiv = document.createElement('div');
                suggestionDiv.className = 'suggestion';
                suggestionDiv.textContent = 'Sí, esa es mi pregunta';
                suggestionDiv.onclick = () => {
                    addMessage(suggestion, 'user');
                    addMessage(faq[suggestion], 'bot');
                    suggestionDiv.remove();
                };
                document.getElementById('chat-messages').appendChild(suggestionDiv);
            } else {
                addMessage("Lo siento, no entiendo tu pregunta. ¿Puedes reformularla?", 'bot');
            }
        }
    }
}

// Cerrar consejo de ayuda
function closeHelpTip() {
    const helpTip = document.getElementById('help-tip');
    helpTip.style.display = 'none';
}

// Inicializar event listeners
document.addEventListener('DOMContentLoaded', function() {
    const sendBtn = document.getElementById('send-btn');
    const userInput = document.getElementById('user-input');
    const closeHelpBtn = document.getElementById('close-help-btn');

    if (sendBtn) {
        sendBtn.addEventListener('click', sendMessage);
    }

    if (userInput) {
        userInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                sendMessage();
            }
        });
    }

    if (closeHelpBtn) {
        closeHelpBtn.addEventListener('click', closeHelpTip);
    }
});
