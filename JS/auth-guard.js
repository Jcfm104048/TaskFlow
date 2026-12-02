/* TASKFLOW — CONTROLO DE ENTRADA DE DEMONSTRAÇÃO */
(() => {
    "use strict";

    const SESSION_KEY = "taskflow-demo-access";
    const scriptUrl = document.currentScript ? document.currentScript.src : "";
    const loginUrl = new URL("../login.html", scriptUrl).href;
    const dashboardUrl = new URL("../index.html", scriptUrl).href;
    const isLoginPage = window.location.pathname.toLowerCase().endsWith("/login.html");

    if (isLoginPage) {
        if (sessionStorage.getItem(SESSION_KEY) === "active") {
            window.location.replace(dashboardUrl);
        }
        return;
    }

    if (sessionStorage.getItem(SESSION_KEY) !== "active") {
        window.location.replace(loginUrl);
        return;
    }

    document.addEventListener("DOMContentLoaded", () => {
        const actions = document.querySelector(".topbar-actions");
        if (!actions || actions.querySelector(".taskflow-logout")) return;

        const logout = document.createElement("button");
        logout.type = "button";
        logout.className = "taskflow-logout";
        logout.textContent = "Sair";
        logout.setAttribute("aria-label", "Terminar sessão de demonstração");
        logout.addEventListener("click", () => {
            sessionStorage.removeItem(SESSION_KEY);
            window.location.replace(loginUrl);
        });
        actions.appendChild(logout);
    });
})();
