
/* =========================================
   TASKFLOW — ESTATÍSTICAS
   Dados reais guardados no localStorage
========================================= */

(() => {
    "use strict";

    const STORAGE_KEY = "taskflow-tasks";

    const elements = {
        total: document.querySelector("#stats-total"),
        completed: document.querySelector("#stats-completed"),
        pending: document.querySelector("#stats-pending"),
        overdue: document.querySelector("#stats-overdue"),

        percentage: document.querySelector("#stats-percentage"),
        ring: document.querySelector("#stats-progress-ring"),

        legendCompleted: document.querySelector("#legend-completed"),
        legendPending: document.querySelector("#legend-pending"),
        legendOverdue: document.querySelector("#legend-overdue"),
        legendCompletedPercent: document.querySelector("#legend-completed-percent"),
        legendPendingPercent: document.querySelector("#legend-pending-percent"),
        legendOverduePercent: document.querySelector("#legend-overdue-percent"),

        weeklyChart: document.querySelector("#weekly-chart"),
        monthlyChart: document.querySelector("#monthly-chart"),
        monthlyPeriod: document.querySelector("#monthly-period"),

        statusCompleted: document.querySelector("#status-completed"),
        statusPending: document.querySelector("#status-pending"),
        statusOverdue: document.querySelector("#status-overdue"),
        statusCompletedPercent: document.querySelector("#status-completed-percent"),
        statusPendingPercent: document.querySelector("#status-pending-percent"),
        statusOverduePercent: document.querySelector("#status-overdue-percent"),

        barCompleted: document.querySelector("#bar-completed"),
        barPending: document.querySelector("#bar-pending"),
        barOverdue: document.querySelector("#bar-overdue"),

        empty: document.querySelector("#stats-empty"),
        statusContent: document.querySelector("#stats-status-content"),
        updated: document.querySelector("#stats-updated")
    };

    function loadTasks() {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);
            const tasks = saved ? JSON.parse(saved) : [];

            return Array.isArray(tasks) ? tasks : [];

        } catch (error) {
            console.error("TaskFlow: erro ao ler tarefas.", error);
            return [];
        }
    }

    function getLocalDate(date = new Date()) {
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, "0");
        const day = String(date.getDate()).padStart(2, "0");

        return `${year}-${month}-${day}`;
    }

    function getTaskDate(task) {
        if (!task.date || typeof task.date !== "string") {
            return null;
        }

        const parts = task.date.split("-");

        if (parts.length !== 3) {
            return null;
        }

        const date = new Date(
            Number(parts[0]),
            Number(parts[1]) - 1,
            Number(parts[2])
        );

        return Number.isNaN(date.getTime()) ? null : date;
    }

    function isOverdue(task, today) {
        const date = getTaskDate(task);

        return Boolean(
            date &&
            !task.completed &&
            getLocalDate(date) < today
        );
    }

    function updateOverview(tasks) {
        const today = getLocalDate();

        const total = tasks.length;

        const completed = tasks.filter(task =>
            task.completed === true
        ).length;

        const overdue = tasks.filter(task =>
            isOverdue(task, today)
        ).length;

        // Categorias exclusivas: uma tarefa atrasada não é contada novamente como pendente.
        const pending = tasks.filter(task =>
            task.completed !== true && !isOverdue(task, today)
        ).length;

        const percentage = total > 0
            ? Math.round((completed / total) * 100)
            : 0;

        elements.total.textContent = total;
        elements.completed.textContent = completed;
        elements.pending.textContent = pending;
        elements.overdue.textContent = overdue;

        elements.percentage.textContent = `${percentage}%`;

        elements.ring.style.setProperty(
            "--progress",
            `${percentage}%`
        );

        elements.ring.setAttribute(
            "aria-label",
            `${percentage}% das tarefas concluídas`
        );

        elements.legendCompleted.textContent = completed;
        elements.legendPending.textContent = pending;
        elements.legendOverdue.textContent = overdue;

        elements.statusCompleted.textContent = completed;
        elements.statusPending.textContent = pending;
        elements.statusOverdue.textContent = overdue;

        const completedWidth = total ? completed / total * 100 : 0;
        const pendingWidth = total ? pending / total * 100 : 0;
        const overdueWidth = total ? overdue / total * 100 : 0;

        const completedPercent = Math.round(completedWidth);
        const pendingPercent = Math.round(pendingWidth);
        const overduePercent = Math.round(overdueWidth);

        elements.legendCompletedPercent.textContent = `${completedPercent}%`;
        elements.legendPendingPercent.textContent = `${pendingPercent}%`;
        elements.legendOverduePercent.textContent = `${overduePercent}%`;

        elements.statusCompletedPercent.textContent = `${completedPercent}%`;
        elements.statusPendingPercent.textContent = `${pendingPercent}%`;
        elements.statusOverduePercent.textContent = `${overduePercent}%`;

        elements.barCompleted.style.width = `${completedWidth}%`;
        elements.barPending.style.width = `${pendingWidth}%`;
        elements.barOverdue.style.width = `${overdueWidth}%`;

        elements.empty.hidden = total !== 0;
        elements.statusContent.hidden = total === 0;
    }

    function renderWeeklyChart(tasks) {
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const days = [];

        for (let index = 0; index < 7; index++) {
            const date = new Date(today);
            date.setDate(today.getDate() + index);

            const dateString = getLocalDate(date);

            const count = tasks.filter(task => {
                return task.date === dateString;
            }).length;

            days.push({
                date,
                count,
                label: date.toLocaleDateString("pt-PT", {
                    weekday: "short"
                }).replace(".", "")
            });
        }

        const max = Math.max(1, ...days.map(day => day.count));

        elements.weeklyChart.innerHTML = "";

        days.forEach(day => {
            const column = document.createElement("div");
            column.className = "weekly-day";

            const barArea = document.createElement("div");
            barArea.className = "weekly-bar-area";

            const bar = document.createElement("div");
            bar.className = "weekly-bar";

            const height = day.count === 0
                ? 3
                : Math.max(8, day.count / max * 100);

            bar.style.height = `${height}%`;
            bar.title = `${day.count} tarefa(s)`;

            const count = document.createElement("strong");
            count.textContent = day.count;

            const label = document.createElement("span");
            label.textContent = day.label;

            barArea.appendChild(bar);
            column.append(barArea, count, label);

            elements.weeklyChart.appendChild(column);
        });
    }

    function renderMonthlyChart(tasks) {
        const currentYear = new Date().getFullYear();

        const months = [];

        for (let month = 0; month < 12; month++) {
            const count = tasks.filter(task => {
                const date = getTaskDate(task);

                return date &&
                    date.getFullYear() === currentYear &&
                    date.getMonth() === month;
            }).length;

            months.push({
                label: new Date(currentYear, month, 1)
                    .toLocaleDateString("pt-PT", {
                        month: "short"
                    }).replace(".", ""),
                count
            });
        }

        const max = Math.max(1, ...months.map(month => month.count));

        elements.monthlyPeriod.textContent = String(currentYear);
        elements.monthlyChart.innerHTML = "";

        months.forEach(month => {
            const column = document.createElement("div");
            column.className = "month-column";

            const barArea = document.createElement("div");
            barArea.className = "month-bar-area";

            const bar = document.createElement("div");
            bar.className = "month-bar";

            const height = month.count === 0
                ? 3
                : Math.max(8, month.count / max * 100);

            bar.style.height = `${height}%`;
            bar.title = `${month.count} tarefa(s)`;

            const count = document.createElement("strong");
            count.textContent = month.count;

            const label = document.createElement("span");
            label.textContent = month.label;

            barArea.appendChild(bar);
            column.append(barArea, count, label);

            elements.monthlyChart.appendChild(column);
        });
    }

    function updateStatistics() {
        const tasks = loadTasks();

        updateOverview(tasks);
        renderWeeklyChart(tasks);
        renderMonthlyChart(tasks);

        elements.updated.textContent =
            `Atualizado às ${new Date().toLocaleTimeString("pt-PT", {
                hour: "2-digit",
                minute: "2-digit"
            })}`;
    }

    window.addEventListener("storage", event => {
        if (event.key === STORAGE_KEY) {
            updateStatistics();
        }
    });

    window.addEventListener("focus", updateStatistics);

    document.addEventListener("visibilitychange", () => {
        if (!document.hidden) {
            updateStatistics();
        }
    });

    updateStatistics();

})();
