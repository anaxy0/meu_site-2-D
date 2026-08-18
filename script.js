// script.js
document.addEventListener('DOMContentLoaded', () => {
    // Dados para Carrossel
    const depoimentos = [
        {
            texto: "A Aura Élite superou todas as minhas expectativas. O atendimento VIP e a precisão do Lifting HD me devolveram a jovialidade de forma totalmente natural.",
            autor: "Dra. Helena Silveira, Médica"
        },
        {
            texto: "O ambiente privativo e a tecnologia de ponta me deram total segurança. O resultado da harmonização ficou impecável e extremamente elegante.",
            autor: "Beatriz M. Sampaio, Empresária"
        },
        {
            texto: "A melhor experiência em clínica de estética que já tive no Brasil e no exterior. O Protocolo Glow renovou minha pele já na primeira sessão.",
            autor: "Carla V. Lemos, Arquiteta"
        }
    ];

    // Dados para FAQ Acordeão
    const faqData = [
        {
            pergunta: "Como funciona a primeira consulta de avaliação?",
            resposta: "Realizamos um mapeamento facial/corporal digital completo para identificar as necessidades únicas da sua pele e estruturar um plano de tratamento personalizado."
        },
        {
            pergunta: "Os procedimentos exigem tempo de recuperação (downtime)?",
            resposta: "A maioria dos nossos protocolos utiliza tecnologias não invasivas de última geração, permitindo que você retorne às suas atividades sociais e profissionais imediatamente."
        },
        {
            pergunta: "Qual é a política de privacidade e atendimento?",
            resposta: "Oferecemos agenda privativa com horários espaçados para garantir total confidencialidade, além de salas VIP individuais de atendimento."
        }
    ];

    // Renderizar Carrossel
    let currentSlide = 0;
    const carouselContainer = document.getElementById('carousel-container');

    function renderCarousel() {
        if (!carouselContainer) return;
        const item = depoimentos[currentSlide];
        carouselContainer.innerHTML = `
            <div class="testimonial-card">
                <p class="testimonial-text">"${item.texto}"</p>
                <p class="testimonial-author">— ${item.autor}</p>
            </div>
        `;
    }

    document.getElementById('carousel-next')?.addEventListener('click', () => {
        currentSlide = (currentSlide + 1) % depoimentos.length;
        renderCarousel();
    });

    document.getElementById('carousel-prev')?.addEventListener('click', () => {
        currentSlide = (currentSlide - 1 + depoimentos.length) % depoimentos.length;
        renderCarousel();
    });

    // Renderizar Acordeão
    const accordionContainer = document.getElementById('accordion-container');
    function renderAccordion() {
        if (!accordionContainer) return;
        accordionContainer.innerHTML = faqData.map((item, index) => `
            <div class="accordion-item">
                <button class="accordion-header" data-index="${index}">
                    <span>${item.pergunta}</span>
                    <span class="icon">+</span>
                </button>
                <div class="accordion-body">
                    <p>${item.resposta}</p>
                </div>
            </div>
        `).join('');

        accordionContainer.querySelectorAll('.accordion-header').forEach(button => {
            button.addEventListener('click', () => {
                const item = button.parentElement;
                const isActive = item.classList.contains('active');
                
                // Fechar todos
                document.querySelectorAll('.accordion-item').forEach(i => i.classList.remove('active'));
                
                // Abrir o clicado se não estava ativo
                if (!isActive) {
                    item.classList.add('active');
                }
            });
        });
    }

    // Acessibilidade: Tamanho de Fonte
    let fontScale = 16;
    const btnIncrease = document.getElementById('btn-increase-font');
    const btnDecrease = document.getElementById('btn-decrease-font');

    btnIncrease?.addEventListener('click', () => {
        if (fontScale < 24) {
            fontScale += 2;
            document.documentElement.style.fontSize = `${fontScale}px`;
        }
    });

    btnDecrease?.addEventListener('click', () => {
        if (fontScale > 12) {
            fontScale -= 2;
            document.documentElement.style.fontSize = `${fontScale}px`;
        }
    });

    // Acessibilidade: Alto Contraste
    const btnContrast = document.getElementById('btn-contrast');
    btnContrast?.addEventListener('click', () => {
        document.body.classList.toggle('high-contrast');
    });

    // Inicialização
    renderCarousel();
    renderAccordion();
});