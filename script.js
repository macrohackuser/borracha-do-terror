// Texto completo da narração
const fullText = `Hoje, não consigo deixar de pensar em como minha vida se tornou um ciclo sem fim. Estou preso nessa borracharia que trabalha com matéria-prima de solas de tênis, na área externa da doca 6, sob aquela placa 5 que parece me lembrar, a cada dia, do quanto estou estagnado. O cheiro de borracha queimada e graxa já não me incomoda como antes; agora, é apenas um pano de fundo para essa rotina que me consome.

Trabalhar aqui não é só uma questão de pagar as contas. É como se eu estivesse numa esteira, correndo sem sair do lugar. Sonho com dias em que eu possa explorar novas oportunidades, mas as horas se arrastam, e eu me sinto cada vez mais preso. As paredes de concreto ao meu redor refletem meu estado emocional, como se fossem uma prisão que não consigo romper.

Meus colegas tentam me animar com conversas sobre futebol e outras banalidades, mas isso só destaca a solidão que sinto. A alegria que um dia eu tinha ao trabalhar com a borracha se transformou em frustração. Olho para as peças empilhadas, como se fossem montanhas que me esmagam. A cada dia, me sinto mais cansado e menos disposto a lutar.

Quando o sol se põe e eu deixo a borracharia, não estou apenas carregando meu corpo cansado, mas também uma alma pesada. Chegar em casa deveria ser um alívio, mas só me lembra do que não sou — um homem realizado. Essa insatisfação dentro de mim é como um furo que não consigo consertar, e a placa 5 se tornou um símbolo da minha estagnação.

É triste admitir isso. Em meio a tantas solas e consertos, não consigo encontrar uma solução para o meu desgaste pessoal. Minha vida parece uma sola furada, sem ar e sem direção. Às vezes, me pergunto se um dia vou conseguir encontrar o caminho de volta para mim mesmo.`;

// Elementos DOM
const narrationElement = document.getElementById('narration');
const playBtn = document.getElementById('playBtn');
const pauseBtn = document.getElementById('pauseBtn');
const resetBtn = document.getElementById('resetBtn');
const ambientSound = document.getElementById('ambientSound');

// Variáveis de controle
let currentIndex = 0;
let isPlaying = false;
let typeInterval;
let audioStarted = false;

// Palavras para destacar
const highlightWords = [
    'ciclo sem fim', 'presa', 'estagnado', 'consome', 'esteira', 
    'preso', 'prisão', 'solidão', 'frustração', 'esmagam',
    'cansado', 'alma pesada', 'estagnação', 'desgaste', 'sola furada'
];

// Inicializar
function init() {
    createParticles();
    setupEventListeners();
    updateControls();
}

// Criar partículas de efeito
function createParticles() {
    const particlesContainer = document.createElement('div');
    particlesContainer.className = 'particles-container';
    document.body.appendChild(particlesContainer);

    for (let i = 0; i < 30; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.width = Math.random() * 6 + 2 + 'px';
        particle.style.height = particle.style.width;
        particle.style.animation = `particleFloat ${Math.random() * 10 + 10}s linear infinite`;
        particle.style.animationDelay = Math.random() * 5 + 's';
        particlesContainer.appendChild(particle);
    }

    // Adicionar animação de partículas ao CSS
    const style = document.createElement('style');
    style.textContent = `
        @keyframes particleFloat {
            0% {
                transform: translateY(100vh) rotate(0deg);
                opacity: 0;
            }
            10% {
                opacity: 0.3;
            }
            90% {
                opacity: 0.3;
            }
            100% {
                transform: translateY(-100px) rotate(360deg);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
}

// Configurar event listeners
function setupEventListeners() {
    playBtn.addEventListener('click', startNarration);
    pauseBtn.addEventListener('click', pauseNarration);
    resetBtn.addEventListener('click', resetNarration);
    
    // Teclas de atalho
    document.addEventListener('keydown', (e) => {
        if (e.key === ' ') {
            e.preventDefault();
            if (isPlaying) pauseNarration();
            else startNarration();
        } else if (e.key === 'r' || e.key === 'R') {
            resetNarration();
        }
    });
}

// Iniciar narração
function startNarration() {
    if (!isPlaying) {
        isPlaying = true;
        
        // Iniciar áudio ambiente
        if (!audioStarted) {
            ambientSound.volume = 0.3;
            ambientSound.play().catch(e => console.log('Áudio não pôde ser reproduzido:', e));
            audioStarted = true;
        }
        
        // Efeito visual na sombra
        intensifyShadow();
        
        // Iniciar digitação
        typeInterval = setInterval(typeText, 40);
        updateControls();
    }
}

// Pausar narração
function pauseNarration() {
    if (isPlaying) {
        isPlaying = false;
        clearInterval(typeInterval);
        updateControls();
    }
}

// Reiniciar narração
function resetNarration() {
    isPlaying = false;
    clearInterval(typeInterval);
    currentIndex = 0;
    narrationElement.innerHTML = '';
    updateControls();
    
    // Resetar efeitos visuais
    resetShadow();
}

// Atualizar controles
function updateControls() {
    playBtn.disabled = isPlaying;
    pauseBtn.disabled = !isPlaying;
    playBtn.style.opacity = isPlaying ? '0.6' : '1';
    pauseBtn.style.opacity = !isPlaying ? '0.6' : '1';
}

// Efeito de digitação
function typeText() {
    if (currentIndex < fullText.length) {
        const currentChar = fullText.charAt(currentIndex);
        const currentText = fullText.substring(0, currentIndex + 1);
        
        // Aplicar formatação ao texto
        let formattedText = currentText;
        
        // Destacar palavras específicas
        highlightWords.forEach(word => {
            if (currentText.includes(word) && !currentText.includes(`<span class="highlight">${word}</span>`)) {
                formattedText = formattedText.replace(
                    new RegExp(word, 'g'), 
                    `<span class="highlight">${word}</span>`
                );
            }
        });
        
        // Destacar frases de dor
        const painPhrases = [
            'não consigo deixar de pensar',
            'me consome',
            'não consigo romper',
            'solidão que sinto',
            'me esmagam',
            'alma pesada',
            'não consigo consertar',
            'não consigo encontrar'
        ];
        
        painPhrases.forEach(phrase => {
            if (currentText.includes(phrase) && !currentText.includes(`<span class="pain-text">${phrase}</span>`)) {
                formattedText = formattedText.replace(
                    new RegExp(phrase, 'g'), 
                    `<span class="pain-text">${phrase}</span>`
                );
            }
        });
        
        narrationElement.innerHTML = formattedText + '<span class="typing-cursor"></span>';
        currentIndex++;
        
        // Scroll automático
        narrationElement.scrollTop = narrationElement.scrollHeight;
        
        // Efeitos aleatórios durante a digitação
        if (Math.random() > 0.97) {
            randomEffect();
        }
    } else {
        // Narração concluída
        pauseNarration();
        narrationElement.innerHTML = formattedText; // Remover cursor
        completeNarration();
    }
}

// Efeitos visuais aleatórios
function randomEffect() {
    const effects = [
        () => document.body.style.filter = 'hue-rotate(180deg)',
        () => document.querySelector('.sinister-shadow').style.transform = 'scale(1.05)',
        () => document.querySelector('.flicker-light').style.opacity = '0.2'
    ];
    
    const randomEffect = effects[Math.floor(Math.random() * effects.length)];
    randomEffect();
    
    setTimeout(() => {
        document.body.style.filter = 'none';
        document.querySelector('.sinister-shadow').style.transform = 'scale(1)';
        document.querySelector('.flicker-light').style.opacity = '0.1';
    }, 200);
}

// Intensificar efeitos da sombra
function intensifyShadow() {
    const shadow = document.querySelector('.sinister-shadow');
    const eyes = document.querySelectorAll('.eye');
    
    shadow.style.filter = 'drop-shadow(0 0 25px rgba(255, 0, 0, 0.7))';
    eyes.forEach(eye => {
        eye.style.animationDuration = '1s';
    });
}

// Resetar efeitos da sombra
function resetShadow() {
    const shadow = document.querySelector('.sinister-shadow');
    const eyes = document.querySelectorAll('.eye');
    
    shadow.style.filter = 'drop-shadow(0 0 15px rgba(255, 0, 0, 0.5))';
    eyes.forEach(eye => {
        eye.style.animationDuration = '2s';
    });
}

// Efeitos finais da narração
function completeNarration() {
    // Efeito de pulsação final
    const shadow = document.querySelector('.sinister-shadow');
    shadow.style.animation = 'finalPulse 2s infinite';
    
    // Adicionar CSS para a pulsação final
    const finalStyle = document.createElement('style');
    finalStyle.textContent = `
        @keyframes finalPulse {
            0%, 100% { transform: scale(1); filter: drop-shadow(0 0 15px rgba(255, 0, 0, 0.5)); }
            50% { transform: scale(1.05); filter: drop-shadow(0 0 30px rgba(255, 0, 0, 0.8)); }
        }
    `;
    document.head.appendChild(finalStyle);
    
    // Mensagem final
    setTimeout(() => {
        const finalMessage = document.createElement('div');
        finalMessage.style.cssText = `
            color: #ff4444;
            font-size: 1.2rem;
            margin-top: 20px;
            text-align: center;
            text-shadow: 0 0 10px rgba(255, 0, 0, 0.5);
            animation: fadeIn 2s ease-in;
        `;
        finalMessage.textContent = '...e a sombra continua observando...';
        document.querySelector('.narration-container').appendChild(finalMessage);
    }, 1000);
}

// Inicializar quando a página carregar
window.addEventListener('load', init);

// Adicionar CSS para fadeIn
const fadeStyle = document.createElement('style');
fadeStyle.textContent = `
    @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
    }
`;
document.head.appendChild(fadeStyle);

console.log('👁️ Sombra Sinistra inicializada');
console.log('📖 Pronta para contar a história da borracharia');
console.log('🎮 Use Espaço para play/pause, R para reiniciar');