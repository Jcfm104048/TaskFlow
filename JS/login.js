/* TASKFLOW — ENTRADA FICTÍCIA DE DEMONSTRAÇÃO */
(() => {
    "use strict";

    const form = document.getElementById("demo-login-form");
    if (!form) return;

    const error = document.getElementById("login-error");

    form.addEventListener("submit", event => {
        event.preventDefault();

        const name = document.getElementById("user-name").value.trim();
        const email = document.getElementById("user-email").value.trim();
        const password = document.getElementById("user-password").value;

        if (!name || !email || !password) {
            error.textContent = "Preenche os três campos para continuares.";
            return;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            error.textContent = "Introduz um endereço de e-mail com formato válido.";
            return;
        }

        // Acesso apenas de demonstração: não guarda nome, e-mail ou palavra-passe.
        sessionStorage.setItem("taskflow-demo-access", "active");
        window.location.replace("index.html");
    });
})();
