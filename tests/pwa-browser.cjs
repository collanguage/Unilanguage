// Run after the publication build. This server models Netlify's directory routing and clean HTML links.
const assert = require("node:assert/strict");
const http = require("node:http");
const fs = require("node:fs/promises");
const path = require("node:path");
const { chromium } = require(process.env.PLAYWRIGHT_CORE || "playwright");

const dist = path.resolve(__dirname, "../dist");
const mime = {
    ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "application/javascript",
    ".json": "application/json", ".png": "image/png", ".webmanifest": "application/manifest+json",
};
let revision = "";
let failInstall = false;
const server = http.createServer(async (req, res) => {
    const url = new URL(req.url, "http://127.0.0.1");
    if (url.pathname === "/app") return res.writeHead(301, { Location: "/app/" + url.search }).end();
    let file = path.resolve(dist, "." + url.pathname);
    if (!file.startsWith(dist + path.sep)) return res.writeHead(404).end();
    try {
        if (url.pathname.endsWith("/")) file = path.join(file, "index.html");
        else if (!(await fs.stat(file).catch(() => null))?.isFile()) file += ".html";
        if (failInstall && url.pathname === "/app/app.css") return res.writeHead(503).end();
        let body = await fs.readFile(file);
        if (path.extname(file) === ".html") {
            body = body.toString().replace(/href="([^"]+\.html)([?#][^"]*)?"/g, (match, href, tail = "") => {
                if (/^(?:\/\/|[a-z]+:)/i.test(href)) return match;
                const target = new URL(href, url).pathname;
                const clean = target.endsWith("/index.html") ? target.slice(0, -"index.html".length) : target.slice(0, -5);
                return 'href="' + clean + tail + '"';
            });
        }
        if (url.pathname === "/app/sw.js" && revision) {
            body = body.toString().replace(/(const cacheName = cachePrefix \+ "[0-9a-f]+)"/, '$1-' + revision + '"');
        }
        res.writeHead(200, { "Content-Type": mime[path.extname(file)] || "application/octet-stream", "Cache-Control": "no-store" });
        res.end(body);
    } catch {
        res.writeHead(404).end();
    }
});

const selected = (page, mode) => page.locator('button[data-reader-language="' + mode + '"][aria-pressed="true"]').first().waitFor();

async function checkNavigation(browser, origin) {
    const context = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
    try {
        const page = await context.newPage();
        await page.goto(origin + "/app?ui=en");
        assert.equal(new URL(page.url()).pathname, "/app/");
        await selected(page, "en");
        for (const mode of ["zh-Hans", "bilingual", "en", "fr"]) {
            await page.locator('button[data-reader-language="' + mode + '"]').click();
            await page.reload();
            await selected(page, mode);
            if (mode === "fr") {
                await page.getByRole("heading", { name: "Rechercher", exact: true }).waitFor();
                await page.getByRole("heading", { name: "Ajouter à l’écran d’accueil" }).waitFor();
                assert.match(await page.locator("#app-connection").innerText(), /connexion Internet/);
            }
            for (const width of [320, 390, 1280]) {
                await page.setViewportSize({ width, height: 844 });
                assert.deepEqual(await page.evaluate(() => [document.documentElement.scrollWidth, document.documentElement.clientWidth]), [width, width]);
            }
            await page.setViewportSize({ width: 390, height: 844 });
            const dictionary = page.locator('a[href*="/dictionary?"]');
            assert.equal(new URL(await dictionary.getAttribute("href")).searchParams.get("ui"), mode);
            await dictionary.focus();
            assert.equal(await dictionary.evaluate(element => element.matches(":focus-visible")), true);
            await page.keyboard.press("Enter");
            await page.waitForURL("**/dictionary?ui=" + mode);
            assert.equal(await page.evaluate(() => navigator.serviceWorker.controller), null);
            await page.getByRole("button", { name: /Reading navigation|阅读导航|Navigation de lecture/ }).click();
            await page.locator('.reader-navigation a[href*="/app/?"]').click();
            await page.waitForURL("**/app/?ui=" + mode);
            const vocabulary = page.locator('a[href*="/collanguage?"]');
            const labels = {
                "zh-Hans": "劉金凱词汇", en: "Jinkai Liu’s Vocabulary",
                fr: "Collection lexicale de Jinkai Liu", bilingual: "Jinkai Liu’s Vocabulary · 劉金凱词汇",
            };
            assert.equal(await vocabulary.locator("strong").innerText(), labels[mode]);
            await vocabulary.click();
            await page.waitForURL("**/collanguage?ui=" + mode);
            await page.goBack();
            await selected(page, mode);
            await page.locator("#app-query").fill("sky");
            await page.locator("#app-query").press("Enter");
            await page.waitForURL(/\/semantic-mapper(?:\.html)?\?.*q=sky/);
            assert.equal(new URL(page.url()).searchParams.get("ui"), mode);
            await page.waitForFunction(() => document.querySelector("#mapperResult")?.textContent.toLowerCase().includes("sky"));
            await page.goBack();
        }
        await page.locator('[data-reader-language="zh-Hans"]').click();
        await page.goto(origin + "/app/");
        await selected(page, "zh-Hans");
        console.log("PASS: clean links, same-window dictionary and vocabulary, real search result, route back, four modes, keyboard focus, 320/390/1280 width and relaunch.");
    } finally {
        await context.close();
    }

    const blocked = await browser.newContext();
    try {
        await blocked.addInitScript(() => {
            Object.defineProperty(window, "localStorage", { get() { throw new DOMException("test", "SecurityError"); } });
        });
        const page = await blocked.newPage();
        await page.goto(origin + "/app/");
        await selected(page, "bilingual");
        await page.locator('[data-reader-language="fr"]').click();
        await page.getByRole("combobox", { name: "Apparence", exact: true }).selectOption("warm");
        await page.locator('a[href*="/dictionary?"]').click();
        await page.reload();
        await selected(page, "fr");
        assert.equal(new URL(page.url()).searchParams.get("ui"), "fr");
        assert.equal(new URL(page.url()).searchParams.get("theme"), "warm");
        await page.goBack();
        await page.locator("#app-query").fill("sky");
        await page.locator("#app-query").press("Enter");
        await page.locator("#mapperResult").waitFor();
        assert.equal(new URL(page.url()).searchParams.get("theme"), "warm");
        await page.reload();
        assert.equal(await page.locator("html").getAttribute("data-reader-theme"), "warm");
        console.log("PASS: URL preserves language across navigation and reload with storage blocked.");
    } finally {
        await blocked.close();
    }
}

async function checkInstallAndOffline(origin) {
    const context = await chromium.launchPersistentContext("", {
        executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
        viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true,
    });
    try {
        const [page] = context.pages();
        await page.goto(origin + "/app/?ui=zh-Hans");
        await page.waitForFunction(() => navigator.serviceWorker.controller);
        assert.equal(await page.evaluate(async () => (await navigator.serviceWorker.ready).scope), origin + "/app/");
        const cdp = await context.newCDPSession(page);
        const manifest = await cdp.send("Page.getAppManifest");
        assert.equal(manifest.url, origin + "/app/manifest.webmanifest");
        assert.equal(manifest.errors.length, 0);
        assert.deepEqual((await cdp.send("Page.getInstallabilityErrors")).installabilityErrors, []);
        const response = await context.request.get(origin + "/app/manifest.webmanifest");
        assert.match(response.headers()["content-type"], /^application\/manifest\+json\b/);
        for (const icon of (await response.json()).icons) {
            const asset = await context.request.get(origin + icon.src);
            assert.equal(asset.status(), 200);
            assert.equal(asset.headers()["content-type"], "image/png");
        }
        assert.match((await context.request.get(origin + "/app/sw.js")).headers()["content-type"], /javascript/);
        const cached = await page.evaluate(async () => {
            const [name] = await caches.keys();
            const cache = await caches.open(name);
            return (await cache.keys()).map(request => new URL(request.url).pathname).sort();
        });
        assert.deepEqual(cached, ["/app/", "/app/app.css", "/app/app.js", "/app/apple-touch-icon.png",
            "/app/icon-192.png", "/app/icon-512.png", "/app/icon-maskable.png", "/app/manifest.webmanifest",
            "/css/reader-interface.css", "/js/reader-language.js", "/js/reader-opencc.js"]);
        await page.evaluate(() => caches.open("unrelated-site-cache"));
        await context.setOffline(true);
        await page.reload();
        await selected(page, "zh-Hans");
        await page.locator("#app-connection[data-offline]").waitFor();
        assert.match(await page.locator("#app-connection").innerText(), /当前离线/);
        await page.getByRole("button", { name: "繁體中文", exact: true }).click();
        await selected(page, "zh-Hant");
        await page.reload();
        await selected(page, "zh-Hant");
        assert.equal(new URL(page.url()).searchParams.get("ui"), "zh-Hant");
        await page.locator("#app-connection").getByText(/當前離線/).waitFor();
        await page.getByRole("button", { name: "Français", exact: true }).click();
        await page.getByRole("combobox", { name: "Apparence", exact: true }).selectOption("black");
        await page.reload();
        await selected(page, "fr");
        assert.equal(await page.locator("html").getAttribute("data-reader-theme"), "black");
        await page.locator("#app-connection").getByText(/Vous êtes hors ligne/).waitFor();
        await page.getByRole("button", { name: "简体中文", exact: true }).click();
        assert.equal(await page.getByRole("combobox", { name: "外观", exact: true }).inputValue(), "black");
        await page.locator('a[href*="/dictionary?"]').click();
        assert.equal(new URL(page.url()).pathname, "/app/");
        const outside = await context.newPage();
        await assert.rejects(outside.goto(origin + "/dictionary"));
        await outside.close();
        await context.setOffline(false);

        revision = "next";
        await page.evaluate(async () => (await navigator.serviceWorker.ready).update());
        await page.locator("#app-update-button:visible").waitFor();
        assert.match(await page.locator("#app-update-status").innerText(), /新版本/);
        assert.equal((await page.evaluate(() => caches.keys())).filter(k => k.startsWith("unilanguage-app-shell-")).length, 2);
        await Promise.all([page.waitForEvent("load"), page.locator("#app-update-button").click()]);
        await selected(page, "zh-Hans");
        const names = await page.evaluate(() => caches.keys());
        assert.equal(names.filter(k => k.startsWith("unilanguage-app-shell-")).length, 1);
        assert.ok(names.some(k => k.endsWith("-next")));
        assert.ok(names.includes("unrelated-site-cache"));
        assert.equal(await page.locator("#app-update").isVisible(), false);

        revision = "broken";
        failInstall = true;
        const rejected = await page.evaluate(async () => {
            const registration = await navigator.serviceWorker.ready;
            const failed = new Promise(resolve => registration.addEventListener("updatefound", () => {
                const worker = registration.installing;
                worker.addEventListener("statechange", () => {
                    if (worker.state === "redundant") resolve(true);
                    if (worker.state === "installed") resolve(false);
                });
            }, { once: true }));
            await registration.update();
            return failed;
        });
        assert.equal(rejected, true);
        await page.waitForFunction(() => document.querySelector("#app-update-status").textContent.includes("更新未完成"));
        assert.equal(await page.locator("#app-update-button").isVisible(), false);
        await context.setOffline(true);
        await page.reload();
        await selected(page, "zh-Hans");
        assert.equal(await page.locator("#app-update").isVisible(), false);
        console.log("PASS: Chromium installability, manifest and MIME, exact shell cache, offline isolation, waiting update, opt-in activation and failed-update fallback.");
    } finally {
        revision = "";
        failInstall = false;
        await context.close();
    }
}

async function checkInstallControls(browser, origin) {
    const context = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
    try {
        await context.addInitScript(() => {
            window.addEventListener("beforeinstallprompt", event => {
                if (event.isTrusted) {
                    event.preventDefault();
                    event.stopImmediatePropagation();
                }
            }, { capture: true });
        });
        const page = await context.newPage();
        await page.goto(origin + "/app/?ui=zh-Hans");
        const install = page.locator("#app-install-button");
        assert.equal(await install.isVisible(), false);
        await page.locator("#app-install-help summary").click();
        assert.match(await page.locator("#app-install-help").innerText(), /Safari.*分享.*添加到主屏幕/s);
        const offer = outcome => page.evaluate(choice => {
            const event = new Event("beforeinstallprompt", { cancelable: true });
            event.prompt = async () => { window.promptCalled = true; };
            event.userChoice = Promise.resolve({ outcome: choice });
            window.dispatchEvent(event);
        }, outcome);
        await offer("dismissed");
        await install.waitFor();
        await install.click();
        assert.match(await page.locator("#app-install-status").innerText(), /安装已取消/);
        assert.equal(await install.isVisible(), false);
        await offer("accepted");
        await install.waitFor();
        await install.click();
        assert.equal(await page.evaluate(() => window.promptCalled), true);
        assert.match(await page.locator("#app-install-status").innerText(), /已接受安装/);
        await page.evaluate(() => window.dispatchEvent(new Event("appinstalled")));
        assert.match(await page.locator("#app-install-status").innerText(), /应用已安装/);
        assert.equal(await install.isVisible(), false);
        await page.addInitScript(() => { Object.defineProperty(navigator, "standalone", { value: true }); });
        await page.reload();
        assert.match(await page.locator("#app-install-status").innerText(), /应用已安装/);
        assert.equal(await install.isVisible(), false);
        const unsupported = await browser.newContext();
        try {
            await unsupported.addInitScript(() => { delete Navigator.prototype.serviceWorker; });
            const fallback = await unsupported.newPage();
            await fallback.goto(origin + "/app/?ui=zh-Hans");
            assert.match(await fallback.locator("#app-update-status").innerText(), /无法离线启动/);
            assert.equal(await fallback.locator("#app-update-button").isVisible(), false);
            assert.equal(await fallback.locator('a[href*="/dictionary?"]').isVisible(), true);
        } finally {
            await unsupported.close();
        }
        console.log("PASS: install button gated by browser event, dismiss/accept handling, no-worker fallback, iOS instructions and standalone simulation.");
    } finally {
        await context.close();
    }
}

(async () => {
    await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
    const browser = await chromium.launch({ executablePath: process.env.CHROMIUM || "/usr/bin/chromium" });
    try {
        const origin = "http://127.0.0.1:" + server.address().port;
        await checkNavigation(browser, origin);
        await checkInstallAndOffline(origin);
        await checkInstallControls(browser, origin);
    } finally {
        await browser.close();
        server.close();
    }
})().catch(error => {
    console.error(error);
    server.close();
    process.exitCode = 1;
});
