
/* =========================================
   TASKFLOW — CALENDÁRIO INTELIGENTE
   Tarefas agendadas e tarefas atrasadas
========================================= */

(() => {
    "use strict";

    /* 1. ELEMENTOS HTML */

    const monthTitle = document.getElementById("calendar-month-title");
    const calendarDays = document.getElementById("calendar-days");

    const previousButton = document.getElementById("previous-month");
    const nextButton = document.getElementById("next-month");
    const todayButton = document.getElementById("today-button");

    const selectedDayTitle = document.getElementById("selected-day-title");
    const selectedDayDescription = document.getElementById("selected-day-description");
    const selectedDayTasks = document.getElementById("selected-day-tasks");

    const monthTaskCount = document.getElementById("month-task-count");
    const monthCompletedCount = document.getElementById("month-completed-count");
    const monthPendingCount = document.getElementById("month-pending-count");

    /* 2. CONFIGURAÇÃO */

    const STORAGE_KEY = "taskflow-tasks";

    let today = new Date();

    let displayedMonth = new Date(
        today.getFullYear(),
        today.getMonth(),
        1
    );

    let selectedDate = new Date(
        today.getFullYear(),
        today.getMonth(),
        today.getDate()
    );

    const monthNames = [
        "janeiro", "fevereiro", "março", "abril",
        "maio", "junho", "julho", "agosto",
        "setembro", "outubro", "novembro", "dezembro"
    ];

    const weekdayNames = [
        "domingo", "segunda-feira", "terça-feira",
        "quarta-feira", "quinta-feira", "sexta-feira",
        "sábado"
    ];

    /* 3. FUNÇÕES DE DATA */

    function formatDateKey(date) {
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, "0");
        const day = String(date.getDate()).padStart(2, "0");

        return `${year}-${month}-${day}`;
    }

    function isSameDate(first, second) {
        return formatDateKey(first) === formatDateKey(second);
    }

    function formatLongDate(date) {
        const weekday = weekdayNames[date.getDay()];
        const day = date.getDate();
        const month = monthNames[date.getMonth()];

        return `${weekday.charAt(0).toUpperCase()}${weekday.slice(1)}, ${day} de ${month}`;
    }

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

    /*
       Uma tarefa fica atrasada relativamente
       ao dia que estamos a consultar quando:

       - Tem uma data definida.
       - Ainda não foi concluída.
       - A data prevista já passou.
    */

    function isTaskOverdueOn(task, date) {
        return Boolean(
            task.date &&
            !task.completed &&
            task.date < formatDateKey(date)
        );
    }

    /* 4. LER TAREFAS DO LOCALSTORAGE */

    function getTasks() {
        try {
            const savedTasks = localStorage.getItem(STORAGE_KEY);
            const tasks = savedTasks ? JSON.parse(savedTasks) : [];

            return Array.isArray(tasks) ? tasks : [];

        } catch (error) {
            console.error("TaskFlow: erro ao ler tarefas.", error);
            return [];
        }
    }

    /* 5. TAREFAS VISÍVEIS NUM DIA */

    function getTasksForDate(date) {
        const selectedDateKey = formatDateKey(date);

        return getTasks().filter(task => {

            if (!task.date) {
                return false;
            }

            // Tarefa aparece na sua data original.
            if (task.date === selectedDateKey) {
                return true;
            }

            /*
               Se estiver pendente e a data já tiver passado,
               continua visível nos dias seguintes.
            */

            if (
                !task.completed &&
                task.date < selectedDateKey
            ) {
                return true;
            }

            return false;
        });
    }

    /* 6. RESUMO MENSAL */

    function updateMonthSummary() {
        const year = displayedMonth.getFullYear();
        const month = displayedMonth.getMonth();

        /*
           A contagem mensal utiliza sempre a data original
           da tarefa. Não conta novamente tarefas atrasadas
           nos dias seguintes.
        */

        const tasks = getTasks().filter(task => {
            if (!task.date) return false;

            const [taskYear, taskMonth] = task.date.split("-").map(Number);

            return (
                taskYear === year &&
                taskMonth === month + 1
            );
        });

        const completed = tasks.filter(task => task.completed).length;
        const pending = tasks.length - completed;

        monthTaskCount.textContent = tasks.length;
        monthCompletedCount.textContent = completed;
        monthPendingCount.textContent = pending;
    }

    /* 7. INDICADORES DOS DIAS */

    function createCalendarDay(date, currentMonth) {
        const button = document.createElement("button");

        button.type = "button";
        button.className = "calendar-day";

        const isCurrentMonth = date.getMonth() === currentMonth;
        const isToday = isSameDate(date, today);
        const isSelected = isSameDate(date, selectedDate);

        if (!isCurrentMonth) {
            button.classList.add("outside-month");
        }

        if (isToday) {
            button.classList.add("is-today");
        }

        if (isSelected) {
            button.classList.add("is-selected");
        }

        const number = document.createElement("span");
        number.className = "calendar-day-number";
        number.textContent = date.getDate();

        button.appendChild(number);

        // Inclui também as tarefas pendentes de dias anteriores.
        const tasks = getTasksForDate(date);

        const overdueTasks = tasks.filter(task =>
            isTaskOverdueOn(task, date)
        );

        if (overdueTasks.length > 0) {
            button.classList.add("has-overdue");
        }

        if (tasks.length > 0) {
            const indicators = document.createElement("span");

            indicators.className = "calendar-day-indicators";

            tasks.slice(0, 4).forEach(task => {
                const dot = document.createElement("i");

                dot.className = "day-indicator";

                if (task.completed) {
                    dot.classList.add("completed");

                } else if (isTaskOverdueOn(task, date)) {
                    dot.classList.add("overdue");
                }

                indicators.appendChild(dot);
            });

            button.appendChild(indicators);

            if (tasks.length > 4) {
                const count = document.createElement("span");

                count.className = "day-task-count";
                count.textContent = `+${tasks.length - 4}`;

                button.appendChild(count);
            }
        }

        const overdueDescription = overdueTasks.length
            ? `, ${overdueTasks.length} tarefas atrasadas`
            : "";

        button.setAttribute(
            "aria-label",
            `${formatLongDate(date)}, ${tasks.length} tarefas${overdueDescription}`
        );

        button.setAttribute("aria-pressed", String(isSelected));

        button.addEventListener("click", () => {
            selectedDate = new Date(
                date.getFullYear(),
                date.getMonth(),
                date.getDate()
            );

            if (!isCurrentMonth) {
                displayedMonth = new Date(
                    date.getFullYear(),
                    date.getMonth(),
                    1
                );
            }

            renderCalendar();
        });

        return button;
    }

    /* 8. DESENHAR CALENDÁRIO */

    function renderCalendar() {
        const year = displayedMonth.getFullYear();
        const month = displayedMonth.getMonth();

        monthTitle.textContent =
            `${monthNames[month].charAt(0).toUpperCase()}${monthNames[month].slice(1)} ${year}`;

        calendarDays.innerHTML = "";

        const firstDay = new Date(year, month, 1);

        // A semana começa na segunda-feira.
        const firstWeekday = (firstDay.getDay() + 6) % 7;

        const daysInMonth = new Date(year, month + 1, 0).getDate();

        const totalCells = Math.ceil(
            (firstWeekday + daysInMonth) / 7
        ) * 7;

        const startDate = new Date(year, month, 1 - firstWeekday);

        for (let index = 0; index < totalCells; index++) {
            const date = new Date(
                startDate.getFullYear(),
                startDate.getMonth(),
                startDate.getDate() + index
            );

            calendarDays.appendChild(
                createCalendarDay(date, month)
            );
        }

        updateMonthSummary();
        renderSelectedDay();
    }

    /* 9. AGENDA DO DIA SELECIONADO */

    function renderSelectedDay() {
        selectedDayTitle.textContent = formatLongDate(selectedDate);

        const tasks = getTasksForDate(selectedDate);

        const overdueCount = tasks.filter(task =>
            isTaskOverdueOn(task, selectedDate)
        ).length;

        if (overdueCount > 0) {
            selectedDayDescription.textContent =
                `${overdueCount} tarefa(s) atrasada(s). Não te esqueças de as rever!`;
        } else {
            selectedDayDescription.textContent =
                "Atividades planeadas para este dia.";
        }

        selectedDayTasks.innerHTML = "";

        if (tasks.length === 0) {
            const emptyState = document.createElement("div");
            emptyState.className = "calendar-empty-state";

            const icon = document.createElement("span");
            icon.textContent = "✦";

            const message = document.createElement("p");
            message.textContent =
                "Ainda não existem tarefas agendadas para este dia.";

            emptyState.append(icon, message);
            selectedDayTasks.appendChild(emptyState);

            return;
        }

        tasks.forEach(task => {
            const item = document.createElement("article");
            item.className = "calendar-task-item";

            const status = document.createElement("span");
            status.className = "calendar-task-status";

            const title = document.createElement("strong");
            title.textContent = task.title;

            const dateLabel = document.createElement("small");
            dateLabel.className = "calendar-task-date";
            dateLabel.textContent = `Data original: ${formatTaskDate(task.date)}`;

            if (task.completed) {
                status.classList.add("completed");
                title.classList.add("task-finished");

                const completedLabel = document.createElement("span");
                completedLabel.className = "task-completed-label";
                completedLabel.textContent = "Concluída";

                item.append(status, title, completedLabel, dateLabel);

            } else if (isTaskOverdueOn(task, selectedDate)) {
                status.classList.add("overdue");
                item.classList.add("task-overdue");

                const overdueLabel = document.createElement("span");
                overdueLabel.className = "task-overdue-label";
                overdueLabel.textContent = "Atrasada";

                item.append(status, title, overdueLabel, dateLabel);

            } else {
                item.append(status, title, dateLabel);
            }

            selectedDayTasks.appendChild(item);
        });
    }

    /* 10. NAVEGAÇÃO ENTRE MESES */

    previousButton.addEventListener("click", () => {
        displayedMonth.setMonth(displayedMonth.getMonth() - 1);
        renderCalendar();
    });

    nextButton.addEventListener("click", () => {
        displayedMonth.setMonth(displayedMonth.getMonth() + 1);
        renderCalendar();
    });

    todayButton.addEventListener("click", () => {
        today = new Date();

        displayedMonth = new Date(
            today.getFullYear(),
            today.getMonth(),
            1
        );

        selectedDate = new Date(
            today.getFullYear(),
            today.getMonth(),
            today.getDate()
        );

        renderCalendar();
    });

    /* 11. ATUALIZAR QUANDO OUTRO SEPARADOR ALTERA AS TAREFAS */

    window.addEventListener("storage", event => {
        if (event.key === STORAGE_KEY) {
            today = new Date();
            renderCalendar();
        }
    });

    /* 12. ATUALIZAR QUANDO REGRESSAMOS AO SEPARADOR */

    window.addEventListener("focus", () => {
        today = new Date();
        renderCalendar();
    });

    /* 13. INICIALIZAR */

    renderCalendar();

})();
