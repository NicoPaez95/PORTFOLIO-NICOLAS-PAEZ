// storyFormatter.js - Funciones para formatear el contenido de la historia

// Función para formatear el contenido
function formatStoryContent(content) {
    if (typeof content !== 'string') {
        console.error('Contenido inválido, se esperaba un string:', content);
        return '<p>Error loading content</p>';
    }

    return renderFormattedContent(content);
}

// Función para renderizar el contenido formateado
function renderFormattedContent(content) {
    const paragraphs = content.split('\n');
    let html = '';
    let inList = false;

    for (const paragraph of paragraphs) {
        if (paragraph.trim() === '') continue;

        // Detectar si es un elemento que comienza con emoji
        const startsWithEmoji = paragraph.match(/^[🔹✔️🌐🧩🤝🔥]/);
        
        if (startsWithEmoji) {
            // Verificar si es un título (termina con :)
            const isTitle = paragraph.trim().endsWith(':');
            
            if (isTitle) {
                // Cerrar lista si estaba abierta
                if (inList) {
                    html += '</ul>';
                    inList = false;
                }
                
                // Crear título
                const emojiMatch = paragraph.match(/^([^a-zA-Z\s]+)\s/);
                const emoji = emojiMatch ? emojiMatch[1] : '🔹';
                const text = paragraph.replace(/^[^a-zA-Z\s]+\s/, '');
                
                html += `
                    <h3 class="feature-title">
                        <span class="emoji">${emoji}</span>
                        <span class="text">${text}</span>
                    </h3>
                `;
            } else {
                // Es un elemento de lista normal
                if (!inList) {
                    html += '<ul class="feature-list">';
                    inList = true;
                }

                const emojiMatch = paragraph.match(/^([^a-zA-Z\s]+)\s/);
                const emoji = emojiMatch ? emojiMatch[1] : '🔹';
                const text = paragraph.replace(/^[^a-zA-Z\s]+\s/, '');

                // Buscar texto en negrita (antes de :)
                const boldMatch = text.match(/(.*?):\s?(.*)/);

                if (boldMatch) {
                    html += `
                        <li class="feature-item">
                            <span class="emoji">${emoji}</span>
                            <span class="text"><strong>${boldMatch[1]}:</strong> ${boldMatch[2] || ''}</span>
                        </li>
                    `;
                } else {
                    html += `
                        <li class="feature-item">
                            <span class="emoji">${emoji}</span>
                            <span class="text">${text}</span>
                        </li>
                    `;
                }
            }
        } else {
            // No empieza con emoji
            if (inList) {
                html += '</ul>';
                inList = false;
            }

            html += `<p class="story-paragraph">${paragraph}</p>`;
        }
    }

    // Cerrar la lista si todavía está abierta
    if (inList) {
        html += '</ul>';
    }

    return html;
}

// Función de inicialización
function initStoryFormatter(storyContent) {
    const contentElement = document.getElementById('story-content');
    if (contentElement) {
        const formattedContent = formatStoryContent(storyContent);
        contentElement.innerHTML = formattedContent;
    }
}

// Hacer la función accesible globalmente
window.initStoryFormatter = initStoryFormatter;