// Run after pnpm build with Playwright and a local Chromium installed.
// PLAYWRIGHT_CORE and CHROMIUM can point to tools outside the repository.
const assert = require("node:assert/strict");
const http = require("node:http");
const { createHash } = require("node:crypto");
const fs = require("node:fs/promises");
const path = require("node:path");
const { chromium } = require(process.env.PLAYWRIGHT_CORE || "playwright");

const dist = path.resolve(__dirname, "../dist");
const mime = { ".html": "text/html", ".css": "text/css", ".js": "application/javascript", ".json": "application/json", ".woff2": "font/woff2" };
const server = http.createServer(async (req, res) => {
  try {
    const base = "http://127.0.0.1";
    const { pathname } = new URL(req.url, base);
    if (pathname === "/reader-cache-fixture") {
        res.writeHead(200, { "Content-Type": "text/html" });
        res.end('<link rel="stylesheet" href="/css/reader-interface.css"><nav class="reader-navigation">Previous reader</nav>');
        return;
    }
    if (pathname === "/css/reader-interface.css" && req.headers["x-test-reader-cache"] === "previous") {
        res.writeHead(200, { "Content-Type": "text/css", "Cache-Control": "public, max-age=31536000" });
        res.end(".reader-navigation{display:flex;flex-wrap:wrap}.reader-language:not([hidden]){display:flex}");
        return;
    }
    const pretty = req.headers["x-test-pretty-links"] === "1";
    let file = path.resolve(dist, "." + (pathname === "/" ? "/index.html" : pathname));
    if (!file.startsWith(dist + path.sep)) throw new Error("Invalid path");
    if (pathname.endsWith("/") && pathname !== "/") file = path.join(file, "index.html");
    if (pretty && !(await fs.stat(file).catch(() => null))?.isFile()) file += ".html";
    let body = await fs.readFile(file);
    if (pretty && path.extname(file) === ".html") {
        body = body.toString().replace(/href="([^"]+\.html)([?#][^"]*)?"/g, (original, href, suffix = "") => {
            if (href.startsWith("//") || /^[a-z]+:/i.test(href)) return original;
            const target = new URL(href, base + pathname).pathname;
            const clean = target.endsWith("/index.html") ? target.slice(0, -"index.html".length) : target.slice(0, -5);
            return 'href="' + clean + suffix + '"';
        });
    }
    res.writeHead(200, { "Content-Type": (mime[path.extname(file)] || "application/octet-stream") + "; charset=utf-8" });
    res.end(body);
  } catch {
    res.writeHead(404).end();
  }
});

async function chooseReaderLanguage(page, mode) {
    const chinese = page.locator("[data-reader-chinese]");
    if (mode === "zh-Hans") {
        await chinese.press("Enter");
    } else {
        const button = page.locator('button[data-reader-language="' + mode + '"]');
        if (mode === "zh-Hant" && !(await button.isVisible())) await chinese.press("Enter");
        await button.press("Enter");
    }
    await page.locator('html[data-reader-language="' + mode + '"]').waitFor();
}

async function verifyLanguageLayout(browser, base) {
    const page = await browser.newPage();
    try {
        for (const width of [320, 390, 1280]) {
            await page.setViewportSize({width, height: 844});
            await page.goto(base + "/?ui=zh-Hans&theme=warm");
            const chinese = page.locator("[data-reader-chinese]");
            const variants = page.locator(".reader-chinese-variants");
            const yi = page.locator(".reader-yi-preparation-link a:visible");
            assert.ok(await chinese.evaluate(button => button.nextElementSibling.matches(".reader-chinese-variants")));
            assert.equal(await variants.getByRole("button", {pressed: true}).innerText(), "简体");
            await chinese.focus();
            await page.keyboard.press("Tab");
            assert.equal(await page.evaluate(() => document.activeElement.textContent), "简体");
            await page.keyboard.press("Tab");
            assert.equal(await page.evaluate(() => document.activeElement.textContent), "繁體");
            await page.keyboard.press("Enter");
            await page.locator('html[lang="zh-Hant"]').waitFor();
            await page.keyboard.press("Tab");
            assert.equal(await page.evaluate(() => document.activeElement.textContent), "Français");
            assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
            if (process.env.LANGUAGE_LAYOUT_SCREENSHOTS) {
                await page.evaluate(() => {
                    document.activeElement.blur();
                    scrollTo({top: 0, behavior: "instant"});
                });
                await page.screenshot({path: process.env.LANGUAGE_LAYOUT_SCREENSHOTS + "/home-language-" + width + ".png"});
            }
            await yi.press("Enter");
            await page.waitForURL("**/yi-preparation.html?ui=zh-Hant&theme=warm");
            const regions = page.locator(".reader-yi-regions:visible");
            assert.ok(await yi.evaluate(link => link.parentElement.nextElementSibling.matches(".reader-yi-regions")));
            assert.equal(await regions.locator('[aria-current="page"]').innerText(), "四川");
            assert.equal(await variants.getByRole("button", {pressed: true}).innerText(), "繁體");
            await yi.focus();
            await page.keyboard.press("Tab");
            assert.equal(await page.evaluate(() => document.activeElement.innerText), "四川");
            assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
            if (process.env.LANGUAGE_LAYOUT_SCREENSHOTS) {
                await page.evaluate(() => {
                    document.activeElement.blur();
                    scrollTo({top: 0, behavior: "instant"});
                });
                await page.screenshot({path: process.env.LANGUAGE_LAYOUT_SCREENSHOTS + "/yi-language-" + width + ".png"});
            }
        }
    } finally {
        await page.close();
    }
    console.log("PASS: Chinese and Yi suboptions follow their own entries at 320/390/1280 px, including homepage, reader and keyboard order.");
}

async function verifyChineseChoice(browser, base) {
    const page = await browser.newPage();
    page.setDefaultTimeout(5000);
    try {
        for (const width of [320, 390, 1280]) {
            await page.setViewportSize({ width, height: 844 });
            await page.goto(base + "/book.html?ui=en&theme=navy&check=kept#learning-title");
            await page.locator("[data-reader-theme-picker]").selectOption("warm");
            const group = page.locator(".reader-chinese-variants");
            await group.waitFor({ state: "hidden" });
            const query = page.locator("#book-query");
            const left = page.locator("#book-left");
            const right = page.locator("#book-right");
            await query.fill("sky");
            await left.selectOption("LB-en-sky-001");
            await right.selectOption("LB-en-sound-001");
            const evidence = page.locator("#book-comparison [data-book-evidence-section]").first();
            await evidence.locator(":scope > summary").press("Enter");
            assert.equal(await evidence.getAttribute("open"), "");
            await page.evaluate(() => { window.readerNavigationProbe = true; });
            await page.locator("[data-reader-chinese]").press("Enter");
            await page.locator('html[lang="zh-Hans"]').waitFor();
            assert.equal(await evidence.getAttribute("open"), "");
            assert.deepEqual(await group.getByRole("button").evaluateAll(buttons =>
                buttons.map(button => [button.lang, button.textContent])), [["zh-Hans", "简体"], ["zh-Hant", "繁體"]]);
            assert.equal(await group.getByRole("button", {pressed:true}).getAttribute("lang"), "zh-Hans");
            for (const button of await group.getByRole("button").all()) {
                const {width, height} = await button.boundingBox();
                assert.ok(width >= 44 && height >= 44);
                assert.equal(await button.evaluate(node => getComputedStyle(node).backgroundColor), "rgba(0, 0, 0, 0)");
            }
            assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
            if (process.env.CHINESE_SCREENSHOTS) {
                await page.evaluate(() => {
                    document.activeElement.blur();
                    scrollTo({top: 0, behavior: "instant"});
                });
                await page.screenshot({path: process.env.CHINESE_SCREENSHOTS + "/inline-chinese-" + width + ".png"});
            }
            const scrollY = await page.evaluate(() => {
                scrollTo({top: 370, behavior: "instant"});
                document.querySelector('button[data-reader-language="zh-Hant"]').click();
                return window.scrollY;
            });
            await page.locator('html[lang="zh-Hant"]').waitFor();
            assert.equal(await page.evaluate(() => window.scrollY), scrollY);
            assert.equal(await page.evaluate(() => window.readerNavigationProbe), true);
            assert.equal(await query.inputValue(), "sky");
            assert.equal(await left.inputValue(), "LB-en-sky-001");
            assert.equal(await right.inputValue(), "LB-en-sound-001");
            assert.equal(await evidence.getAttribute("open"), "");
            const url = new URL(page.url());
            assert.equal(url.pathname, "/book.html");
            assert.equal(url.searchParams.get("theme"), "warm");
            assert.equal(url.searchParams.get("check"), "kept");
            assert.equal(url.hash, "#learning-title");
            if (process.env.CHINESE_SCREENSHOTS && width === 390) {
                await page.evaluate(() => scrollTo({top: 0, behavior: "instant"}));
                await page.screenshot({path: process.env.CHINESE_SCREENSHOTS + "/inline-chinese-390-traditional.png"});
            }
            await page.reload();
            await page.locator('html[lang="zh-Hant"][data-reader-theme="warm"]').waitFor();
            await page.locator('.reader-yi-preparation-link a:visible').press("Enter");
            await page.waitForURL("**/yi-preparation.html?ui=zh-Hant&theme=warm");
            assert.equal(await page.locator(".reader-yi-regions a:visible").count(), 2);
            await page.goto(base + "/space-language.html");
            await page.locator('html[lang="zh-Hant"][data-reader-theme="warm"]').waitFor();
            await chooseReaderLanguage(page, "zh-Hans");
            assert.equal(await group.getByRole("button", {pressed:true}).getAttribute("lang"), "zh-Hans");
        }
        await page.goto(base + "/chinese-choice.html?ui=zh-Hant&theme=black&from=" +
            encodeURIComponent("/book.html?check=kept#learning-title"));
        await page.waitForURL("**/book.html?check=kept&ui=zh-Hant&theme=black#learning-title");
        for (const source of ["//example.org/", "/\\example.org", "/unlisted.html", "/chinese-choice.html", "/chinese-choice/"]) {
            await page.goto(base + "/chinese-choice.html?from=" + encodeURIComponent(source));
            await page.waitForURL(base + "/?ui=zh-Hans&theme=warm");
        }
    } finally {
        await page.close();
    }
    const fallback = await browser.newPage({javaScriptEnabled: false});
    try {
        await fallback.goto(base + "/chinese-choice.html");
        await fallback.getByText(/关闭 JavaScript 时/).waitFor();
        await fallback.getByRole("link", {name: "前往首页", exact: true}).press("Enter");
        await fallback.waitForURL("**/?ui=zh-Hans");
        assert.equal(await fallback.getByRole("button", {name: "中文", exact: true}).count(), 0);
        await fallback.goto(base + "/dictionary.html");
        assert.equal(await fallback.locator('noscript a[href="data/language-book.v1.0.json"]:visible').count(), 1);
        await fallback.locator('noscript a[href="yi-preparation.html"]:visible').waitFor();
    } finally {
        await fallback.close();
    }
    console.log("PASS: inline Chinese selection, draft comparison and scroll, legacy redirects, keyboard, appearance, Yi navigation and no-script.");
}

async function verifyTraditionalChinese(browser, base) {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
    const requests = [];
    page.on("request", request => requests.push(request.url()));
    const mode = page.locator('html[lang="zh-Hant"][data-reader-language="zh-Hant"]');
    try {
        await page.goto(base + "/?ui=zh-Hans&theme=warm");
        assert.ok(!requests.some(url => url.endsWith("/js/reader-opencc.js")));
        await chooseReaderLanguage(page, "zh-Hant");
        await mode.waitFor();
        assert.equal(new URL(page.url()).searchParams.get("ui"), "zh-Hant");
        assert.equal(await page.evaluate(() => localStorage.getItem("unilanguage-reader-language")), "zh-Hant");
        await page.getByRole("button", { name: "閱讀導航", exact: true }).press("Enter");
        const nav = page.locator(".reader-navigation");
        await nav.getByRole("link", { name: "語言書瀏覽器", exact: true }).click();
        await mode.waitFor();
        assert.equal(new URL(page.url()).searchParams.get("theme"), "warm");
        await page.reload();
        await mode.waitFor();
        await page.locator("#book-query").fill("unknown-traditional-fixture");
        await page.locator("#book-status").getByText(/沒有匹配詞條/).waitFor();
        await page.locator("#book-query").fill("sky");
        await page.locator("#book-status").getByText(/匹配詞條/).waitFor();
        assert.equal(await page.locator("#book-query").inputValue(), "sky");

        for (const [route, expected] of [
            ["/dictionary.html", null],
            ["/semantic-mapper.html?q=简体查无此词-test", /未找到與「简体查无此词-test」匹配/],
            ["/space-language.html", /共通符號創造實驗室/],
            ["/art-associations.html", /大陸音樂平臺檢索|大陸音樂平台檢索/],
            ["/recommend-art.html", /推薦音樂或畫作/],
            ["/contribute.html", /在線投稿/],
            ["/research-contribute.html", /研究投稿/],
            ["/app/", /詞或短語/],
        ]) {
            await page.goto(base + route);
            await mode.waitFor();
            if (expected) await page.locator("main").getByText(expected).filter({ visible: true }).first().waitFor({ timeout: 8000 });
            else await page.locator('#dictSearch[aria-label="搜索詞典"]').waitFor();
            assert.equal(new URL(page.url()).searchParams.get("ui"), "zh-Hant");
        }

        await page.goto(base + "/space-language.html?ui=zh-Hant");
        await mode.waitFor();
        await page.locator("#symbol-mark").selectOption("▲");
        await page.waitForFunction(() => /尚未經檢驗/.test(document.querySelector('#symbol-description [lang="zh-Hant"]')?.textContent));

        await page.goto(base + "/art-associations.html?ui=zh-Hant");
        await mode.waitFor();
        await page.locator("#bilitis").getByText("劉金凱", {exact:true}).waitFor();
        await page.goto(base + "/recommend-art.html?ui=zh-Hant");
        await mode.waitFor();
        const form = page.locator('form[name="art-recommendation"]');
        assert.equal(await form.locator("[required]").count(), 1);
        await form.locator('[name="source"]').fill("https://example.org/music");
        await form.locator('[name="credit"]').fill("简体署名");
        await form.locator("[data-art-preview-button]").press("Enter");
        await form.getByRole("heading", { name: "推薦預覽" }).waitFor();
        assert.equal(await form.locator('[data-art-preview-field="credit"] dd').textContent(), "简体署名");
        await chooseReaderLanguage(page, "zh-Hans");
        await form.getByRole("heading", { name: "推荐预览" }).waitFor();
        assert.equal(await form.locator('[data-art-preview-field="credit"] dd').textContent(), "简体署名");

        for (const theme of ["navy", "light", "warm", "abstract", "black"]) {
            await page.goto(base + "/?ui=zh-Hant&theme=" + theme);
            await mode.waitFor();
            for (const width of [320, 390, 1440, 1750]) {
                await page.setViewportSize({ width, height: 844 });
                assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
                assert.equal(await nav.locator(".reader-language button:not(.reader-chinese-variants button)").count(), 4);
            }
        }
        assert.ok(requests.every(url => url.startsWith(base + "/")));
    } finally {
        await page.close();
    }
    console.log("PASS: Traditional Chinese loads locally on demand, persists across pages and reloads, localizes reader operations and preserves user/lexical text.");
}

async function verifyDisabledInspiration(browser, base) {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
    const requests = [];
    page.on("request", request => {
        if (new URL(request.url()).pathname === "/api/inspiration") requests.push(request.url());
    });
    try {
        await page.goto(base + "/?ui=zh-Hans");
        await page.locator(".home-participation").getByRole("link", { name: "查看灵感广场" }).click();
        await page.getByText("本站的共享灵感广场尚未开放。", { exact: true }).waitFor();
        assert.equal(await page.locator("[data-inspiration-ui]").isVisible(), false);
        for (const locale of ["en", "fr", "bilingual"]) {
            await page.goto(base + "/inspiration.html?ui=" + locale);
            await page.locator(".inspiration-disabled").waitFor();
            assert.equal(await page.locator("[data-inspiration-ui]").isVisible(), false);
        }
        assert.deepEqual(requests, []);
        console.log("PASS: default Inspiration Square shows the closed state in four modes and makes zero API requests.");
    } finally {
        await page.close();
    }
}

async function verifyArtAssociations(browser, base) {
    const locales = {
        bilingual: /Author’s artistic proposal.*作者艺术联想提案/s,
        en: /Author’s artistic proposal/,
        "zh-Hans": /作者艺术联想提案/,
        fr: /Proposition artistique de l’auteur/,
    };
    const platformStatus = {
        bilingual: /have not verified a specific listing.*尚未核验/s,
        en: /have not verified a specific listing/,
        "zh-Hans": /尚未核验两家平台/,
        fr: /aucune fiche précise/,
    };
    const platformRequests = [];
    const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
    page.on("request", request => {
        if (!request.url().startsWith(base + "/")) platformRequests.push(request.url());
    });
    try {
        await page.goto(base + "/?ui=zh-Hans");
        await page.locator(".home-site-directory").getByRole("link", { name: "艺术联想", exact: true }).click();
        await page.waitForURL("**/art-associations.html?ui=zh-Hans");
        const proposal = page.locator("#bilitis");
        const widths = { navy: 320, light: 390, warm: 1280, abstract: 390, black: 320 };
        for (const [theme, width] of Object.entries(widths)) {
            await page.setViewportSize({ width, height: 844 });
            for (const [locale, label] of Object.entries(locales)) {
                await page.goto(base + "/art-associations.html?ui=" + locale + "&theme=" + theme);
                assert.equal(await page.locator("html").getAttribute("data-reader-theme"), theme);
                assert.match(await proposal.innerText(), label);
                if (locale === "zh-Hans") assert.doesNotMatch(await proposal.innerText(), /Author’s artistic proposal/);
                const platformSearch = proposal.locator("[data-art-platform-search]");
                assert.deepEqual(await platformSearch.getByRole("link").evaluateAll(links => links.map(link => link.href)),
                    ["https://y.qq.com/", "https://music.163.com/"]);
                assert.equal(await platformSearch.locator("code").innerText(), "Bilitis Francis Lai");
                const sourceLinks = proposal.locator("dl a");
                assert.equal(await sourceLinks.count(), 3);
                assert.match(await platformSearch.innerText(), platformStatus[locale]);
                assert.equal(await page.locator("#art-word-index + ul a").count(), 42);
                assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
            }
        }
        await page.setViewportSize({ width: 390, height: 844 });
        await page.goto(base + "/art-associations.html?ui=zh-Hans&theme=light");
        if (process.env.ART_SCREENSHOT_DIR) {
            await proposal.screenshot({ path: path.join(process.env.ART_SCREENSHOT_DIR, "bilitis-mobile.jpg"), quality: 78 });
        }
        const sky = page.locator("#art-word-index + ul").getByRole("link", { name: /^sky$/i });
        await sky.focus();
        await sky.press("Enter");
        await page.waitForURL("**/words/sky.html?ui=zh-Hans&theme=light#art-associations");
        const art = page.locator("#art-associations");
        assert.match(await art.innerText(), /暂未选定音乐作品/);
        assert.match(await art.innerText(), /暂未选定画作/);
        assert.ok(await art.evaluate(node => node.scrollWidth <= node.clientWidth + 1));
        if (process.env.ART_SCREENSHOT_DIR) {
            await art.screenshot({ path: path.join(process.env.ART_SCREENSHOT_DIR, "word-art-mobile.jpg"), quality: 78 });
        }
        await art.getByRole("link", { name: "推荐音乐或画作" }).click();
        await page.waitForURL("**/recommend-art.html?ui=zh-Hans&theme=light");
        assert.ok(await page.locator('form[name="art-recommendation"]').isVisible());
        assert.equal(await page.locator('input[name="publication-consent"]').isChecked(), false);
        assert.deepEqual(platformRequests, []);
    } finally {
        await page.close();
    }
    const fallback = await browser.newPage({ javaScriptEnabled: false, viewport: { width: 320, height: 844 } });
    try {
        await fallback.goto(base + "/art-associations.html");
        assert.match(await fallback.locator("#bilitis").innerText(), locales.bilingual);
        const platformSearch = fallback.locator("#bilitis [data-art-platform-search]");
        assert.match(await platformSearch.innerText(), /have not verified a specific listing.*尚未核验/s);
        assert.equal(await platformSearch.getByRole("link").count(), 2);
        await fallback.locator("#art-word-index + ul").getByRole("link", { name: /^sky$/i }).click();
        assert.match(await fallback.locator("#art-associations").innerText(), /No music selected yet.*暂未选定音乐作品/s);
    } finally {
        await fallback.close();
    }
}

async function verifyCleanReaderRoutes(browser, base) {
    const page = await browser.newPage({
        viewport: { width: 390, height: 844 },
        extraHTTPHeaders: { "X-Test-Pretty-Links": "1" },
    });
    await page.addInitScript(() => {
        Object.defineProperty(window, "localStorage", { get() { throw new Error("Storage unavailable"); } });
    });
    const toggle = page.locator(".reader-navigation-toggle");
    const waitForMode = mode => page.locator('html[data-reader-language="' + mode + '"]').waitFor();
    try {
        for (const mode of ["bilingual", "en", "zh-Hans", "zh-Hant"]) {
            await page.goto(base + "/?ui=" + mode);
            await waitForMode(mode);
            await toggle.click();
            const book = page.locator('.reader-navigation a[href*="/book?"]').first();
            assert.equal(new URL(await book.getAttribute("href")).searchParams.get("ui"), mode);
            await book.click();
            await page.waitForURL("**/book?ui=" + mode);
            await waitForMode(mode);
            await page.reload();
            await waitForMode(mode);
            await page.goBack();
            await waitForMode(mode);
            await page.goForward();
            await waitForMode(mode);
        }
        await page.evaluate(() => {
            const anchors = {
                dot: "/protocol/protocol.space?keep=1#main",
                word: "/words/sky",
                directory: "/experiments/templates/blind-evaluation-pipeline-v1.0/",
                root: "/",
                download: "/words/sky",
                external: "https://example.com/words/sky",
                data: "/data/language-book-v1.json",
                script: "/js/book-explorer.js",
                stylesheet: "/css/reader-interface.css",
                image: "/images/unknown.png",
                pdf: "/evidence/source.pdf",
                fragment: "#learning-title",
                missing: "/not-a-published-page.html",
                unknown: "/unknown.with.dots",
            };
            for (const [id, href] of Object.entries(anchors)) {
                const anchor = document.createElement("a");
                anchor.id = "clean-test-" + id;
                anchor.textContent = id;
                anchor.setAttribute("href", href);
                if (id === "download") anchor.download = "";
                document.querySelector("main").append(anchor);
            }
        });
        for (const id of ["dot", "word", "directory", "root"]) {
            const href = await page.locator("#clean-test-" + id).getAttribute("href");
            assert.equal(new URL(href).searchParams.get("ui"), "zh-Hant", id);
        }
        const excluded = {
            download: "/words/sky", external: "https://example.com/words/sky",
            data: "/data/language-book-v1.json", script: "/js/book-explorer.js",
            stylesheet: "/css/reader-interface.css", image: "/images/unknown.png",
            pdf: "/evidence/source.pdf", fragment: "#learning-title",
            missing: "/not-a-published-page.html", unknown: "/unknown.with.dots",
        };
        for (const [id, href] of Object.entries(excluded)) {
            assert.equal(await page.locator("#clean-test-" + id).getAttribute("href"), href, id);
        }
        await page.locator("#clean-test-dot").click();
        await page.waitForURL("**/protocol/protocol.space?keep=1&ui=zh-Hant#main");
        await waitForMode("zh-Hant");
        const home = page.locator('.reader-navigation a[href^="' + base + '/?ui="]');
        await toggle.click();
        await home.click();
        await page.waitForURL(base + "/?ui=zh-Hant");
        await waitForMode("zh-Hant");
    } finally {
        await page.close();
    }
    console.log("PASS: Netlify-style clean links preserve four tested modes without storage, including dotted routes, history and reload.");
}

async function verifyDictionaryLetterNavigation(browser, base) {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
    try {
        await page.goto(base + "/dictionary.html?ui=zh-Hans");
        const index = page.locator("#vocabulary-index");
        const languages = index.locator(".dictionary-index-language");
        await index.locator(":scope > summary").click();
        const chinese = languages.nth(1);
        await chinese.locator("summary").click();
        assert.equal(await chinese.locator("[data-dictionary-letter]").count(), 26);
        const g = chinese.getByRole("link", { name: "G", exact: true });
        await g.focus();
        await page.keyboard.press("Enter");
        await page.waitForURL("**#dictionary-letter-zh-Hans-G");
        const target = page.locator("#dictionary-letter-zh-Hans-G");
        assert.ok(await target.evaluate(heading => document.activeElement === heading));
        const gai = chinese.getByRole("link", { name: "盖", exact: true });
        assert.match(await gai.getAttribute("href"), /words\/sky[.]html[?]ui=zh-Hans/);
        assert.equal(await gai.locator("..").locator("[lang=zh-Latn-pinyin]").innerText(), "gài");
        const pending = chinese.locator('[data-dictionary-letter-group="other"]');
        assert.equal(await pending.getByRole("heading", { name: "待补读音" }).count(), 1);
        assert.equal(await pending.getByRole("link", { name: "六十四卦" }).count(), 1);
        const candidate = new URL(await pending.getByRole("link", { name: "六十四卦" }).getAttribute("href"));
        assert.equal(candidate.searchParams.get("domain"), "candidate");
        assert.ok(candidate.searchParams.get("candidateId"));
        assert.equal(await pending.locator("[lang=zh-Latn-pinyin]").count(), 0);
        for (const position of [0, 2]) {
            const language = languages.nth(position);
            await language.locator("summary").click();
            const jumps = await language.locator(".dictionary-letter-nav a:visible").allTextContents();
            assert.ok(jumps.length > 1);
            assert.deepEqual(jumps, [...jumps].sort());
            await language.locator("summary").click();
        }
        const filter = page.locator("#dictSearch");
        await filter.fill("sky");
        await chinese.locator('[data-dictionary-letter-group="G"]:visible').waitFor();
        await chinese.locator('[data-dictionary-letter-group="A"]').waitFor({ state: "hidden" });
        assert.deepEqual(await chinese.locator(".dictionary-letter-nav a:visible").allTextContents(), ["G"]);
        assert.equal(await chinese.locator('[data-dictionary-letter="A"] span').isVisible(), true);
        for (const [width, mode] of [[320, "en"], [390, "bilingual"], [1280, "zh-Hans"]]) {
            await page.setViewportSize({ width, height: 844 });
            if (mode === "zh-Hans") await chooseReaderLanguage(page, "zh-Hans");
            else await chooseReaderLanguage(page, mode);
            assert.equal(await filter.inputValue(), "sky");
            assert.equal(await chinese.evaluate(element => element.open), true);
            assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
            assert.ok((await g.boundingBox()).height >= 44);
        }
        await filter.fill("nonexistent-az-fixture");
        await chinese.getByText("此语言没有匹配的词形。", { exact: true }).waitFor();
        assert.equal(await chinese.locator(".dictionary-letter-nav a:visible").count(), 0);
        await filter.fill("");
        await g.waitFor();
        await page.goto(base + "/dictionary.html?ui=zh-Hans#dictionary-letter-zh-Hans-G");
        assert.equal(await target.isVisible(), true);
    } finally {
        await page.close();
    }
    const fallback = await browser.newPage({ javaScriptEnabled: false });
    try {
        await fallback.goto(base + "/dictionary.html");
        await fallback.locator("#vocabulary-index > summary").click();
        await fallback.locator(".dictionary-index-language").nth(1).locator("summary").click();
        await fallback.locator(".dictionary-index-language").nth(1).getByRole("link", { name: "G", exact: true }).click();
        await fallback.waitForURL("**#dictionary-letter-zh-Hans-G");
    } finally {
        await fallback.close();
    }
    console.log("PASS: Dictionary language A–Z links, pinyin, pending forms, keyboard focus, filter, empty results and no-script.");
}

async function verifyAlphabeticalReaderIndexes(browser, base) {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 }, hasTouch: true });
    try {
        // Blank just one recorded reading in the fixture to exercise the missing-reading group.
        await page.route("**/data/language-book.v1.0.json", async route => {
            const response = await route.fetch();
            const dataset = await response.json();
            const namcha = dataset.entries.find(entry => entry.slug === "namcha-barwa");
            namcha.languages.find(form => form.word === "南迦巴瓦").pronunciation = "";
            await route.fulfill({ response, json: dataset });
        });
        await page.goto(base + "/semantic-mapper.html?ui=zh-Hans&q=sky");
        const chinese = page.locator("#language-zh-Hans").locator("..");
        const ordered = chinese.locator(":scope > .mapper-letter-group .language-form-list button");
        await ordered.first().waitFor();
        assert.equal(await chinese.getByText("按拼音 A–Z", { exact: true }).isVisible(), true);
        assert.equal(await chinese.getByRole("group", { name: "待补读音" }).locator('[data-language-form="南迦巴瓦"]').count(), 1);
        const readings = await ordered.locator("[lang=zh-Latn-pinyin]").allTextContents();
        const key = text => text.toLowerCase().normalize("NFD").replace(/u\u0308/g, "v")
            .replace(/[^a-z]/g, "");
        assert.deepEqual(readings.map(key), readings.map(key).sort());
        const pronunciation = form => chinese.locator('[data-language-form="' + form + '"] small').textContent();
        assert.equal(await pronunciation("盖"), "gài");
        assert.equal(await pronunciation("斡"), "wò");
        assert.equal(await pronunciation("籁"), "lài");
        assert.equal(await pronunciation("女修道院"), "nǚxiūdàoyuàn");
        const chineseNav = chinese.locator(".mapper-letter-nav");
        assert.equal(await chineseNav.locator("li").count(), 26);
        assert.equal(await chineseNav.getByRole("link", { name: "B", exact: true }).count(), 0);
        const initialIdentity = new URL(page.url()).searchParams.get("legacyId");
        assert.ok(initialIdentity);
        const g = chineseNav.getByRole("link", { name: "G", exact: true });
        await g.tap();
        await page.waitForURL("**#mapper-letter-zh-Hans-G");
        const groupG = chinese.locator("#mapper-letter-zh-Hans-G");
        assert.ok(await groupG.evaluate(element => element === document.activeElement));
        assert.ok((await g.boundingBox()).height >= 44);
        assert.equal(await groupG.locator("..").locator('[data-language-form="盖"]').count(), 1);
        const m = chineseNav.getByRole("link", { name: "M", exact: true });
        await m.focus();
        await page.keyboard.press("Enter");
        await page.waitForURL("**#mapper-letter-zh-Hans-M");
        assert.ok(await chinese.locator("#mapper-letter-zh-Hans-M").evaluate(element => element === document.activeElement));
        await page.reload();
        await chinese.locator("#mapper-letter-zh-Hans-M").waitFor();
        assert.equal(new URL(page.url()).hash, "#mapper-letter-zh-Hans-M");
        assert.equal(new URL(page.url()).searchParams.get("legacyId"), initialIdentity);
        const orderedTerms = await ordered.evaluateAll(buttons => buttons.map(button => button.dataset.languageForm));
        for (const code of ["en", "fr"]) {
            const forms = await page.locator('#language-' + code).locator("..").locator("button")
                .evaluateAll(buttons => buttons.map(button => button.dataset.languageForm));
            const navigation = page.locator('#language-' + code).locator("..").locator(".mapper-letter-nav");
            assert.equal(await navigation.locator("li").count(), 26);
            assert.equal(await navigation.getByRole("link", { name: "A", exact: true }).getAttribute("href"), "#mapper-letter-" + code + "-A");
            assert.deepEqual(forms, [...forms].sort(new Intl.Collator(code, { sensitivity: "base" }).compare));
        }
        const french = page.locator('#language-fr').locator("..").locator('[data-language-form="abandonner"]');
        for (const [width, mode] of [[320, "en"], [390, "bilingual"], [1280, "zh-Hans"]]) {
            await page.setViewportSize({ width, height: 844 });
            await chooseReaderLanguage(page, mode);
            await ordered.first().waitFor();
            assert.equal(await page.locator("#mapperInput").inputValue(), "sky");
            assert.equal(new URL(page.url()).hash, "#mapper-letter-zh-Hans-M");
            assert.equal(new URL(page.url()).searchParams.get("legacyId"), initialIdentity);
            assert.deepEqual(await ordered.evaluateAll(buttons => buttons.map(button => button.dataset.languageForm)), orderedTerms);
            assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
            assert.equal(await french.evaluate(button => {
                const range = document.createRange();
                range.selectNodeContents(button);
                return range.getClientRects().length;
            }), 1);
        }
        await french.focus();
        await page.keyboard.press("Enter");
        assert.equal(await page.locator("#mapperInput").inputValue(), "abandonner");
        assert.equal(new URL(page.url()).searchParams.get("ui"), "zh-Hans");
        await chinese.locator('[data-language-form="修道院"]').click();
        const duplicate = page.locator("#mapperState a[href*=legacyId]");
        assert.equal(await duplicate.count(), 2);
        const choice = duplicate.filter({ hasText: "LB-en-convent-convention-023" });
        await choice.click();
        await page.waitForURL(url => url.searchParams.get("legacyId") === "LB-en-convent-convention-023");
        await page.locator('button[data-reader-language="bilingual"]').click();
        assert.equal(new URL(page.url()).searchParams.get("domain"), "legacy");
        assert.equal(new URL(page.url()).searchParams.get("legacyId"), "LB-en-convent-convention-023");
        assert.equal(await page.locator("#mapperInput").inputValue(), "修道院");
        await page.locator('#language-en').locator("..").locator('[data-language-form="containment"]').click();
        assert.equal(new URL(page.url()).searchParams.get("domain"), "candidate");
        assert.ok(new URL(page.url()).searchParams.get("candidateId"));
        await page.setViewportSize({ width: 390, height: 844 });
        await page.goto(base + "/hypothesis-lab.html?ui=zh-Hans");
        for (const mode of ["zh-Hans", "en", "bilingual"]) {
            await chooseReaderLanguage(page, mode);
            const visible = page.locator(".reader-hypothesis-lab:visible");
            assert.equal(await visible.count(), mode === "bilingual" ? 2 : 1);
            for (const article of await visible.all()) {
                assert.deepEqual(await article.locator(".reader-sound-index a").allTextContents(),
                    ["A", "G", "H", "I", "K", "M", "N", "O", "U", "V"]);
                assert.deepEqual(await article.locator(".reader-sound-group > h2").allTextContents(), ["A", "G", "M", "V"]);
                const jump = article.locator(".reader-sound-index").getByRole("link", { name: "M", exact: true });
                await jump.focus();
                await page.keyboard.press("Enter");
                const fragment = await jump.getAttribute("href");
                await page.waitForURL("**" + fragment);
                const record = page.locator(fragment).locator('[id$="-uni-sound-m-001"]');
                assert.match(await record.locator("h2").innerText(), /UNI-SOUND-M-001/);
                assert.equal(await record.locator(".number").innerText(), "05");
                assert.match(await record.innerText(), /moon.*month/i);
                assert.equal(await record.locator('a[href*="merriam-webster.com/dictionary/moon"]').count(), 1);
            }
        }
        await page.goto(base + "/hypothesis-lab.html?ui=en#uni-sound-m-001");
        assert.equal(await page.locator(".reader-source[open] #uni-sound-m-001").isVisible(), true);
    } finally {
        await page.close();
    }
    console.log("PASS: Mapper A–Z touch and keyboard jumps, reload, duplicate identities, pinyin and pending readings, unbroken French buttons, real sound-letter groups, keyboard jumps and original anchors.");
}

async function verifyAuthorCards(browser, base) {
    const { entries } = require("../data/language-book.v1.0.json");
    const authors = entries.filter(entry => entry.author === "Jinkai Liu");
    const byId = new Map(authors.map(entry => [entry.id, entry]));
    const page = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
    try {
        await page.goto(base + "/collanguage.html?ui=zh-Hans&check=kept");
        const nav = page.locator("#author-entries .dictionary-letter-nav");
        assert.equal(await nav.locator("li").count(), 27);
        assert.equal(await nav.getByRole("link", { name: "Z", exact: true }).count(), 0);
        const cards = page.locator("article[data-author-entry]");
        const details = await cards.evaluateAll(nodes => nodes.map(card => ({
            id: card.dataset.authorEntry, name: card.querySelector("h4").textContent,
            owner: card.querySelector(".label").innerText, url: card.querySelector("a").href,
            tracks: [...card.querySelectorAll("details li")].map(track => track.textContent),
        })));
        assert.equal(details.length, 42);
        assert.equal(new Set(details.map(card => card.id)).size, 42);
        for (const card of details) {
            const entry = byId.get(card.id);
            assert.ok(entry);
            assert.ok(card.name.startsWith(entry.primary_mapping.source.word + " ↔ "));
            assert.equal(card.owner.split(" · ")[0], "劉金凱");
            assert.doesNotMatch(card.owner, /Jinkai Liu/);
            assert.equal(new URL(card.url).pathname, "/" + entry.page);
            assert.equal(card.tracks.length, 4);
            Object.values(entry.evidence).forEach((track, index) => {
                assert.ok(card.tracks[index].includes(track.status));
                assert.ok(card.tracks[index].includes(track.summary["zh-Hans"]));
            });
        }
        for (const [letter, method] of [["A", "tap"], ["S", "press"]]) {
            const jump = nav.getByRole("link", { name: letter, exact: true });
            const box = await jump.boundingBox();
            assert.ok(box.width >= 44 && box.height >= 44);
            if (method === "tap") await jump.tap();
            else await jump.press("Enter");
            await page.waitForURL("**#collanguage-cards-" + letter);
            assert.equal(await page.locator(":focus").getAttribute("id"), "collanguage-cards-" + letter);
            const group = page.locator("#collanguage-cards-" + letter).locator("..");
            const words = await group.locator("article").evaluateAll(nodes => nodes.map(card => card.dataset.authorEntry));
            const forms = words.map(id => byId.get(id).primary_mapping.source.word);
            assert.deepEqual(forms, [...forms].sort(new Intl.Collator("en", { sensitivity: "base" }).compare));
            if (letter === "A") assert.ok(forms.some(word => /^abhor$/i.test(word)));
            if (letter === "S") {
                const sky = group.locator("article").filter({ has: page.getByRole("heading", { name: /^sky ↔/i }) });
                await sky.locator("summary").click();
                assert.ok(await sky.locator("details").evaluate(node => node.open));
            }
        }
        const names = { en: "Jinkai Liu", "zh-Hans": "劉金凱", bilingual: "劉金凱 · Jinkai Liu" };
        for (const [width, mode] of [[320, "en"], [1280, "bilingual"], [390, "zh-Hans"]]) {
            await page.setViewportSize({ width, height: 844 });
            await chooseReaderLanguage(page, mode);
            assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
            const url = new URL(page.url());
            assert.equal(url.searchParams.get("ui"), mode);
            assert.equal(url.searchParams.get("check"), "kept");
            assert.equal(url.hash, "#collanguage-cards-S");
            assert.equal(await cards.count(), 42);
            const displayed = await page.locator("[data-collanguage-author]").evaluateAll(nodes => nodes.map(node => node.innerText.trim()));
            assert.deepEqual(displayed, Array(43).fill(names[mode]));
            const hero = page.locator("[data-collanguage-collection] .hero").first();
            assert.ok((await hero.ariaSnapshot()).includes(names[mode]));
            if (mode === "zh-Hans") {
                assert.doesNotMatch(await hero.ariaSnapshot(), /Jinkai Liu/);
                assert.equal(await hero.locator('[lang="zh-Hant"]:visible').innerText(), "劉金凱");
            }
            const entry = cards.first().getByRole("link", { name: /Read entry and sources|阅读词条与来源/ });
            await entry.click();
            assert.equal(new URL(page.url()).searchParams.get("ui"), mode);
            await page.goBack();
            assert.equal(await page.locator("[data-collanguage-author]").first().innerText(), names[mode]);
        }
        const skyGroupInView = () => {
            const node = document.querySelector("#collanguage-cards-S");
            const { top, bottom } = node.getBoundingClientRect();
            return top >= 0 && bottom <= innerHeight;
        };
        await page.goto(base + "/collanguage.html?ui=zh-Hans&check=kept#collanguage-cards-S");
        await page.waitForFunction(skyGroupInView);
        await page.reload();
        await page.waitForFunction(skyGroupInView);
        assert.equal(new URL(page.url()).hash, "#collanguage-cards-S");
    } finally {
        await page.close();
    }
    const fallback = await browser.newPage({ javaScriptEnabled: false });
    try {
        await fallback.goto(base + "/collanguage.html");
        assert.equal(await fallback.locator("article[data-author-entry]").count(), 42);
        await fallback.locator('a[href="#collanguage-cards-S"]').click();
        await fallback.waitForURL("**#collanguage-cards-S");
        await fallback.getByRole("heading", { name: /^sky ↔/i }).waitFor();
    } finally {
        await fallback.close();
    }
    const titles = await browser.newPage();
    try {
        for (const [mode, theme, heading, title] of [
            ["en", "navy", "Jinkai Liu’s Vocabulary", "Jinkai Liu’s Vocabulary"],
            ["zh-Hans", "light", "劉金凱词汇", "劉金凱词汇"],
            ["fr", "black", "Collection lexicale de Jinkai Liu", "Collection lexicale de Jinkai Liu"],
            ["bilingual", "abstract", "Jinkai Liu’s Vocabulary · 劉金凱词汇", "Jinkai Liu’s Vocabulary · 劉金凱词汇"],
        ]) {
            await titles.goto(base + "/collanguage.html?ui=" + mode + "&theme=" + theme);
            await titles.getByRole("heading", { level: 1, name: heading, exact: true }).waitFor();
            assert.equal(await titles.title(), (mode === "bilingual" ? title.replace(" · ", " | Unilanguage · ") : title) + " | Unilanguage");
        }
    } finally {
        await titles.close();
    }
    console.log("PASS: Collanguage 42 author cards retain attribution, evidence and source links; A/S touch and keyboard focus, deep link, reader modes, 320/390/1280px, and no-script.");
}

async function verifyReaderStylesheetUpgrade(browser, base) {
    const page = await browser.newPage({
        viewport: { width: 1750, height: 900 },
        extraHTTPHeaders: { "X-Test-Reader-Cache": "previous" },
    });
    try {
        await page.goto(base + "/reader-cache-fixture");
        assert.equal(await page.locator(".reader-navigation").evaluate(nav => getComputedStyle(nav).display), "flex");
        const stylesheet = page.waitForResponse(response => /\/css\/reader-interface\.[0-9a-f]{16}\.css$/.test(response.url()));
        await page.goto(base + "/index.html?ui=zh-Hans");
        const response = await stylesheet;
        assert.equal(response.status(), 200);
        const fingerprint = createHash("sha256").update(await response.body()).digest("hex").slice(0, 16);
        assert.equal(new URL(response.url()).pathname, "/css/reader-interface." + fingerprint + ".css");
        assert.equal(await page.locator('link[href="/css/reader-interface.css"], link[href="css/reader-interface.css"]').count(), 0);
        const nav = page.locator(".reader-navigation");
        assert.equal(await nav.evaluate(element => getComputedStyle(element).display), "grid");
        const reading = await nav.locator(".reader-navigation-reading").boundingBox();
        const preferences = await nav.locator(".reader-navigation-preferences").boundingBox();
        assert.ok(preferences.x >= reading.x + reading.width && preferences.y === reading.y);
        const modePicker = nav.locator(".reader-language");
        assert.equal(await modePicker.evaluate(element => getComputedStyle(element).flexDirection), "column");
        await page.goto(base + "/words/sky.html");
        assert.equal(await page.locator('link[href="../css/reader-interface.' + fingerprint + '.css"]').count(), 1);
    } finally {
        await page.close();
    }
    console.log("PASS: stale stable-URL stylesheet cannot supply the new reader, including nested reader pages.");
}

async function verifyVocabularyNavigationOrder(browser, base) {
    const page = await browser.newPage();
    const navigation = page.locator(".reader-navigation");
    const toggle = navigation.locator(".reader-navigation-toggle");
    const links = navigation.locator("#reader-navigation-links a");
    const submission = navigation.locator(".reader-submission-menu summary");
    const firstLanguage = navigation.locator(".reader-language button").first();
    const vocabulary = navigation.locator('a[href*="collanguage.html"]');
    const inspiration = navigation.locator('a[href*="inspiration.html"]');
    const art = navigation.locator('a[href*="art-associations.html"]');
    try {
        for (const theme of ["navy", "light", "warm", "abstract", "black"]) {
            for (const mode of ["bilingual", "en", "zh-Hans", "fr"]) {
                for (const width of [320, 390, 640, 641, 800, 801, 1280, 1440, 1750, 1920]) {
                    await page.setViewportSize({ width, height: 844 });
                    await page.goto(base + "/index.html?ui=" + mode + "&theme=" + theme);
                    await firstLanguage.waitFor();
                    if (width <= 640) {
                        assert.equal(await links.first().isVisible(), false);
                        assert.ok(await art.isVisible() && await inspiration.isVisible() && await submission.isVisible());
                        await toggle.press("Enter");
                    }
                    assert.equal(await vocabulary.count(), 1);
                    const paths = await links.evaluateAll(items => items.map(link => new URL(link.href).pathname));
                    assert.deepEqual(paths, ["/index.html", "/dictionary.html", "/book.html", "/semantic-mapper.html",
                        "/book.html", "/space-language.html", "/app/", "/collanguage.html"]);
                    assert.ok(await vocabulary.isVisible());
                    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
                    const controls = await navigation.locator(".reader-language button:not(.reader-chinese-variants button), .reader-submission-menu summary, .reader-appearance select")
                        .evaluateAll(nodes => nodes.map(node => {
                            const style = getComputedStyle(node);
                            return { background: style.backgroundColor, border: style.borderTopWidth, radius: style.borderRadius,
                                height: node.getBoundingClientRect().height, outline: style.outlineStyle, weight: Number(style.fontWeight),
                                decoration: style.textDecorationLine, selected: node.getAttribute("aria-pressed") === "true" };
                        }));
                    assert.equal(controls.length, 6);
                    for (const control of controls) {
                        assert.equal(control.background, "rgba(0, 0, 0, 0)");
                        assert.equal(control.border, "0px");
                        assert.equal(control.radius, "0px");
                        assert.equal(control.outline, "none");
                        assert.ok(control.height >= 44);
                    }
                    const active = controls.filter(control => control.selected);
                    assert.equal(active.length, 1);
                    assert.ok(active[0].weight >= 700 && active[0].decoration.includes("underline"));
                    const chrome = await navigation.evaluate(element => {
                        const style = getComputedStyle(element);
                        return [style.backgroundColor, style.borderTopWidth, style.borderRadius,
                            getComputedStyle(element, "::before").content];
                    });
                    assert.deepEqual(chrome, ["rgba(0, 0, 0, 0)", "0px", "0px", "none"]);
                    const reading = await navigation.locator(".reader-navigation-reading").boundingBox();
                    const participation = await navigation.locator(".reader-navigation-participation").boundingBox();
                    const preferences = await navigation.locator(".reader-navigation-preferences").boundingBox();
                    if (width >= 801) {
                        assert.ok(preferences.x >= reading.x + reading.width && preferences.y === reading.y);
                        const buttons = await navigation.locator(".reader-language button:not(.reader-chinese-variants button)").evaluateAll(items =>
                            items.map(item => ({ x: item.offsetLeft, y: item.getBoundingClientRect().top })));
                        assert.ok(buttons.every((button, i) => button.x === buttons[0].x && (!i || button.y > buttons[i - 1].y)));
                        const appearance = await navigation.locator(".reader-appearance").boundingBox();
                        assert.ok(appearance.y > buttons.at(-1).y);
                    } else {
                        assert.ok(participation.y >= reading.y + reading.height);
                        assert.ok(preferences.y >= participation.y + participation.height);
                    }
                    await links.nth(paths.length - 2).focus();
                    for (const next of [vocabulary, submission, art, inspiration, firstLanguage]) {
                        await page.keyboard.press("Tab");
                        assert.ok(await next.evaluate(element => element === document.activeElement));
                        if (next === submission || next === firstLanguage) {
                            assert.equal(await next.evaluate(element => getComputedStyle(element).outlineStyle), "solid");
                        }
                    }
                    assert.ok(await firstLanguage.evaluate(button => button === document.activeElement));
                }
            }
        }
    } finally {
        await page.close();
    }
    console.log("PASS: Separate reading, participation and preferences zones at 320–1920 px across the 640/641 and 800/801 boundaries across four modes and five themes, with desktop language stack and keyboard order.");
}

async function verifyNavigationTouchControls(browser, base) {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 }, hasTouch: true });
    try {
        await page.goto(base + "/index.html?ui=zh-Hans&theme=navy");
        const nav = page.locator(".reader-navigation");
        const summary = nav.locator(".reader-submission-menu summary");
        const appearance = nav.locator("[data-reader-theme-picker]");
        assert.equal(await summary.evaluate(el => getComputedStyle(el).display), "list-item");
        assert.equal(await appearance.evaluate(el => getComputedStyle(el).appearance), "auto");
        await summary.tap();
        assert.equal(await nav.locator(".reader-submission-links").getByRole("link").count(), 2);
        const french = nav.locator('button[data-reader-language="fr"]');
        await french.tap();
        assert.equal(await french.getAttribute("aria-pressed"), "true");
        await appearance.selectOption("warm");
        assert.equal(await page.locator("html").getAttribute("data-reader-theme"), "warm");
        await page.reload();
        assert.equal(await french.getAttribute("aria-pressed"), "true");
        assert.equal(await appearance.inputValue(), "warm");
    } finally {
        await page.close();
    }
    console.log("PASS: mobile touch opens the native submission menu, changes language and preserves the native appearance selection.");
}

async function verifySubmissionNavigation(browser, base) {
    const page = await browser.newPage();
    const nav = page.locator(".reader-navigation");
    const menu = nav.locator(".reader-submission-menu");
    const summary = menu.locator("summary");
    const choices = menu.getByRole("link");
    const toggle = nav.locator(".reader-navigation-toggle");
    const labels = {
        en: ["Contribute", "Submit research", "Suggest words, corrections and more"],
        "zh-Hans": ["投稿", "研究投稿", "新词、纠错等投稿"],
        fr: ["Contribuer", "Soumettre une recherche", "Proposer des mots, des corrections ou d’autres contributions"],
        bilingual: ["Contribute · 投稿", "Submit research · 研究投稿",
            "Suggest words, corrections and more · 新词、纠错等投稿"],
    };
    try {
        for (const theme of ["navy", "light", "warm", "abstract", "black"]) {
            for (const [mode, [label, research, general]] of Object.entries(labels)) {
                await page.goto(base + "/index.html?ui=" + mode + "&theme=" + theme);
                await summary.waitFor();
                assert.equal(await summary.innerText(), label);
                for (const width of [320, 390, 1280, 1920]) {
                    await page.setViewportSize({ width, height: 844 });
                    if (width < 640) assert.equal(await toggle.getAttribute("aria-expanded"), "false");
                    assert.ok(await summary.isVisible());
                    assert.equal(await choices.count(), 0);
                    await summary.press("Enter");
                    assert.equal(await choices.count(), 2);
                    for (const [name, path] of [[research, "/research-contribute.html"], [general, "/contribute.html"]]) {
                        const choice = menu.getByRole("link", {name, exact:true});
                        const url = new URL(await choice.getAttribute("href"), base);
                        assert.equal(url.pathname, path);
                        assert.equal(url.searchParams.get("ui"), mode);
                        assert.equal(url.searchParams.get("theme"), theme);
                    }
                    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
                    await page.keyboard.press("Tab");
                    assert.ok(await choices.first().evaluate(link => link === document.activeElement));
                    await page.keyboard.press("Tab");
                    assert.ok(await choices.last().evaluate(link => link === document.activeElement));
                    await page.keyboard.press("Escape");
                    assert.equal(await choices.count(), 0);
                    assert.ok(await summary.evaluate(button => button === document.activeElement));
                }
            }
        }
        await page.setViewportSize({width:390,height:844});
        await page.goto(base + "/index.html?ui=zh-Hans&theme=black");
        for (const [index, route] of [[0, "research-contribute.html"], [1, "contribute.html"]]) {
            if (!(await menu.evaluate(element => element.open))) await summary.press("Space");
            await choices.nth(index).click();
            await page.waitForURL("**/" + route + "?ui=zh-Hans&theme=black");
            await page.locator("form[data-reader-contribution]").waitFor();
            await page.reload();
            await page.locator("html[data-reader-language=zh-Hans][data-reader-theme=black]").waitFor();
            await page.goBack();
            await summary.waitFor();
            assert.equal(new URL(page.url()).search, "?ui=zh-Hans&theme=black");
        }
    } finally {
        await page.close();
    }
    const fallback = await browser.newPage({javaScriptEnabled:false, viewport:{width:320,height:844}});
    try {
        await fallback.goto(base + "/");
        const summary = fallback.locator(".reader-submission-menu summary");
        assert.equal(await summary.innerText(), labels.bilingual[0]);
        await summary.press("Enter");
        const links = fallback.locator(".reader-submission-menu").getByRole("link");
        assert.deepEqual(await links.evaluateAll(items => items.map(link => link.getAttribute("href"))),
            ["research-contribute.html", "contribute.html"]);
        assert.equal(await fallback.evaluate(() => document.documentElement.scrollWidth), 320);
    } finally {
        await fallback.close();
    }
    console.log("PASS: shared submission menu, four reading modes, five themes, four widths, keyboard, navigation history and no-script destinations.");
}

async function verifyMobileNavigation(browser, base) {
    const page = await browser.newPage();
    const navigation = page.locator(".reader-navigation");
    const toggle = navigation.locator(".reader-navigation-toggle");
    const links = navigation.locator("#reader-navigation-links a");
    const picker = navigation.locator(".reader-language");
    try {
        for (const width of [320, 390]) {
            await page.setViewportSize({ width, height: 844 });
            for (const mode of ["bilingual", "en", "zh-Hans"]) {
                await page.goto(base + "/collanguage.html?ui=" + mode + "&check=kept");
                await toggle.waitFor();
                assert.equal(await toggle.getAttribute("aria-controls"), "reader-navigation-links");
                assert.equal(await toggle.getAttribute("aria-expanded"), "false");
                assert.equal(await links.filter({visible:true}).count(), 0);
                assert.equal(await picker.locator(":scope > button, :scope > .reader-language-option > button").count(), 4);
                const title = await page.locator("main h1").boundingBox();
                assert.ok(title && title.y < 844, "Collanguage title starts in the first viewport");
                await toggle.focus();
                await page.keyboard.press("Space");
                assert.equal(await toggle.getAttribute("aria-expanded"), "true");
                assert.equal(await links.filter({visible:true}).count(), 8);
                assert.equal(await toggle.locator('span[lang="zh-Hans"]:visible').count(), mode === "en" ? 0 : 1);
                assert.equal(await links.first().locator('span[lang="zh-Hans"]:visible').count(), mode === "en" ? 0 : 1);
                assert.equal(await links.first().locator('span[lang="en"]:visible').count(), mode === "zh-Hans" ? 0 : 1);
                assert.match(await navigation.locator('a[aria-current="page"]').getAttribute("href"), /collanguage[.]html/);
                await page.keyboard.press("Tab");
                assert.ok(await links.first().evaluate(link => link === document.activeElement));
                await page.keyboard.press("Escape");
                assert.equal(await toggle.getAttribute("aria-expanded"), "false");
                assert.ok(await toggle.evaluate(button => button === document.activeElement));
                await page.keyboard.press("Enter");
                const next = mode === "en" ? "zh-Hans" : "en";
                await chooseReaderLanguage(page, next);
                assert.equal(await toggle.getAttribute("aria-expanded"), "true");
                assert.equal(new URL(page.url()).searchParams.get("check"), "kept");
                assert.ok((await links.evaluateAll(items => items.map(link => new URL(link.href).searchParams.get("ui"))))
                    .every(value => value === next));
                await links.first().focus();
                await page.keyboard.press("Enter");
                await page.waitForURL("**/index.html?ui=" + next);
                assert.equal(await toggle.getAttribute("aria-expanded"), "false");
            }
        }
        await page.setViewportSize({ width: 1280, height: 844 });
        assert.equal(await toggle.isVisible(), false);
        assert.equal(await links.filter({visible:true}).count(), 8);

        await page.route("**/collanguage.html?ui=bilingual&fixture=1", async route => {
            const response = await route.fetch();
            const html = (await response.text()).replace("</main>", `
                <p><label id="reader-test-label" for="reader-test-query"
                    data-reader-en="Read &lt;example&gt;" data-reader-zh="阅读示例">Read example</label>
                <input id="reader-test-query" data-reader-en="Type here" data-reader-zh="在此输入"></p>
                <select aria-label="Example"><option value="example"
                    data-reader-en="Example" data-reader-zh="示例">Example</option></select></main>`);
            await route.fulfill({ response, body: html });
        });
        await page.goto(base + "/collanguage.html?ui=bilingual&fixture=1");
        const label = page.locator("#reader-test-label");
        assert.deepEqual(await label.locator(":scope > span").allTextContents(), ["Read <example>", " · ", "阅读示例"]);
        assert.equal(await label.locator('[lang="zh-Hans"]').innerText(), "阅读示例");
        assert.equal(await page.locator("#reader-test-query").getAttribute("placeholder"), "Type here · 在此输入");
        assert.equal(await page.locator('option[value="example"]').innerText(), "Example · 示例");
        assert.equal(await page.locator("head title *, option[value=example] *").count(), 0);
        await chooseReaderLanguage(page, "zh-Hans");
        assert.equal(await label.getAttribute("lang"), "zh-Hans");
        assert.equal(await label.textContent(), "阅读示例");
        assert.equal(await label.locator("span").count(), 0);
        await picker.locator('[data-reader-language="bilingual"]').click();
        assert.equal(await label.locator('[lang="zh-Hans"]').count(), 1);
    } finally {
        await page.close();
    }
    const fallback = await browser.newPage({ javaScriptEnabled: false, viewport: { width: 320, height: 844 } });
    try {
        await fallback.goto(base + "/collanguage.html");
        assert.equal(await fallback.locator(".reader-navigation-toggle").isVisible(), false);
        assert.equal(await fallback.locator("#reader-navigation-links").getByRole("link").count(), 8);
        await fallback.locator(".reader-navigation a[href='index.html']").click();
        await fallback.waitForURL("**/index.html");
    } finally {
        await fallback.close();
    }
    console.log("PASS: narrow navigation in three modes, keyboard and focus, URL persistence, desktop, localized text markup and no-script fallback.");
}

async function verifyHomeIntroduction(browser, base) {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
    const descriptions = {
        en: ["English", "Unilanguage builds rules, validated data and evaluation standards for cross-language semantic mapping."],
        "zh-Hans": ["中文", "Unilanguage 为跨语言语义映射建立规则、可验证数据与评测标准。"],
        fr: ["Français", "Unilanguage élabore des règles, constitue des jeux de données validés et définit des normes d’évaluation pour la mise en correspondance sémantique entre les langues."],
    };
    try {
        const intro = page.locator(".hero .home-introduction");
        const guide = page.locator(".hero + .home-browse-guide");
        const participation = page.locator(".home-site-directory + .home-participation");
        const directory = page.locator(".home-browse-guide + .home-site-directory");
        const directoryPaths = [
            "/dictionary.html", "/book.html", "/semantic-mapper.html", "/collanguage.html",
            "/data-foundation.html", "/protocol.html", "/hypothesis-lab.html", "/translation-protocol.html",
            "/graph.html", "/book.html#learning-title", "/space-language.html", "/app/", "/art-associations.html", "/inspiration.html", "/community-research.html", "/research-contribute.html", "/contribute.html",
        ];
        const nav = page.locator(".reader-navigation");
        const toggle = nav.locator(".reader-navigation-toggle");
        const extraLinks = [
            ["/inspiration.html", ["Inspiration Square", "灵感广场", "Place des idées"]],
            ["/art-associations.html", ["Art Associations", "艺术联想", "Associations artistiques"]],
        ];
        const links = guide.getByRole("link");
        const expectedRoutes = ["/book.html", "/collanguage.html", "/semantic-mapper.html"];
        for (const theme of ["navy", "light", "warm", "abstract", "black"]) {
            await page.goto(base + "/index.html?theme=" + theme + "&ui=bilingual");
            for (const mode of ["bilingual", "fr", "en", "zh-Hans"]) {
                await chooseReaderLanguage(page, mode);
                assert.equal(await page.locator("html").getAttribute("lang"), mode === "bilingual" ? "en" : mode);
                assert.equal(await page.locator("html").getAttribute("data-reader-theme"), theme);
                const hero = page.locator("main .hero").first();
                const mainHeading = page.getByRole("heading", { level: 1 });
                assert.equal(await mainHeading.count(), 1);
                assert.equal((await mainHeading.innerText()).trim(), "Unilanguage");
                const brand = hero.locator("h1 + .home-brand");
                const withChinese = mode === "zh-Hans" || mode === "bilingual";
                assert.equal(await brand.innerText(), withChinese ? "Collanguage · 通语" : "Collanguage");
                assert.equal(await brand.getByRole("link").count(), 0);
                const credit = hero.locator(".home-brand-credit");
                const credits = {
                    en: "Name coined by Jinkai Liu", "zh-Hans": "名称由劉金凱创制",
                    fr: "Nom créé par Jinkai Liu", bilingual: "Name coined by Jinkai Liu · 名称由劉金凱创制",
                };
                assert.equal(await credit.innerText(), credits[mode]);
                await hero.locator(".home-brand-credit + .subtitle").waitFor();
                const blackOption = page.locator('[data-reader-theme-picker] option[value="black"]');
                const blackLabel = { bilingual: "Black · 黑色", fr: "Noir", en: "Black", "zh-Hans": "黑色" };
                assert.equal(await blackOption.textContent(), blackLabel[mode]);
                const languages = mode === "bilingual" ? ["en", "zh-Hans"] : [mode];
                assert.equal(await guide.getByRole("article").count(), 3);
                const directoryLinks = await directory.getByRole("link").all();
                assert.equal(directoryLinks.length, directoryPaths.length);
                for (const [index, link] of directoryLinks.entries()) {
                    const url = new URL(await link.getAttribute("href"), base);
                    assert.equal(url.pathname + url.hash, directoryPaths[index]);
                    assert.equal(url.searchParams.get("ui"), mode);
                    assert.equal(url.searchParams.get("theme") ?? "navy", theme);
                }
                for (const item of await directory.locator("h2, h3, p").all()) {
                    assert.deepEqual(await item.locator("[data-reader-text] > [lang]:visible").evaluateAll(parts =>
                        parts.map(part => part.lang)), languages);
                }
                const vocabularyLabels = {
                    en: "Jinkai Liu’s Vocabulary", "zh-Hans": "劉金凱词汇", fr: "Collection lexicale de Jinkai Liu",
                    bilingual: "Jinkai Liu’s Vocabulary · 劉金凱词汇",
                };
                await guide.getByRole("link", { name: vocabularyLabels[mode], exact: true }).waitFor();
                assert.equal(await page.locator('.reader-navigation a[href*="collanguage.html"]').innerText(),
                    vocabularyLabels[mode]);
                await participation.getByRole("heading", { name: vocabularyLabels[mode], exact: true }).waitFor();
                assert.equal(await participation.getByRole("article").count(), 4);
                assert.equal(await participation.locator("form, input, button, [contenteditable]").count(), 0);
                const notices = {
                    en: /Formal research submissions and editorial suggestions go to private review first/,
                    "zh-Hans": /正式研究投稿和编辑建议先交由编辑私下审核/,
                    fr: /Les recherches et les suggestions éditoriales passent d’abord par un examen privé/,
                };
                for (const lang of languages) {
                    await participation.getByText(notices[lang]).waitFor();
                }
                for (const item of await participation.locator("h2, h3, p").filter({hasNot: page.locator('a[href*="community-research"]')}).all()) {
                    assert.deepEqual(await item.locator("[data-reader-text] > [lang]:visible").evaluateAll(parts =>
                        parts.map(part => part.lang)), languages);
                }
                const formLink = participation.locator('a.btn[href*="contribute.html"]');
                const contribution = new URL(await formLink.getAttribute("href"), base);
                assert.equal(contribution.searchParams.get("ui"), mode);
                assert.equal(contribution.searchParams.get("theme") ?? "navy", theme);
                for (const route of ["community-research.html", "research-contribute.html"]) {
                    const link = participation.locator('a[href*="' + route + '"]');
                    const url = new URL(await link.getAttribute("href"), base);
                    assert.equal(url.pathname, "/" + route);
                    assert.equal(url.searchParams.get("ui"), mode);
                    assert.equal(url.searchParams.get("theme") ?? "navy", theme);
                    assert.deepEqual(await link.locator("[data-reader-text] > [lang]:visible").evaluateAll(parts =>
                        parts.map(part => part.lang)), languages);
                }
                const offlineLink = participation.locator('a[href*="#community"]');
                const exercise = new URL(await offlineLink.getAttribute("href"), base);
                assert.equal(exercise.pathname, "/space-language.html");
                assert.equal(exercise.hash, "#community");
                assert.equal(exercise.searchParams.get("ui"), mode);
                assert.equal(exercise.searchParams.get("theme") ?? "navy", theme);
                assert.deepEqual(await guide.locator("h2 [lang]:visible").evaluateAll(parts =>
                    parts.map(part => part.lang)), languages);
                for (const paragraph of await guide.locator("article p").all()) {
                    assert.deepEqual(await paragraph.locator("[lang]:visible").evaluateAll(parts =>
                        parts.map(part => part.lang)), languages);
                }
                for (const [index, link] of (await links.all()).entries()) {
                    const url = new URL(await link.getAttribute("href"), base);
                    assert.equal(url.pathname, expectedRoutes[index]);
                    assert.equal(url.searchParams.get("ui"), mode);
                    assert.equal(url.searchParams.get("theme") ?? "navy", theme);
                }
                assert.deepEqual(await intro.locator(":scope > div:visible").evaluateAll(panels =>
                    panels.map(panel => panel.lang)), languages);
                for (const lang of languages) {
                    const panel = intro.locator(':scope > div[lang="' + lang + '"]');
                    const [label, description] = descriptions[lang];
                    await panel.getByText(label, { exact: true }).waitFor();
                    await panel.getByText(description, { exact: true }).waitFor();
                }
                if (mode === "fr") {
                    await page.locator(".hero").getByRole("link", { name: "Saisir un mot →", exact: true }).waitFor();
                    assert.equal(await page.title(), "Protocole linguistique sémantique | Unilanguage");
                }
                for (const width of [320, 390, 1280, 1920]) {
                    await page.setViewportSize({ width, height: 900 });
                    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
                    const isMobile = width <= 640;
                    if (isMobile) await toggle.press("Enter");
                    for (const [route, [en, zh, fr]] of extraLinks) {
                        const label = { en, "zh-Hans": zh, fr, bilingual: en + " · " + zh }[mode];
                        const link = nav.getByRole("link", { name: label, exact: true });
                        const url = new URL(await link.getAttribute("href"), base);
                        assert.equal(url.pathname, route);
                        assert.equal(url.searchParams.get("ui"), mode);
                        assert.equal(url.searchParams.get("theme") ?? "navy", theme);
                        const bounds = await link.boundingBox();
                        assert.ok(bounds && bounds.x >= 0 && bounds.x + bounds.width <= width);
                    }
                    assert.equal(await nav.locator("#reader-navigation-links").getByRole("link").count(), 8);
                    assert.ok(await nav.locator(".reader-submission-menu summary").isVisible());
                    if (isMobile) await toggle.press("Escape");
                    const columns = await intro.evaluate(el => getComputedStyle(el).gridTemplateColumns.split(/\s+/).length);
                    const layout = await guide.evaluate(section => {
                        const { left, right, width } = section.getBoundingClientRect();
                        return { left, right, width, columns: getComputedStyle(section.querySelector(".cards"))
                            .gridTemplateColumns.split(/\s+/).length };
                    });
                    assert.equal(layout.columns, width >= 1280 ? 3 : 1);
                    const participationColumns = await participation.locator(".cards").evaluate(cards =>
                        getComputedStyle(cards).gridTemplateColumns.split(/\s+/).length);
                    assert.equal(participationColumns, width >= 1280 ? 2 : 1);
                    const directoryColumns = await directory.getByRole("list").evaluate(list =>
                        getComputedStyle(list).gridTemplateColumns.split(/\s+/).length);
                    assert.equal(directoryColumns, width >= 1280 ? 3 : 1);
                    assert.ok(layout.width <= 1240 && Math.abs(layout.left - (width - layout.right)) <= 1);
                    assert.equal(columns, mode === "bilingual" && width >= 1280 ? 2 : 1);
                }
            }
        }
        await page.setViewportSize({ width: 390, height: 844 });
        for (const [route, label] of [[extraLinks[0][0], "灵感广场"], [extraLinks[1][0], "艺术联想"]]) {
            await page.goto(base + "/index.html?ui=zh-Hans&theme=light");
            await toggle.press("Enter");
            await nav.getByRole("link", { name: label, exact: true }).press("Enter");
            await page.waitForURL(base + route + "?ui=zh-Hans&theme=light");
        }
        for (const destination of directoryPaths) {
            const url = new URL(destination, base);
            const response = await page.goto(url.href);
            assert.equal(response.status(), 200, destination);
            if (url.hash) await page.locator(url.hash).waitFor();
        }
    } finally {
        await page.close();
    }
    const fallback = await browser.newPage({ javaScriptEnabled: false });
    try {
        await fallback.goto(base + "/index.html?ui=fr");
        assert.equal(await fallback.locator(".home-brand").innerText(), "Collanguage · 通语");
        assert.equal(await fallback.locator(".home-brand-credit").innerText(), "Name coined by Jinkai Liu · 名称由劉金凱创制");
        assert.equal(await fallback.locator(".home-browse-guide h3 [lang]:visible").count(), 6);
        const navLinks = fallback.locator(".reader-navigation-participation");
        assert.equal(await navLinks.getByRole("link").count(), 2);
        for (const [label, href] of [["Inspiration Square · 灵感广场", "inspiration.html"], ["Art Associations · 艺术联想", "art-associations.html"]]) {
            assert.equal(await navLinks.getByRole("link", { name: label, exact: true }).getAttribute("href"), href);
        }
        assert.equal(await fallback.locator(".home-site-directory").getByRole("link").count(), 17);
        assert.equal(await fallback.locator(".home-site-directory h3 [lang]:visible").count(), 34);
        await fallback.locator(".home-site-directory").getByText(/本站目前没有独立的人工智能工具/).waitFor();
        assert.equal(await fallback.locator(".home-site-directory").getByRole("link", {name: /AI tools|人工智能工具/}).count(), 0);
        const participation = fallback.locator(".home-participation");
        await participation.getByText(/Formal research submissions and editorial suggestions go to private review first/).waitFor();
        await participation.getByText(/正式研究投稿和编辑建议先交由编辑私下审核/).waitFor();
        assert.equal(await fallback.locator(".home-browse-guide").getByRole("link").count(), 3);
        assert.deepEqual(await fallback.locator(".home-introduction > div:visible").evaluateAll(panels =>
            panels.map(panel => panel.lang)), ["en", "zh-Hans"]);
        await participation.locator('a[href*="#community"]').click();
        await fallback.locator("#community").waitFor();
        assert.equal(new URL(fallback.url()).hash, "#community");
    } finally {
        await fallback.close();
    }
    console.log("PASS: homepage introduction, browse guide, all 17 site destinations and participation in four language modes and five palettes, 320/390/1280/1920 px, and bilingual no-script fallback.");
}

async function verifyReaderAppearance(browser, base) {
    const page = await browser.newPage({ viewport: { width: 1920, height: 1000 } });
    const modes = [
        ["bilingual", "navy", /Appearance.*外观/],
        ["en", "light", "Appearance"],
        ["zh-Hans", "warm", "外观"],
        ["fr", "abstract", "Apparence"],
        ["fr", "black", "Apparence"],
    ];
    try {
        for (const [mode, theme, label] of modes) {
            await page.goto(base + "/book.html?ui=" + mode + "&theme=" + theme);
            const picker = page.getByRole("combobox", { name: label, exact: true });
            assert.equal(await picker.inputValue(), theme);
            assert.equal(await page.locator("html").getAttribute("data-reader-theme"), theme);
            if (theme === "abstract") {
                assert.match(await page.locator("body").evaluate(element => getComputedStyle(element).backgroundImage),
                    /radial-gradient.*radial-gradient.*linear-gradient/);
            }
            await page.locator("#book-controls").waitFor();
            for (const width of [320, 390, 1280, 1920]) {
                await page.setViewportSize({ width, height: 1000 });
                const sizes = await page.evaluate(() => {
                    const main = document.querySelector("main[data-reader-layout]").getBoundingClientRect();
                    return [document.documentElement.scrollWidth, main.left, main.width,
                        document.querySelector(".reader-navigation").getBoundingClientRect().left];
                });
                assert.equal(sizes[0], width);
                assert.ok(sizes[1] >= 12 && sizes[2] <= 1240);
                assert.equal(sizes[1], sizes[3]);
            }
            const contrast = await page.evaluate(() => {
                function luminance(color) {
                    const rgb = color.match(/[\d.]+/g).slice(0, 3).map(value => {
                        const channel = Number(value) / 255;
                        return channel <= .04045 ? channel / 12.92 : ((channel + .055) / 1.055) ** 2.4;
                    });
                    return .2126 * rgb[0] + .7152 * rgb[1] + .0722 * rgb[2];
                }
                const ratio = (a, b) => {
                    const [dark, light] = [luminance(a), luminance(b)].sort((a, b) => a - b);
                    return (light + .05) / (dark + .05);
                };
                const style = selector => getComputedStyle(document.querySelector(selector));
                const canvas = style("body").backgroundColor;
                const picker = style("[data-reader-theme-picker]");
                const card = style("#book-comparison .book-item");
                return [
                    ratio(style(".reader-navigation a").color, canvas),
                    ratio(picker.color, canvas),
                    ratio(card.color, card.backgroundColor),
                    ratio(style(".reader-language button:not(.reader-chinese-variants button)[aria-pressed=true]").color, canvas),
                    ratio(style(".reader-submission-menu summary").color, canvas),

                ];
            });
            for (const value of contrast) assert.ok(value >= 4.5, theme + " text contrast: " + value);
        }
        for (const [route, theme] of [
            ["index.html", "navy"], ["dictionary.html", "light"], ["collanguage.html", "abstract"],
            ["semantic-mapper.html?q=sky", "black"], ["hypothesis-lab.html", "navy"],
            ["experiments/001a-m-human.html", "light"], ["space-language.html", "abstract"],
            ["protocol/protocol.space.html", "warm"], ["words/sky.html#word-source-archive", "light"],
        ]) {
            for (const width of [320, 1920]) {
                await page.setViewportSize({ width, height: 1000 });
                const url = new URL(route, base + "/");
                url.searchParams.set("theme", theme);
                await page.goto(url.href);
                const bounds = await page.evaluate(() => {
                    const box = selector => document.querySelector(selector)?.getBoundingClientRect();
                    const main = box("main[data-reader-layout]");
                    return [document.documentElement.scrollWidth, main.left, main.width,
                        box(".reader-navigation").left, box(".reader-guide")?.left];
                });
                assert.equal(bounds[0], width, route);
                assert.ok(bounds[1] >= 12 && bounds[2] <= 1240, route);
                assert.equal(bounds[1], bounds[3], route);
                if (bounds[4] !== undefined) assert.equal(bounds[1], bounds[4], route);
            }
        }

        await page.goto(base + "/index.html?ui=fr&theme=black");
        const picker = page.getByRole("combobox", { name: "Apparence", exact: true });
        await picker.focus();
        assert.ok(await picker.evaluate(el => el.matches(":focus-visible")));
        const focusContrast = await picker.evaluate(el => {
            const value = color => color.match(/[\d.]+/g).slice(0, 3).map(c => Number(c) / 255)
                .map(c => c <= .04045 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4)
                .reduce((l, c, i) => l + c * [.2126, .7152, .0722][i], 0);
            const a = value(getComputedStyle(el).outlineColor);
            const b = value(getComputedStyle(document.body).backgroundColor);
            return (Math.max(a, b) + .05) / (Math.min(a, b) + .05);
        });
        assert.ok(focusContrast >= 3);
        await page.keyboard.press("Home");
        await page.locator("html[data-reader-theme=navy]").waitFor();
        await page.keyboard.press("End");
        await page.locator("html[data-reader-theme=black]").waitFor();
        await page.getByRole("button", { name: "English", exact: true }).click();
        assert.equal(await page.locator("[data-reader-theme-picker]").inputValue(), "black");
        await page.goto(base + "/semantic-mapper.html?q=sky");
        await page.locator("html[data-reader-language=en][data-reader-theme=black]").waitFor();
        await page.reload();
        await page.locator("html[data-reader-language=en][data-reader-theme=black]").waitFor();
        assert.equal(new URL(page.url()).searchParams.get("q"), "sky");
        await page.goto(base + "/dictionary.html");
        await page.locator("html[data-reader-language=en][data-reader-theme=black]").waitFor();
        await page.getByRole("combobox", { name: "Appearance", exact: true }).selectOption("navy");
        await page.reload();
        await page.locator("html[data-reader-theme=navy]").waitFor();
    } finally {
        await page.close();
    }
    const blocked = await browser.newPage();
    try {
        await blocked.addInitScript(() => {
            Object.defineProperty(window, "localStorage", { get() { throw new Error("Storage unavailable"); } });
        });
        await blocked.goto(base + "/index.html?ui=fr");
        await blocked.getByRole("combobox", { name: "Apparence", exact: true }).selectOption("warm");
        await blocked.locator(".reader-navigation a[href*='book.html?']:not([href*='#'])").click();
        assert.equal(new URL(blocked.url()).searchParams.get("theme"), "warm");
        await blocked.reload();
        await blocked.locator("html[data-reader-language=fr][data-reader-theme=warm]").waitFor();
    } finally {
        await blocked.close();
    }
    console.log("PASS: centered reader layouts, five translated appearance options, theme contrast, keyboard reset, persistence, and storage-blocked navigation.");
}

async function verifyFrenchReader(browser, base) {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
    try {
        await page.goto(base + "/index.html?ui=en");
        const toggle = page.locator(".reader-navigation-toggle");
        await toggle.focus();
        await page.keyboard.press("Enter");
        await page.getByRole("button", { name: "Français", exact: true }).focus();
        await page.keyboard.press("Enter");
        assert.equal(await page.locator("html").getAttribute("lang"), "fr");
        assert.equal(await page.title(), "Protocole linguistique sémantique | Unilanguage");
        await page.getByRole("navigation", { name: "Navigation du site", exact: true })
            .getByRole("link", { name: "Explorateur du Livre des langues", exact: true }).click();
        await page.waitForURL("**/book.html?ui=fr");
        const query = page.getByRole("searchbox", { name: "Mot ou forme attestée" });
        await query.fill("ciel");
        await page.locator("#book-status").getByText(/fiche.*correspondante/).waitFor();
        await page.locator("#book-left").selectOption({ label: "SKY · 天空" });
        const result = page.locator("#book-comparison article").first();
        await result.getByText("Traduction usuelle", { exact: false }).first().waitFor();
        await result.getByText("Éléments de preuve par catégorie", { exact: true }).click();
        await result.getByText("Lire le texte original (sans traduction française)", { exact: true }).first().waitFor();
        await query.fill("zzzz-not-recorded");
        await page.getByText(/Aucune fiche correspondante/).waitFor();
        const bookSelection = await page.locator("#book-left").inputValue();
        await toggle.click();
        await page.getByRole("button", { name: "English", exact: true }).click();
        await page.getByRole("button", { name: "Français", exact: true }).click();
        assert.equal(await query.inputValue(), "zzzz-not-recorded");
        assert.equal(await page.locator("#book-left").inputValue(), bookSelection);
        await page.reload();
        await query.waitFor();
        await page.goto(base + "/dictionary.html");
        await page.getByRole("heading", { name: "Dictionnaire", level: 1 }).waitFor();
        await page.getByRole("textbox", { name: "Recherche dans le dictionnaire" }).fill("sky");
        await page.locator("#dictMessage").getByText(/Fiches du Livre des langues/).waitFor();
        await page.goto(base + "/collanguage.html");
        await page.getByRole("heading", { name: "Fiches du Livre des langues de cet auteur" }).waitFor();
        await page.getByText("Jinkai Liu", { exact: true }).first().waitFor();
        await page.goto(base + "/semantic-mapper.html?q=zzzz-not-recorded&ui=fr");
        await page.getByText("Aucun candidat actif ni fiche du Livre des langues pour « zzzz-not-recorded ».", { exact: true }).waitFor();
        await page.locator("#languageBrowseTitle").getByText("Parcourir par langue", { exact: true }).waitFor();
        await page.goto(base + "/space-language.html?ui=fr");
        await page.getByRole("heading", { name: "Registre du patrimoine des symboles" }).waitFor();
        await page.getByLabel("Relation proposée").selectOption("inside");
        await page.getByRole("combobox", { name: "Marque", exact: true }).selectOption("▲");
        await page.locator("#symbol-description").getByText("Symbole candidat original, non testé. Triangle à l’intérieur d’un cadre.").waitFor();
        await page.getByText(/Consultable dans un navigateur/).waitFor();
        const modes = ["en", "zh-Hans", "bilingual", "fr"];
        for (const path of ["/book.html", "/dictionary.html", "/collanguage.html", "/semantic-mapper.html"]) {
            await page.goto(base + path + "?ui=fr");
            for (const width of [320, 390, 1280]) {
                await page.setViewportSize({ width, height: 844 });
                assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width, path);
            }
        }
        for (const mode of modes) {
            await page.goto(base + "/space-language.html?ui=" + mode);
            assert.equal(await page.locator("html").getAttribute("lang"), mode === "bilingual" ? "en" : mode);
            for (const width of [320, 390, 1280]) {
                await page.setViewportSize({ width, height: 844 });
                assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
            }
        }
    } finally {
        await page.close();
    }
    const fallback = await browser.newPage({ javaScriptEnabled: false });
    try {
        await fallback.goto(base + "/book.html?ui=fr");
        await fallback.getByText(/La recherche et la comparaison interactives nécessitent JavaScript/).waitFor();
        assert.equal(await fallback.getByRole("button", { name: "Français", exact: true }).count(), 0);
    } finally {
        await fallback.close();
    }
    console.log("PASS: French interface, keyboard, four modes, persistence, original research, Explorer, Dictionary, Mapper, Space lab and no-script.");
}

async function verifySpaceLanguageNavigation(browser, base) {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
    try {
        const shared = page.locator("#reader-navigation-links");
        const toggle = page.locator(".reader-navigation-toggle");
        const contents = page.locator('nav[aria-labelledby="initiative-sections-nav"]');
        for (const [mode, title] of [["en", "Space Language"], ["zh-Hans", "航天语言"], ["bilingual", "Space Language · 航天语言"]]) {
            await page.goto(base + "/index.html?ui=" + mode);
            await toggle.focus();
            await page.keyboard.press("Enter");
            const label = mode === "bilingual" ? /^Space Language\s*·?\s*航天语言$/ : title;
            const space = shared.getByRole("link", { name: label, exact: true });
            assert.equal(await space.count(), 1);
            assert.equal(await shared.locator('a[href*="space-discussion"]').count(), 0);
            await space.focus();
            await page.keyboard.press("Enter");
            await page.getByRole("heading", { name: mode === "bilingual" ? /Space Language.*航天语言/ : title, level: 1, exact: true }).waitFor();
            assert.equal(await page.title(), mode === "bilingual"
                ? "Space Language | Unilanguage · 航天语言 | Unilanguage" : title + " | Unilanguage");
            const contentsName = mode === "en" ? "Space Language sections"
                : mode === "zh-Hans" ? "航天语言栏目" : /Space Language sections.*航天语言栏目/;
            await page.getByRole("navigation", { name: contentsName, exact: true }).waitFor();
            assert.equal(await contents.getByRole("link").count(), 5);
            for (const width of [320, 390, 1280]) {
                await page.setViewportSize({ width, height: 844 });
                assert.deepEqual(await page.evaluate(() => [document.documentElement.scrollWidth, document.documentElement.clientWidth]), [width, width]);
            }
            await page.setViewportSize({ width: 390, height: 844 });
            await contents.locator('a[href="#symbol-lab"]').click();
            assert.equal(new URL(page.url()).hash, "#symbol-lab");
            await contents.locator('a[href*="space-discussion"]').click();
            await page.waitForURL("**/space-discussion.html?ui=" + mode);
            await page.reload();
            await page.locator('html[data-reader-language="' + mode + '"]').waitFor();
            assert.equal(await shared.locator('a[aria-current="true"][href*="space-language"]').count(), 1);
            assert.equal(await page.locator("form, [contenteditable]").count(), 0);
            await toggle.click();
            await shared.getByRole("link", { name: label, exact: true }).click();
            await page.waitForURL("**/space-language.html?ui=" + mode);
        }
    } finally {
        await page.close();
    }

    const fallback = await browser.newPage({ javaScriptEnabled: false, viewport: { width: 390, height: 844 }, reducedMotion: "reduce" });
    try {
        await fallback.goto(base + "/index.html");
        await fallback.locator(".reader-navigation").getByRole("link", { name: /Space Language.*航天语言/ }).click();
        await fallback.getByRole("heading", { name: /Space Language.*航天语言/, level: 1 }).waitFor();
        assert.equal(await fallback.title(), "Space Language · 航天语言 | Unilanguage");
        const contents = fallback.getByRole("navigation", { name: /Space Language sections.*航天语言栏目/ });
        assert.equal(await contents.getByRole("link").count(), 5);
        await contents.locator('a[href="#heritage"]').click();
        await fallback.locator("#heritage").getByRole("heading", { name: /Symbol Heritage Registry.*符号遗产登记库/ }).waitFor();
        await contents.locator('a[href="space-discussion.html"]').focus();
        await fallback.keyboard.press("Enter");
        await fallback.getByText(/目前尚未收录社区词汇建议/).waitFor();
    } finally {
        await fallback.close();
    }
    console.log("PASS: one Space Language navigation entry, five original destinations, keyboard, three languages with reload, 320/390/1280px, and no-script discussion fallback.");
}

async function verifyYunnanYiGuide(browser, base) {
  const headings = {
    en:"Standardized Yunnan Yi", "zh-Hans":"云南规范彝文", "zh-Hant":"雲南規範彝文",
    fr:"Écriture yi normalisée du Yunnan", bilingual:/Standardized Yunnan Yi.*云南规范彝文/,
  };
  for (const [mode, name] of Object.entries(headings)) {
    const page = await browser.newPage({viewport:{width:390,height:844}});
    try {
      await page.goto(base + "/yi-preparation.html?ui="+mode+"&theme=black");
      await page.locator('html[data-reader-language="'+mode+'"]').waitFor({state:"attached"});
      await page.locator('.yi-preparation a[href*="yunnan-yi"]').press("Enter");
      await page.getByRole("heading",{name,level:1,exact:true}).waitFor();
      assert.equal(new URL(page.url()).searchParams.get("theme"),"black");
      const guide = page.locator("article.yi-preparation");
      for (const id of ["history","repertoire","encoding","design","sources"]) {
        assert.equal(await guide.locator("#yunnan-yi-"+id).count(),1);
      }
      assert.match(await guide.innerText(),/2[ ,]?536/);
      assert.equal(await guide.locator('[lang="ii"]').count(),0);
      for (const width of [320,390,1280]) {
        await page.setViewportSize({width,height:844});
        assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),width);
      }
    } finally { await page.close(); }
  }
  const fallback = await browser.newPage({javaScriptEnabled:false});
  try {
    await fallback.goto(base+"/space-language.html#heritage-yi-yunnan");
    await fallback.locator('#heritage-yi-yunnan a[href="yunnan-yi.html"]').press("Enter");
    await fallback.getByText(/1987 年，云南省政府批准试行/).waitFor();
    await fallback.locator('a[href*="yizuren.com/book/sxdt/46353"]').waitFor();
    await fallback.locator('a[href="yi-preparation.html"]').last().waitFor();
  } finally { await fallback.close(); }
  console.log("PASS: Yunnan Yi sources and distinct reading route in five modes, keyboard, three widths and no-script fallback.");
}

async function verifyYiPreparation(browser, base) {
  for (const [mode, width] of [["bilingual", 320], ["en", 1280], ["zh-Hans", 390], ["zh-Hans", 1280], ["zh-Hant", 390], ["fr", 320]]) {
    const page = await browser.newPage({ viewport: { width, height: 844 } });
    try {
      await page.goto(base + "/?ui=" + mode + "&theme=black");
      await page.locator('html[data-reader-language="' + mode + '"]').waitFor({ state: "attached" });
      const preferences = page.locator(".reader-navigation-preferences");
      assert.equal(await preferences.locator(".reader-language button:not(.reader-chinese-variants button)").count(), 4);
      const link = preferences.locator(".reader-yi-preparation-link a");
      if (mode === "zh-Hans") assert.equal((await link.innerText()).trim(), "彝文");
      await link.press("Enter");
      await page.waitForURL("**/yi-preparation.html?ui=" + mode + "&theme=black");
      const regions = page.locator(".reader-yi-regions:visible");
      const sichuan = regions.locator('a[href*="yi-preparation.html"]');
      const yunnan = regions.locator('a[href*="yunnan-yi.html"]');
      await sichuan.waitFor();
      assert.equal(await sichuan.getAttribute("aria-current"), "page");
      assert.equal(await link.getAttribute("aria-current"), null);
      assert.equal(await yunnan.getAttribute("aria-current"), null);
      if (mode === "zh-Hans") {
        assert.equal(await sichuan.innerText(), "四川");
        assert.equal(await yunnan.innerText(), "云南");
      }
      for (const region of [sichuan, yunnan]) {
        const box = await region.boundingBox();
        assert.ok(box.width >= 44 && box.height >= 44);
        assert.equal(await region.evaluate(el => getComputedStyle(el).borderTopWidth), "0px");
      }
      await yunnan.press("Enter");
      await page.waitForURL("**/yunnan-yi.html?ui=" + mode + "&theme=black");
      assert.equal(await yunnan.getAttribute("aria-current"), "page");
      assert.equal(await sichuan.getAttribute("aria-current"), null);
      assert.equal(await page.locator("main [lang=ii]").count(), 0);
      await page.reload();
      await page.locator('html[data-reader-language="' + mode + '"][data-reader-theme="black"]').waitFor();
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
      if (process.env.YI_SCREENSHOTS && mode === "zh-Hant") {
        await page.screenshot({path: process.env.YI_SCREENSHOTS + "/yi-yunnan-390.png"});
      }
      await sichuan.press("Enter");
      await page.waitForURL("**/yi-preparation.html?ui=" + mode + "&theme=black");
      const prep = page.locator(".yi-preparation");
      await prep.getByRole("heading", { level: 1 }).waitFor();
      if (process.env.YI_SCREENSHOTS && ["bilingual", "zh-Hans", "en"].includes(mode)) {
        await page.evaluate(() => {
          document.activeElement.blur();
          scrollTo({top: 0, behavior: "instant"});
        });
        await page.screenshot({path: process.env.YI_SCREENSHOTS + "/yi-sichuan-" + width + ".png"});
      }
      assert.equal(await prep.locator("h1 .yi-reader-name[lang=ii]").textContent(),"ꆈꌠꁱꂷ");
      assert.equal(await prep.locator("#yi-page-translation li").count(),7);
      assert.ok(await page.evaluate(async () => {
        await document.fonts.load('24px "Yi Reader Name"',"ꆈꌠꁱꂷ");
        return [...document.fonts].some(font => font.family === "Yi Reader Name" && font.status === "loaded");
      }));
      assert.deepEqual(await prep.locator(".yi-glyph[lang=ii]").allTextContents(), ["ꀀ", "ꀁ", "ꀂ"]);
      assert.equal(await prep.locator('[data-yi-status="untranslated"]').count(), 11);
      assert.ok(await page.evaluate(async () => {
        await document.fonts.ready;
        return [...document.fonts].some(font => font.family === "Yi Heritage Samples" && font.status === "loaded");
      }));
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
      await page.reload();
      await page.locator('html[data-reader-language="' + mode + '"]').waitFor();
      await page.goto(base + "/dictionary.html?ui=" + mode + "&theme=black#yi-vocabulary-index");
      const index = page.locator("#yi-vocabulary-index");
      await index.getByRole("heading", {level:2}).waitFor();
      assert.equal(await index.locator("[data-index-entry]").count(),0);
      await index.getByRole("link").press("Enter");
      await page.waitForURL("**/yi-preparation.html?ui="+mode+"&theme=black#yi-vocabulary-title");
      await page.locator('html[data-reader-language="'+mode+'"][data-reader-theme="black"]').waitFor({state:"attached"});
    } finally {
      await page.close();
    }
  }

  const legacy = await browser.newPage({ extraHTTPHeaders: { "x-test-pretty-links": "1" } });
  try {
    for (const path of ["/yi", "/yi.html"]) {
      await legacy.goto(base + path + "?ui=zh-Hant&theme=warm#yi-vocabulary-title");
      await legacy.waitForURL("**/yi-preparation.html?ui=zh-Hant&theme=warm#yi-vocabulary-title");
      await legacy.locator('html[data-reader-language="zh-Hant"][data-reader-theme="warm"]').waitFor();
    }
  } finally {
    await legacy.close();
  }

  const withoutScripts = await browser.newPage({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
  try {
    await withoutScripts.goto(base + "/yi.html");
    await withoutScripts.locator('main a[href="/yi-preparation.html"]').press("Enter");
    await withoutScripts.waitForURL("**/yi-preparation.html");
    await withoutScripts.goto(base);
    await withoutScripts.locator(".reader-yi-preparation-link a:visible").press("Enter");
    await withoutScripts.waitForURL("**/yi-preparation.html");
    await withoutScripts.locator('.reader-yi-regions a[href="yunnan-yi.html"]:visible').press("Enter");
    await withoutScripts.waitForURL("**/yunnan-yi.html");
    await withoutScripts.locator('.reader-yi-regions a[href="yi-preparation.html"]:visible').press("Enter");
    await withoutScripts.waitForURL("**/yi-preparation.html");
    const prep = withoutScripts.locator(".yi-preparation");
    await prep.getByRole("heading", { name: /Yi reader preparation.*彝文阅读准备/ }).waitFor();
    const queue = prep.locator(".yi-preparation-queue:not(#yi-page-translation)").first();
    await queue.locator("summary").press("Enter");
    assert.equal(await queue.evaluate(element => element.open), true);
    assert.equal(await queue.getByText("阅读导航", { exact: true }).count(), 1);
    assert.equal(await withoutScripts.locator(".reader-language:visible").count(), 0);
  } finally {
    await withoutScripts.close();
  }
  console.log("PASS: direct Sichuan entry, regional links, five reader modes, keyboard, reload, old paths, local glyphs, pending register and no-script fallback.");
}

async function verifyYiHeritage(browser, base) {
    const labels = {
        en: "Yi script",
        "zh-Hans": "彝族文字（彝文）",
        bilingual: /Yi script.*彝族文字（彝文）/,
    };
    for (const javaScriptEnabled of [true, false]) {
        const page = await browser.newPage({ javaScriptEnabled, viewport: { width: 390, height: 844 } });
        try {
            const cdp = await page.context().newCDPSession(page);
            await cdp.send("DOM.enable");
            await cdp.send("CSS.enable");
            for (const mode of javaScriptEnabled ? Object.keys(labels) : ["bilingual"]) {
                const fontResponse = page.waitForResponse(response =>
                    response.url() === base + "/fonts/yi-heritage-samples.woff2" && response.ok());
                await page.goto(base + "/space-language.html?ui=" + mode + "#heritage-yi");
                const article = page.locator("#heritage-yi");
                await article.getByRole("heading", { name: labels[mode], exact: true }).waitFor();
                assert.deepEqual(await article.locator(":scope > h3, :scope > section").evaluateAll(
                    elements => elements.map(element => element.id || element.tagName)),
                ["H3", "heritage-yi-yunnan", "heritage-yi-encoding"]);
                const encoding = article.locator("#heritage-yi-encoding");
                const encodingLabel = mode === "en" ? "Liangshan Yi encoding and glyphs"
                    : mode === "zh-Hans" ? "凉山彝文编码与字形参考" : /Liangshan Yi encoding and glyphs.*凉山彝文编码与字形参考/;
                await encoding.getByRole("heading", { name: encodingLabel, level: 4, exact: true }).waitFor();
                assert.equal(await article.getByText(/changing the position of components/).isVisible(), mode !== "zh-Hans");
                assert.equal(await article.getByText(/部件易位、增添笔画/).isVisible(), mode !== "en");
                await encoding.locator('a[href="https://software.sil.org/nuosu/"]').waitFor();
                await encoding.locator('a[href="fonts/yi-heritage-OFL.txt"]').waitFor();
                assert.deepEqual(await article.locator(".yi-glyph[lang=ii]").allTextContents(), ["ꀀ", "ꀁ", "ꀂ"]);
                assert.deepEqual(await article.locator(".yi-samples code").allTextContents(), ["U+A000", "U+A001", "U+A002"]);
                assert.deepEqual(await article.locator(".yi-samples [lang=en]").allTextContents(),
                    ["YI SYLLABLE IT", "YI SYLLABLE IX", "YI SYLLABLE I"]);
                for (const url of [
                    "https://www.unicode.org/charts/PDF/UA000.pdf",
                    "https://www.unicode.org/charts/PDF/UA490.pdf",
                    "https://www.unicode.org/versions/Unicode17.0.0/core-spec/chapter-18/",
                ]) {
                    await article.locator('a[href="' + url + '"]').waitFor();
                }
                assert.equal(await article.getByText(/do not represent all Yi language varieties/).isVisible(), mode !== "zh-Hans");
                assert.equal(await article.getByText(/不能代表所有彝语变体/).isVisible(), mode !== "en");
                assert.equal(await article.getByText(/Design reference proposal · Jinkai Liu/).isVisible(), mode !== "zh-Hans");
                assert.equal(await article.getByText(/设计参考提案 · 劉金凱/).isVisible(), mode !== "en");
                await fontResponse;
                await page.evaluate(() => document.fonts.ready.then(() => undefined));
                const { root } = await cdp.send("DOM.getDocument");
                const { nodeIds } = await cdp.send("DOM.querySelectorAll", { nodeId: root.nodeId, selector: "#heritage-yi .yi-glyph" });
                assert.equal(nodeIds.length, 3);
                for (const nodeId of nodeIds) {
                    const { fonts } = await cdp.send("CSS.getPlatformFontsForNode", { nodeId });
                    assert.ok(fonts.some(font => font.isCustomFont && font.familyName === "Yi Heritage Samples" && font.glyphCount === 1));
                }
                for (const width of [320, 390, 1280]) {
                    await page.setViewportSize({ width, height: 844 });
                    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
                }
            }
        } finally {
            await page.close();
        }
    }
    console.log("PASS: Yi heritage in three modes and without scripts, Unicode sources and code points, three rendered local glyphs and 320/390/1280px.");
}

async function verifyHistoricalHeritage(browser, base) {
    const records = [
        { id: "yi-yunnan", level: 4, en: "Yunnan Yi resources", zh: "云南规范彝文资料",
            urls: ["https://www.yizuren.com/book/sxdt/46353.html",
                "https://mzzj.yn.gov.cn/html/2024/weishudongtai_0119/52328.html",
                "https://mzzj.yn.gov.cn/html/2023/weishudongtai_0110/46340.html",
                "https://journal.xidian.edu.cn/dzkj/CN/abstract/abstract8895.shtml"] },
        { id: "anatolian", level: 3, en: "Anatolian Hieroglyphs", zh: "安纳托利亚象形文字",
            glyph: "𔐀", points: ["U+14400–U+1467F", "U+14400"], name: "ANATOLIAN HIEROGLYPH A001",
            family: "Anatolian Heritage Sample", file: "anatolian-heritage-sample.woff2",
            urls: ["https://www.unicode.org/Public/17.0.0/charts/PDF/U14400.pdf",
                "https://www.unicode.org/versions/Unicode17.0.0/core-spec/chapter-11/", base + "/fonts/noto-heritage-OFL.txt"] },
    ];
    for (const javaScriptEnabled of [true, false]) {
        const page = await browser.newPage({ javaScriptEnabled, viewport: { width: 390, height: 844 } });
        try {
            const cdp = await page.context().newCDPSession(page);
            await cdp.send("DOM.enable");
            await cdp.send("CSS.enable");
            for (const mode of javaScriptEnabled ? ["en", "zh-Hans", "bilingual"] : ["bilingual"]) {
                await page.goto(base + "/space-language.html?ui=" + mode + "#heritage-yi-yunnan");
                const registry = page.locator("#heritage");
                assert.equal(await registry.locator("#heritage-tangut, .tangut-glyph, a[href*='U17000']").count(), 0);
                assert.equal(await registry.getByRole("heading", { name: /Egyptian hieroglyph D010|埃及圣书体 D010/ }).count(), 1);
                assert.equal(await registry.getByRole("heading", { name: /Cuneiform sign AN|楔形文字符号 AN/ }).count(), 1);
                for (const record of records) {
                    const selector = "#heritage-" + record.id;
                    const card = page.locator(selector);
                    const heading = mode === "en" ? record.en : mode === "zh-Hans" ? record.zh : new RegExp(record.en + ".*" + record.zh);
                    await card.getByRole("heading", { name: heading, level: record.level, exact: true }).waitFor();
                    const guide = card.locator('a[href*="yunnan-yi.html"]');
                    assert.equal(await guide.count(), record.id === "yi-yunnan" ? 1 : 0);
                    assert.deepEqual(await card.locator('a:not([href*="yunnan-yi.html"])')
                        .evaluateAll(links => links.map(a => a.href)), record.urls);
                    if (!record.glyph) {
                        const statuses = [
                            ["Article text verified on the independent cultural platform", "已在民间文化平台核验文章正文"],
                            ["Original: cloud connection blocked", "原公告：云端连接受限"],
                            ["Indexed notice text was readable", "已核对公告索引正文"],
                            ["Readable in a browser", "浏览器可读"],
                            ["The automated cloud request returned 403", "云端自动请求返回 403"],
                        ];
                        for (const [en, zh] of statuses) {
                            assert.equal(await card.getByText(new RegExp(en)).isVisible(), mode !== "zh-Hans");
                            assert.equal(await card.getByText(new RegExp(zh)).isVisible(), mode !== "en");
                        }
                        assert.equal(await card.locator("li").count(), 3);
                        assert.equal(await card.getByText(/credited to the Yunnan Provincial Ethnic Languages Office/).isVisible(), mode !== "zh-Hans");
                        assert.equal(await card.getByText(/彝族人网刊载，署名云南省民语委办公室/).isVisible(), mode !== "en");
                        continue;
                    }
                    assert.deepEqual(await card.locator("code").allTextContents(), record.points);
                    await card.getByText(record.name, { exact: true }).waitFor();
                    const glyph = "." + record.id + "-glyph";
                    assert.equal(await card.locator(glyph).textContent(), record.glyph);
                    await page.evaluate(() => document.fonts.ready.then(() => undefined));
                    const { root } = await cdp.send("DOM.getDocument");
                    const { nodeId } = await cdp.send("DOM.querySelector", { nodeId: root.nodeId, selector: selector + " " + glyph });
                    const { fonts } = await cdp.send("CSS.getPlatformFontsForNode", { nodeId });
                    assert.ok(fonts.some(font => font.isCustomFont && font.familyName === record.family && font.glyphCount === 1));
                    assert.ok((await page.request.get(base + "/fonts/" + record.file)).ok());
                }
                for (const width of [320, 390, 1280]) {
                    await page.setViewportSize({ width, height: 844 });
                    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
                }
                await page.setViewportSize({ width: 390, height: 844 });
                if (javaScriptEnabled) {
                    await page.locator('nav[aria-labelledby="initiative-sections-nav"] a[href*="space-discussion"]').click();
                    await page.waitForURL("**/space-discussion.html?ui=" + mode);
                    await page.reload();
                    await page.locator('html[data-reader-language="' + mode + '"]').waitFor();
                }
            }
        } finally {
            await page.close();
        }
    }
    console.log("PASS: historical registry links, scope, rendered glyphs, three modes, reload, no-script, and 320/390/1280px.");
}

async function verifyReaderModes(browser, base) {
    const page = await browser.newPage({ viewport: { width: 320, height: 844 } });
    page.setDefaultTimeout(5000);
    await page.addInitScript(() => {
        Object.defineProperty(window, "localStorage", { get() { throw new Error("Storage unavailable"); } });
    });
    const switcher = page.locator(".reader-language");
    const choose = mode => chooseReaderLanguage(page, mode);
    try {
        await page.goto(base);
        assert.equal(new URL(page.url()).searchParams.get("ui"), "bilingual");
        assert.equal(await switcher.getByRole("button", { pressed: true }).getAttribute("data-reader-language"), "bilingual");
        await chooseReaderLanguage(page, "zh-Hans");
        await page.locator(".reader-navigation-toggle").click();
        await page.locator(".reader-navigation").getByRole("link", { name: "劉金凱词汇", exact: true }).click();
        await page.waitForURL("**/collanguage.html?ui=zh-Hans");
        await choose("bilingual");
        await page.reload();
        await page.getByRole("heading", { name: /Jinkai Liu’s Vocabulary.*劉金凱词汇/ }).waitFor();
        await page.goBack();
        assert.equal(await page.locator("html").getAttribute("lang"), "zh-Hans");
        await page.goForward();
        await page.getByRole("heading", { name: /Jinkai Liu’s Vocabulary.*劉金凱词汇/ }).waitFor();
        await page.goto(base + "/index.html?ui=zh");
        assert.equal(new URL(page.url()).searchParams.get("ui"), "zh-Hans");

        await page.goto(base + "/book.html?ui=bilingual");
        const query = page.locator("#book-query");
        await query.fill("sky");
        await page.locator("#book-language").selectOption("en");
        await page.locator("#book-results button").first().evaluate(node => { node.dataset.matchProbe = "kept"; });
        const selections = await page.locator("#book-left,#book-right").evaluateAll(nodes => nodes.map(node => node.value));
        const evidence = page.locator("#book-comparison article > details").first();
        await evidence.locator("summary").click();
        for (const mode of ["en", "zh-Hans", "bilingual"]) {
            await choose(mode);
            assert.equal(await query.inputValue(), "sky");
            assert.equal(await page.locator("#book-language").inputValue(), "en");
            assert.deepEqual(await page.locator("#book-left,#book-right").evaluateAll(nodes => nodes.map(node => node.value)), selections);
            assert.equal(await evidence.getAttribute("open"), "");
            assert.equal(await page.locator("#book-query").count(), 1);
            assert.equal(await page.locator("#book-results button").first().getAttribute("data-match-probe"), "kept");
        }
        assert.equal(await evidence.locator('summary [lang="en"]').count(), 1);
        assert.equal(await evidence.locator('summary [lang="zh-Hans"]').count(), 1);
        await query.fill("not-a-record-9179");
        assert.equal(await page.locator("#book-status[role=status]").count(), 1);
        assert.match(await page.locator("#book-status").innerText(), /No matching records.*没有匹配词条/);

        const dataset = require("../data/language-book.v1.0.json");
        const sky = dataset.entries.find(record => record.slug === "sky");
        await page.goto(base + "/semantic-mapper.html?ui=bilingual&q=sky&domain=legacy&legacyId=" + sky.id);
        await page.locator("#mapperResult .diachronic-stage-card").first().waitFor();
        const selectedMapperUrl = page.url();
        await choose("zh-Hans");
        await choose("en");
        await choose("bilingual");
        assert.equal(page.url(), selectedMapperUrl);
        assert.equal(await page.locator("#mapperInput").inputValue(), "sky");

        await page.goto(base + "/words/namcha-barwa.html?ui=zh-Hans");
        const french = page.getByRole("tab", { name: "Français", exact: true });
        await french.click();
        await choose("en");
        assert.equal(await page.getByRole("tabpanel").getAttribute("lang"), "fr");
        await choose("bilingual");
        assert.equal(await page.getByRole("tablist").count(), 1);
        assert.equal(await page.getByRole("tabpanel").getAttribute("lang"), "fr");

        await page.goto(base + "/space-language.html?ui=bilingual");
        await page.locator("#symbol-relation").selectOption("inside");
        await page.locator("#symbol-mark").selectOption("▲");
        await choose("zh-Hans");
        await choose("en");
        await choose("bilingual");
        assert.equal(await page.locator("#symbol-relation").inputValue(), "inside");
        assert.equal(await page.locator("#symbol-mark").inputValue(), "▲");
        assert.match(await page.locator("#symbol-description").innerText(), /Triangle inside a frame[\s\S]*三角形在方框内部/);
        assert.equal(await page.locator("#symbol-description[role=status]").count(), 1);
        await page.locator("#symbol-relation").evaluate(select => {
            select.selectedIndex = -1;
            select.dispatchEvent(new Event("change"));
        });
        assert.match(await page.locator("#symbol-description").innerText(), /Preview unavailable[\s\S]*无法显示预览/);

        const routes = ["index.html", "collanguage.html", "space-discussion.html", "dictionary.html", "book.html",
            "semantic-mapper.html", "protocol.html", "hypothesis-lab.html", "space-language.html"];
        for (const route of routes) {
            await page.goto(base + "/" + route + "?ui=bilingual");
            for (const mode of ["bilingual", "en", "zh-Hans"]) {
                if (mode !== "bilingual") await choose(mode);
                for (const width of [320, 390, 1280]) {
                    await page.setViewportSize({ width, height: 844 });
                    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), route + " " + mode + " " + width);
                }
            }
        }
        for (const { page: route } of dataset.entries) {
            await page.goto(base + "/" + route + "?ui=bilingual");
            const readings = page.locator(".reader-word-full:visible");
            assert.deepEqual(await readings.evaluateAll(nodes => nodes.map(node => node.lang)), ["en", "zh-Hans"], route);
            const ids = await page.locator("[id]").evaluateAll(nodes => nodes.map(node => node.id));
            assert.equal(ids.length, new Set(ids).size, route + " duplicate IDs");
            for (const mode of ["en", "zh-Hans"]) {
                await choose(mode);
                assert.equal(await readings.count(), 1, route);
                assert.equal(await readings.getAttribute("lang"), mode, route);
            }
        }
        console.log("PASS: three reading modes, URL-only navigation, preserved controls, and 42 bilingual word pages.");
    } finally {
        await page.close();
    }
}

async function run() {
  await new Promise((done) => server.listen(0, "127.0.0.1", done));
  const base = "http://127.0.0.1:" + server.address().port;
  let browser;
  try {
    browser = await chromium.launch({ executablePath: process.env.CHROMIUM || "/usr/bin/chromium" });
    await verifyLanguageLayout(browser, base);
    await verifyChineseChoice(browser, base);
    if (process.env.CHINESE_CHOICE_ONLY === "1") return;
    if (process.env.YUNNAN_ONLY === "1") {
      await verifyYunnanYiGuide(browser, base);
      return;
    }
    if (process.env.YI_ONLY === "1") {
      await verifyYiPreparation(browser, base);
      return;
    }
    if (process.env.ART_ONLY === "1") {
      await verifyArtAssociations(browser, base);
      console.log("Art associations browser checks passed.");
      return;
    }
    const page = await browser.newPage({ viewport: { width: 320, height: 760 } });
    page.setDefaultTimeout(5000);
    const errors = [];
    const requests = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("request", (request) => requests.push(request.url()));
    await page.goto(base);
    for (const name of ["evidence-and-references", "language", "protocol", "utp"]) {
        assert.equal((await page.request.get(base + "/templates/" + name + "-template.html")).status(), 404);
    }
    const sitemap = await page.request.get(base + "/sitemap.xml");
    assert.ok(sitemap.ok());
    assert.doesNotMatch(await sitemap.text(), /language\.vu\/templates\//);
    assert.ok((await page.request.get(base + "/experiments/templates/blind-evaluation-pipeline-v1.0/index.html")).ok());
    const navigation = page.locator(".reader-navigation");
    await chooseReaderLanguage(page, "zh-Hans");
    await page.locator(".reader-guide").getByText("探索 Unilanguage", { exact: true }).waitFor();
    await page.locator(".reader-navigation-toggle").click();
    await navigation.getByRole("link", { name: "学习导览", exact: true }).click();
    await page.waitForURL("**/book.html?ui=zh-Hans#learning-title");
    await page.locator(".reader-original").getByText(/操作界面和学习导览随语言切换/).waitFor();
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));

    const explorer = page.locator("#explorer");
    const bookQuery = page.locator("#book-query");
    const filter = page.locator("#book-language");
    const left = page.locator("#book-left");
    const right = page.locator("#book-right");
    const bookStatus = page.locator("#book-status");
    const resultButtons = page.locator("#book-results button");
    await page.getByRole("searchbox", { name: "词或已收录形式", exact: true }).waitFor();
    await page.getByRole("combobox", { name: "检索语言", exact: true }).waitFor();
    assert.match(await page.title(), /^语言书浏览器/);
    assert.equal(await page.locator("html").getAttribute("lang"), "zh-Hans");
    assert.equal(await bookQuery.getAttribute("placeholder"), "例如：sky、天空、ciel");
    for (const [code, value] of [["en", "sound"], ["zh-Hans", "天空"], ["fr", "ciel"]]) {
        await filter.selectOption(code);
        await bookQuery.fill(value);
        assert.match(await bookStatus.innerText(), /条匹配词条/);
        assert.ok(await resultButtons.count());
    }
    await resultButtons.first().focus();
    await page.keyboard.press("Enter");
    assert.equal(await page.evaluate(() => document.activeElement.id), "book-left");
    const selected = [await left.inputValue(), await right.inputValue()];
    assert.notEqual(selected[0], selected[1]);
    const firstEvidence = page.locator("#book-comparison details").first();
    await firstEvidence.locator(":scope > summary").click();
    assert.match(await firstEvidence.innerText(), /历史 · 已确立 · 置信度：高/);
    await firstEvidence.getByRole("link", { name: "Merriam-Webster Dictionary: sky", exact: true }).waitFor();
    const englishPicker = navigation.getByRole("button", { name: "English" });
    await englishPicker.focus();
    await page.keyboard.press("Enter");
    await page.getByRole("heading", { name: "Language Book Explorer", exact: true }).waitFor();
    assert.match(await page.title(), /^Language Book Explorer/);
    assert.equal(await page.locator("html").getAttribute("lang"), "en");
    await page.getByRole("searchbox", { name: "Word or recorded form", exact: true }).waitFor();
    await page.getByRole("combobox", { name: "Search language", exact: true }).waitFor();
    assert.equal(await bookQuery.inputValue(), "ciel");
    assert.equal(await filter.inputValue(), "fr");
    assert.deepEqual([await left.inputValue(), await right.inputValue()], selected);
    assert.equal(await firstEvidence.getAttribute("open"), "");
    assert.match(await firstEvidence.innerText(), /Historical · Established · High confidence/);
    for (const width of [320, 390, 1280]) {
        await page.setViewportSize({ width, height: 844 });
        for (const mode of ["zh-Hans", "en"]) {
            if (mode === "zh-Hans") await chooseReaderLanguage(page, "zh-Hans");
            else await englishPicker.click();
            assert.ok(await page.evaluate(() => document.documentElement.scrollWidth === innerWidth));
        }
    }
    await bookQuery.fill("ciel");
    assert.match(await bookStatus.innerText(), /1 record/);
    await bookQuery.fill("no-such-record");
    assert.match(await bookStatus.innerText(), /No matching records/);
    assert.equal(await resultButtons.count(), 0);
    await right.selectOption("");
    await explorer.getByText("Choose a right record to compare.", { exact: true }).waitFor();
    await chooseReaderLanguage(page, "zh-Hans");
    assert.match(await bookStatus.innerText(), /没有匹配词条/);
    await explorer.getByText("请选择右侧词条。", { exact: true }).waitFor();
    await bookQuery.fill("above");
    await filter.selectOption("en");
    await resultButtons.first().click();
    await firstEvidence.locator(":scope > summary").click();
    await firstEvidence.getByText(/英文原文/).first().waitFor();
    const mapperLink = page.locator("#book-comparison").getByRole("link", { name: "在语义映射器中打开" }).first();
    const selectedLink = new URL(await mapperLink.getAttribute("href"));
    const expectedId = await left.inputValue();
    assert.equal(selectedLink.searchParams.get("domain"), "legacy");
    assert.equal(selectedLink.searchParams.get("legacyId"), expectedId);
    assert.equal(selectedLink.searchParams.get("ui"), "zh-Hans");
    await mapperLink.click();
    await page.locator("#mapperResult").waitFor();
    await page.goBack();
    await page.getByRole("heading", { name: "语言书浏览器", exact: true }).waitFor();
    await page.locator('html[data-reader-language="zh-Hans"]').waitFor();
    await page.goForward();
    await page.locator("#mapperResult").waitFor();
    assert.equal(new URL(page.url()).searchParams.get("legacyId"), expectedId);
    assert.equal(new URL(page.url()).searchParams.get("ui"), "zh-Hans");
    await page.goBack();
    await page.getByRole("heading", { name: "语言书浏览器", exact: true }).waitFor();
    await page.reload();
    await page.getByRole("heading", { name: "语言书浏览器", exact: true }).waitFor();
    await page.locator('html[data-reader-language="zh-Hans"]').waitFor();
    await page.locator(".book-guides").getByRole("link", { name: "协议书", exact: true }).click();
    await page.getByRole("heading", { name: "语义协议", exact: true }).waitFor();
    await page.locator(".reader-guide").getByText(/可从「空间」一章/).waitFor();
    const chapter = page.locator('main a[href*="protocol.space.html"]:visible').first();
    assert.equal(new URL(await chapter.getAttribute("href")).searchParams.get("ui"), "zh-Hans");
    await chapter.click();
    await page.getByRole("heading", { name: "空间语义", exact: true }).waitFor();
    await page.getByRole("heading", { name: "语义协议操作", exact: true }).waitFor();
    const archivedSpace = page.locator("details.reader-source");
    assert.equal(await archivedSpace.locator("h1").isVisible(), false);
    await archivedSpace.getByText("查看章节原文", { exact: true }).click();
    await archivedSpace.getByRole("heading", { name: "Spatial Semantics", exact: true }).waitFor();
    await archivedSpace.getByText("查看章节原文", { exact: true }).click();
    await navigation.getByRole("link", { name: "学习导览", exact: true }).click();
    await page.locator(".book-guides").getByRole("link", { name: "翻译协议实验室", exact: true }).click();
    await page.getByRole("heading", { name: "翻译协议实验室", exact: true }).waitFor();

    await navigation.getByRole("link", { name: "语义映射器", exact: true }).click();
    const query = page.getByRole("searchbox", { name: "词、专名或已记录形式" });
    await page.waitForFunction(() => new URL(location.href).searchParams.has("q"));
    await query.fill("signe");
    await query.press("Enter");
    await page.waitForFunction(() => new URL(location.href).searchParams.get("q") === "signe");
    const result = new URL(page.url());
    assert.equal(result.searchParams.get("ui"), "zh-Hans");
    assert.equal(result.searchParams.get("domain"), "legacy");
    assert.ok(result.searchParams.get("legacyId"));
    await page.reload();
    await page.waitForFunction(() => !document.querySelector("#mapperResult").hidden);
    assert.equal(await query.inputValue(), "signe");
    await page.locator('html[data-reader-language="zh-Hans"]').waitFor();
    assert.equal(new URL(page.url()).searchParams.get("legacyId"), result.searchParams.get("legacyId"));

    await navigation.getByRole("link", { name: "航天语言", exact: true }).click();
    const english = navigation.getByRole("button", { name: "English" });
    const relation = page.locator("#symbol-relation");
    const mark = page.locator("#symbol-mark");
    const status = page.getByRole("status");
    await page.getByRole("heading", { name: "航天共通语言计划", exact: true }).waitFor();
    await page.getByRole("navigation", { name: "相关资源", exact: true }).waitFor();
    const contents = page.getByRole("navigation", { name: "航天语言栏目", exact: true });
    await contents.getByRole("link", { name: "共同研究与讨论", exact: true }).waitFor();
    assert.match(await page.title(), /^航天语言/);
    assert.equal(await page.locator("html").getAttribute("lang"), "zh-Hans");
    const chineseRelation = page.getByRole("combobox", { name: "拟表达的关系", exact: true });
    await chineseRelation.selectOption("inside");
    await page.getByRole("combobox", { name: "标记", exact: true }).selectOption("▲");
    assert.deepEqual(await relation.locator("option").allTextContents(), ["上方", "内部", "旁侧"]);
    assert.deepEqual(await mark.locator("option").allTextContents(), ["圆点", "三角形", "十字形"]);
    assert.match(await status.innerText(), /三角形在方框内部/);
    assert.doesNotMatch(await status.innerText(), /Triangle/);
    const chineseTree = await page.locator("main").ariaSnapshot();
    assert.match(chineseTree, /请选择空间关系和标记/);
    assert.match(chineseTree, /无需注册或提交资料/);
    assert.match(chineseTree, /语言偏好保存在当前浏览器/);
    assert.match(chineseTree, /网址中包含查询文字/);
    assert.match(chineseTree, /托管服务可能记录访问请求/);
    assert.match(chineseTree, /说明拟公开的内容和发布位置，并另行征得志愿者同意/);
    const releaseCopy = page.locator('p:visible:has(time[datetime="2026-11-29"])');
    assert.match(await releaseCopy.innerText(), /V1 已于 2026 年 11 月 29 日（多伦多时间）发布。原规划目标日期为 2026 年 12 月 7 日/);
    assert.match(chineseTree, /楔形文字字符表（英文原件）/);
    assert.doesNotMatch(chineseTree, /Community Research|Choose a relation|Keep notes offline|Cuneiform chart/);
    for (const width of [320, 390, 1280]) {
      await page.setViewportSize({ width, height: 844 });
      for (const code of ["en", "zh-Hans"]) {
        if (code === "zh-Hans") await chooseReaderLanguage(page, "zh-Hans");
        else await english.press("Enter");
        assert.equal(await page.locator("html").getAttribute("lang"), code);
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth === innerWidth));
      }
    }
    await relation.evaluate((select) => {
      select.selectedIndex = -1;
      select.dispatchEvent(new Event("change"));
    });
    assert.match(await status.innerText(), /^无法显示预览/);
    await english.click();
    assert.match(await status.innerText(), /^Preview unavailable/);
    assert.doesNotMatch(await status.innerText(), /无法显示预览/);
    await page.getByRole("navigation", { name: "Space Language sections", exact: true }).waitFor();
    await page.getByRole("combobox", { name: "Proposed relation", exact: true }).selectOption("inside");
    assert.equal(await mark.inputValue(), "▲");
    assert.match(await status.innerText(), /Triangle inside a frame/);
    assert.deepEqual(await relation.locator("option").allTextContents(), ["Above", "Inside", "Beside"]);
    const englishTree = await page.locator("main").ariaSnapshot();
    assert.match(englishTree, /Choose a relation and a marker/);
    assert.match(englishTree, /Keep notes offline/);
    assert.match(englishTree, /explain what you plan to share and where, and ask the volunteer for separate consent/);
    assert.match(englishTree, /Cuneiform chart/);
    assert.doesNotMatch(englishTree, /共同研究与讨论|请选择空间关系和标记|英文原件/);
    assert.match(englishTree, /hosting provider may log requests/i);
    assert.match(await releaseCopy.innerText(), /V1 was released on November 29, 2026 \(Toronto time\)\. The original planning target was December 7, 2026/);
    await page.reload();
    assert.equal(await english.getAttribute("aria-pressed"), "true");
    await page.getByRole("heading", { name: "Space Language Initiative", exact: true }).waitFor();
    await navigation.getByRole("link", { name: "Home", exact: true }).click();
    assert.equal(new URL(page.url()).searchParams.get("ui"), "en");
    await page.locator(".reader-guide").getByText("Explore Unilanguage", { exact: true }).waitFor();
    assert.deepEqual(errors, []);
    const auditPage = await browser.newPage({ viewport: { width: 320, height: 844 } });
    const auditPages = ["index", "book", "space-language", "semantic-mapper", "protocol", "translation-protocol",
        "hypothesis-lab", "dictionary", "search", "data-foundation", "evidence-and-references", "graph"];
    for (const name of auditPages) {
        const destination = base + "/" + name + ".html?ui=zh-Hans";
        await auditPage.goto(destination + (name === "semantic-mapper" ? "&q=not-a-record" : ""));
        await auditPage.locator("html[data-reader-language=zh-Hans]").waitFor();
        assert.match(await auditPage.title(), /\p{Script=Han}/u, name);
        const destinations = await auditPage.locator("body > header nav a, .reader-navigation a").evaluateAll(links =>
            links.map(link => { const url = new URL(link.href); return url.pathname + url.hash; }));
        assert.equal(new Set(destinations).size, destinations.length, name + " duplicated navigation destination");
        assert.equal(await auditPage.locator("main h1:visible").count(), 1, name);
        assert.equal(await auditPage.evaluate(() => document.documentElement.scrollWidth), 320, name);
        if (name === "graph") await auditPage.getByRole("heading", { name: "知识图谱", exact: true }).waitFor();
        if (name === "semantic-mapper") {
            const missing = auditPage.locator("#mapperState h2");
            await missing.getByText(/未找到与「not-a-record」匹配/).waitFor();
            assert.match(await auditPage.locator("#datasetVersion").innerText(), /已发表词条/);
            const frame = () => auditPage.locator(".mapper-hero").evaluate(el => el.scrollWidth <= el.clientWidth + 1);
            for (const width of [320, 390, 1280]) {
                await auditPage.setViewportSize({ width, height: 844 });
                assert.ok(await frame(), "Mapper form overflow at " + width);
            }
            await auditPage.getByRole("button", { name: "English", exact: true }).click();
            await missing.getByText(/No active production candidate or Language Book record/).waitFor();
            assert.equal(await auditPage.locator("#mapperInput").inputValue(), "not-a-record");
            await chooseReaderLanguage(auditPage, "zh-Hans");
            await auditPage.locator(".skip-link").focus();
            await auditPage.keyboard.press("Enter");
            assert.equal(await auditPage.evaluate(() => document.activeElement.id), "mapperForm");
            await auditPage.setViewportSize({ width: 320, height: 844 });
        }
    }
    console.log("PASS: audited 10 guided pages plus Book and Space at 320px, including Mapper languages and responsive lookup.");
    await auditPage.close();

    const lookup = await browser.newPage();
    await lookup.addInitScript(() => {
        Object.defineProperty(window, "localStorage", { get() { throw new Error("Storage unavailable"); } });
    });
    await lookup.goto(base + "/search.html?ui=zh-Hans");
    await lookup.getByRole("button", { name: "搜索", exact: true }).click();
    assert.equal(await lookup.locator("#searchMessage").innerText(), "请输入一个词。");
    await lookup.getByRole("button", { name: "English", exact: true }).click();
    assert.equal(await lookup.locator("#searchMessage").innerText(), "Please enter a word.");
    await chooseReaderLanguage(lookup, "zh-Hans");
    await lookup.getByRole("textbox", { name: "语义搜索" }).fill("spatial");
    await lookup.locator("#searchInput").press("Enter");
    await lookup.waitForURL("**/protocol/protocol.space.html?ui=zh-Hans");
    await lookup.locator('html[data-reader-language="zh-Hans"]').waitFor();
    await lookup.close();

    const graph = await browser.newPage();
    await graph.goto(base + "/graph.html?ui=zh-Hans");
    for (const [selector, destination] of [
        [".center-node", "language"], [".node-universe", "universe"],
        [".node-human", "man"], [".node-symbol", "sign"],
    ]) {
        const url = new URL(await graph.locator(selector + ":visible").getAttribute("href"));
        assert.equal(url.pathname, "/words/" + destination + ".html");
        assert.equal(url.searchParams.get("ui"), "zh-Hans");
        assert.ok((await graph.request.get(url.href)).ok());
    }
    for (const selector of [".node-ai", ".node-knowledge"]) {
        assert.equal(await graph.locator(selector + ":visible").getAttribute("href"), null);
        assert.equal(await graph.locator(selector + ":visible").getAttribute("tabindex"), null);
    }
    await graph.goto(base + "/book.html?ui=zh-Hans");
    const sample = graph.getByRole("link", { name: "阅读 LANGUAGE 词条 →" });
    await sample.click();
    await graph.waitForURL("**/words/language.html?ui=zh-Hans");
    const languageReader = graph.locator('.reader-word-full[lang="zh-Hans"]');
    await languageReader.locator('a[href*="man.html"]').filter({ hasText: /^人$/ }).waitFor({ state: "attached" });
    await graph.locator('#word-source-archive a[href*="man.html"]').filter({ hasText: /^Human$/ }).waitFor({ state: "attached" });
    assert.equal(await graph.locator('a[href*="knowledge.html"], a[href*="time.html"]').count(), 0);
    await graph.goto(base + "/protocol/protocol.mapping-framework.html?ui=zh-Hans");
    const discovery = graph.locator('a[href*="#archive-sky-discovery"]').first();
    const discoveryUrl = new URL(await discovery.getAttribute("href"));
    assert.equal(discoveryUrl.searchParams.get("ui"), "zh-Hans");
    await graph.goto(discoveryUrl.href);
    await graph.locator("#archive-sky-discovery").waitFor({ state: "attached" });
    await graph.close();

    const failedBook = await browser.newPage();
    let releaseDataset;
    const pendingDataset = new Promise(resolve => { releaseDataset = resolve; });
    await failedBook.route("**/data/language-book.v1.0.json", async route => {
        await pendingDataset;
        await route.fulfill({ status: 503 });
    });
    await failedBook.goto(base + "/book.html?ui=zh-Hans");
    await failedBook.getByRole("status").filter({ hasText: "正在加载语言书…" }).waitFor();
    releaseDataset();
    await failedBook.getByRole("status").filter({ hasText: /无法加载语言书浏览器/ }).waitFor();
    await failedBook.locator("#book-recovery").getByRole("link", { name: "浏览词典" }).waitFor();
    await failedBook.getByRole("button", { name: "English" }).click();
    await failedBook.getByRole("status").filter({ hasText: /The Explorer could not load/ }).waitFor();
    await failedBook.locator("#book-recovery").getByRole("link", { name: "Browse the Dictionary" }).waitFor();
    await failedBook.close();
    const scanBook = await browser.newPage();
    await scanBook.goto(base + "/book.html?ui=zh-Hans");
    const canonical = require("../data/language-book.v1.0.json").entries.filter(entry =>
        entry.mapping_status !== "Rejected" && entry.classification_status !== "rejected");
    const scanLeft = scanBook.locator("#book-left");
    await scanLeft.waitFor();
    assert.equal(await scanLeft.locator("option").count(), canonical.length + 1);
    await scanBook.locator("#book-right").selectOption("");
    const scannedFields = scanBook.locator("#book-comparison article [data-book-field], #book-comparison article details h4");
    for (const [language, button] of [["zh-Hans", "简体中文"], ["en", "English"]]) {
        if (language === "zh-Hans") await chooseReaderLanguage(scanBook, "zh-Hans");
        else await scanBook.getByRole("button", { name: button, exact: true }).click();
        for (const entry of canonical) {
            await scanLeft.selectOption(entry.id);
            await scanBook.locator("#book-comparison article > details > summary").click();
            const fields = await scannedFields.allTextContents();
            const fixedField = scanBook.locator('[data-book-field="translation"]');
            const translation = entry.standard_translation;
            if (translation?.target || entry.translation_status) {
                const pair = (translation?.source || entry.primary_mapping.source.word) + " → " +
                    (translation?.target || entry.primary_mapping.target.word);
                assert.ok((await fixedField.innerText()).includes(pair), entry.slug + " translation pair");
            }
            assert.equal(fields.length, 4 + Object.keys(entry.evidence).length, entry.slug);
            // Check generated fields and heading metadata, never archival summaries or source titles.
            for (const field of fields) {
                assert.doesNotMatch(field, /(?:^|[·→|]\s*)(?:undefined|null|\[object Object\])(?=\s*(?:[·→|]|$))/i,
                    language + " " + entry.slug);
            }
            if (entry.slug === "light" && language === "zh-Hans") {
                const historical = scanBook.locator("#book-comparison details section").first();
                const original = historical.locator('details.reader-source p[lang="en"]');
                assert.match(await historical.innerText(), /简体中文译文.*英语 light/);
                assert.equal(await original.isVisible(), false);
                await historical.getByText("查看英文原文", { exact: true }).click();
                assert.equal(await original.innerText(), entry.evidence.Historical.summary.en);
                await historical.getByText("查看英文原文", { exact: true }).click();
            }
            if (entry.slug === "above") {
                assert.match(await fixedField.innerText(), /above → 在……上方 \/ 高于 \/ 超过（依关系与语境）/);
            }
            if (["abdominal", "abeyance"].includes(entry.slug)) {
                assert.match(await fixedField.innerText(), language === "en" ? /Supported$/ : /有依据支持$/);
            }
        }
    }
    console.log("PASS: scanned " + canonical.length + " comparison records with evidence in both interface languages.");
    await scanLeft.selectOption("LB-en-sound-001");
    await scanBook.locator("#book-comparison article > details > summary").click();
    const soundSource = scanBook.locator('#book-comparison a[href*="cnrtl.fr/etymologie/son/nom"]');
    assert.ok(await soundSource.count(), "dynamic evidence links use the current official entry");
    assert.equal(await scanBook.locator('a[href*="/son/substantif"]').count(), 0);
    await scanLeft.selectOption("LB-en-sky-001");
    await scanBook.locator("#book-comparison article > details > summary").click();
    const recoveredSource = scanBook.locator('#book-comparison a[href*="oraclePiece.php"]');
    await recoveredSource.waitFor();
    assert.equal(await recoveredSource.locator('xpath=following-sibling::*[1][@data-citation-notice]').count(), 0);
    await chooseReaderLanguage(scanBook, "zh-Hans");
    await recoveredSource.waitFor();
    assert.equal(await recoveredSource.locator('xpath=following-sibling::*[1][@data-citation-notice]').count(), 0);
    await scanBook.close();

    const sparseBook = await browser.newPage();
    const sky = structuredClone(canonical.find(entry => entry.slug === "sky"));
    sky.standard_translation = { source: sky.primary_mapping.source.word, target: null, status: {} };
    sky.featured_mapping = { source: {}, target: "盖", status: null };
    delete sky.featured_mapping_status;
    sky.semantic_structure = { relation: {}, status: "Not applicable" };
    sky.mapping_status = null;
    sky.evidence.Historical.confidence = {};
    await sparseBook.route("**/data/language-book.v1.0.json", route =>
        route.fulfill({ json: { entries: [sky] } }));
    await sparseBook.goto(base + "/book.html?ui=zh-Hans");
    const sparse = sparseBook.locator("#book-comparison article");
    await sparse.waitFor();
    await sparse.locator("summary").click();
    for (const [button, missing, notApplicable] of [["简体中文", "未记录", "不适用"], ["English", "Not recorded", "Not applicable"]]) {
        if (button === "简体中文") await chooseReaderLanguage(sparseBook, "zh-Hans");
        else await sparseBook.getByRole("button", { name: button, exact: true }).click();
        assert.ok((await sparse.locator('[data-book-field="translation"]').innerText()).includes("sky → " + missing));
        assert.ok((await sparse.locator('[data-book-field="featured"]').innerText()).includes(missing + " → 盖"));
        assert.ok((await sparse.locator('[data-book-field="structure"]').innerText()).includes(missing + " · " + notApplicable));
        assert.ok((await sparse.locator('[data-book-field="statuses"]').innerText()).includes(missing));
        assert.match(await sparse.locator("h4").first().innerText(), button === "English" ? /Confidence: not recorded/ : /置信度：未记录/);
    }
    await sparseBook.close();

    const citations = await browser.newPage({ viewport: { width: 390, height: 844 } });
    const originalPdf = "https://wgyxy.hznu.edu.cn/upload/resources/file/2024/05/21/7831668.pdf";
    const journal = "https://jfl.shisu.edu.cn/cn/article/id/764";
    await citations.goto(base + "/words/a-indefinite-article.html?ui=zh-Hans#references");
    const note = citations.locator('#references a[href="' + originalPdf + '"] + [data-citation-notice]');
    await note.getByText(/原 PDF 链接不可用.*期刊官网提供相符论文的摘要。原摘录未能比对/).waitFor();
    assert.equal(await note.locator("time").getAttribute("datetime"), "2026-11-29");
    assert.equal(await note.getByRole("link", { name: "查看期刊官网记录" }).getAttribute("href"), journal);
    assert.equal(await note.getByText(/Original PDF unavailable/).isVisible(), false);
    await citations.getByRole("button", { name: "English", exact: true }).click();
    await note.getByText(/Original PDF unavailable/).waitFor();
    assert.equal(await note.getByText(/原 PDF 链接不可用/).isVisible(), false);
    assert.equal(await citations.evaluate(() => document.documentElement.scrollWidth), 390);
    await citations.goto(base + "/words/new.html?ui=en");
    assert.ok(await citations.locator('a[href="https://m.ccdi.gov.cn/content/bf/8f/46779.html"]').count());
    await citations.close();

    const editionPage = await browser.newPage({ viewport: { width: 390, height: 844 } });
    await editionPage.goto(base + "/words/sky.html?ui=zh-Hans");
    await editionPage.getByRole("heading", { name: "各类别的证据状态" }).waitFor();
    assert.equal(await editionPage.locator("details[data-reader-fragment-source]").getAttribute("open"), null);
    await editionPage.getByRole("button", { name: "English", exact: true }).click();
    await editionPage.getByRole("heading", { name: "Evidence status by category" }).waitFor();
    await editionPage.goto(base + "/words/sky.html?ui=en#archive-literary");
    assert.equal(await editionPage.locator("details[data-reader-fragment-source]").getAttribute("open"), "");
    for (const [slug, title] of [["universe", "UNIVERSE"], ["man", "MAN"], ["sound", "SOUND"], ["language", "LANGUAGE"]]) {
        await editionPage.goto(base + "/words/" + slug + ".html?ui=zh-Hans");
        const zh = editionPage.locator('.reader-word-full[lang="zh-Hans"]');
        const en = editionPage.locator('.reader-word-full[lang="en"]');
        await zh.getByRole("heading", { name: title + " 词条阅读版" }).waitFor();
        assert.equal(await en.isVisible(), false);
        await zh.locator("#reading-zh-Hans-research details > summary").first().focus();
        await editionPage.keyboard.press("Enter");
        assert.equal(await zh.locator("#reading-zh-Hans-research details").first().getAttribute("open"), "");
        assert.equal(await editionPage.evaluate(() => document.documentElement.scrollWidth), 390, title);
        await editionPage.getByRole("button", { name: "English", exact: true }).click();
        await en.getByRole("heading", { name: title + " reading edition" }).waitFor();
        assert.equal(await zh.isVisible(), false);
        await editionPage.reload();
        assert.equal(await editionPage.locator("html").getAttribute("lang"), "en");
        await editionPage.goto(base + "/words/" + slug + ".html?ui=en#research");
        assert.equal(await editionPage.locator("#word-source-archive").getAttribute("open"), "");
    }
    for (const [slug, title, archiveId] of [
        ["advance", "ADVANCE", "research"], ["light", "LIGHT", "literary"],
        ["at", "AT", "manuscript"], ["a-indefinite-article", "A/AN", "research"],
        ...["aback", "abandon", "abash", "abbey", "abbreviate", "abbreviation",
            "abdicate", "abdomen", "abdominal", "aberrant"].map(slug => [slug, slug.toUpperCase(), "research"]),
        ...["abound", "abridge", "absolute", "acumen", "aliment", "generate", "media"]
            .map(slug => [slug, slug.toUpperCase(), "research"]),
        ...["abeyance", "abhor", "horizon", "horse", "new"]
            .map(slug => [slug, slug.toUpperCase(), "literature"]),
        ["namcha-barwa", "NAMCHA BARWA", "poem"],
    ]) {
        await editionPage.goto(base + "/words/" + slug + ".html?ui=zh-Hans");
        const zh = editionPage.locator('.reader-word-full[lang="zh-Hans"]');
        const en = editionPage.locator('.reader-word-full[lang="en"]');
        await zh.getByRole("heading", { name: title + " 词条阅读版" }).waitFor();
        assert.equal(await en.isVisible(), false);
        for (const width of [390, 1280]) {
            await editionPage.setViewportSize({ width, height: 844 });
            assert.equal(await editionPage.evaluate(() => document.documentElement.scrollWidth), width, title);
        }
        const english = editionPage.getByRole("button", { name: "English", exact: true });
        await english.focus();
        await editionPage.keyboard.press("Enter");
        await en.getByRole("heading", { name: title + " reading edition" }).waitFor();
        if (slug === "namcha-barwa") {
            const englishPoem = en.getByRole("tab", { name: "English", selected: true });
            await englishPoem.focus();
            assert.equal(await en.getByRole("tabpanel").getAttribute("lang"), "en");
            await editionPage.keyboard.press("ArrowRight");
            assert.equal(await en.getByRole("tabpanel").getAttribute("lang"), "fr");
            await editionPage.keyboard.press("End");
            assert.equal(await en.getByRole("tabpanel").getAttribute("lang"), "bo");
        }
        await editionPage.reload();
        assert.equal(await editionPage.locator("html").getAttribute("lang"), "en");
        await editionPage.goto(base + "/words/" + slug + ".html?ui=en#" + archiveId);
        assert.equal(await editionPage.locator("#word-source-archive").getAttribute("open"), "");
    }
    await editionPage.setViewportSize({ width: 390, height: 844 });
    await editionPage.goto(base + "/experiments/002/implementation-status.html?ui=zh-Hans");
    await editionPage.getByRole("heading", { name: "实施冻结 v1.0", exact: true }).waitFor();
    await editionPage.getByText("方向一致的功效：", { exact: false }).waitFor();
    assert.equal(await editionPage.evaluate(() => document.documentElement.scrollWidth), 390);
    await editionPage.getByRole("button", { name: "English", exact: true }).click();
    await editionPage.getByRole("heading", { name: "Implementation Freeze v1.0", exact: true }).waitFor();
    await editionPage.getByText("Primary analysis · Not run", { exact: true }).waitFor();
    await editionPage.goto(base + "/experiments/002/results.html?ui=zh-Hans");
    await editionPage.getByRole("heading", { name: "主结论：不确定", exact: true }).waitFor();
    const resultEdition = editionPage.locator("article[data-reader-copy]:visible");
    assert.match(await resultEdition.innerText(), /0\.4185/);
    assert.match(await resultEdition.innerText(), /未达到「支持」或「不支持」任一判定标准/);
    await editionPage.getByRole("button", { name: "English", exact: true }).click();
    await editionPage.getByRole("heading", { name: "Primary outcome: inconclusive", exact: true }).waitFor();
    assert.match(await resultEdition.innerText(), /0\.4185/);
    const originalResult = editionPage.locator("details.reader-source");
    await originalResult.getByText("View the original page", { exact: true }).click();
    await originalResult.getByRole("heading", { name: "Primary outcome: INCONCLUSIVE", exact: true }).waitFor();
    await editionPage.goto(base + "/experiments/002/release.html?ui=zh-Hans");
    const download = editionPage.getByRole("link", { name: "公开可复现包（ZIP）" });
    assert.equal((await editionPage.request.get(new URL(await download.getAttribute("href"), editionPage.url()).href, { timeout: 5000 })).ok(), true);
    for (const [route, zh, en] of [
      ["english", "英语语义层", "English semantic layer"],
      ["chinese", "中文语义层", "Chinese semantic layer"],
      ["french", "法语语义层", "French semantic layer"],
    ]) {
      await editionPage.goto(base + "/" + route + ".html?ui=zh-Hans");
      await editionPage.getByRole("heading", { name: zh, exact: true, level: 1 }).waitFor();
      await editionPage.getByRole("button", { name: "English", exact: true }).click();
      await editionPage.getByRole("heading", { name: en, exact: true, level: 1 }).waitFor();
      assert.equal(await editionPage.getByRole("link", { name: "Read entry →", exact: true }).count(), 7);
    }
    await editionPage.goto(base + "/dictionary.html?ui=zh-Hans");
    const dictionaryQuery = editionPage.getByRole("textbox", { name: "搜索词典" });
    await dictionaryQuery.fill("sky");
    const count = editionPage.locator("#dictMessage");
    await count.getByText(/语言书词条 1 条/).waitFor();
    await editionPage.getByRole("button", { name: "English", exact: true }).click();
    await count.getByText(/1 Language Book records/).waitFor();
    assert.equal(await editionPage.getByRole("textbox", { name: "Dictionary search" }).inputValue(), "sky");
    await editionPage.goto(base + "/semantic-mapper.html?ui=zh-Hans&q=sky");
    const mapped = editionPage.locator("#mapperResult");
    await mapped.getByRole("heading", { name: "四条独立证据轨", exact: true }).waitFor();
    await editionPage.getByRole("button", { name: "English", exact: true }).click();
    await mapped.getByRole("heading", { name: "Four Independent Evidence Tracks", exact: true }).waitFor();
    await editionPage.close();

    const soundPage = await browser.newPage();
    await soundPage.goto(base + "/protocol/protocol.sound.html?ui=zh-Hans");
    await soundPage.getByRole("heading", { name: "证据边界", exact: true }).waitFor();
    const source = soundPage.locator("details.reader-source");
    assert.equal(await source.locator("h1").isVisible(), false);
    await source.locator("summary").click();
    await source.getByRole("heading", { name: "Sound · 声音协议", exact: true }).waitFor();
    await source.locator("summary").click();
    await soundPage.getByRole("button", { name: "English", exact: true }).click();
    await soundPage.getByRole("heading", { name: "Evidence boundaries", exact: true }).waitFor();
    assert.equal(await soundPage.getByRole("heading", { name: "证据边界", exact: true }).count(), 0);
    await soundPage.close();

    const methods = await browser.newPage({ viewport: { width: 390, height: 844 } });
    for (const [route, zh, en] of [
      ["object-review-method.html", "AI 审核决策规则", "AI review decision rule"],
      ["evaluation-framework.html", "盲评标准流程 v1.0", "Blind Evaluation Pipeline v1.0"],
    ]) {
      await methods.goto(base + "/" + route + "?ui=zh-Hans");
      await methods.getByRole("heading", { name: zh, exact: true }).waitFor();
      assert.equal(await methods.evaluate(() => document.documentElement.scrollWidth), 390);
      await methods.getByRole("button", { name: "English", exact: true }).click();
      await methods.getByRole("heading", { name: en, exact: true }).waitFor();
      assert.equal(await methods.getByRole("heading", { name: zh, exact: true }).count(), 0);
      await methods.getByText("View the original page", { exact: true }).click();
      assert.equal(await methods.locator("details.reader-source").getAttribute("open"), "");
    }
    await methods.goto(base + "/methods/blind-evaluation-pipeline-v1.0.html?ui=zh-Hans#gates");
    await methods.getByRole("heading", { name: "五道不可绕过的关卡", exact: true }).waitFor();
    assert.equal(await methods.locator("details[data-reader-fragment-source]").getAttribute("open"), "");
    assert.equal(await methods.locator("details[data-reader-fragment-source] #gates").isVisible(), true);
    for (const [route, zh, en, landmark] of [
      ["graph.html", "知识图谱", "Knowledge Graph", "Structured meaning"],
      ["data-foundation.html", "数据基础", "Data Foundation", "19 Pending"],
      ["experiments/002-w-water.html", "W → 水／湿润／波动与流动", "W → WATER / WETNESS / WAVE-FLOW", "0.4185"],
      ["experiments/001a/ai-annotation-record.html", "探索性 AI 盲标", "Exploratory AI Blind Annotation", "0.0835"],
    ]) {
      await methods.goto(base + "/" + route + "?ui=zh-Hans");
      await methods.getByRole("heading", { level: 1, name: zh, exact: true }).waitFor();
      assert.equal(await methods.evaluate(() => document.documentElement.scrollWidth), 390);
      await methods.getByRole("button", { name: "English", exact: true }).click();
      await methods.getByRole("heading", { level: 1, name: en, exact: true }).waitFor();
      assert.ok((await methods.locator("article[data-reader-copy]:visible").innerText()).includes(landmark));
    }
    await methods.goto(base + "/experiments/001a/ai-annotation-record.html?ui=zh-Hans#unblinded-results");
    assert.equal(await methods.locator("details[data-reader-fragment-source] #unblinded-results").isVisible(), true);
    await methods.goto(base + "/experiments/002/preregistration.html?ui=zh-Hans");
    assert.equal(await methods.locator('[id^="reading-zh-Hans-s"]:visible').count(), 20);
    assert.match(await methods.locator("#reading-zh-Hans-s10").innerText(), /功效目标至少 0.80/);
    await methods.getByRole("button", { name: "English", exact: true }).click();
    assert.equal(await methods.locator('[id^="reading-en-s"]:visible').count(), 20);
    await methods.goto(base + "/experiments/002/preregistration.html?ui=zh-Hans#s17");
    assert.equal(await methods.locator("details[data-reader-fragment-source] #s17").isVisible(), true);
    await methods.goto(base + "/protocol/protocol.mapping-framework.html?ui=zh-Hans");
    await methods.getByRole("heading", { level: 1, name: "Unilanguage 多维映射框架" }).waitFor();
    const framework = methods.locator(".reader-mapping-framework:visible");
    assert.equal(await framework.locator("details.hypothesis-record").count(), 7);
    await framework.getByRole("link", { name: "历时映射", exact: true }).click();
    assert.match(methods.url(), /#reading-zh-Hans-diachronic$/);
    assert.equal(await methods.evaluate(() => document.documentElement.scrollWidth), 390);
    await methods.getByRole("button", { name: "English", exact: true }).click();
    await methods.getByRole("heading", { level: 1, name: "Unilanguage Multidimensional Mapping Framework" }).waitFor();
    await methods.goto(base + "/protocol/protocol.mapping-framework.html?ui=zh-Hans#diachronic");
    assert.equal(await methods.locator("details[data-reader-fragment-source] #diachronic").isVisible(), true);
    await methods.goto(base + "/review-decisions.html?ui=zh-Hans");
    await methods.locator(".decision-card").first().waitFor();
    assert.equal(await methods.locator(".decision-card:visible").count(), 19);
    await methods.locator("#decisionSearch").fill("词性拆分");
    assert.equal(await methods.locator(".decision-card:visible").count(), 1);
    const decision = methods.locator(".decision-card:visible");
    await decision.getByText("决定记录原文", { exact: true }).click();
    assert.match(await decision.locator("pre").innerText(), /not_eligible/);
    await methods.getByRole("button", { name: "English", exact: true }).click();
    assert.equal(await methods.locator("#decisionSearch").inputValue(), "词性拆分");
    assert.equal(await methods.locator(".decision-card:visible").count(), 1);
    await decision.getByText("Original decision record", { exact: true }).waitFor();
    await methods.goto(base + "/candidate-review.html?ui=zh-Hans");
    await methods.locator(".review-card").first().waitFor();
    assert.equal(await methods.locator(".review-card:visible").count(), 19);
    await methods.locator("#reviewSearch").fill("较高位置");
    const review = methods.locator(".review-card:visible");
    assert.equal(await review.count(), 1);
    await review.getByText("来源核验", { exact: true }).click();
    assert.equal(await review.locator(".source-card:visible").count(), 3);
    await review.getByText("候选审核记录原文", { exact: true }).click();
    assert.match(await review.locator("pre").innerText(), /CAND-en-up-001/);
    await methods.getByRole("button", { name: "English", exact: true }).click();
    await review.getByText("Source verification", { exact: true }).waitFor();
    assert.equal(await methods.locator("#reviewSearch").inputValue(), "较高位置");
    await methods.goto(base + "/hypothesis-lab.html?ui=zh-Hans");
    const lab = methods.locator(".reader-hypothesis-lab:visible");
    await lab.getByRole("heading", { level: 1, name: "假说实验室", exact: true }).waitFor();
    assert.equal(await lab.locator("section").count(), 11);
    assert.match(await lab.innerText(), /双侧 Fisher p=\.4185/);
    await methods.getByRole("button", { name: "English", exact: true }).click();
    await lab.getByRole("heading", { level: 1, name: "Hypothesis Lab", exact: true }).waitFor();
    assert.match(await lab.innerText(), /two-sided Fisher p=\.4185/);
    await methods.goto(base + "/dictionary.html?ui=zh-Hans");
    const dictionary = methods.locator("#dictionaryGrid");
    await dictionary.locator("a[href*=legacyId]").first().waitFor();
    assert.equal(await dictionary.locator("a[href*=legacyId]").count(), 42);
    assert.equal(await dictionary.locator("[data-candidate-id]").count(), 54);
    const dictionaryEntries = require("../data/language-book.v1.0.json").entries;
    const dictionaryCandidates = require("../data/candidates/production-corpus.v0.1.json").records;
    const order = (records, word, id) => [...records].sort((a, b) => {
        const latin = value => /^\p{Script=Latin}/u.test(value);
        return Number(latin(word(b))) - Number(latin(word(a))) ||
            (latin(word(a)) ? word(a).localeCompare(word(b), "en", { sensitivity: "base" }) : 0) ||
            id(a).localeCompare(id(b), "en");
    });
    const orderedCandidates = order(dictionaryCandidates, record => record.source_word, record => record.candidate_id);
    const orderedEntries = order(dictionaryEntries, entry => entry.primary_mapping.source.word, entry => entry.id);
    const readCards = () => dictionary.locator("article.word-card").evaluateAll(cards => cards.map(card => {
        const link = card.querySelector("a[href*=legacyId]");
        return {
            id: card.dataset.candidateId || new URL(link.href).searchParams.get("legacyId"),
            heading: card.querySelector("h5").innerText,
            group: card.closest(".dictionary-card-group").querySelector("h3").id.slice("dictionary-cards-".length),
        };
    }));
    const cards = await readCards();
    const candidateIds = orderedCandidates.map(record => record.candidate_id);
    const entryIds = orderedEntries.map(entry => entry.id);
    const letter = word => {
        const initial = word.match(/\p{L}/u)?.[0];
        const key = initial?.normalize("NFD").replace(/\p{M}/gu, "").toUpperCase();
        return initial && /\p{Script=Latin}/u.test(initial) && /^[A-Z]$/.test(key) ? key : "other";
    };
    const orderedRecords = [
        ...orderedCandidates.map(record => [record.candidate_id, record.source_word]),
        ...orderedEntries.map(entry => [entry.id, entry.primary_mapping.source.word]),
    ];
    const expected = [..."ABCDEFGHIJKLMNOPQRSTUVWXYZ", "other"].flatMap(group =>
        orderedRecords.filter(([, word]) => letter(word) === group));
    assert.deepEqual(cards.map(card => card.id), expected.map(([id]) => id));
    assert.equal(new Set(cards.map(card => card.id)).size, 96);
    assert.equal(await dictionary.locator("article[data-candidate-id]").filter({ has: methods.locator("details summary") }).count(), 54);
    assert.equal(await dictionary.locator("article[data-candidate-id] a[href*=candidateId]").count(), 54);
    assert.equal(await dictionary.locator("article[data-candidate-id]").filter({ hasText: "未发表" }).count(), 54);
    assert.deepEqual(await methods.locator("[data-index-candidate]").evaluateAll(rows => rows.map(row => row.dataset.indexCandidate)), candidateIds);
    const normalizeHeading = value => value.toLowerCase().replaceAll("-", " ");
    const displayedForms = expected.map(([, word]) => word);
    for (const [index, card] of cards.entries()) {
        assert.equal(card.group, letter(displayedForms[index]));
        assert.ok(normalizeHeading(card.heading).startsWith(normalizeHeading(displayedForms[index])), card.heading);
    }
    assert.ok(cards.findIndex(card => /^containment\b/i.test(card.heading)) <
        cards.findIndex(card => /^time\b/i.test(card.heading)));
    const dictQuery = methods.locator("#dictSearch");
    await dictQuery.fill("a");
    await methods.waitForFunction(() => document.querySelectorAll("#dictionaryGrid article.word-card").length < 96);
    const filtered = (await readCards()).map(card => card.id);
    assert.ok(filtered.length > 2);
    assert.deepEqual(filtered, cards.map(card => card.id).filter(id => filtered.includes(id)));
    for (const [width, mode] of [[320, "en"], [390, "bilingual"], [1280, "zh-Hans"]]) {
        await methods.setViewportSize({ width, height: 844 });
        if (mode === "zh-Hans") await chooseReaderLanguage(methods, "zh-Hans");
        else await chooseReaderLanguage(methods, mode);
        assert.deepEqual((await readCards()).map(card => card.id), filtered);
        assert.equal(await dictQuery.inputValue(), "a");
        assert.equal(await methods.evaluate(() => document.documentElement.scrollWidth), width);
    }
    await dictQuery.fill("unlikely-unilanguage-card-query");
    await dictionary.getByText("没有匹配的卡片。", { exact: true }).waitFor();
    assert.equal(await dictionary.locator("article.word-card").count(), 0);
    assert.equal(await dictionary.locator(".dictionary-letter-nav a").count(), 0);
    await dictQuery.fill("containment");
    const activeLetters = dictionary.locator(".dictionary-letter-nav a");
    await activeLetters.first().waitFor();
    const activeGroups = await dictionary.locator(".dictionary-card-group h3").evaluateAll(headings => headings.map(heading => "#" + heading.id));
    assert.ok(activeGroups.includes("#dictionary-cards-C"));
    assert.deepEqual(await activeLetters.evaluateAll(links => links.map(link => link.getAttribute("href"))), activeGroups);
    await dictQuery.fill("");
    await methods.waitForFunction(() => document.querySelectorAll("#dictionaryGrid article.word-card").length === 96);
    const mobileCards = await browser.newPage({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
    try {
        await mobileCards.goto(base + "/dictionary.html?ui=zh-Hans");
        const fullNav = mobileCards.locator("#dictionaryGrid .dictionary-letter-nav");
        for (const [initial, word] of [["C", "containment"], ["T", "time"]]) {
            const jump = fullNav.getByRole("link", { name: initial, exact: true });
            const target = mobileCards.locator("#dictionary-cards-" + initial);
            await jump.waitFor();
            const bounds = await jump.boundingBox();
            assert.ok(bounds.width >= 44 && bounds.height >= 44);
            if (initial === "C") await jump.tap();
            else await jump.press("Enter");
            await mobileCards.waitForURL("**#dictionary-cards-" + initial);
            assert.ok(await target.evaluate(heading => document.activeElement === heading));
            const record = dictionaryCandidates.find(record => record.source_word === word);
            const article = target.locator("..").locator('article[data-candidate-id="' + record.candidate_id + '"]');
            assert.match(await article.locator("h5").innerText(), new RegExp("^" + word));
            const link = new URL(await article.locator("a[href*=candidateId]").getAttribute("href"));
            assert.equal(link.searchParams.get("candidateId"), record.candidate_id);
            assert.equal(link.searchParams.get("q"), word);
            await article.locator("details summary").first().click();
            assert.ok(await article.locator("details").first().evaluate(details => details.open));
            assert.match(await article.innerText(), /未发表/);
            assert.ok(await article.locator("details li").count() > 0);
        }
        await mobileCards.reload();
        await mobileCards.locator("#dictionary-cards-T").waitFor();
        assert.equal(new URL(mobileCards.url()).hash, "#dictionary-cards-T");
    } finally {
        await mobileCards.close();
    }
    await methods.setViewportSize({ width: 390, height: 844 });
    console.log("PASS: Dictionary cards and candidate index use A–Z order, preserving 54 candidate and 42 entry identities across filtering and locale changes.");
    await methods.locator("#dictSearch").fill("abhor");
    await dictionary.getByText("现代标准语义", { exact: true }).waitFor();
    await methods.getByRole("button", { name: "English", exact: true }).click();
    await dictionary.getByText("Modern Standard Mapping", { exact: true }).waitFor();
    assert.equal(await methods.locator("#dictSearch").inputValue(), "abhor");
    await methods.locator("#dictSearch").fill("language");
    await dictionary.getByText(/organ\/speech polysemy of Latin lingua/).waitFor();
    const mapperEntries = require("../data/language-book.v1.0.json").entries;
    for (const entry of mapperEntries) {
      const params = new URLSearchParams({ q: entry.primary_mapping.source.word, domain: "legacy", legacyId: entry.id, ui: "zh-Hans" });
      await methods.goto(base + "/semantic-mapper.html?" + params);
      const card = methods.locator("#mapperResult");
      await card.waitFor();
      assert.equal(new URL(methods.url()).searchParams.get("legacyId"), entry.id);
      assert.match(await card.innerText(), new RegExp(entry.id));
      assert.doesNotMatch(await card.innerText(), /\[object Object\]/);
    }
    await methods.goto(base + "/semantic-mapper.html?ui=zh-Hans&q=language&domain=legacy&legacyId=" + mapperEntries.find(entry => entry.slug === "language").id);
    await methods.locator("#mapperResult").getByText("映射摘要", { exact: true }).waitFor();
    await methods.getByRole("button", { name: "English", exact: true }).click();
    await methods.locator("#mapperResult .lexical-meaning").getByText(/organ\/speech polysemy of Latin lingua/).waitFor();
    assert.equal(await methods.locator("#mapperInput").inputValue(), "language");
    await methods.goto(base + "/index.html?ui=zh-Hans");
    assert.equal(await methods.locator('main a[href$="words/new.html"], main a[href$="words/horizon.html"], main a[href$="words/abhor.html"], main a[href$="words/horse.html"]').count(), 0);
    await methods.locator(".home-browse-guide").getByRole("link", { name: "劉金凱词汇", exact: true }).click();
    await methods.getByRole("heading", { name: "劉金凱词汇", exact: true }).waitFor();
    assert.equal(await methods.locator("[data-author-entry]").count(), 42);
    assert.deepEqual(await methods.locator("[data-author-entry]").evaluateAll(rows => rows.map(row => row.dataset.authorEntry)), entryIds);
    for (const slug of ["new", "horizon", "abhor", "horse"]) {
      assert.equal(await methods.locator('[data-author-entry] a[href*="words/' + slug + '.html"]').count(), 1);
    }
    await methods.getByRole("link", { name: "浏览生产候选", exact: true }).click();
    await methods.getByRole("heading", { name: "生产候选", exact: true }).waitFor();
    assert.equal(await methods.locator("[data-index-candidate]").count(), 54);
    assert.equal(await methods.locator("[data-index-entry]").count(), 42);
    await methods.locator(".reader-navigation-toggle").click();
    await methods.locator(".reader-navigation").getByRole("link", { name: "航天语言", exact: true }).click();
    await methods.getByRole("navigation", { name: "航天语言栏目" })
      .getByRole("link", { name: "航天语言讨论版", exact: true }).click();
    await methods.getByRole("heading", { name: "航天语言讨论版", exact: true }).waitFor();
    await methods.getByText("目前尚未收录社区词汇建议。", { exact: false }).waitFor();
    assert.equal(await methods.locator("form, [contenteditable]").count(), 0);
    assert.equal(await methods.evaluate(() => document.documentElement.scrollWidth), 390);
    await methods.getByRole("button", { name: "English", exact: true }).click();
    await methods.getByRole("heading", { name: "Space Language Discussion", exact: true }).waitFor();
    await methods.reload();
    await methods.getByRole("heading", { name: "Space Language Discussion", exact: true }).waitFor();
    await methods.goto(base + "/words/above.html?ui=zh-Hans");
    const aboveBody = methods.locator(".reader-word-full:visible");
    await aboveBody.getByRole("heading", { name: "ABOVE 词条正文", exact: true }).waitFor();
    assert.equal(await aboveBody.locator(".word-section").count(), 10);
    await aboveBody.getByText("研究／证据／反向解释", { exact: true }).click();
    await aboveBody.getByRole("link", { name: "查看原始结构化研究记录" }).click();
    assert.equal(await methods.locator("#word-source-archive").evaluate(element => element.open), true);
    await methods.getByRole("button", { name: "English", exact: true }).click();
    await aboveBody.getByRole("heading", { name: "ABOVE full entry", exact: true }).waitFor();
    await methods.goto(base + "/words/fil.html?ui=zh-Hans");
    const threadEntry = methods.locator(".reader-word-full:visible");
    await threadEntry.getByRole("heading", { name: "FIL 词条正文", exact: true }).waitFor();
    await threadEntry.getByRole("link", { name: "研究与证据", exact: true }).first().click();
    const threadEvidenceRows = methods.locator("#reading-zh-Hans-research-evidence tbody tr:visible");
    await threadEvidenceRows.first().waitFor();
    assert.equal(await threadEvidenceRows.count(), 5);
    await methods.getByRole("button", { name: "English", exact: true }).click();
    await threadEntry.getByRole("heading", { name: "FIL full entry", exact: true }).waitFor();
    await methods.close();

    const withoutScripts = await browser.newPage({ javaScriptEnabled: false });
    await withoutScripts.goto(base);
    await withoutScripts.locator(".reader-guide").getByText("Explore Unilanguage", { exact: true }).waitFor();
    await withoutScripts.locator(".reader-guide").getByText("探索 Unilanguage", { exact: true }).waitFor();
    assert.equal(await withoutScripts.getByRole("button", { name: "简体中文" }).count(), 0);
    await withoutScripts.goto(base + "/space-language.html?ui=zh-Hans");
    await withoutScripts.getByRole("heading", { name: /Space Language.*航天语言/, level: 1 }).waitFor();
    await withoutScripts.getByRole("heading", { name: /Space Language Initiative.*航天共通语言计划/, level: 2 }).waitFor();
    await withoutScripts.getByText(/如果无法使用控件/).waitFor();
    await withoutScripts.locator("#community").getByText(/同意参加练习不等于同意公开分享/).waitFor();
    await withoutScripts.locator("#community").getByText(/Agreeing to take part does not mean agreeing to public sharing/).waitFor();
    const fixedHeritageCharts = withoutScripts.locator('#heritage a[href^="https://www.unicode.org/Public/17.0.0/charts/PDF/"]');
    assert.deepEqual(await fixedHeritageCharts.evaluateAll(links => links.map(link => new URL(link.href).pathname.split("/").at(-1))),
        ["U13000.pdf", "U12000.pdf", "U14400.pdf"]);
    await withoutScripts.getByText(/If the controls are unavailable/).waitFor();
    assert.equal(await withoutScripts.getByRole("combobox").count(), 0);
    await withoutScripts.goto(base + "/search.html?ui=zh-Hans");
    await withoutScripts.getByText(/Search requires JavaScript/).waitFor();
    await withoutScripts.getByText(/搜索需要 JavaScript/).waitFor();
    await withoutScripts.goto(base + "/protocol/protocol.sound.html?ui=zh-Hans");
    await withoutScripts.getByRole("heading", { name: "Evidence boundaries", exact: true }).waitFor();
    await withoutScripts.getByRole("heading", { name: "证据边界", exact: true }).waitFor();
    await withoutScripts.locator("details.reader-source summary").click();
    await withoutScripts.getByRole("heading", { name: "Sound · 声音协议", exact: true }).waitFor();
    await withoutScripts.goto(base + "/book.html?ui=zh-Hans");
    await withoutScripts.getByRole("heading", { name: /Language Book Explorer.*语言书浏览器/ }).waitFor();
    await withoutScripts.getByText(/Interactive search and comparison require JavaScript/).waitFor();
    await withoutScripts.getByText(/交互检索和比较需要 JavaScript/).waitFor();
    assert.equal(await withoutScripts.getByRole("searchbox").count(), 0);
    await withoutScripts.goto(base + "/semantic-mapper.html");
    assert.equal(await withoutScripts.locator('noscript a[href="data/language-book.v1.0.json"]:visible').count(), 1);
    assert.equal(await withoutScripts.locator(".mapper-letter-nav").count(), 0);
    await withoutScripts.goto(base + "/dictionary.html");
    await withoutScripts.locator('noscript a[href="yi-preparation.html"]:visible').waitFor();
    assert.equal(await withoutScripts.locator("#dictionaryGrid .dictionary-letter-nav").count(), 0);
    assert.equal(await withoutScripts.locator('noscript a[href="data/language-book.v1.0.json"]:visible').count(), 1);
    await withoutScripts.locator("#vocabulary-index > summary").click();
    assert.equal(await withoutScripts.locator("[data-index-entry]:visible").count(), 42);
    assert.equal(await withoutScripts.locator("[data-index-candidate]:visible").count(), 54);
    await withoutScripts.goto(base + "/words/a-indefinite-article.html#references");
    await withoutScripts.locator("#references").getByText(/原 PDF 链接不可用/).waitFor();
    await withoutScripts.locator("#references").getByText(/Original PDF unavailable/).waitFor();
    assert.ok(requests.every((request) => request.startsWith(base)));
    console.log("PASS: bilingual Explorer search, comparison, legacy identity, navigation history, graph links and recovery; keyboard language selection, reader interface routes, nested archive, French Mapper lookup and reload, mobile and desktop layouts, fully localized Space Initiative with accessible options and feedback, no-script bilingual fallback.");
    await verifyDictionaryLetterNavigation(browser, base);
    await verifyAlphabeticalReaderIndexes(browser, base);
    await verifyArtAssociations(browser, base);
    await verifyDisabledInspiration(browser, base);
    await verifyTraditionalChinese(browser, base);
    await verifyCleanReaderRoutes(browser, base);
    await verifyAuthorCards(browser, base);
    await verifyReaderStylesheetUpgrade(browser, base);
    await verifyVocabularyNavigationOrder(browser, base);
    await verifyNavigationTouchControls(browser, base);
    await verifySubmissionNavigation(browser, base);
    await verifyMobileNavigation(browser, base);
    await verifySpaceLanguageNavigation(browser, base);
    await verifyFrenchReader(browser, base);
    await verifyReaderAppearance(browser, base);
    await verifyHomeIntroduction(browser, base);
    await verifyYunnanYiGuide(browser, base);
    await verifyYiPreparation(browser, base);
    await verifyYiHeritage(browser, base);
    await verifyHistoricalHeritage(browser, base);
    await verifyReaderModes(browser, base);
  } finally {
    if (browser) await browser.close();
    server.close();
  }
}

run().catch((error) => { console.error(error); process.exitCode = 1; });
