const card = document.getElementById('card');
const glares = document.querySelectorAll('.glare');

// 1. Inclinação 3D Dinâmica e Controle de Reflexo Vermelho Metálico
card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left; 
    const y = e.clientY - rect.top;  
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const isFlipped = card.classList.contains('is-flipped');
    
    // Inclinação física reativa (máximo de 15 graus)
    const rotateX = ((centerY - y) / centerY) * 15;
    let rotateY = ((x - centerX) / centerX) * 15;
    
    // Tratamento de orientação do eixo caso esteja de costas
    if (isFlipped) {
        card.style.transform = `rotateX(${rotateX}deg) rotateY(${180 - rotateY}deg)`;
    } else {
        card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    }
    
    // 2. Transmissão do brilho metálico reflexivo na borda vermelha
    const angle = Math.atan2(y - centerY, x - centerX) * (180 / Math.PI) + 90;
    card.style.setProperty('--border-angle', `${angle}deg`);
    
    // 3. Iluminação direcional da película do card
    const glareX = (x / rect.width) * 100;
    const glareY = (y / rect.height) * 100;
    
    glares.forEach(glare => {
        glare.style.background = `radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255,255,255,0.22) 0%, transparent 60%)`;
    });
});

// 4. Efeito de Reset Amortecido (MouseLeave)
card.addEventListener('mouseleave', () => {
    const isFlipped = card.classList.contains('is-flipped');
    
    if (isFlipped) {
        card.style.transform = 'rotateX(0deg) rotateY(180deg)';
    } else {
        card.style.transform = 'rotateX(0deg) rotateY(0deg)';
    }
    
    card.style.setProperty('--border-angle', '135deg');
    glares.forEach(glare => {
        glare.style.background = `radial-gradient(circle at 50% 50%, rgba(255,255,255,0.15) 0%, transparent 60%)`;
    });
});

// 5. Clique com Flash/Brilho Interativo de Rotação
card.addEventListener('click', () => {
    card.classList.toggle('is-flipped');
    const isFlipped = card.classList.contains('is-flipped');
    
    // Dispara uma explosão temporária de luz nos glares para simular o reflexo do giro rápido
    glares.forEach(glare => {
        glare.style.background = `radial-gradient(circle at 50% 50%, rgba(255,255,255,0.6) 0%, transparent 40%)`;
    });
    
    // Cria um reflexo giratório ultra rápido na borda metálica vermelha
    card.style.setProperty('--border-angle', '360deg');

    setTimeout(() => {
        if (isFlipped) {
            card.style.transform = 'rotateX(0deg) rotateY(180deg)';
        } else {
            card.style.transform = 'rotateX(0deg) rotateY(0deg)';
        }
        // Retorna o brilho ao estado dinâmico normal
        card.style.setProperty('--border-angle', '135deg');
        glares.forEach(glare => {
            glare.style.background = `radial-gradient(circle at 50% 50%, rgba(255,255,255,0.15) 0%, transparent 60%)`;
        });
    }, 150);
});
