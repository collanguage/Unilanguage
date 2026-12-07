// Run after pnpm build. All submissions go to a loopback mock receiver.
const assert = require("node:assert/strict");
const http = require("node:http");
const fs = require("node:fs/promises");
const path = require("node:path");
const { chromium } = require(process.env.PLAYWRIGHT_CORE || "playwright");

const dist = path.resolve(__dirname, "../dist");
const posts = [];
let reply = 503;
let pendingStarted;
const mime = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript" };
const server = http.createServer(async (req, res) => {
  const { pathname } = new URL(req.url, "http://127.0.0.1");
  if (req.method === "POST") {
    assert.ok(["/contribute.html", "/research-contribute.html", "/contribution-thanks.html"].includes(req.url));
    assert.match(req.headers["content-type"], /^application\/x-www-form-urlencoded/);
    const chunks = [];
    for await (const chunk of req) chunks.push(chunk);
    posts.push(Object.fromEntries(new URLSearchParams(Buffer.concat(chunks).toString())));
    if (req.url !== "/contribution-thanks.html") {
      if (reply === "timeout") return;
      if (reply === "pending") {
        pendingStarted(() => res.writeHead(204).end());
        return;
      }
      return res.writeHead(reply, {"Content-Type": "text/html"}).end(reply === 200 ? "<p>OK</p>" : "");
    }
    return res.writeHead(303, { Location: "/contribution-thanks.html" }).end();
  }
  try {
    const file = path.join(dist, pathname === "/" ? "index.html" : pathname);
    res.writeHead(200, { "Content-Type": mime[path.extname(file)] || "application/octet-stream" });
    res.end(await fs.readFile(file));
  } catch {
    res.end();
  }
});

async function fill(form) {
  await form.locator('[name="section"]').selectOption("research");
  await form.locator('[name="kind"]').selectOption("evidence");
  await form.locator('[name="subject"]').fill("天空 & ciel");
  await form.locator('[name="description"]').fill("Synthetic feedback + test");
  await form.locator('[name="sources"]').fill("https://example.org/?q=a&b=c http://example.net/source");
  await form.locator('[name="credit"]').fill("Test alias");
  await form.locator('[name="email"]').fill("example@example.invalid");
  if (!(await form.locator('[name="review-consent"]').isChecked())) await form.locator('[name="review-consent"]').press("Space");
}

async function verify(browser, base) {
  const context = await browser.newContext();
  const page = await context.newPage();
  const form = page.locator("form");
  const submit = form.getByRole("button", { name: "发送投稿", exact: true });
  const modes = [
    ["en", "Submit a contribution", "Choose a section"],
    ["zh-Hans", "在线投稿", "选择栏目"],
    ["fr", "Envoyer une contribution", "Choisir une rubrique"],
    ["bilingual", "Submit a contribution · 在线投稿", "Choose a section · 选择栏目"],
  ];
  for (const theme of ["navy", "light", "warm", "abstract", "black"]) {
    for (const [mode, heading, placeholder] of modes) {
      await page.goto(base + "/contribute.html?ui=" + mode + "&theme=" + theme);
      await page.getByRole("heading", { level: 1, name: heading, exact: true }).waitFor();
      assert.equal(await form.locator('[name="section"] option:checked').textContent(), placeholder);
      const feedbackLabels = {
        en: "Feedback on Jinkai Liu’s Vocabulary", "zh-Hans": "劉金凱词汇反馈",
        fr: "Retour sur le vocabulaire de Jinkai Liu", bilingual: "Feedback on Jinkai Liu’s Vocabulary · 劉金凱词汇反馈",
      };
      assert.equal(await form.locator('option[value="collanguage"]').textContent(), feedbackLabels[mode]);
      for (const width of [320, 390, 1280, 1920]) {
        await page.setViewportSize({width, height: 920});
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
      }
    }
  }
  await page.goto(base + "/contribute.html?ui=zh-Hans&theme=black");
  assert.equal(await form.locator('[name="publication"]:checked').inputValue(), "private");
  await submit.click();
  assert.equal(posts.length, 0);
  await fill(form);
  await form.locator('[name="sources"]').fill("ftp://example.org");
  await submit.click();
  assert.ok(await form.locator('[name="sources"]').evaluate(input => input.validity.patternMismatch));
  assert.equal(posts.length, 0);
  await form.locator('[name="sources"]').fill("https://?bad");
  await submit.click();
  await form.getByText(/请填写说明，并检查来源/).waitFor();
  assert.equal(posts.length, 0);
  await fill(form);
  await context.setOffline(true);
  await form.getByText(/当前离线/).waitFor();
  await submit.click();
  assert.equal(posts.length, 0);
  await context.setOffline(false);
  await submit.focus();
  await page.keyboard.press("Enter");
  await form.getByText(/未能确认投稿送达/).waitFor();
  assert.equal(await form.locator('[name="description"]').inputValue(), "Synthetic feedback + test");
  assert.equal(posts.length, 1);
  reply = 422;
  await submit.click();
  await form.getByText(/未能确认投稿送达/).waitFor();
  assert.equal(posts.length, 2);
  const endpoint = "**/contribute.html";
  const abort = route => route.abort("failed");
  await page.route(endpoint, abort);
  await submit.click();
  await form.getByText(/未能确认投稿送达/).waitFor();
  await page.unroute(endpoint, abort);
  assert.equal(posts.length, 2);
  await page.evaluate(() => {
    const timeout = AbortSignal.timeout.bind(AbortSignal);
    AbortSignal.timeout = () => timeout(400);
  });
  reply = "timeout";
  await submit.click();
  await form.getByText(/投稿可能已送达/).waitFor();
  assert.equal(posts.length, 3);
  assert.equal(await form.locator('[name="email"]').inputValue(), "example@example.invalid");
  assert.equal(await page.evaluate(() => JSON.stringify(localStorage).includes("example@example.invalid")), false);

  // A generic HTML 200 response must lead to the local confirmation page.
  reply = 200;
  await submit.click();
  await page.getByRole("heading", {name: "感谢参与", exact: true}).waitFor();
  assert.equal(posts.length, 4);
  await page.goto(base + "/contribute.html?ui=zh-Hans&theme=black");
  await fill(form);
  await form.locator('[name="publication"][value="anonymous"]').check();

  // Keep the response pending until a second submit has been attempted.
  reply = "pending";
  const pending = new Promise(resolve => { pendingStarted = resolve; });
  await form.evaluate(element => element.requestSubmit());
  const finishPending = await pending;
  await form.getByText("正在发送…", {exact: true}).waitFor();
  assert.ok(await submit.isDisabled());
  await form.evaluate(element => element.requestSubmit());
  assert.equal(posts.length, 5);
  finishPending();
  await page.getByRole("heading", {name: "感谢参与", exact: true}).waitFor();
  assert.equal(posts.length, 5);
  assert.deepEqual(posts.at(-1), {
    "form-name": "reader-contribution", website: "", section: "research", kind: "evidence",
    subject: "天空 & ciel", description: "Synthetic feedback + test",
    sources: "https://example.org/?q=a&b=c http://example.net/source",
    credit: "Test alias", email: "example@example.invalid", publication: "anonymous", "review-consent": "yes",
  });
  assert.equal(new URL(page.url()).search, "?ui=zh-Hans&theme=black");
  assert.equal(await page.locator("html").getAttribute("data-reader-theme"), "black");
  await context.close();

  const noScript = await browser.newPage({javaScriptEnabled: false});
  await noScript.goto(base + "/contribute.html");
  await fill(noScript.locator("form"));
  await noScript.locator('button[type="submit"]').press("Enter");
  await noScript.locator("[data-contribution-receipt]").waitFor();
  assert.equal(posts.length, 6);
  assert.equal(posts.at(-1).publication, "private");
  assert.equal(new URL(noScript.url()).search, "");
  await noScript.close();

  if (process.env.CONTRIBUTION_PREVIEW_DIR) {
    for (const [width, name] of [[1440, "contribute-zh-desktop"], [390, "contribute-zh-mobile"]]) {
      const preview = await browser.newPage({viewport: {width, height: 1000}});
      await preview.goto(base + "/contribute.html?ui=zh-Hans");
      await preview.getByRole("heading", {name: "在线投稿", exact: true}).waitFor();
      await preview.evaluate(() => document.fonts.ready);
      const section = preview.locator(".contribution-page");
      const height = Math.ceil((await section.boundingBox()).height);
      await preview.setViewportSize({width, height: height + 24});
      await section.evaluate(element => scrollTo({top: scrollY + element.getBoundingClientRect().top - 12, behavior: "instant"}));
      await preview.screenshot({path: path.join(process.env.CONTRIBUTION_PREVIEW_DIR, name + ".png"),
        clip: {x: 0, y: 4, width, height: height + 16}, animations: "disabled"});
      await preview.close();
    }
  }
  console.log("PASS: four reading modes, five themes, four widths, native POST, mock 200/204, 422/503, network failure and timeout, offline, privacy, duplicate prevention, keyboard and preference persistence.");
}

async function verifyResearch(browser, base) {
  const before = posts.length;
  const page = await browser.newPage();
  const form = page.locator('form[name="community-research"]');
  const titles = {
    "zh-Hans": ["社区研究", "研究投稿"], en: ["Community Research", "Submit research"],
    fr: ["Recherche communautaire", "Soumettre une recherche"],
    bilingual: ["Community Research · 社区研究", "Submit research · 研究投稿"],
  };
  try {
    for (const [mode, [community, intake]] of Object.entries(titles)) {
      for (const theme of ["navy", "light", "warm", "abstract", "black"]) {
        await page.goto(base + "/community-research.html?ui=" + mode + "&theme=" + theme);
        await page.getByRole("heading", {level: 1, name: community, exact: true}).waitFor();
        assert.equal(await page.locator(".community-research-material").count(), 0);
        const link = page.locator('.contribution-page a[href*="research-contribute.html"]');
        const destination = new URL(await link.getAttribute("href"), base);
        assert.equal(destination.searchParams.get("ui"), mode);
        assert.equal(destination.searchParams.get("theme"), theme);
        for (const width of [320, 390, 1280]) {
          await page.setViewportSize({width, height: 844});
          assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
        }
        await page.goto(destination.href);
        await page.getByRole("heading", {level: 1, name: intake, exact: true}).waitFor();
        for (const width of [320, 390, 1280]) {
          await page.setViewportSize({width, height: 844});
          assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
        }
      }
    }
    await page.goto(base + "/research-contribute.html?ui=zh-Hans&theme=black");
    const publication = form.locator('[name="publication-consent"]');
    const consent = form.locator('[name="review-consent"]');
    const submit = form.getByRole("button", {name:"发送投稿",exact:true});
    assert.equal(await publication.isChecked(), false);
    assert.equal(await consent.isChecked(), false);
    await form.locator('[name="subject"]').fill("Synthetic paper");
    await form.locator('[name="description"]').fill("Synthetic abstract");
    await form.locator('[name="material"]').fill("ftp://example.org/paper");
    await form.locator('[name="credit"]').fill("River Reader");
    await consent.press("Space");
    await submit.press("Enter");
    await form.getByText(/请填写研究正文或有效/).waitFor();
    assert.equal(posts.length, before);
    await form.locator('[name="material"]').fill("https://example.org/paper");
    reply = 503;
    await submit.press("Enter");
    await form.getByText(/未能确认投稿送达/).waitFor();
    assert.equal(await form.locator('[name="material"]').inputValue(), "https://example.org/paper");
    assert.equal(posts.length, before + 1);
    assert.equal(posts.at(-1)["publication-consent"], undefined);
    assert.equal(posts.at(-1)["review-consent"], "yes");
    await publication.press("Space");
    reply = 204;
    await submit.press("Enter");
    await page.getByRole("heading", {level: 1, name: "感谢参与", exact: true}).waitFor();
    assert.equal(posts.length, before + 2);
    assert.equal(posts.at(-1)["form-name"], "community-research");
    assert.equal(posts.at(-1)["publication-consent"], "yes");
    assert.equal(posts.at(-1).credit, "River Reader");
    assert.equal(new URL(page.url()).search, "?ui=zh-Hans&theme=black");
    assert.doesNotMatch(await page.evaluate(() => JSON.stringify(localStorage)), /River Reader|Synthetic/);

    if (process.env.CONTRIBUTION_PREVIEW_DIR) {
      await page.setViewportSize({width:390,height:844});
      for (const [route, name] of [["community-research", "community-research-mobile"], ["research-contribute", "research-form-mobile"]]) {
        await page.goto(base + "/" + route + ".html?ui=zh-Hans");
        await page.evaluate(() => document.fonts.ready);
        const panel = page.locator(".contribution-page");
        await panel.screenshot({path:path.join(process.env.CONTRIBUTION_PREVIEW_DIR, name + ".jpg"),
          type:"jpeg", quality:45, animations:"disabled"});
      }
    }
  } finally {
    await page.close();
  }

  const noScript = await browser.newPage({javaScriptEnabled:false});
  try {
    await noScript.goto(base + "/community-research.html");
    await noScript.getByText("No community research has been published here yet.", {exact:true}).waitFor();
    await noScript.getByText("目前尚无公开的社区研究。", {exact:true}).waitFor();
    await noScript.locator('.contribution-page a[href="research-contribute.html"]').press("Enter");
    const form = noScript.locator('form[name="community-research"]');
    await form.locator('[name="subject"]').fill("Native fixture");
    await form.locator('[name="description"]').fill("Synthetic abstract");
    await form.locator('[name="material"]').fill("Synthetic research text");
    await form.locator('[name="credit"]').fill("River Reader");
    await form.locator('[name="review-consent"]').press("Space");
    await form.locator('button[type="submit"]').press("Enter");
    await noScript.locator("[data-contribution-receipt]").waitFor();
    assert.equal(posts.length, before + 3);
    assert.equal(posts.at(-1)["form-name"], "community-research");
    assert.equal(posts.at(-1)["publication-consent"], undefined);
    assert.equal(posts.at(-1).material, "Synthetic research text");
  } finally {
    await noScript.close();
  }
  console.log("PASS: community research empty state, five themes, four languages, mobile/desktop widths, private-default native POST, independent consents, credit, URL validation and AJAX retry.");
}

(async () => {
  await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
  try {
    const browser = await chromium.launch({ executablePath: process.env.CHROMIUM || "/usr/bin/chromium" });
    try {
      const base = "http://127.0.0.1:" + server.address().port;
      await verify(browser, base);
      await verifyResearch(browser, base);
    } finally {
      await browser.close();
    }
  } finally {
    server.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
