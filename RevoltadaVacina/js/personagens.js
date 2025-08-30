// JavaScript atualizado para múltiplos cards
function toggleText(cardId) {
    const hiddenText = document.getElementById(cardId);
    const button = hiddenText.previousElementSibling;
    
    if (hiddenText.classList.contains('show')) {
        hiddenText.classList.remove('show');
        button.textContent = 'Saiba Mais';
    } else {
        hiddenText.classList.add('show');
        button.textContent = 'Ocultar';
    }
}

// Função alternativa se você quiser fechar todos os outros cards ao abrir um
function toggleTextExclusive(cardId) {
    // Fecha todos os cards abertos
    const allHiddenTexts = document.querySelectorAll('.hidden-text.show');
    const allButtons = document.querySelectorAll('.reveal-btn');
    
    allHiddenTexts.forEach(text => {
        text.classList.remove('show');
    });
    
    allButtons.forEach(btn => {
        btn.textContent = 'Saiba Mais';
    });
    
    // Abre apenas o card clicado
    const hiddenText = document.getElementById(cardId);
    const button = hiddenText.previousElementSibling;
    
    hiddenText.classList.add('show');
    button.textContent = 'Ocultar';
}