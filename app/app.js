(() => {
    "use strict";

    const install = document.querySelector("#app-install-button");
    const installStatus = document.querySelector("#app-install-status");
    const connection = document.querySelector("#app-connection");
    const search = document.querySelector("#app-search");
    const update = document.querySelector("#app-update");
    const updateStatus = document.querySelector("#app-update-status");
    const updateButton = document.querySelector("#app-update-button");
    const standalone = matchMedia("(display-mode: standalone)");
    let installEvent;
    let installed = false;
    let installResult;
    let updateWorker;
    let applying = false;
    let shellUnavailable = false;
    let updateFailed = false;

    const messages = {
        installed: ["App installed.", "应用已安装。"],
        manual: ["Direct installation is unavailable here. Check the instructions below.", "当前无法直接安装。请查看下方的手动安装说明。"],
        ready: ["Install from this browser.", "可从当前浏览器安装。"],
        accepted: ["Installation accepted. Open it from your Home Screen when available.", "已接受安装。主屏幕图标出现后即可打开。"],
        dismissed: ["Installation was dismissed. See the instructions to install later.", "安装已取消。以后可按安装说明操作。"],
        unavailable: ["One-tap installation is unavailable. See the instructions below.", "当前无法直接安装。请参阅下方说明。"],
        offline: ["You are offline. Reconnect to use the dictionary, vocabulary and search.", "当前离线。词典、词汇集和检索需要重新联网。"],
        online: ["Dictionary, vocabulary and search need an internet connection.", "词典、词汇集和检索需要联网。"],
        update: ["A new app version is ready.", "新版本已就绪。"],
        applying: ["Applying the update…", "正在应用更新……"],
        updateFailed: ["The update could not finish. You can keep using this version.", "更新未完成，可以继续使用当前版本。"],
        shellUnavailable: ["Offline start is unavailable in this browser session.", "当前浏览器会话无法离线启动。"],
    };

    function show(element, key) {
        const [en, zh] = messages[key];
        const language = window.UnilanguageInterface.language;
        const label = (lang, value) => Object.assign(document.createElement("span"), { lang, textContent: value });
        element.replaceChildren(...(language === "bilingual"
            ? [label("en", en), " · ", label("zh-Hans", zh)]
            : [language === "en" ? label("en", en) : label(language, window.UnilanguageInterface.text(en, zh))]));
    }

    function refresh() {
        search.elements.ui.value = window.UnilanguageInterface.language;
        const theme = window.UnilanguageInterface.themeParameter;
        search.elements.theme.disabled = !theme;
        search.elements.theme.value = theme ?? "";
        const openAsApp = installed || standalone.matches || navigator.standalone === true;
        installStatus.hidden = false;
        install.hidden = openAsApp || !installEvent;
        show(installStatus, openAsApp ? "installed" : installEvent ? "ready" : installResult || "manual");
        connection.toggleAttribute("data-offline", !navigator.onLine);
        show(connection, navigator.onLine ? "online" : "offline");
        update.hidden = !updateWorker && !shellUnavailable && !updateFailed;
        updateButton.hidden = !updateWorker;
        updateButton.disabled = applying;
        if (!update.hidden) {
            const message = applying ? "applying" : updateWorker ? "update" : updateFailed ? "updateFailed" : "shellUnavailable";
            show(updateStatus, message);
        }
    }

    window.addEventListener("beforeinstallprompt", event => {
        event.preventDefault();
        installEvent = event;
        installResult = undefined;
        refresh();
    });
    window.addEventListener("appinstalled", () => {
        installed = true;
        installEvent = undefined;
        refresh();
    });
    standalone.addEventListener?.("change", refresh);
    document.addEventListener("reader-language-change", refresh);
    document.addEventListener("reader-theme-change", refresh);
    window.addEventListener("online", refresh);
    window.addEventListener("offline", refresh);

    install.addEventListener("click", async () => {
        const prompt = installEvent;
        if (!prompt) return;
        install.disabled = true;
        try {
            await prompt.prompt();
            const choice = await prompt.userChoice;
            installResult = choice.outcome === "accepted" ? "accepted" : "dismissed";
        } catch {
            installResult = "unavailable";
        } finally {
            if (installEvent === prompt) installEvent = undefined;
            install.disabled = false;
            refresh();
        }
    });

    function keepOffline(event) {
        if (navigator.onLine) return;
        event.preventDefault();
        connection.tabIndex = -1;
        connection.focus();
    }

    search.addEventListener("submit", keepOffline);
    for (const link of document.querySelectorAll("[data-online-route]")) {
        link.addEventListener("click", keepOffline);
    }

    function watchWorker(registration) {
        const showWaiting = () => {
            if (!registration.waiting || !navigator.serviceWorker.controller) return;
            updateWorker = registration.waiting;
            updateFailed = false;
            refresh();
        };
        const watchInstalling = () => {
            const worker = registration.installing;
            worker?.addEventListener("statechange", () => {
                if (worker.state !== "redundant") {
                    showWaiting();
                    return;
                }
                if (registration.waiting || (registration.installing && registration.installing !== worker)) return;
                if (navigator.serviceWorker.controller) updateFailed = true;
                else shellUnavailable = true;
                refresh();
            });
        };
        showWaiting();
        watchInstalling();
        registration.addEventListener("updatefound", watchInstalling);
    }

    updateButton.addEventListener("click", () => {
        if (!updateWorker || applying) return;
        applying = true;
        refresh();
        updateWorker.postMessage("activate-app-update");
    });

    if ("serviceWorker" in navigator && window.isSecureContext) {
        navigator.serviceWorker.addEventListener("controllerchange", () => {
            if (applying) location.reload();
            else {
                updateWorker = undefined;
                if (navigator.serviceWorker.controller) shellUnavailable = false;
                refresh();
            }
        });
        navigator.serviceWorker.register("/app/sw.js", { scope: "/app/", updateViaCache: "none" })
            .then(watchWorker)
            .catch(() => {
                shellUnavailable = true;
                refresh();
            });
    } else {
        shellUnavailable = true;
    }
    refresh();
})();
