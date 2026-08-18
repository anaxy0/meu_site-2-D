// script.js
document.addEventListener('DOMContentLoaded', () => {
    // Depoimentos
    const depoimentos = [
        {
            texto: "Após a implementação do programa, percebemos uma mudança radical na convivência entre os alunos. O clima escolar ficou visivelmente mais acolhedor e seguro.",
            autor: "Profª. Maria Regina, Diretora Escolar"
        },
        {
            texto: "As palestras e dinâmicas ensinaram meus filhos a identificar o bullying e saber como agir sem medo. É um projeto indispensável para qualquer escola.",
            autor: "Carlos Eduardo, Pai de Aluno"
        },
        {
            texto: "Aprendemos que atitudes de desrespeito não são 'brincadeiras'. A plataforma de escuta nos deu coragem para pedir ajuda e apoiar nossos colegas.",
            autor: "Lucas A., Estudante do 9º ano"
        }
    ];

    // FAQ
    const faqData = [
        {
            pergunta: "Para quais faixas etárias o programa é recomendado?",
            resposta: "Possuímos módulos adaptados desde a Educação Infantil até o Ensino Médio, atendendo às especificidades do desenvolvimento de cada faixa etária."
        },
        {
            pergunta: "Como a escola acompanha os resultados das ações?",
            resposta: "Fornecemos relatórios periódicos com indicadores de engajamento, número de atendimentos e índices de melhoria no clima escolar."
        },
        {
            pergunta: "O programa está adequado à Lei do Bullying (Lei 13.185)?",
            resposta: "Sim, todas as metodologias e materiais estão 100% alinhados com a legislação federal sobre a prevenção e o combate à intimidação sistemática."
        }
    ];

    // Carrossel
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

    // Acordeão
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
                
                document.querySelectorAll('.accordion-item').forEach(i => i.classList.remove('active'));
                
                if (!isActive) {
                    item.classList.add('active');
                }
            });
        });
    }

    // Acessibilidade: Tamanho da Fonte
    let fontScale = 16;
    const btnIncrease = document.getElementById('btn-increase-font');
    const btnDecrease = document.getElementById('btn-decrease-font');

    btnIncrease?.addEventListener('click', () => {
        if (fontScale + 2 <= 24) {
            fontScale += 2;
            document.documentElement.style.fontSize = `${fontScale}px`;
        }
    });

    btnDecrease?.addEventListener('click', () => {
        if (fontScale - 2 >= 12) {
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