// Run after pnpm build. All submissions go to a loopback mock receiver.
const assert = require("node:assert/strict");
const http = require("node:http");
const fs = require("node:fs/promises");
const path = require("node:path");
const { chromium } = require(process.env.PLAYWRIGHT_CORE || "playwright");

const dist = path.resolve(__dirname, "../dist");
const posts = [];
let reply = "reject";
const mime = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript" };
const server = http.createServer(async (req, res) => {
  const { pathname } = new URL(req.url, "http://127.0.0.1");
  if (req.method === "POST") {
    assert.ok(["/contribute.html", "/contribution-thanks.html"].includes(req.url));
    assert.match(req.headers["content-type"], /^application\/x-www-form-urlencoded/);
    const chunks = [];
    for await (const chunk of req) chunks.push(chunk);
    posts.push(Object.fromEntries(new URLSearchParams(Buffer.concat(chunks).toString())));
    if (reply === "reject") return res.writeHead(503).end();
    if (reply === "unrelated") {
      const receipt = await fs.readFile(path.join(dist, "contribute.html"));
      return res.writeHead(200, {"Content-Type": "text/html"}).end(receipt);
    }
    if (req.url === "/contribute.html") {
      const receipt = await fs.readFile(path.join(dist, "contribution-thanks.html"));
      return res.writeHead(200, {"Content-Type": "text/html"}).end(receipt);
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
  reply = "unrelated";
  await submit.click();
  await form.getByText(/未能确认投稿送达/).waitFor();
  assert.equal(posts.length, 2);
  assert.equal(await form.locator('[name="email"]').inputValue(), "example@example.invalid");
  assert.equal(await page.evaluate(() => JSON.stringify(localStorage).includes("example@example.invalid")), false);
  reply = "accept";
  await form.locator('[name="publication"][value="anonymous"]').check();
  // A second event in the same task must not create another request.
  await form.evaluate(element => { element.requestSubmit(); element.requestSubmit(); });
  await page.getByRole("heading", {name: "感谢参与", exact: true}).waitFor();
  assert.equal(posts.length, 3);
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
  assert.equal(posts.length, 4);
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
  console.log("PASS: four reading modes, five themes, four widths, native POST, mock HTTP failure and receipt, offline, privacy, duplicate prevention, keyboard and preference persistence.");
}

(async () => {
  await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
  try {
    const browser = await chromium.launch({ executablePath: process.env.CHROMIUM || "/usr/bin/chromium" });
    try {
      await verify(browser, "http://127.0.0.1:" + server.address().port);
    } finally {
      await browser.close();
    }
  } finally {
    server.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
