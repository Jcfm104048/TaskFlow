
/* =========================================
   TASKFLOW — ASSISTENTE INTELIGENTE
   Funciona no Dashboard e nas restantes páginas
========================================= */

(() => {
    "use strict";

    /* 1. CONFIGURAÇÕES */

    const TASKS_KEY = "taskflow-tasks";
    const ASSISTANT_KEY = "taskflow-assistant";

    const assistantImages = {
        homem: "assistente-masculino.png",
        mulher: "assistente-feminino.png",
        robo: "assistente-robo.png",
        cao: "assistente-cao.png",
        panda: "assistente-panda.png",
        gato: "assistente-gato.png"
    };

    const assistantNames = {
        homem: "Assistente masculino",
        mulher: "Assistente feminino",
        robo: "Assistente robô",
        cao: "Assistente cão",
        panda: "Assistente panda",
        gato: "Assistente gato"
    };

    /* 2. CAMINHO BASE DA APLICAÇÃO */

    const scriptURL = document.currentScript?.src;

    if (!scriptURL) {
        console.error("TaskFlow: não foi possível localizar assistant.js.");
        return;
    }

    const applicationRoot = new URL("../", scriptURL);

    /* 3. ELEMENTOS HTML */

    const elements = {
        avatar: document.getElementById("assistant-avatar"),
        floatingAvatar: document.getElementById("assistant-floating-avatar"),
        panelAvatar: document.getElementById("assistant-panel-avatar"),

        greeting: document.getElementById("assistant-greeting"),
        dailyMessage: document.getElementById("assistant-daily-message"),

        pendingLabel: document.getElementById("assistant-pending"),
        overdueLabel: document.getElementById("assistant-overdue"),
        completedLabel: document.getElementById("assistant-completed"),

        floatingButton: document.getElementById("assistant-floating-button"),
        panel: document.getElementById("assistant-floating-panel"),
        closeButton: document.getElementById("assistant-panel-close"),

        panelName: document.getElementById("assistant-panel-name"),
        panelGreeting: document.getElementById("assistant-panel-greeting"),
        panelDate: document.getElementById("assistant-panel-date"),

        panelPending: document.getElementById("panel-pending-count"),
        panelOverdue: document.getElementById("panel-overdue-count"),
        panelCompleted: document.getElementById("panel-completed-count"),

        priorityTitle: document.getElementById("assistant-priority-title"),
        priorityMessage: document.getElementById("assistant-priority-message")
    };

    /* 4. VALIDAR COMPONENTES ESSENCIAIS */

    if (
        !elements.floatingButton ||
        !elements.floatingAvatar ||
        !elements.panel ||
        !elements.panelAvatar ||
        !elements.closeButton
    ) {
        console.error(
            "TaskFlow: elementos do assistente não encontrados.",
            elements
        );
        return;
    }

    /* 5. DATAS */

    function getTodayKey() {
        const today = new Date();

        const year = today.getFullYear();
        const month = String(today.getMonth() + 1).padStart(2, "0");
        const day = String(today.getDate()).padStart(2, "0");

        return `${year}-${month}-${day}`;
    }

    function getFormattedToday() {
        return new Date().toLocaleDateString("pt-PT", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric"
        });
    }

    function formatDate(dateString) {
        const [year, month, day] = dateString.split("-");

        const date = new Date(
            Number(year),
            Number(month) - 1,
            Number(day)
        );

        return date.toLocaleDateString("pt-PT", {
            day: "2-digit",
            month: "long"
        });
    }

    /* 6. LER TAREFAS */

    function getTasks() {
        try {
            const savedTasks = localStorage.getItem(TASKS_KEY);
            const tasks = savedTasks ? JSON.parse(savedTasks) : [];

            return Array.isArray(tasks) ? tasks : [];

        } catch (error) {
            console.error("TaskFlow: erro ao ler tarefas.", error);
            return [];
        }
    }

    /* 7. CALCULAR RESUMO */

    function getDailySummary() {
        const tasks = getTasks();
        const today = getTodayKey();

        const completed = tasks.filter(task =>
            task.completed === true
        );

        const pending = tasks.filter(task =>
            task.completed !== true
        );

        const overdue = pending.filter(task =>
            typeof task.date === "string" &&
            task.date < today
        );

        const todayTasks = pending.filter(task =>
            task.date === today
        );

        const upcoming = pending.filter(task =>
            typeof task.date === "string" &&
            task.date > today
        );

        return {
            total: tasks.length,
            completed: completed.length,
            pending: pending.length,
            overdue,
            todayTasks,
            upcoming
        };
    }

    /* 8. SAUDAÇÃO */

    function getGreeting() {
        const hour = new Date().getHours();

        if (hour < 12) return "Bom dia!";
        if (hour < 19) return "Boa tarde!";

        return "Boa noite!";
    }

    /* 9. MENSAGEM DIÁRIA */

    function getDailyMessage(summary) {
        if (summary.total === 0) {
            return "Ainda não tens tarefas registadas. Que tal começar por organizar o teu dia?";
        }

        if (summary.pending === 0) {
            return "Fantástico! Todas as tuas tarefas estão concluídas. Aproveita esta conquista!";
        }

        if (summary.overdue.length > 0) {
            return `Tens ${summary.overdue.length} tarefa(s) atrasada(s). Vamos começar por resolver o que ficou pendente?`;
        }

        if (summary.todayTasks.length > 0) {
            return `Tens ${summary.todayTasks.length} tarefa(s) planeada(s) para hoje. Vamos avançar passo a passo!`;
        }

        if (summary.upcoming.length > 0) {
            return "O teu planeamento está em andamento. Aproveita para preparar as próximas tarefas!";
        }

        return "Continua a organizar as tuas atividades. Cada pequeno passo conta!";
    }

    /* 10. MENSAGEM DE PRIORIDADE */

    function getPriorityMessage(summary) {
        if (summary.overdue.length > 0) {
            const urgentTask = summary.overdue
                .slice()
                .sort((a, b) => a.date.localeCompare(b.date))[0];

            return {
                title: "Tarefa que merece atenção",
                message: `${urgentTask.title} está atrasada desde ${formatDate(urgentTask.date)}. Recomendo começar por esta tarefa.`
            };
        }

        if (summary.todayTasks.length > 0) {
            return {
                title: "Foco nas tarefas de hoje",
                message: `Tens ${summary.todayTasks.length} tarefa(s) agendada(s) para hoje. Dá prioridade a essas atividades.`
            };
        }

        if (summary.pending > 0) {
            return {
                title: "Tudo sob controlo!",
                message: "Não tens tarefas atrasadas. Podes continuar a seguir o teu planeamento."
            };
        }

        if (summary.total > 0) {
            return {
                title: "Missão cumprida!",
                message: "Todas as tuas tarefas estão concluídas. Excelente trabalho!"
            };
        }

        return {
            title: "Vamos começar?",
            message: "Adiciona uma tarefa e eu ajudo-te a acompanhar o teu progresso."
        };
    }

    /* 11. CARREGAR PERSONAGEM */

    function loadAssistant() {
        const selectedAssistant =
            localStorage.getItem(ASSISTANT_KEY) || "robo";

        const imageFile =
            assistantImages[selectedAssistant] ||
            assistantImages.robo;

        const imageURL = new URL(
            `IMAGENS/Personagens/${imageFile}`,
            applicationRoot
        ).href;

        const name =
            assistantNames[selectedAssistant] ||
            assistantNames.robo;

        const images = [
            elements.avatar,
            elements.floatingAvatar,
            elements.panelAvatar
        ];

        images.forEach(image => {
            if (!image) return;

            image.src = imageURL;
            image.alt = name;

            image.onerror = () => {
                console.error(
                    "TaskFlow: não foi possível carregar a imagem:",
                    imageURL
                );
            };
        });

        if (elements.panelName) {
            elements.panelName.textContent = name;
        }
    }

    /* 12. ATUALIZAR INFORMAÇÕES */

    function updateAssistant() {
        const summary = getDailySummary();

        const greeting = getGreeting();
        const dailyMessage = getDailyMessage(summary);
        const priority = getPriorityMessage(summary);

        if (elements.greeting) {
            elements.greeting.textContent = greeting;
        }

        if (elements.dailyMessage) {
            elements.dailyMessage.textContent = dailyMessage;
        }

        if (elements.pendingLabel) {
            elements.pendingLabel.textContent =
                `${summary.pending} pendentes`;
        }

        if (elements.overdueLabel) {
            elements.overdueLabel.textContent =
                `${summary.overdue.length} atrasadas`;
        }

        if (elements.completedLabel) {
            elements.completedLabel.textContent =
                `${summary.completed} concluídas`;
        }

        if (elements.panelGreeting) {
            elements.panelGreeting.textContent =
                `${greeting} Que bom ter-te por aqui! Vamos organizar o teu dia?`;
        }

        if (elements.panelDate) {
            elements.panelDate.textContent = getFormattedToday();
        }

        if (elements.panelPending) {
            elements.panelPending.textContent = summary.pending;
        }

        if (elements.panelOverdue) {
            elements.panelOverdue.textContent =
                summary.overdue.length;
        }

        if (elements.panelCompleted) {
            elements.panelCompleted.textContent = summary.completed;
        }

        if (elements.priorityTitle) {
            elements.priorityTitle.textContent = priority.title;
        }

        if (elements.priorityMessage) {
            elements.priorityMessage.textContent = priority.message;
        }
    }

    /* 13. ABRIR PAINEL */

    function openPanel() {
        elements.panel.hidden = false;
        elements.panel.style.display = "";

        elements.panel.setAttribute("aria-hidden", "false");

        elements.floatingButton.setAttribute(
            "aria-expanded",
            "true"
        );

        updateAssistant();

        console.info("TaskFlow: painel do assistente aberto.");
    }

    /* 14. FECHAR PAINEL */

    function closePanel() {
        elements.panel.hidden = true;
        elements.panel.style.display = "none";

        elements.panel.setAttribute("aria-hidden", "true");

        elements.floatingButton.setAttribute(
            "aria-expanded",
            "false"
        );

        elements.floatingButton.focus();

        console.info("TaskFlow: painel do assistente fechado.");
    }

    /* 15. EVENTO DO BOTÃO FLUTUANTE */

    elements.floatingButton.addEventListener("click", event => {
        event.preventDefault();

        if (elements.panel.hidden) {
            openPanel();
        } else {
            closePanel();
        }
    });

    /* 16. EVENTO DO BOTÃO DE FECHAR */

    elements.closeButton.addEventListener("click", event => {
        event.preventDefault();
        closePanel();
    });

    /* 17. FECHAR COM ESC */

    document.addEventListener("keydown", event => {
        if (
            event.key === "Escape" &&
            !elements.panel.hidden
        ) {
            closePanel();
        }
    });

    /* 18. SINCRONIZAR ALTERAÇÕES */

    window.addEventListener("storage", event => {
        if (event.key === TASKS_KEY) {
            updateAssistant();
        }

        if (event.key === ASSISTANT_KEY) {
            loadAssistant();
            updateAssistant();
        }
    });

    window.addEventListener("focus", () => {
        loadAssistant();
        updateAssistant();
    });

    document.addEventListener("visibilitychange", () => {
        if (!document.hidden) {
            loadAssistant();
            updateAssistant();
        }
    });

    /* 19. INICIALIZAR */

    elements.panel.hidden = true;
    elements.panel.style.display = "none";
    elements.panel.setAttribute("aria-hidden", "true");

    elements.floatingButton.setAttribute(
        "aria-expanded",
        "false"
    );

    loadAssistant();
    updateAssistant();

    console.info("TaskFlow: assistente inicializado corretamente.");

})();
