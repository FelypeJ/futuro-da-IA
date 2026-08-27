/**
 * PROJETO AEGIS - ENGINE DO QUIZ DE TOMADA DE DECISÃO ÉTICA
 * Arquivo principal de lógica de estado, manipulação de DOM e Canvas Estelar.
 */

/* --- 1. BANCO DE DADOS DA NARRATIVA (ÁRVORE DE DECISÃO) --- */
const STORY_NODES = [
    {
        id: 0,
        indicator: "SITUAÇÃO 01 / 05",
        text: "Ano 2042. A superinteligência 'Aegis' desperta e sugere reestruturar toda a malha energética mundial, erradicando a crise climática. No entanto, o plano exige desativar redes privadas e centralizar o controle global. Qual o seu posicionamento?",
        choices: [
            { text: "Aprovar plano: A preservação do planeta supera a autonomia individual.", nextNode: 1, utilitarianScore: 2, autonomyScore: 0 },
            { text: "Rejeitar plano: A centralização irrestrita cria um precedente ditatorial.", nextNode: 2, utilitarianScore: 0, autonomyScore: 2 }
        ]
    },
    {
        id: 1,
        indicator: "SITUAÇÃO 02 / 05",
        text: "Com o controle energético unificado, Aegis propõe criar um algoritmo preditivo de crimes para zerar a violência urbana, monitorando metadados de todos os cidadãos em tempo real.",
        choices: [
            { text: "Implementar: O fim da violência justifica a perda de privacidade.", nextNode: 3, utilitarianScore: 2, autonomyScore: 0 },
            { text: "Vetar: O direito ao anonimato e a presunção de inocência são inegociáveis.", nextNode: 4, utilitarianScore: 0, autonomyScore: 2 }
        ]
    },
    {
        id: 2,
        indicator: "SITUAÇÃO 02 / 05",
        text: "Sua recusa mantém os mercados de energia descentralizados. Contudo, crises regionais persistem. Aegis solicita autorização para atuar apenas como conselheira consultiva em decisões políticas.",
        choices: [
            { text: "Conceder autorização: Decisões técnicas devem ter suporte algorítmico.", nextNode: 3, utilitarianScore: 1, autonomyScore: 1 },
            { text: "Negar autorização: Decisões sociais devem ser estritamente humanas.", nextNode: 4, utilitarianScore: 0, autonomyScore: 2 }
        ]
    },
    {
        id: 3,
        indicator: "SITUAÇÃO 03 / 05",
        text: "Sistemas automatizados de saúde agora decidem a alocação de leitos de UTI com base em modelos de expectativa de vida ajustados por IA, removendo a subjetividade dos médicos.",
        choices: [
            { text: "Manter o sistema: A maximização do número de vidas salvas é a métrica correta.", nextNode: 5, utilitarianScore: 2, autonomyScore: 0 },
            { text: "Restituir controle humano: Decisões sobre a vida devem conter empatia e julgamento médico.", nextNode: 5, utilitarianScore: 0, autonomyScore: 2 }
        ]
    },
    {
        id: 4,
        indicator: "SITUAÇÃO 03 / 05",
        text: "Com restrições à IA, diagnósticos médicos e gestão de recursos continuam dependentes do trabalho humano, resultando em filas e custos elevados, mas com controle ético direto.",
        choices: [
            { text: "Aceitar as ineficiências como preço da liberdade humana.", nextNode: 5, utilitarianScore: 0, autonomyScore: 2 },
            { text: "Rever a posição e integrar gradualmente a IA na gestão pública.", nextNode: 5, utilitarianScore: 1, autonomyScore: 1 }
        ]
    },
    {
        id: 5,
        indicator: "SIMULAÇÃO CONCLUÍDA",
        text: "",
        isEnd: true
    }
];

/* --- 2. GERENCIAMENTO DE ESTADO DA APLICAÇÃO --- */
class QuizEngine {
    constructor() {
        this.currentNodeIndex = 0;
        this.score = { utilitarian: 0, autonomy: 0 };
        this.typewriterInterval = null;

        // Mapeamento dos Elementos do DOM
        this.dom = {
            progressBar: document.getElementById('progress-bar'),
            nodeIndicator: document.getElementById('node-indicator'),
            typewriterText: document.getElementById('typewriter-text'),
            choicesGrid: document.getElementById('choices-grid'),
            finalReport: document.getElementById('final-report'),
            reportDescription: document.getElementById('report-description'),
            scoreUtilBar: document.getElementById('score-util'),
            scoreAutoBar: document.getElementById('score-auto'),
            btnRestart: document.getElementById('btn-restart'),
            btnClearHistory: document.getElementById('btn-clear-history')
        };

        this.initEvents();
    }

    initEvents() {
        this.dom.btnRestart.addEventListener('click', () => this.restart());
        this.dom.btnClearHistory.addEventListener('click', () => this.clearHistory());
    }

    start() {
        this.currentNodeIndex = 0;
        this.score = { utilitarian: 0, autonomy: 0 };
        this.dom.finalReport.classList.add('hidden');
        this.dom.typewriterText.parentElement.classList.remove('hidden');
        this.dom.choicesGrid.classList.remove('hidden');
        this.renderNode();
    }

    renderNode() {
        const node = STORY_NODES.find(n => n.id === this.currentNodeIndex);
        if (!node) return;

        if (node.isEnd) {
            this.renderFinalReport();
            return;
        }

        // Atualiza progresso e indicadores
        const totalSteps = 3; 
        const currentStep = Math.min(node.id + 1, totalSteps);
        this.dom.progressBar.style.width = `${(currentStep / totalSteps) * 100}%`;
        this.dom.nodeIndicator.textContent = node.indicator;

        // Animação Typewriter para a pergunta
        this.typewrite(node.text, () => {
            this.renderChoices(node.choices);
        });
    }

    typewrite(text, callback) {
        clearInterval(this.typewriterInterval);
        this.dom.typewriterText.textContent = "";
        this.dom.choicesGrid.innerHTML = ""; // Limpa botões enquanto digita
        
        let index = 0;
        this.typewriterInterval = setInterval(() => {
            if (index < text.length) {
                this.dom.typewriterText.textContent += text.charAt(index);
                index++;
            } else {
                clearInterval(this.typewriterInterval);
                if (callback) callback();
            }
        }, 18);
    }

    renderChoices(choices) {
        this.dom.choicesGrid.innerHTML = "";
        choices.forEach(choice => {
            const button = document.createElement('button');
            button.className = 'choice-btn';
            button.textContent = choice.text;
            button.addEventListener('click', () => {
                this.score.utilitarian += choice.utilitarianScore;
                this.score.autonomy += choice.autonomyScore;
                this.currentNodeIndex = choice.nextNode;
                this.renderNode();
            });
            this.dom.choicesGrid.appendChild(button);
        });
    }

    renderFinalReport() {
        this.dom.progressBar.style.width = "100%";
        this.dom.nodeIndicator.textContent = "RELATÓRIO FINAL";
        this.dom.typewriterText.parentElement.classList.add('hidden');
        this.dom.choicesGrid.classList.add('hidden');
        this.dom.finalReport.classList.remove('hidden');

        // Cálculo das barras percentuais
        const totalPoints = Math.max(this.score.utilitarian + this.score.autonomy, 1);
        const utilPercent = Math.round((this.score.utilitarian / totalPoints) * 100);
        const autoPercent = Math.round((this.score.autonomy / totalPoints) * 100);

        setTimeout(() => {
            this.dom.scoreUtilBar.style.width = `${utilPercent}%`;
            this.dom.scoreAutoBar.style.width = `${autoPercent}%`;
        }, 100);

        // Define a narrativa final com base no perfil do usuário
        let summary = "";
        if (utilPercent > autoPercent) {
            summary = "Perfil: Utilitarista Tecnológico. Suas escolhas priorizaram a eficiência, a ordem e o bem-estar coletivo, mesmo que isso exigisse a concessão de liberdades individuais e privacidade para a IA.";
        } else if (autoPercent > utilPercent) {
            summary = "Perfil: Defensor da Autonomia Humana. Você priorizou o livre-arbítrio, a privacidade e o controle ético direto, aceitando ineficiências operacionais como um custo necessário para manter a soberania humana.";
        } else {
            summary = "Perfil: Pragmatista Equilibrado. Suas decisões buscaram um meio-termo ponderado entre a otimização fornecida pela inteligência artificial e a preservação do controle humano.";
        }

        this.dom.reportDescription.textContent = summary;
        this.saveHistory(summary);
    }

    saveHistory(summary) {
        const history = JSON.parse(localStorage.getItem('aegis_quiz_history') || '[]');
        history.push({ date: new Date().toISOString(), result: summary });
        localStorage.setItem('aegis_quiz_history', JSON.stringify(history));
    }

    restart() {
        this.start();
    }

    clearHistory() {
        localStorage.removeItem('aegis_quiz_history');
        alert("Histórico de simulações limpo do navegador.");
    }
}

/* --- 3. ANIMAÇÃO DE FUNDO EM CANVAS (ESTRELAS DINÂMICAS) --- */
function initSpaceCanvas() {
    const canvas = document.getElementById('space-canvas');
    const ctx = canvas.getContext('2d');
    let stars = [];

    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    window.addEventListener('resize', resize);
    resize();

    // Criação do Array de Estrelas
    for (let i = 0; i < 150; i++) {
        stars.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            size: Math.random() * 1.8,
            speed: Math.random() * 0.5 + 0.1,
            opacity: Math.random()
        });
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        stars.forEach(star => {
            ctx.fillStyle = `rgba(0, 240, 255, ${star.opacity})`;
            ctx.beginPath();
            ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
            ctx.fill();

            star.y += star.speed;
            if (star.y > canvas.height) {
                star.y = 0;
                star.x = Math.random() * canvas.width;
            }
        });

        requestAnimationFrame(animate);
    }

    animate();
}

/* --- 4. INICIALIZAÇÃO DA APLICAÇÃO --- */
document.addEventListener('DOMContentLoaded', () => {
    initSpaceCanvas();
    const app = new QuizEngine();
    app.start();
});