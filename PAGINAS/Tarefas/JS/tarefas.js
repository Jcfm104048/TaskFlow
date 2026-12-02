
/* =========================================
   TASKFLOW — GESTÃO DE TAREFAS
   Datas, edição, filtros e celebrações
========================================= */

(() => {
    "use strict";

    /* 1. ELEMENTOS HTML */

    const taskForm = document.querySelector("#task-form");
    const taskInput = document.querySelector("#task-input");
    const taskDateInput = document.querySelector("#task-date");
    const taskError = document.querySelector("#task-error");
    const taskList = document.querySelector("#task-list");

    const motivationMessage = document.querySelector("#motivation-message");

    const filterButtons = document.querySelectorAll(".filter-btn");

    /* 2. CONFIGURAÇÃO */

    const STORAGE_KEY = "taskflow-tasks";

    let tasks = [];
    let currentFilter = "all";
    let editingTaskId = null;

    /* 3. CARREGAR TAREFAS */

    try {
        const savedTasks = localStorage.getItem(STORAGE_KEY);

        tasks = savedTasks ? JSON.parse(savedTasks) : [];

        if (!Array.isArray(tasks)) {
            tasks = [];
        }

    } catch (error) {
        console.error("Erro ao carregar tarefas:", error);
        tasks = [];
    }

    /* 4. GUARDAR TAREFAS */

    function saveTasks() {
        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(tasks)
        );
    }

    /* 5. FORMATAR DATA */

    function formatTaskDate(dateString) {
        if (!dateString) return "";

        const [year, month, day] = dateString.split("-");

        const date = new Date(
            Number(year),
            Number(month) - 1,
            Number(day)
        );

        return date.toLocaleDateString("pt-PT", {
            day: "2-digit",
            month: "long",
            year: "numeric"
        });
    }

    /* 6. CELEBRAÇÃO — CONFETES */

    function celebrateTaskCompletion(allCompleted = false) {

        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        document.querySelector(".task-celebration-confetti")?.remove();
        document.querySelector(".task-celebration-message")?.remove();

        const colors = [
            "#087F91",
            "#12B8C5",
            "#FFC928",
            "#32B768",
            "#EF4444",
            "#8B5CF6",
            "#F97316"
        ];

        const confettiContainer = document.createElement("div");

        confettiContainer.className = "task-celebration-confetti";
        confettiContainer.setAttribute("aria-hidden", "true");

        if (!reducedMotion) {

            for (let index = 0; index < 65; index++) {

                const piece = document.createElement("span");

                piece.className = "task-confetti-piece";

                piece.style.left = `${Math.random() * 100}%`;

                piece.style.backgroundColor =
                    colors[Math.floor(Math.random() * colors.length)];

                piece.style.setProperty(
                    "--fall-duration",
                    `${2.5 + Math.random() * 2}s`
                );

                piece.style.setProperty(
                    "--horizontal-drift",
                    `${Math.round(Math.random() * 180 - 90)}px`
                );

                piece.style.setProperty(
                    "--rotation",
                    `${Math.round(Math.random() * 1080)}deg`
                );

                piece.style.animationDelay =
                    `${Math.random() * 0.7}s`;

                confettiContainer.appendChild(piece);
            }

            document.body.appendChild(confettiContainer);

            window.setTimeout(() => {
                confettiContainer.remove();
            }, 5500);
        }

        const message = document.createElement("div");

        message.className = "task-celebration-message";

        if (allCompleted) {
            message.classList.add("all-tasks-completed");
        }

        message.setAttribute("role", "status");
        message.setAttribute("aria-live", "polite");

        const icon = document.createElement("span");
        icon.className = "celebration-icon";
        icon.textContent = allCompleted ? "🏆" : "🎉";

        const textContainer = document.createElement("span");
        textContainer.className = "celebration-text";

        const title = document.createElement("strong");
        title.className = "celebration-title";

        const description = document.createElement("span");
        description.className = "celebration-description";

        if (allCompleted) {
            title.textContent = "Missão cumprida!";

            description.textContent =
                "Todas as tuas tarefas estão concluídas. Excelente trabalho!";

        } else {
            title.textContent = "Excelente trabalho!";

            description.textContent =
                "Mais uma tarefa concluída com sucesso!";
        }

        textContainer.append(title, description);
        message.append(icon, textContainer);

        document.body.appendChild(message);

        window.setTimeout(() => {
            message.remove();
        }, 3400);
    }

    /* 7. ADICIONAR TAREFA */

    taskForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const taskText = taskInput.value.trim();
        const taskDate = taskDateInput.value;

        if (taskText === "") {
            taskError.textContent =
                "Por favor, escreve uma tarefa!";

            taskInput.focus();
            return;
        }

        const newTask = {
            id: Date.now(),
            title: taskText,
            completed: false,
            date: taskDate || null
        };

        tasks.push(newTask);

        saveTasks();
        renderTasks();

        taskInput.value = "";
        taskDateInput.value = "";
        taskError.textContent = "";

        taskInput.focus();
    });

    /* 8. CONCLUIR OU REABRIR TAREFA */

    taskList.addEventListener("change", function(event) {

        if (!event.target.matches('[data-action="toggle"]')) {
            return;
        }

        const taskId = Number(event.target.dataset.id);

        const task = tasks.find(function(item) {
            return item.id === taskId;
        });

        if (!task) return;

        task.completed = event.target.checked;

        saveTasks();

        renderTasks(task.completed ? taskId : null);

        if (task.completed) {

            const allCompleted =
                tasks.length > 0 &&
                tasks.every(item => item.completed);

            celebrateTaskCompletion(allCompleted);
        }
    });

    /* 9. ELIMINAR TAREFA */

    taskList.addEventListener("click", function(event) {

        const deleteButton = event.target.closest(
            '[data-action="delete"]'
        );

        if (!deleteButton) return;

        const taskId = Number(deleteButton.dataset.id);

        tasks = tasks.filter(function(item) {
            return item.id !== taskId;
        });

        saveTasks();
        renderTasks();
    });

    /* 10. ABRIR JANELA DE EDIÇÃO */

    function openEditDialog(taskId) {

        const task = tasks.find(item => item.id === taskId);

        if (!task) return;

        editingTaskId = taskId;

        // Criar fundo da janela.
        const overlay = document.createElement("div");

        overlay.className = "task-edit-overlay";
        overlay.id = "task-edit-overlay";

        const dialog = document.createElement("section");

        dialog.className = "task-edit-dialog";
        dialog.setAttribute("role", "dialog");
        dialog.setAttribute("aria-modal", "true");
        dialog.setAttribute("aria-labelledby", "task-edit-title");

        // Cabeçalho.
        const header = document.createElement("div");
        header.className = "task-edit-header";

        const heading = document.createElement("div");
        heading.className = "task-edit-heading";

        const title = document.createElement("h2");
        title.id = "task-edit-title";
        title.textContent = "Editar tarefa";

        const description = document.createElement("p");
        description.textContent =
            "Atualiza os detalhes da tua atividade.";

        heading.append(title, description);

        const closeButton = document.createElement("button");
        closeButton.type = "button";
        closeButton.className = "task-edit-close";
        closeButton.textContent = "×";
        closeButton.setAttribute("aria-label", "Fechar janela");

        header.append(heading, closeButton);

        // Formulário.
        const form = document.createElement("form");
        form.id = "task-edit-form";

        // Campo do título.
        const titleField = document.createElement("div");
        titleField.className = "task-edit-field";

        const titleLabel = document.createElement("label");
        titleLabel.htmlFor = "edit-task-title";
        titleLabel.textContent = "Nome da tarefa";

        const titleInput = document.createElement("input");
        titleInput.type = "text";
        titleInput.id = "edit-task-title";
        titleInput.name = "title";
        titleInput.maxLength = 120;
        titleInput.required = true;
        titleInput.value = task.title;

        titleField.append(titleLabel, titleInput);

        // Campo da data.
        const dateField = document.createElement("div");
        dateField.className = "task-edit-field";

        const dateLabel = document.createElement("label");
        dateLabel.htmlFor = "edit-task-date";
        dateLabel.textContent = "Data da tarefa";

        const dateInput = document.createElement("input");
        dateInput.type = "date";
        dateInput.id = "edit-task-date";
        dateInput.name = "date";
        dateInput.value = task.date || "";

        dateField.append(dateLabel, dateInput);

        // Mensagem de erro.
        const errorMessage = document.createElement("p");
        errorMessage.className = "task-edit-error";
        errorMessage.setAttribute("role", "alert");
        errorMessage.setAttribute("aria-live", "polite");

        // Botões.
        const actions = document.createElement("div");
        actions.className = "task-edit-actions";

        const cancelButton = document.createElement("button");
        cancelButton.type = "button";
        cancelButton.className = "task-edit-cancel";
        cancelButton.textContent = "Cancelar";

        const saveButton = document.createElement("button");
        saveButton.type = "submit";
        saveButton.className = "task-edit-save";
        saveButton.textContent = "Guardar alterações";

        actions.append(cancelButton, saveButton);

        form.append(titleField, dateField, errorMessage, actions);

        dialog.append(header, form);
        overlay.appendChild(dialog);

        document.body.appendChild(overlay);

        // Focar no título.
        titleInput.focus();
        titleInput.select();

        // Fechar a janela e libertar os eventos associados.
        function handleEscape(event) {
            if (event.key === "Escape") {
                closeDialog();
            }
        }

        function closeDialog() {
            document.removeEventListener("keydown", handleEscape);
            overlay.remove();
            editingTaskId = null;
        }

        closeButton.addEventListener("click", closeDialog);
        cancelButton.addEventListener("click", closeDialog);

        // Fechar ao clicar fora da janela.
        overlay.addEventListener("click", function(event) {
            if (event.target === overlay) {
                closeDialog();
            }
        });

        // Fechar com Escape.
        document.addEventListener("keydown", handleEscape);

        // Guardar alterações.
        form.addEventListener("submit", function(event) {

            event.preventDefault();

            const newTitle = titleInput.value.trim();
            const newDate = dateInput.value;

            if (!newTitle) {
                errorMessage.textContent =
                    "O nome da tarefa não pode ficar vazio.";

                titleInput.focus();
                return;
            }

            const currentTask = tasks.find(
                item => item.id === editingTaskId
            );

            if (!currentTask) {
                closeAndCleanup();
                return;
            }

            // Atualizar sem alterar o ID ou o estado.
            currentTask.title = newTitle;
            currentTask.date = newDate || null;

            saveTasks();
            renderTasks();

            closeAndCleanup();
        });
    }

    /* 11. CLIQUES NOS BOTÕES DE EDIÇÃO */

    taskList.addEventListener("click", function(event) {

        const editButton = event.target.closest(
            '[data-action="edit"]'
        );

        if (!editButton) return;

        const taskId = Number(editButton.dataset.id);

        openEditDialog(taskId);
    });

    /* 12. ATUALIZAR ESTATÍSTICAS */

    function updateStatistics() {

        const total = tasks.length;

        const completed = tasks.filter(function(task) {
            return task.completed;
        }).length;

        const pending = total - completed;

        if (total === 0) {

            motivationMessage.textContent =
                "Cada pequena conquista conta! Vamos começar?";

        } else if (pending === 0) {

            motivationMessage.textContent =
                "Parabéns! Todas as tarefas concluídas! 🎉";

        } else {

            motivationMessage.textContent =
                "Estás a fazer um excelente trabalho! Continua! 💪";
        }
    }

    /* 13. ESTADO VAZIO */

    function showEmptyState(title, message) {

        const emptyItem = document.createElement("li");

        emptyItem.className = "empty-state";

        const icon = document.createElement("span");
        icon.textContent = "🌟";

        const heading = document.createElement("p");
        heading.textContent = title;

        const description = document.createElement("p");
        description.textContent = message;

        emptyItem.append(icon, heading, description);

        taskList.appendChild(emptyItem);
    }

    /* 14. MOSTRAR TAREFAS */

    function renderTasks(animatedTaskId = null) {

        taskList.innerHTML = "";

        const filteredTasks = tasks.filter(function(task) {

            if (currentFilter === "pending") {
                return !task.completed;
            }

            if (currentFilter === "completed") {
                return task.completed;
            }

            return true;
        });

        if (filteredTasks.length === 0) {

            if (tasks.length === 0) {

                showEmptyState(
                    "Ainda não tens tarefas!",
                    "Adiciona a tua primeira tarefa e começa a organizar o teu dia."
                );

            } else {

                showEmptyState(
                    "Nenhuma tarefa encontrada!",
                    "Não existem tarefas nesta categoria."
                );
            }

            updateStatistics();
            return;
        }

        filteredTasks.forEach(function(task) {

            const listItem = document.createElement("li");

            listItem.className = "task-item";

            if (task.completed) {
                listItem.classList.add("completed");
            }

            if (
                animatedTaskId !== null &&
                task.id === animatedTaskId
            ) {
                listItem.classList.add("just-completed");
            }

            // Conteúdo da tarefa.
            const label = document.createElement("label");

            label.className = "task-content";

            const checkbox = document.createElement("input");

            checkbox.type = "checkbox";
            checkbox.className = "task-checkbox";
            checkbox.checked = task.completed;

            checkbox.dataset.action = "toggle";
            checkbox.dataset.id = task.id;

            const title = document.createElement("span");

            title.className = "task-title";
            title.textContent = task.title;

            label.append(checkbox, title);

            // Data.
            if (task.date) {

                const dateLabel = document.createElement("span");

                dateLabel.className = "task-date-label";
                dateLabel.textContent =
                    "📅 " + formatTaskDate(task.date);

                label.appendChild(dateLabel);
            }

            // Botão Editar.
            const editButton = document.createElement("button");

            editButton.type = "button";
            editButton.className = "btn-edit";
            editButton.textContent = "Editar";

            editButton.dataset.action = "edit";
            editButton.dataset.id = task.id;

            editButton.setAttribute(
                "aria-label",
                "Editar tarefa: " + task.title
            );

            // Botão Eliminar.
            const deleteButton = document.createElement("button");

            deleteButton.type = "button";
            deleteButton.className = "btn-delete";
            deleteButton.textContent = "Eliminar";

            deleteButton.dataset.action = "delete";
            deleteButton.dataset.id = task.id;

            deleteButton.setAttribute(
                "aria-label",
                "Eliminar tarefa: " + task.title
            );

            // Agrupar ações.
            const actions = document.createElement("div");
            actions.className = "task-actions";

            actions.append(editButton, deleteButton);

            listItem.append(label, actions);

            taskList.appendChild(listItem);
        });

        updateStatistics();
    }

    /* 15. FILTRAR TAREFAS */

    filterButtons.forEach(function(button) {

        button.addEventListener("click", function() {

            currentFilter = button.dataset.filter;

            filterButtons.forEach(function(filterButton) {

                const isActive = filterButton === button;

                filterButton.classList.toggle(
                    "active",
                    isActive
                );

                filterButton.setAttribute(
                    "aria-pressed",
                    String(isActive)
                );
            });

            renderTasks();
        });
    });

    /* 16. INICIALIZAR */

    renderTasks();

})();
