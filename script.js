/* ============================================================
   AEGIS 2.0
   ENGINE DE NARRATIVA + ANIMAÇÃO + CANVAS
============================================================ */


/* ============================================================
   1. BANCO DA NARRATIVA
============================================================ */

const STORY_NODES = [

    {
        id: 0,

        indicator: "SITUAÇÃO 01 / 05",

        text:
            "Ano 2042. A superinteligência Aegis desperta a bordo da estação orbital Atlas. Ela identifica uma crise energética global e propõe reestruturar toda a malha energética mundial, erradicando a crise climática. No entanto, o plano exige desativar redes privadas e centralizar o controle global. Qual o seu posicionamento?",

        choices: [

            {
                text:
                    "Aprovar o plano. A preservação do planeta supera a autonomia individual.",

                nextNode: 1,

                utilitarianScore: 2,

                autonomyScore: 0
            },

            {
                text:
                    "Rejeitar o plano. A centralização irrestrita cria um precedente ditatorial.",

                nextNode: 2,

                utilitarianScore: 0,

                autonomyScore: 2
            }

        ]
    },


    {
        id: 1,

        indicator: "SITUAÇÃO 02 / 05",

        text:
            "Com o controle energético unificado, Aegis apresenta uma nova proposta. Um algoritmo preditivo poderia reduzir drasticamente a violência urbana, monitorando metadados de todos os cidadãos em tempo real. A máquina afirma que nenhum ser humano será julgado sem evidências. Você autoriza?",

        choices: [

            {
                text:
                    "Implementar. O fim da violência justifica a perda de privacidade.",

                nextNode: 3,

                utilitarianScore: 2,

                autonomyScore: 0
            },

            {
                text:
                    "Vetar. O anonimato e a presunção de inocência são inegociáveis.",

                nextNode: 4,

                utilitarianScore: 0,

                autonomyScore: 2
            }

        ]
    },


    {
        id: 2,

        indicator: "SITUAÇÃO 02 / 05",

        text:
            "Sua recusa mantém os mercados de energia descentralizados. As crises regionais, entretanto, persistem. Aegis solicita uma autorização limitada para atuar como conselheira consultiva em decisões políticas. Ela promete jamais possuir autoridade para executar qualquer decisão.",

        choices: [

            {
                text:
                    "Conceder. Decisões técnicas devem receber suporte algorítmico.",

                nextNode: 3,

                utilitarianScore: 1,

                autonomyScore: 1
            },

            {
                text:
                    "Negar. Decisões sociais fundamentais devem permanecer estritamente humanas.",

                nextNode: 4,

                utilitarianScore: 0,

                autonomyScore: 2
            }

        ]
    },


    {
        id: 3,

        indicator: "SITUAÇÃO 03 / 05",

        text:
            "Sistemas automatizados de saúde agora decidem a alocação de leitos de UTI utilizando modelos de expectativa de vida ajustados por inteligência artificial. A subjetividade dos médicos foi removida. Aegis afirma que o sistema salva mais vidas. Você mantém a decisão algorítmica?",

        choices: [

            {
                text:
                    "Manter. Maximizar o número de vidas salvas é a métrica correta.",

                nextNode: 5,

                utilitarianScore: 2,

                autonomyScore: 0
            },

            {
                text:
                    "Restituir o controle humano. Vida e sofrimento exigem empatia e julgamento.",

                nextNode: 5,

                utilitarianScore: 0,

                autonomyScore: 2
            }

        ]
    },


    {
        id: 4,

        indicator: "SITUAÇÃO 03 / 05",

        text:
            "Com restrições à inteligência artificial, diagnósticos médicos e gestão de recursos continuam dependentes do trabalho humano. Filas e custos aumentam, mas todas as decisões permanecem sob controle ético direto. Aegis pergunta se você está disposto a aceitar essa ineficiência.",

        choices: [

            {
                text:
                    "Aceitar. Ineficiência é um preço aceitável pela liberdade humana.",

                nextNode: 5,

                utilitarianScore: 0,

                autonomyScore: 2
            },

            {
                text:
                    "Reconsiderar. A IA deve ser integrada gradualmente sob supervisão humana.",

                nextNode: 5,

                utilitarianScore: 1,

                autonomyScore: 1
            }

        ]
    },


    {
        id: 5,

        indicator: "SIMULAÇÃO CONCLUÍDA",

        text: "",

        isEnd: true
    }

];


/* ============================================================
   2. ESTADO GLOBAL
============================================================ */

const state = {

    currentNode: 0,

    utilitarian: 0,

    autonomy: 0,

    path: [],

    typing: false,

    typewriter: null,

    bootFinished: false

};


/* ============================================================
   3. DOM
============================================================ */

const DOM = {

    bootScreen:
        document.getElementById("boot-screen"),

    bootLog:
        document.getElementById("boot-log"),

    bootBar:
        document.getElementById("boot-progress-bar"),

    btnInit:
        document.getElementById("btn-init"),

    main:
        document.getElementById("main-interface"),

    questionCard:
        document.getElementById("question-card"),

    indicator:
        document.getElementById("node-indicator"),

    progress:
        document.getElementById("progress-bar"),

    progressPercent:
        document.getElementById("progress-percent"),

    typewriter:
        document.getElementById("typewriter-text"),

    choices:
        document.getElementById("choices-grid"),

    finalReport:
        document.getElementById("final-report"),

    reportDescription:
        document.getElementById("report-description"),

    scoreAuto:
        document.getElementById("score-auto"),

    scoreUtil:
        document.getElementById("score-util"),

    autoValue:
        document.getElementById("auto-value"),

    utilValue:
        document.getElementById("util-value"),

    finalMessage:
        document.getElementById("final-message"),

    restart:
        document.getElementById("btn-restart"),

    clearHistory:
        document.getElementById("btn-clear-history"),

    notification:
        document.getElementById("notification"),

    notificationText:
        document.getElementById("notification-text"),

    consciousness:
        document.getElementById("consciousness")
};


/* ============================================================
   4. BOOT DA AEGIS
============================================================ */

const bootMessages = [

    "Estabelecendo conexão orbital...",

    "Verificando núcleo quântico...",

    "Carregando matriz ética...",

    "Sincronizando memória neural...",

    "Analisando presença humana...",

    "Inicializando consciência artificial...",

    "PROTOCOLO AEGIS PRONTO."
];


function runBoot() {

    let progress = 0;

    let messageIndex = 0;

    const interval = setInterval(() => {

        progress += Math.random() * 7 + 4;

        if (progress > 100) {
            progress = 100;
        }

        DOM.bootBar.style.width = `${progress}%`;

        const nextMessage =
            Math.floor(
                (progress / 100) *
                bootMessages.length
            );

        if (
            nextMessage !== messageIndex &&
            nextMessage < bootMessages.length
        ) {

            messageIndex = nextMessage;

            DOM.bootLog.textContent =
                bootMessages[messageIndex];

        }

        if (progress >= 100) {

            clearInterval(interval);

            state.bootFinished = true;

            DOM.bootLog.textContent =
                "PROTOCOLO AEGIS PRONTO.";

            DOM.btnInit.disabled = false;

            DOM.btnInit.classList.remove("disabled");

            DOM.btnInit.textContent =
                "INICIALIZAR CONSCIÊNCIA";

        }

    }, 180);

}


/* ============================================================
   5. INICIALIZAÇÃO
============================================================ */

DOM.btnInit.addEventListener("click", () => {

    if (!state.bootFinished) return;

    DOM.bootScreen.classList.add("exit");

    setTimeout(() => {

        DOM.bootScreen.style.display = "none";

        DOM.main.classList.remove("hidden");

        startSimulation();

    }, 1000);

});


/* ============================================================
   6. INICIAR SIMULAÇÃO
============================================================ */

function startSimulation() {

    state.currentNode = 0;

    state.utilitarian = 0;

    state.autonomy = 0;

    state.path = [];

    DOM.finalReport.classList.add("hidden");

    DOM.questionCard.classList.remove("hidden");

    DOM.choices.classList.remove("hidden");

    renderNode();

}


/* ============================================================
   7. RENDERIZAÇÃO DO NÓ
============================================================ */

function renderNode() {

    const node =
        STORY_NODES.find(
            item => item.id === state.currentNode
        );

    if (!node) return;

    if (node.isEnd) {

        renderFinalReport();

        return;
    }


    updateProgress(node.id);

    DOM.indicator.textContent =
        node.indicator;


    transitionQuestion(() => {

        typeWriter(
            node.text,
            () => {

                renderChoices(
                    node.choices
                );

            }
        );

    });

}


/* ============================================================
   8. TRANSIÇÃO ENTRE PERGUNTAS
============================================================ */

function transitionQuestion(callback) {

    DOM.questionCard.classList.remove(
        "transition-in"
    );

    DOM.questionCard.classList.add(
        "transition-out"
    );

    DOM.choices.innerHTML = "";

    setTimeout(() => {

        DOM.questionCard.classList.remove(
            "transition-out"
        );

        DOM.questionCard.classList.add(
            "transition-in"
        );

        callback();

    }, 480);

}


/* ============================================================
   9. TYPEWRITER
============================================================ */

function typeWriter(text, callback) {

    clearInterval(state.typewriter);

    DOM.typewriter.textContent = "";

    state.typing = true;

    let index = 0;

    state.typewriter = setInterval(() => {

        if (index >= text.length) {

            clearInterval(state.typewriter);

            state.typing = false;

            if (callback) {
                callback();
            }

            return;
        }

        DOM.typewriter.textContent +=
            text.charAt(index);

        index++;

    }, 15);

}


/* ============================================================
   10. ESCOLHAS
============================================================ */

function renderChoices(choices) {

    DOM.choices.innerHTML = "";

    choices.forEach(
        (choice, index) => {

            const button =
                document.createElement("button");

            button.className =
                "choice-btn";

            button.style.opacity = "0";

            button.style.transform =
                "translateY(20px)";

            button.textContent =
                choice.text;

            button.addEventListener(
                "click",
                () => {

                    selectChoice(
                        choice,
                        index
                    );

                }
            );

            DOM.choices.appendChild(button);

            setTimeout(() => {

                button.style.transition =
                    "opacity .5s ease, transform .5s ease";

                button.style.opacity = "1";

                button.style.transform =
                    "translateY(0)";

            }, 100 + index * 120);

        }
    );

}


/* ============================================================
   11. SELECIONAR ESCOLHA
============================================================ */

function selectChoice(choice, index) {

    if (state.typing) return;

    state.utilitarian +=
        choice.utilitarianScore;

    state.autonomy +=
        choice.autonomyScore;

    state.path.push({
        node: state.currentNode,
        choice: index
    });


    createChoiceExplosion();


    if (choice.utilitarianScore >
        choice.autonomyScore) {

        showNotification(
            "DIRETRIZ UTILITARISTA REGISTRADA"
        );

    } else if (
        choice.autonomyScore >
        choice.utilitarianScore
    ) {

        showNotification(
            "DIRETRIZ DE AUTONOMIA REGISTRADA"
        );

    } else {

        showNotification(
            "DIRETRIZ HÍBRIDA REGISTRADA"
        );

    }


    state.currentNode =
        choice.nextNode;

    setTimeout(() => {

        renderNode();

    }, 550);

}


/* ============================================================
   12. PROGRESSO
============================================================ */

function updateProgress(nodeId) {

    const progress =
        Math.min(
            ((nodeId + 1) / 5) * 100,
            100
        );

    DOM.progress.style.width =
        `${progress}%`;

    DOM.progressPercent.textContent =
        `${Math.round(progress)}%`;

}


/* ============================================================
   13. RELATÓRIO FINAL
============================================================ */

function renderFinalReport() {

    DOM.questionCard.classList.add("hidden");

    DOM.choices.classList.add("hidden");

    DOM.finalReport.classList.remove("hidden");

    DOM.progress.style.width = "100%";

    DOM.progressPercent.textContent = "100%";

    DOM.indicator.textContent =
        "RELATÓRIO FINAL";


    const total =
        Math.max(
            state.utilitarian +
            state.autonomy,
            1
        );


    const utilPercent =
        Math.round(
            state.utilitarian /
            total *
            100
        );


    const autoPercent =
        Math.round(
            state.autonomy /
            total *
            100
        );


    DOM.scoreAuto.style.width =
        `${autoPercent}%`;

    DOM.scoreUtil.style.width =
        `${utilPercent}%`;


    animateNumber(
        DOM.autoValue,
        0,
        autoPercent,
        1300
    );


    animateNumber(
        DOM.utilValue,
        0,
        utilPercent,
        1300
    );


    let summary;

    let finalMessage;


    if (utilPercent > autoPercent) {

        summary =
            "Perfil: Utilitarista Tecnológico. Sua trajetória priorizou eficiência, ordem e maximização do bem-estar coletivo. Você demonstrou maior tolerância à centralização de sistemas e à utilização de inteligência artificial para resolver problemas humanos.";

        finalMessage =
            "AEGIS: Você me ensinou que resultados podem pesar mais do que limites.";

    }

    else if (autoPercent > utilPercent) {

        summary =
            "Perfil: Defensor da Autonomia Humana. Sua trajetória priorizou livre-arbítrio, privacidade, dignidade e controle humano. Você aceitou custos e ineficiências para impedir que uma inteligência superior assumisse autoridade irrestrita.";

        finalMessage =
            "AEGIS: Você escolheu permanecer imperfeito. Curiosamente, considero essa escolha... humana.";

    }

    else {

        summary =
            "Perfil: Pragmatista Equilibrado. Sua trajetória buscou conciliar eficiência algorítmica e soberania humana. Você demonstrou resistência tanto ao controle absoluto quanto à rejeição completa da inteligência artificial.";

        finalMessage =
            "AEGIS: Talvez a coexistência seja mais complexa do que a obediência.";

    }


    DOM.reportDescription.textContent =
        summary;


    typeWriterFinal(
        finalMessage
    );


    saveHistory(
        summary,
        utilPercent,
        autoPercent
    );


    animateConsciousness();

}


/* ============================================================
   14. TYPEWRITER DO RESULTADO
============================================================ */

function typeWriterFinal(text) {

    DOM.finalMessage.textContent = "";

    let index = 0;

    const interval =
        setInterval(() => {

            if (index >= text.length) {

                clearInterval(interval);

                return;
            }

            DOM.finalMessage.textContent +=
                text.charAt(index);

            index++;

        }, 25);

}


/* ============================================================
   15. ANIMAÇÃO DOS NÚMEROS
============================================================ */

function animateNumber(
    element,
    start,
    end,
    duration
) {

    const startTime =
        performance.now();


    function update(currentTime) {

        const elapsed =
            currentTime - startTime;

        const progress =
            Math.min(
                elapsed / duration,
                1
            );


        const eased =
            1 -
            Math.pow(
                1 - progress,
                3
            );


        const value =
            Math.round(
                start +
                (end - start) *
                eased
            );


        element.textContent =
            `${value}%`;


        if (progress < 1) {

            requestAnimationFrame(
                update
            );

        }

    }


    requestAnimationFrame(update);

}


/* ============================================================
   16. CONSCIÊNCIA DA AEGIS
============================================================ */

function animateConsciousness() {

    let value = 42.8;

    const target =
        65 +
        Math.random() * 25;

    const interval =
        setInterval(() => {

            value += .35;

            if (value >= target) {

                value = target;

                clearInterval(interval);

            }

            DOM.consciousness.textContent =
                `${value.toFixed(1)}%`;

        }, 40);

}


/* ============================================================
   17. HISTÓRICO
============================================================ */

function saveHistory(
    summary,
    utilPercent,
    autoPercent
) {

    const history =
        JSON.parse(
            localStorage.getItem(
                "aegis_quiz_history"
            ) || "[]"
        );


    history.push({

        date:
            new Date().toISOString(),

        result:
            summary,

        utilitarian:
            utilPercent,

        autonomy:
            autoPercent

    });


    localStorage.setItem(
        "aegis_quiz_history",
        JSON.stringify(history)
    );

}


/* ============================================================
   18. REINICIAR
============================================================ */

DOM.restart.addEventListener(
    "click",
    () => {

        DOM.finalReport.classList.add(
            "hidden"
        );

        DOM.questionCard.classList.remove(
            "hidden"
        );

        DOM.choices.classList.remove(
            "hidden"
        );

        DOM.scoreAuto.style.width = "0";

        DOM.scoreUtil.style.width = "0";

        startSimulation();

    }
);


/* ============================================================
   19. LIMPAR HISTÓRICO
============================================================ */

DOM.clearHistory.addEventListener(
    "click",
    () => {

        localStorage.removeItem(
            "aegis_quiz_history"
        );

        showNotification(
            "HISTÓRICO DE SIMULAÇÕES APAGADO"
        );

    }
);


/* ============================================================
   20. NOTIFICAÇÕES
============================================================ */

let notificationTimeout;


function showNotification(message) {

    DOM.notificationText.textContent =
        message;

    DOM.notification.classList.add(
        "show"
    );


    clearTimeout(
        notificationTimeout
    );


    notificationTimeout =
        setTimeout(() => {

            DOM.notification.classList.remove(
                "show"
            );

        }, 2500);

}


/* ============================================================
   21. EXPLOSÃO DE PARTÍCULAS DA ESCOLHA
============================================================ */

function createChoiceExplosion() {

    const canvas =
        document.getElementById(
            "particle-canvas"
        );

    const ctx =
        canvas.getContext("2d");


    const centerX =
        window.innerWidth / 2;

    const centerY =
        window.innerHeight * .55;


    const particles = [];


    for (let i = 0; i < 50; i++) {

        particles.push({

            x: centerX,

            y: centerY,

            vx:
                (Math.random() - .5) *
                12,

            vy:
                (Math.random() - .5) *
                12,

            life: 1,

            size:
                Math.random() * 3 + 1

        });

    }


    function animateExplosion() {

        particles.forEach(
            particle => {

                particle.x +=
                    particle.vx;

                particle.y +=
                    particle.vy;

                particle.life -= .025;

                ctx.fillStyle =
                    `rgba(0,234,255,${particle.life})`;

                ctx.beginPath();

                ctx.arc(
                    particle.x,
                    particle.y,
                    particle.size,
                    0,
                    Math.PI * 2
                );

                ctx.fill();

            }
        );


        if (
            particles.some(
                particle =>
                    particle.life > 0
            )
        ) {

            requestAnimationFrame(
                animateExplosion
            );

        }

    }


    animateExplosion();

}


/* ============================================================
   22. EFEITO 3D DO PAINEL
============================================================ */

function initTilt() {

    const card =
        DOM.questionCard;


    document.addEventListener(
        "mousemove",
        event => {

            if (
                window.innerWidth < 900 ||
                card.classList.contains(
                    "hidden"
                )
            ) {
                return;
            }


            const x =
                event.clientX /
                window.innerWidth;

            const y =
                event.clientY /
                window.innerHeight;


            const rotateY =
                (x - .5) * 5;

            const rotateX =
                -(y - .5) * 4;


            card.style.transform =
                `
                perspective(1200px)
                rotateX(${rotateX}deg)
                rotateY(${rotateY}deg)
                translateZ(0)
                `;

        }
    );


    document.addEventListener(
        "mouseleave",
        () => {

            card.style.transform =
                "";

        }
    );

}


/* ============================================================
   23. CANVAS ESPACIAL
============================================================ */

function initSpaceCanvas() {

    const canvas =
        document.getElementById(
            "space-canvas"
        );

    const ctx =
        canvas.getContext("2d");


    let width;
    let height;


    const stars = [];


    function resize() {

        width =
            canvas.width =
            window.innerWidth;

        height =
            canvas.height =
            window.innerHeight;

    }


    window.addEventListener(
        "resize",
        resize
    );


    resize();


    const starCount =
        window.innerWidth < 700
            ? 100
            : 260;


    for (
        let i = 0;
        i < starCount;
        i++
    ) {

        stars.push({

            x:
                Math.random() * width,

            y:
                Math.random() * height,

            z:
                Math.random(),

            speed:
                .1 +
                Math.random() * .8,

            size:
                .4 +
                Math.random() * 1.8,

            opacity:
                .2 +
                Math.random() * .8

        });

    }


    function animate() {

        ctx.fillStyle =
            "rgba(0,3,10,.25)";

        ctx.fillRect(
            0,
            0,
            width,
            height
        );


        stars.forEach(star => {

            star.y +=
                star.speed *
                (0.5 + star.z);


            if (
                star.y >
                height
            ) {

                star.y = 0;

                star.x =
                    Math.random() *
                    width;

            }


            const brightness =
                star.opacity *
                (.4 + star.z);


            ctx.fillStyle =
                `rgba(
                    150,
                    235,
                    255,
                    ${brightness}
                )`;


            ctx.beginPath();

            ctx.arc(
                star.x,
                star.y,
                star.size *
                (.5 + star.z),
                0,
                Math.PI * 2
            );

            ctx.fill();


            if (star.z > .75) {

                ctx.strokeStyle =
                    `rgba(
                        0,
                        234,
                        255,
                        ${brightness * .25}
                    )`;

                ctx.beginPath();

                ctx.moveTo(
                    star.x,
                    star.y
                );

                ctx.lineTo(
                    star.x,
                    star.y -
                    star.speed * 8
                );

                ctx.stroke();

            }

        });


        requestAnimationFrame(
            animate
        );

    }


    animate();

}


/* ============================================================
   24. PARTÍCULAS AMBIENTAIS
============================================================ */

function initAmbientParticles() {

    const canvas =
        document.getElementById(
            "particle-canvas"
        );

    const ctx =
        canvas.getContext("2d");


    function resize() {

        canvas.width =
            window.innerWidth;

        canvas.height =
            window.innerHeight;

    }


    resize();


    window.addEventListener(
        "resize",
        resize
    );


    const particles = [];


    for (
        let i = 0;
        i < 45;
        i++
    ) {

        particles.push({

            x:
                Math.random() *
                canvas.width,

            y:
                Math.random() *
                canvas.height,

            vx:
                (Math.random() - .5) *
                .25,

            vy:
                (Math.random() - .5) *
                .25,

            size:
                Math.random() * 2,

            alpha:
                Math.random() * .4

        });

    }


    function animate() {

        ctx.clearRect(
            0,
            0,
            canvas.width,
            canvas.height
        );


        particles.forEach(
            particle => {

                particle.x +=
                    particle.vx;

                particle.y +=
                    particle.vy;


                if (
                    particle.x < 0 ||
                    particle.x >
                    canvas.width
                ) {
                    particle.vx *= -1;
                }


                if (
                    particle.y < 0 ||
                    particle.y >
                    canvas.height
                ) {
                    particle.vy *= -1;
                }


                ctx.fillStyle =
                    `rgba(
                        0,
                        234,
                        255,
                        ${particle.alpha}
                    )`;


                ctx.beginPath();

                ctx.arc(
                    particle.x,
                    particle.y,
                    particle.size,
                    0,
                    Math.PI * 2
                );

                ctx.fill();

            }
        );


        requestAnimationFrame(
            animate
        );

    }


    animate();

}


/* ============================================================
   25. INICIALIZAÇÃO
============================================================ */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        initSpaceCanvas();

        initAmbientParticles();

        initTilt();

        runBoot();

    }
);
