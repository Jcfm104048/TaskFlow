
/* =========================================
   TASKFLOW — FUNCIONALIDADES GLOBAIS
========================================= */

(() => {
    "use strict";

    /* 1. CHAVES E CONFIGURAÇÕES */

    const STORAGE_THEME_KEY = "taskflow-theme";
    const STORAGE_TASKS_KEY = "taskflow-tasks";
    const STORAGE_BACKGROUND_KEY = "taskflow-background";

    const AVAILABLE_BACKGROUNDS = [
        "natureza",
        "casa",
        "escritorio",
        "comercio",
        "cidade"
    ];

    const themeToggle = document.getElementById("theme-toggle");

    /* 2. TEMA CLARO E TEMA ESCURO */

    function applyTheme(theme) {
        const selectedTheme = theme === "dark" ? "dark" : "light";

        document.documentElement.setAttribute(
            "data-theme",
            selectedTheme
        );

        if (themeToggle) {
            const isDark = selectedTheme === "dark";

            themeToggle.textContent = isDark ? "☀" : "☾";

            themeToggle.setAttribute(
                "aria-label",
                isDark ? "Ativar tema claro" : "Ativar tema escuro"
            );

            themeToggle.setAttribute(
                "title",
                isDark ? "Ativar tema claro" : "Ativar tema escuro"
            );
        }
    }

    function loadTheme() {
        const savedTheme = localStorage.getItem(STORAGE_THEME_KEY);
        applyTheme(savedTheme);
    }

    function toggleTheme() {
        const currentTheme =
            document.documentElement.getAttribute("data-theme");

        const newTheme = currentTheme === "dark" ? "light" : "dark";

        applyTheme(newTheme);
        localStorage.setItem(STORAGE_THEME_KEY, newTheme);
    }

    if (themeToggle) {
        themeToggle.addEventListener("click", toggleTheme);
    }

    /* 3. APLICAR IMAGEM DE FUNDO */

    function applyTaskFlowBackground(background) {
        const selectedBackground = AVAILABLE_BACKGROUNDS.includes(background)
            ? background
            : "natureza";

        const scriptUrl = document.querySelector(
            'script[src$="global.js"]'
        );

        if (!scriptUrl) {
            console.error(
                "TaskFlow: não foi possível localizar o ficheiro global.js."
            );
            return;
        }

        const imageUrl = new URL(
            `../IMAGENS/Fundo/fundo-${selectedBackground}.png`,
            scriptUrl.src
        ).href;

        document.documentElement.setAttribute(
            "data-background",
            selectedBackground
        );

        document.documentElement.style.setProperty(
            "--app-background-image",
            `url("${imageUrl}")`
        );

        console.info(
            "TaskFlow: fundo aplicado:",
            selectedBackground,
            imageUrl
        );
    }

    /* 4. CARREGAR FUNDO GUARDADO */

    function loadBackground() {
        const savedBackground = localStorage.getItem(
            STORAGE_BACKGROUND_KEY
        );

        applyTaskFlowBackground(savedBackground || "natureza");
    }

    /* 5. DISPONIBILIZAR FUNÇÃO PARA OUTRAS PÁGINAS */

    window.applyTaskFlowBackground = applyTaskFlowBackground;

    /* 6. LER TAREFAS */

    function getSavedTasks() {
        try {
            const savedTasks = localStorage.getItem(STORAGE_TASKS_KEY);
            const tasks = savedTasks ? JSON.parse(savedTasks) : [];

            return Array.isArray(tasks) ? tasks : [];

        } catch (error) {
            console.error(
                "TaskFlow: erro ao carregar tarefas.",
                error
            );

            return [];
        }
    }

    /* 7. ATUALIZAR ESTATÍSTICAS DO DASHBOARD */

    function updateDashboardStatistics() {
        const totalElement = document.getElementById("dashboard-total");
        const completedElement = document.getElementById("dashboard-completed");
        const pendingElement = document.getElementById("dashboard-pending");
        const percentageElement = document.getElementById("dashboard-percentage");
        const progressElement = document.getElementById("dashboard-progress");

        if (
            !totalElement ||
            !completedElement ||
            !pendingElement ||
            !percentageElement ||
            !progressElement
        ) {
            return;
        }

        const tasks = getSavedTasks();
        const total = tasks.length;

        const completed = tasks.filter(task => {
            return task.completed === true;
        }).length;

        const pending = total - completed;

        const percentage = total > 0
            ? Math.round((completed / total) * 100)
            : 0;

        totalElement.textContent = total;
        completedElement.textContent = completed;
        pendingElement.textContent = pending;
        percentageElement.textContent = `${percentage}%`;

        progressElement.style.width = `${percentage}%`;

        progressElement.setAttribute(
            "aria-valuenow",
            percentage
        );
    }

    /* 8. SINCRONIZAR ALTERAÇÕES ENTRE SEPARADORES */

    window.addEventListener("storage", event => {
        if (event.key === STORAGE_TASKS_KEY) {
            updateDashboardStatistics();
        }

        if (event.key === STORAGE_BACKGROUND_KEY) {
            applyTaskFlowBackground(event.newValue || "natureza");
        }

        if (event.key === STORAGE_THEME_KEY) {
            applyTheme(event.newValue || "light");
        }
    });

    /* 9. INICIALIZAR */

    loadTheme();
    loadBackground();
    updateDashboardStatistics();

})();
