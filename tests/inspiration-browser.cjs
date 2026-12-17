// The shared browser flow uses a real loopback datastore, never the production site.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const net = require("node:net");
const {createHash,randomBytes} = require("node:crypto");
const {chromium} = require(process.env.PLAYWRIGHT_CORE || "playwright");

async function loopbackPort() {
  const socket = net.createServer();
  await new Promise(resolve => socket.listen(0,"127.0.0.1",resolve));
  const port = socket.address().port;
  await new Promise(resolve => socket.close(resolve));
  return port;
}

async function check() {
  const {openInspirationStore,inspirationService} = await import("../server/inspiration.mjs");
  const {inspirationHttp} = await import("../server/inspiration-http.mjs");
  const directory = fs.mkdtempSync(path.join(os.tmpdir(),"inspiration-browser-"));
  const store = openInspirationStore(path.join(directory,"state.json"));
  const service = inspirationService(store,{enabled:true});
  const port = await loopbackPort();
  const origin = "http://127.0.0.1:" + port;
  const server = inspirationHttp({service,root:path.resolve("dist"),origin, enabled:true,demo:true});
  const fixture = {title:"用影子记录一天", alias:"云边观察者",
    keyHash:createHash("sha256").update(randomBytes(32)).digest("hex"),
    body:"试试在同一地点记录早、中、晚的影子，再比较方向与长度。这个例子只是个人构想。"};
  const proof = service.handle({action:"preview",...fixture},"example-fixture").proof;
  service.handle({action:"publish",...fixture,confirmed:true,proof},"example-fixture");
  const topicFixture = {title:"词汇与符号设计示例",alias:"星图访客",body:"为航天交流设计字体。",
    keyHash:createHash("sha256").update(randomBytes(32)).digest("hex")};
  const topicProof = service.handle({action:"preview",...topicFixture},"topic-fixture").proof;
  service.handle({action:"publish",...topicFixture,confirmed:true,proof:topicProof},"topic-fixture");
  let browser;
  await new Promise((resolve,reject) => server.once("error",reject).listen(port,"127.0.0.1",resolve));
  try {
    browser = await chromium.launch({executablePath:process.env.CHROMIUM || "/usr/bin/chromium"});
    const page = await browser.newPage({hasTouch:true});
    await page.context().grantPermissions(["clipboard-read","clipboard-write"],{origin});
    const screenshot = async (target,name) => {
      if (process.env.INSPIRATION_PREVIEW_DIR) {
        await target.screenshot({type:"jpeg",quality:65,path:path.join(process.env.INSPIRATION_PREVIEW_DIR,name+".jpg")});
      }
    };
    const bookPage = await browser.newPage({viewport:{width:390,height:844}});
    const community = bookPage.locator("#community-vocabulary");
    const headingPatterns = {en:/Community vocabulary entries/,"zh-Hans":/社区词条/,"zh-Hant":/社區詞條/,
      fr:/Entrées de vocabulaire communautaires/,bilingual:/Community vocabulary entries.*社区词条/};
    for (const [mode,name] of Object.entries(headingPatterns)) {
      await bookPage.goto(origin+"/book.html?ui="+mode+"#community-vocabulary");
      await community.getByRole("heading",{name,level:2}).waitFor();
      for (const width of [320,390]) {
        await bookPage.setViewportSize({width,height:844});
        assert.equal(await bookPage.evaluate(()=>document.documentElement.scrollWidth),width);
      }
    }

    const temporaryCredential = randomBytes(32).toString("base64url");
    const sourcePost = {title:"词汇链接验收",kind:"art",link:"https://example.com/word-card",
      relation:"为航天交流的词汇制作图卡。",keyHash:createHash("sha256").update(temporaryCredential).digest("hex")};
    const {proof:sourceProof} = service.handle({action:"preview",...sourcePost},"book-fixture");
    const {item:sourceItem} = service.handle({action:"publish",...sourcePost,confirmed:true,proof:sourceProof},"book-fixture");
    await bookPage.goto(origin+"/book.html?ui=zh-Hans&theme=black#community-vocabulary");
    const cards = community.locator("article");
    const named = cards.filter({hasText:topicFixture.title});
    const sourced = cards.filter({hasText:sourcePost.title});
    await named.getByText("星图访客",{exact:true}).waitFor();
    await named.getByText("未提供来源链接。",{exact:true}).waitFor();
    await sourced.getByText("匿名访客",{exact:true}).waitFor();
    assert.equal(await sourced.getByRole("link",{name:"打开来源或作品链接"}).getAttribute("href"),sourcePost.link);
    await sourced.getByText("用户分享 · 未经验证",{exact:true}).waitFor();
    assert.equal(await cards.count(),2);
    if (process.env.INSPIRATION_PREVIEW_DIR) {
      await community.evaluate(node=>node.scrollIntoView({behavior:"instant"}));
      await screenshot(bookPage,"book-community-zh-mobile");
    }

    await bookPage.locator("#book-query").fill("sky");
    await bookPage.locator("#book-results button").first().waitFor();
    await bookPage.locator("#book-comparison details summary").first().waitFor();
    await bookPage.locator("#book-query").fill("词汇链接验收");
    assert.equal(await bookPage.locator("#book-results button").count(),0);
    service.handle({action:"withdraw",id:sourceItem.id,credential:temporaryCredential,version:1},"book-fixture");
    const refreshBook = community.getByRole("button",{name:"刷新社区词条"});
    await refreshBook.click();
    await named.waitFor();
    assert.equal(await cards.count(),1);

    const blocked = route => route.fulfill({status:503,json:{code:"disabled"}});
    await bookPage.route("**/api/inspiration",blocked);
    await refreshBook.click();
    await community.getByText(/暂时无法加载社区词条/).waitFor();
    assert.equal(await cards.count(),0);
    await bookPage.unroute("**/api/inspiration",blocked);
    const synthetic = route => route.fulfill({json:{items:[
      {title:"<img src=x>",categories:["vocabulary"],link:"javascript:alert(1)"},
      {title:"旧版未分类分享"},
    ]}});
    await bookPage.route("**/api/inspiration",synthetic);
    await refreshBook.click();
    await community.getByText("提供的链接不可用。",{exact:true}).waitFor();
    assert.equal(await cards.count(),1);
    assert.equal(await cards.locator("img, a").count(),0);
    await bookPage.close();
    const bookFallback = await browser.newPage({javaScriptEnabled:false});
    await bookFallback.goto(origin+"/book.html?ui=zh-Hans");
    const fallbackRegion = bookFallback.locator("#community-vocabulary");
    await fallbackRegion.getByText(/此处需要 JavaScript/).waitFor();
    assert.match(await fallbackRegion.locator("a").getAttribute("href"),/category=vocabulary/);
    await bookFallback.close();
    // Presentation checks do not consume the loopback quota needed by the write flow below.
    const presentationFeed = route => route.request().method() === "GET" ?
      route.fulfill({json:{items:[]}}) : route.continue();
    await page.route("**/api/inspiration",presentationFeed);
    const headings = {"zh-Hans":"灵感广场",en:"Inspiration Square",fr:"Place des idées",
      bilingual:"Inspiration Square · 灵感广场","zh-Hant":"靈感廣場"};
    for (const theme of ["navy","light","warm","abstract","black"]) {
      for (const [mode,heading] of Object.entries(headings)) {
        await page.goto(origin+"/inspiration.html?ui="+mode+"&theme="+theme);
        await page.getByRole("heading",{level:1,name:heading,exact:true}).waitFor();
        await page.locator('html[data-reader-language="'+mode+'"]').waitFor({state:"attached"});
        const music = page.locator('select[name=kind] option[value=music]');
        const optionLabel = {en:"Music link","zh-Hans":"音乐链接","zh-Hant":"音樂鏈接",fr:"Lien musical",bilingual:"Music link · 音乐链接"};
        assert.equal(await music.textContent(),optionLabel[mode]);
        const rulesLabel = {en:"Sharing rules and review","zh-Hans":"分享责任与筛查",
          "zh-Hant":"分享責任與篩查",fr:"Règles de partage et examen",bilingual:"Sharing rules and review · 分享责任与筛查"};
        await page.getByRole("heading",{level:2,name:rulesLabel[mode],exact:true}).waitFor();
        for (const width of [320,390,1280,1920]) {
          await page.setViewportSize({width,height:844});
          assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),width);
        }
      }
    }

    await page.setViewportSize({width:390,height:844});
    const notices = {en:/Formal research submissions and editorial suggestions go to private review first/,
      "zh-Hans":/正式研究投稿和编辑建议先交由编辑私下审核/,"zh-Hant":/正式研究投稿和編輯建議先交由編輯私下審覈/,
      fr:/Les recherches et les suggestions éditoriales passent d’abord par un examen privé/,
      bilingual:/正式研究投稿和编辑建议先交由编辑私下审核/};
    for (const [mode,notice] of Object.entries(notices)) {
      await page.goto(origin+"/?ui="+mode+"&theme=black");
      await page.locator(".home-participation-status").getByText(notice).waitFor();
      const nav = page.locator(".reader-navigation").locator('a[href*="inspiration.html"]');
      await nav.tap();
      const shortcut = page.locator("[data-share-shortcut] a");
      await shortcut.waitFor();
      assert.ok((await shortcut.boundingBox()).y < (await page.locator("#inspiration-rules-title").boundingBox()).y);
      assert.equal(await page.locator("#share-idea").getAttribute("open"),null);
      await shortcut.press("Enter");
      await page.waitForURL("**#share-idea");
      assert.ok((await page.locator("#share-idea").boundingBox()).y < 100);
      assert.ok(await page.locator("#share-idea > summary").evaluate(node=>node===document.activeElement));
    }
    await page.unroute("**/api/inspiration",presentationFeed);
    for (const [route, category] of [
      ["/book.html","vocabulary"],["/space-language.html","symbols"],
      ["/space-language.html","writing-design"],["/art-associations.html","music"],
    ]) {
      await page.goto(origin+route+"?ui=zh-Hans&theme=black");
      const link = page.locator('.community-share-link a[href*="category='+category+'"]');
      await link.press("Enter");
      await page.waitForURL("**#public-shares");
      assert.equal(await page.locator("[data-inspiration-filter]").inputValue(),category);
      assert.equal(new URL(page.url()).searchParams.get("ui"),"zh-Hans");
      if (category === "music") {
        await page.getByText("这个主题暂无公开分享。",{exact:true}).waitFor();
      } else {
        const card = page.locator("[data-feed] article").filter({hasText:topicFixture.title});
        await card.getByText("用户分享 · 未经验证",{exact:true}).waitFor();
        assert.deepEqual(await card.locator(".inspiration-categories li").allInnerTexts(),["词汇","符号","文字设计"]);
        await card.getByText(topicFixture.alias,{exact:true}).waitFor();
        assert.equal(await page.locator("[data-feed] article").count(),1);
        if (category === "symbols" && process.env.INSPIRATION_PREVIEW_DIR) {
          await page.locator("#public-shares").evaluate(node=>node.scrollIntoView({behavior:"instant"}));
          await screenshot(page,"community-topics-zh-mobile");
        }
      }
    }
    await page.locator("[data-inspiration-filter]").selectOption("other");
    assert.equal(new URL(page.url()).searchParams.get("category"),"other");
    await page.getByRole("heading",{name:fixture.title,exact:true}).waitFor();
    assert.equal(await page.locator("[data-feed] article").count(),1);
    await page.reload();
    assert.equal(await page.locator("[data-inspiration-filter]").inputValue(),"other");

    await page.goto(origin+"/index.html?ui=zh-Hans&theme=black");
    await screenshot(page.locator(".home-participation-status"),"participation-paths-zh-mobile");
    const entry = page.locator(".home-participation").getByRole("link",{name:"查看灵感广场",exact:true});
    await screenshot(entry,"visitor-entry-zh-mobile");
    await entry.tap();
    await page.waitForURL("**/inspiration.html?ui=zh-Hans&theme=black#share-idea");
    const share = page.locator("#share-idea");
    assert.equal(await share.getAttribute("open"),"");
    assert.ok((await share.boundingBox()).y < 100);
    assert.ok(await share.evaluate(element =>
      Boolean(element.compareDocumentPosition(document.querySelector("[data-feed]")) & Node.DOCUMENT_POSITION_FOLLOWING)));
    await page.locator('[data-draft] [name="alias"]').waitFor();
    await page.goto(origin+"/inspiration.html?ui=zh-Hans&theme=black");
    await page.getByRole("heading",{name:fixture.title,exact:true}).waitFor();
    await page.getByText("本地演示 · 虚构示例",{exact:true}).waitFor();
    if (process.env.INSPIRATION_PREVIEW_DIR) {
      await page.locator(".inspiration-page").evaluate(node=>node.scrollIntoView({behavior:"instant"}));
      await screenshot(page,"square-start-zh-mobile");
    }
    await page.goto(origin+"/recommend-art.html?ui=zh-Hans&theme=black");
    await page.getByRole("link",{name:"在灵感广场公开分享音乐或画作链接"}).press("Enter");
    await page.waitForURL("**/inspiration.html?ui=zh-Hans&theme=black#share-art");
    const draft = page.locator("[data-draft]");
    assert.equal(await draft.locator('[name="kind"]').inputValue(),"art");
    assert.ok((await page.locator("#share-idea").boundingBox()).y < 100);
    await screenshot(draft.locator("[data-work-relation]"),"visitor-art-relation-zh-mobile");
    await draft.locator('[name="kind"]').selectOption("music");
    await draft.locator('[name="title"]').fill("虚构示例：天空的节奏");
    await draft.locator('[name="link"]').fill("https://example.com/music");
    const relation = draft.locator('[name="relation"]');
    assert.equal(await relation.evaluate(box=>box.validity.valueMissing),true);
    const description = "用三段节奏区分航天交流中的呼叫、确认和结束信号。";
    await relation.fill(description);
    await screenshot(page.locator(".inspiration-rules"),"space-share-rules-zh-mobile");
    await screenshot(draft.locator("[data-work-relation]"),"space-share-relation-zh-mobile");
    await draft.getByRole("button",{name:"预览",exact:true}).press("Enter");
    const workPreview = page.locator("[data-preview]");
    await workPreview.getByText("匿名访客",{exact:true}).waitFor();
    assert.equal(await workPreview.locator("[data-credential-output]").isVisible(),false);
    assert.equal(await workPreview.locator('[name="saved"]').isVisible(),true);
    assert.equal(await page.locator("[data-feed] a").count(),0);
    await workPreview.getByText(description,{exact:true}).waitFor();
    await screenshot(workPreview,"space-share-consent-zh-mobile");
    await workPreview.locator("[data-credential-result] summary").press("Enter");
    const workCode = await workPreview.locator("[data-credential-output]").inputValue();
    await workPreview.getByRole("button",{name:"复制私有凭据",exact:true}).tap();
    await workPreview.getByText(/已复制。/).waitFor();
    assert.equal(await page.evaluate(async code => await navigator.clipboard.readText() === code,workCode),true);
    await page.evaluate(() => navigator.clipboard.writeText(""));
    await workPreview.locator('[name="saved"]').press("Space");
    await workPreview.locator('[name="confirmed"]').press("Space");
    await workPreview.getByRole("button",{name:"确认公开",exact:true}).press("Enter");
    const viewer = await browser.newPage({viewport:{width:390,height:844}});
    const outside = [];
    viewer.on("request",request => { if (!request.url().startsWith(origin)) outside.push(request.url()); });
    await viewer.goto(origin+"/inspiration.html?ui=zh-Hans&theme=black");
    const workCard = viewer.locator("[data-feed] article").filter({hasText:"虚构示例：天空的节奏"});
    const work = workCard.getByRole("link",{name:"打开外部作品链接"});
    assert.equal(await work.getAttribute("href"),"https://example.com/music");
    assert.match(await work.getAttribute("rel"),/ugc noreferrer/);
    assert.deepEqual(outside,[]);
    assert.ok(!(await viewer.locator("[data-feed]").innerText()).includes(workCode));
    await workCard.getByText(description,{exact:true}).waitFor();
    await screenshot(workCard,"space-share-card-zh-mobile");
    const manage = viewer.locator("[data-manage]").locator("..");
    assert.ok(await manage.evaluate(element => Boolean(element.compareDocumentPosition(
      document.querySelector("[data-feed]")) & Node.DOCUMENT_POSITION_FOLLOWING)));
    await screenshot(manage,"visitor-management-zh-mobile");
    await workCard.getByRole("button",{name:"举报此灵感"}).press("Enter");
    await viewer.getByRole("textbox",{name:"原因（请勿提供个人信息）"}).waitFor();
    await screenshot(viewer.locator("[data-report]"),"visitor-report-zh-mobile");

    await page.locator("summary").filter({hasText:"修改或撤回"}).press("Enter");
    await page.locator("[data-manage] input").fill(workCode);
    await page.locator("[data-manage] button").press("Enter");
    await page.locator("[data-withdraw]").waitFor();
    assert.equal(await draft.locator('[name="link"]').inputValue(),"https://example.com/music");
    assert.equal(await page.locator("[data-manage] input").inputValue(),"");
    assert.equal(await relation.inputValue(),description);
    await relation.fill("航天信号交流，联系 reader@example.invalid。");
    await draft.getByRole("button",{name:"预览",exact:true}).press("Enter");
    await workPreview.getByText(/确认后，此版本将进入私下待审/).waitFor();
    await screenshot(workPreview,"space-share-held-zh-mobile");
    await workPreview.locator('[name="confirmed"]').press("Space");
    await workPreview.getByRole("button",{name:"确认送交私下审核",exact:true}).press("Enter");
    await page.getByText("你的灵感已转入待检查，当前未公开。",{exact:true}).waitFor();
    await viewer.reload();
    await viewer.getByRole("heading",{name:fixture.title,exact:true}).waitFor();
    assert.equal(await workCard.count(),0);
    await viewer.close();
    await page.locator("[data-manage] input").fill(workCode);
    await page.locator("[data-manage] button").press("Enter");
    await page.getByText("此分享当前正在私下待审。",{exact:true}).waitFor();
    await page.locator("[data-withdraw] input").press("Space");
    await page.locator("[data-withdraw] button").press("Enter");
    await page.getByText("已从公开列表撤回。",{exact:true}).waitFor();
    await draft.locator('[name="kind"]').selectOption("text");
    await draft.locator('[name="alias"]').fill("");
    await draft.locator('[name="body"]').fill("<img src=x onerror=alert(1)> 安全测试");
    const previewRequest = page.waitForRequest(request => request.method() === "POST" &&
      request.url().endsWith("/api/inspiration") && request.postDataJSON()?.action === "preview");
    await draft.getByRole("button",{name:"预览",exact:true}).press("Enter");
    const preview = page.locator("[data-preview]");
    await preview.locator(".inspiration-text").getByText("<img src=x onerror=alert(1)> 安全测试",{exact:true}).waitFor();
    assert.equal(await preview.locator("img").count(),0);
    assert.equal(await page.locator("[data-feed]").getByRole("heading",{name:"<img src=x onerror=alert(1)> 安全测试",exact:true}).count(),0);
    const submit = preview.getByRole("button",{name:"确认公开",exact:true});
    await submit.press("Enter");
    assert.equal(await preview.locator('[name="confirmed"]').evaluate(input=>input.validity.valueMissing),true);
    await preview.locator('[name="confirmed"]').press("Space");
    await submit.press("Enter");
    const codeField = page.locator("[data-credential-output]");
    await codeField.waitFor();
    await page.getByText(/请保存私有编辑凭据，并勾选/).waitFor();
    const code = await codeField.inputValue();
    assert.match(code,/^[a-f0-9]{24}\.[A-Za-z0-9_-]{43}$/);
    assert.ok(!page.url().includes(code));
    assert.ok(!(await page.evaluate(()=>JSON.stringify(localStorage))).includes(code));
    await preview.locator('[name="saved"]').press("Space");
    const {action:previewAction,...previewFields} = (await previewRequest).postDataJSON();
    assert.equal(previewAction,"preview");
    assert.equal(previewFields.alias,"");
    assert.equal("relation" in previewFields,false);
    assert.equal("link" in previewFields,false);
    const rejectProof = async route => {
      const post = route.request().postDataJSON();
      if (post?.action !== "publish") return route.continue();
      const {action,proof,confirmed,...fields} = post;
      assert.equal(action,"publish");
      assert.equal(confirmed,true);
      assert.equal(typeof proof,"string");
      assert.equal(JSON.stringify(fields),JSON.stringify(previewFields));
      return route.fulfill({status:400,json:{code:"confirm"}});
    };
    await page.route("**/api/inspiration",rejectProof);
    await submit.press("Enter");
    await page.getByText(/请重新预览并确认/).waitFor();
    assert.equal(await preview.isVisible(),false);
    await page.unroute("**/api/inspiration",rejectProof);
    await draft.getByRole("button",{name:"预览",exact:true}).press("Enter");
    await preview.locator("h3").first().waitFor();
    assert.equal(await codeField.inputValue(),code);
    assert.equal(await preview.locator('[name="confirmed"]').isChecked(),false);
    await preview.locator("[data-credential-result] summary").press("Enter");
    await preview.locator('[name="saved"]').press("Space");
    await preview.locator('[name="confirmed"]').press("Space");
    // Commit on the server then lose the response. The pre-saved code can still manage the idea.
    const loseConfirmation = async route => {
      if (route.request().postDataJSON()?.action !== "publish") return route.continue();
      assert.equal((await route.fetch()).status(),200);
      await route.abort();
    };
    await page.route("**/api/inspiration",loseConfirmation);
    await submit.press("Enter");
    await page.getByText(/未能确认请求/).waitFor();
    await page.unroute("**/api/inspiration",loseConfirmation);
    assert.equal(await codeField.inputValue(),code);
    await page.locator('[data-command="refresh"]').click();
    await page.locator("[data-feed]").getByRole("heading",{name:"<img src=x onerror=alert(1)> 安全测试",exact:true}).waitFor();

    const another = await browser.newPage();
    await another.goto(origin+"/inspiration.html?ui=zh-Hans");
    const card = another.locator("[data-feed] article").filter({hasText:"安全测试"});
    await card.getByRole("heading",{name:"<img src=x onerror=alert(1)> 安全测试",exact:true}).waitFor();
    await card.getByRole("button",{name:"举报此灵感",exact:true}).click();
    await another.locator("[data-report] textarea").fill("仅供管理员看到的虚构举报");
    await another.locator("[data-report] button[type=submit]").press("Enter");
    await another.getByText("举报已送交私下检查。",{exact:true}).waitFor();
    assert.ok(!(await another.locator("[data-feed]").innerText()).includes("虚构举报"));

    await page.goto(origin+"/research-contribute.html?ui=zh-Hans&theme=black");
    await page.goBack();
    await page.locator("[data-inspiration-ui]").waitFor();
    assert.equal(await page.locator("[data-credential-output]").inputValue(),"");
    const management = page.locator("[data-manage]").locator("..");
    if (!(await management.evaluate(element => element.open))) {
      await management.locator("summary").press("Enter");
    }
    await page.locator("[data-manage] input").fill(code);
    await page.locator("[data-manage] button").press("Enter");
    await page.locator("[data-withdraw]").waitFor();
    assert.ok(await draft.locator('[name="alias"]').evaluate(input=>input.readOnly));
    // The previously withdrawn work link still has a retained duplicate fingerprint.
    await draft.locator('[name="kind"]').selectOption("music");
    await draft.locator('[name="link"]').fill("https://example.com/music#again");
    await relation.fill("尝试用节奏传达航天交流信号。");
    await draft.getByRole("button",{name:"预览",exact:true}).press("Enter");
    await preview.locator("h3").first().waitFor();
    await preview.locator('[name="confirmed"]').press("Space");
    await submit.press("Enter");
    await page.getByText(/文字或作品链接与保留记录重复/).waitFor();
    assert.equal(await preview.isVisible(),false);
    assert.equal(await draft.locator('[name="alias"]').evaluate(input=>input.readOnly),true);
    await draft.locator('[name="kind"]').selectOption("text");
    await draft.locator('[name="title"]').fill("修改后的浏览器演示");
    await draft.getByRole("button",{name:"预览",exact:true}).press("Enter");
    await preview.getByRole("heading",{name:"修改后的浏览器演示",exact:true}).waitFor();
    await preview.locator('[name="confirmed"]').press("Space");
    await submit.press("Enter");
    await page.locator("[data-feed]").getByRole("heading",{name:"修改后的浏览器演示",exact:true}).waitFor();
    await another.reload();
    await another.locator("[data-feed]").getByRole("heading",{name:"修改后的浏览器演示",exact:true}).waitFor();
    await another.close();
    await page.locator("[data-manage] input").fill(code);
    await page.locator("[data-manage] button").press("Enter");
    await page.locator("[data-withdraw]").waitFor();
    await page.locator("[data-withdraw] input").press("Space");
    await page.locator("[data-withdraw] button").press("Enter");
    await page.getByText("已从公开列表撤回。",{exact:true}).waitFor();
    await page.reload();
    await page.getByRole("heading",{name:fixture.title,exact:true}).waitFor();
    assert.equal(await page.getByRole("heading",{name:"修改后的浏览器演示",exact:true}).count(),0);

    const fallback = await browser.newPage({javaScriptEnabled:false});
    await fallback.goto(origin+"/inspiration.html");
    await fallback.getByText("浏览或使用共享广场需要 JavaScript。",{exact:true}).waitFor();
    assert.equal(await fallback.locator("[data-inspiration-ui]").isVisible(),false);
    assert.equal(await fallback.locator("[data-share-shortcut]").isVisible(),false);
    await fallback.locator('.inspiration-page a[href="research-contribute.html"]').press("Enter");
    await fallback.locator('form[name="community-research"]').waitFor();
    await fallback.close();
    console.log("PASS: anonymous work links and text on a shared live loopback feed, preview with consent, escaped text, report privacy, edit and withdraw, topic connection and private review after editing, five modes and five themes, 320/390/1280/1920 px, and no-script research link.");
  } finally {
    await browser?.close();
    await new Promise(resolve => server.close(resolve));
    store.close();
    fs.rmSync(directory,{recursive:true,force:true});
  }
}

check().catch(error=>{console.error(error);process.exitCode=1});
