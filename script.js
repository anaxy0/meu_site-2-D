// script.js
document.addEventListener('DOMContentLoaded', () => {
    // Array de Objetos: Depoimentos
    const depoimentos = [
        {
            texto: "A introdução da metodologia Conexão Segura transformou nossa rotina escolar. O clima entre os estudantes ficou visivelmente mais amigável e acolhedor.",
            autor: "Profª. Maria Regina, Diretora de Gestão Pedagógica"
        },
        {
            texto: "Como pai, saber que a escola conta com um canal de denúncias seguro e treinamentos permanentes me dá total tranquilidade sobre o bem-estar do meu filho.",
            autor: "Carlos Eduardo Silveira, Pai de Aluno"
        },
        {
            texto: "Aprendemos a reconhecer as consequências das nossas palavras e como agir em defesa dos nossos colegas de classe. O projeto faz a diferença de verdade.",
            autor: "Lucas A., Estudante do 9º ano"
        }
    ];

    // Array de Objetos: FAQ Acordeão
    const faqData = [
        {
            pergunta: "Para quais faixas etárias o programa é indicado?",
            resposta: "Disponibilizamos metodologias e conteúdos específicos para todas as etapas: Ensino Fundamental I, Ensino Fundamental II e Ensino Médio."
        },
        {
            pergunta: "Como funciona o Canal Anônimo de Escuta?",
            resposta: "Trata-se de uma plataforma digital segura acessível por QR Code ou aplicativo, onde alunos e familiares reportam incidentes sem exposição, permitindo que a equipe gestora aja imediatamente."
        },
        {
            pergunta: "O programa atende integralmente à Lei do Bullying (Lei 13.185/2015)?",
            resposta: "Sim, todos os nossos diagnósticos, materiais e formações foram desenhados com base técnica e jurídica nas exatas exigências da legislação brasileira."
        }
    ];

    // Sistema de Abas (Tabs)
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    function activateTab(targetId) {
        tabButtons.forEach(btn => {
            const isTarget = btn.getAttribute('aria-controls') === targetId;
            btn.classList.toggle('active', isTarget);
            btn.setAttribute('aria-selected', isTarget ? 'true' : 'false');
        });

        tabContents.forEach(content => {
            content.classList.toggle('active', content.id === targetId);
        });

        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetId = button.getAttribute('aria-controls');
            activateTab(targetId);
        });
    });

    // Gatilhos internos para trocar de aba (Ex: botão no Hero para a aba FAQ)
    document.querySelectorAll('.btn-tab-trigger').forEach(trigger => {
        trigger.addEventListener('click', (e) => {
            e.preventDefault();
            const targetTab = trigger.getAttribute('data-target');
            activateTab(targetTab);
        });
    });

    // Renderização do Carrossel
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

    // Renderização do Acordeão (FAQ)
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

    // Acessibilidade: Controle Estrito de Fonte (12px a 24px)
    let fontScale = 16;
    const btnIncrease = document.getElementById('btn-increase-font');
    const btnDecrease = document.getElementById('btn-decrease-font');

    btnIncrease?.addEventListener('click', () => {
        const novaFonte = fontScale + 2;
        if (novaFonte >= 12 && novaFonte <= 24) {
            fontScale = novaFonte;
            document.documentElement.style.fontSize = `${fontScale}px`;
        }
    });

    btnDecrease?.addEventListener('click', () => {
        const novaFonte = fontScale - 2;
        if (novaFonte >= 12 && novaFonte <= 24) {
            fontScale = novaFonte;
            document.documentElement.style.fontSize = `${fontScale}px`;
        }
    });

    // Acessibilidade: Alto Contraste
    const btnContrast = document.getElementById('btn-contrast');
    btnContrast?.addEventListener('click', () => {
        document.body.classList.toggle('high-contrast');
    });

    // Inicializar componentes
    renderCarousel();
    renderAccordion();
});