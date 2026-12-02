
/* =========================================
   TASKFLOW — COMPONENTE GLOBAL DO ASSISTENTE
   Disponível em todas as páginas
========================================= */

(() => {
    "use strict";

    // O Dashboard já contém o assistente.
    // Nas restantes páginas, criamos o mesmo componente.
    if (document.getElementById("assistant-floating-button")) {
        return;
    }

    const assistantHTML = `
        <button
            type="button"
            class="assistant-floating-button"
            id="assistant-floating-button"
            aria-label="Abrir assistente TaskFlow"
            aria-expanded="false"
            aria-controls="assistant-floating-panel">

            <img
                src=""
                alt="Assistente TaskFlow"
                id="assistant-floating-avatar">
        </button>

        <section
            class="assistant-floating-panel"
            id="assistant-floating-panel"
            aria-label="Assistente TaskFlow"
            aria-hidden="true"
            hidden>

            <div class="assistant-panel-header">

                <div>
                    <h2 id="assistant-panel-name">
                        Assistente TaskFlow
                    </h2>
                </div>

                <button
                    type="button"
                    id="assistant-panel-close"
                    class="assistant-panel-close"
                    aria-label="Fechar assistente">
                    &times;
                </button>

            </div>

            <div class="assistant-panel-content">

                <div class="assistant-panel-introduction">

                    <img
                        src=""
                        alt="Personagem do assistente"
                        id="assistant-panel-avatar">

                    <div>
                        <strong id="assistant-panel-greeting">
                            Olá! Que bom ter-te por aqui!
                        </strong>

                        <p id="assistant-panel-date"></p>
                    </div>

                </div>

                <div class="assistant-panel-statistics">

                    <article>
                        <strong id="panel-pending-count">0</strong>
                        <span>Pendentes</span>
                    </article>

                    <article>
                        <strong id="panel-overdue-count">0</strong>
                        <span>Atrasadas</span>
                    </article>

                    <article>
                        <strong id="panel-completed-count">0</strong>
                        <span>Concluídas</span>
                    </article>

                </div>

                <div class="assistant-panel-priority">

                    <span class="section-eyebrow">
                        A TUA ORGANIZAÇÃO
                    </span>

                    <h3 id="assistant-priority-title">
                        A tua prioridade
                    </h3>

                    <p id="assistant-priority-message">
                        Vamos organizar o teu dia!
                    </p>

                </div>

                <a
                    href=""
                    class="assistant-panel-link"
                    id="assistant-panel-link">
                    Ir para as minhas tarefas →
                </a>

            </div>
        </section>
    `;

    document.body.insertAdjacentHTML("beforeend", assistantHTML);

    // Descobrir automaticamente a localização da aplicação.
    const currentScript = document.currentScript;

    if (!currentScript || !currentScript.src) {
        console.error(
            "TaskFlow: não foi possível identificar a localização do componente."
        );
        return;
    }

    const applicationRoot = new URL("../", currentScript.src);

    // Carregar o CSS global do assistente.
    const assistantStyles = document.createElement("link");

    assistantStyles.rel = "stylesheet";
    assistantStyles.href = new URL(
        "CSS/assistant.css",
        applicationRoot
    ).href;

    document.head.appendChild(assistantStyles);

    // Ligar o botão do painel às tarefas, respeitando a página atual.
    const tasksLink = document.getElementById("assistant-panel-link");

    if (tasksLink) {
        tasksLink.href = new URL(
            "PAGINAS/Tarefas/tarefas.html",
            applicationRoot
        ).href;
    }

    console.info("TaskFlow: componente global do assistente carregado.");

})();
