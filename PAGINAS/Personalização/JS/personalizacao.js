
/* =========================================
   TASKFLOW — PERSONALIZAÇÃO
   Fundos e assistente
========================================= */

(() => {
    "use strict";

    /* 1. ELEMENTOS DA PÁGINA */

    const previewModal = document.getElementById("preview-modal");
    const previewBackground = document.getElementById("preview-background");
    const previewName = document.getElementById("modal-background-name");

    const closePreview = document.getElementById("close-preview");
    const cancelPreview = document.getElementById("cancel-preview");
    const applyBackground = document.getElementById("apply-background");

    const backgroundOptions = document.querySelectorAll(".background-option");
    const assistantOptions = document.querySelectorAll(".assistant-option");

    /* 2. CHAVES DE ARMAZENAMENTO */

    const BACKGROUND_KEY = "taskflow-background";
    const ASSISTANT_KEY = "taskflow-assistant";

    /* 3. NOMES DOS FUNDOS */

    const backgroundNames = {
        natureza: "Natureza",
        casa: "Casa",
        escritorio: "Escritório",
        comercio: "Comércio",
        cidade: "Cidade"
    };

    /* 4. ASSISTENTES DISPONÍVEIS */

    const assistantNames = {
        homem: "Assistente masculino",
        mulher: "Assistente feminino",
        robo: "Robô",
        cao: "Cão",
        panda: "Panda",
        gato: "Gato"
    };

    /* 5. ESTADO ATUAL */

    let selectedBackground = null;

    let currentBackground =
        localStorage.getItem(BACKGROUND_KEY) || "natureza";

    let currentAssistant =
        localStorage.getItem(ASSISTANT_KEY) || "robo";

    /* 6. CAMINHO DAS IMAGENS */

    function getBackgroundImage(background) {
        return `../../IMAGENS/Fundo/fundo-${background}.png`;
    }

    /* 7. ATUALIZAR SELEÇÃO DOS FUNDOS */

    function updateBackgroundSelection(background) {
        backgroundOptions.forEach(option => {
            const isSelected =
                option.dataset.background === background;

            option.classList.toggle("selected", isSelected);
            option.setAttribute("aria-pressed", String(isSelected));
        });
    }

    /* 8. ATUALIZAR SELEÇÃO DOS ASSISTENTES */

    function updateAssistantSelection(assistant) {
        assistantOptions.forEach(option => {
            const isSelected =
                option.dataset.assistant === assistant;

            option.classList.toggle("selected", isSelected);
            option.setAttribute("aria-pressed", String(isSelected));
        });
    }

    /* 9. APLICAR FUNDO NA APLICAÇÃO */

    function applySelectedBackground(background) {
        if (typeof window.applyTaskFlowBackground !== "function") {
            console.error(
                "TaskFlow: a função applyTaskFlowBackground não está disponível."
            );
            return false;
        }

        window.applyTaskFlowBackground(background);
        return true;
    }

    /* 10. ABRIR PRÉ-VISUALIZAÇÃO */

    function openPreview(background) {
        if (!backgroundNames[background]) {
            console.error("TaskFlow: fundo desconhecido:", background);
            return;
        }

        selectedBackground = background;

        previewBackground.src = getBackgroundImage(background);

        previewBackground.alt =
            `Pré-visualização do fundo ${backgroundNames[background]}`;

        previewName.textContent = backgroundNames[background];

        previewModal.classList.add("open");
        previewModal.setAttribute("aria-hidden", "false");

        document.body.style.overflow = "hidden";
    }

    /* 11. FECHAR PRÉ-VISUALIZAÇÃO */

    function closePreviewWindow() {
        previewModal.classList.remove("open");
        previewModal.setAttribute("aria-hidden", "true");

        document.body.style.overflow = "";

        selectedBackground = null;
    }

    /* 12. ESCOLHER UM FUNDO */

    backgroundOptions.forEach(option => {
        option.addEventListener("click", () => {
            openPreview(option.dataset.background);
        });
    });

    /* 13. GUARDAR FUNDO */

    function saveBackground() {
        if (!selectedBackground) {
            console.warn("TaskFlow: não foi selecionado nenhum fundo.");
            return;
        }

        const backgroundToApply = selectedBackground;

        const applied =
            applySelectedBackground(backgroundToApply);

        if (!applied) {
            return;
        }

        currentBackground = backgroundToApply;

        localStorage.setItem(
            BACKGROUND_KEY,
            currentBackground
        );

        updateBackgroundSelection(currentBackground);

        closePreviewWindow();

        console.info(
            "TaskFlow: fundo guardado:",
            currentBackground
        );
    }

    if (applyBackground) {
        applyBackground.addEventListener("click", saveBackground);
    }

    /* 14. CANCELAR E FECHAR */

    if (cancelPreview) {
        cancelPreview.addEventListener(
            "click",
            closePreviewWindow
        );
    }

    if (closePreview) {
        closePreview.addEventListener(
            "click",
            closePreviewWindow
        );
    }

    if (previewModal) {
        previewModal.addEventListener("click", event => {
            if (event.target === previewModal) {
                closePreviewWindow();
            }
        });
    }

    document.addEventListener("keydown", event => {
        if (
            event.key === "Escape" &&
            previewModal &&
            previewModal.classList.contains("open")
        ) {
            closePreviewWindow();
        }
    });

    /* 15. ESCOLHER E GUARDAR ASSISTENTE */

    assistantOptions.forEach(option => {
        option.addEventListener("click", () => {
            const assistant = option.dataset.assistant;

            if (!assistantNames[assistant]) {
                console.error(
                    "TaskFlow: assistente desconhecido:",
                    assistant
                );
                return;
            }

            currentAssistant = assistant;

            localStorage.setItem(
                ASSISTANT_KEY,
                currentAssistant
            );

            updateAssistantSelection(currentAssistant);

            console.info(
                "TaskFlow: assistente escolhido:",
                assistantNames[currentAssistant]
            );
        });
    });

    /* 16. RESTAURAR PREFERÊNCIAS GUARDADAS */

    applySelectedBackground(currentBackground);

    updateBackgroundSelection(currentBackground);
    updateAssistantSelection(currentAssistant);

})();
