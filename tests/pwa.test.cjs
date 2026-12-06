const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");

const root = path.resolve(__dirname, "..");
const read = file => fs.readFileSync(path.join(root, file));

test("the app manifest launches inside its scope and publishes correctly sized icons", () => {
    const manifest = JSON.parse(read("app/manifest.webmanifest"));
    assert.equal(manifest.id, "/app/");
    assert.equal(manifest.start_url, "/app/");
    assert.equal(manifest.scope, "/");
    assert.equal(manifest.display, "standalone");
    assert.deepEqual(manifest.icons.map(({ sizes, purpose }) => [sizes, purpose]),
        [["192x192", "any"], ["512x512", "any"], ["512x512", "maskable"]]);
    const { publicationFileAllowed } = require("../scripts/publication-file-policy.mjs");
    for (const [file, size] of [...manifest.icons.map(icon => [icon.src.slice(1), Number(icon.sizes.split("x")[0])]), ["app/apple-touch-icon.png", 180]]) {
        assert.ok(publicationFileAllowed(file));
        const image = read(file);
        assert.equal(image.toString("hex", 0, 8), "89504e470d0a1a0a");
        assert.equal(image.toString("ascii", 12, 16), "IHDR");
        assert.equal(image.readUInt32BE(16), size);
        assert.equal(image.readUInt32BE(20), size);
    }
    assert.match(read("app/index.html").toString(), /rel="apple-touch-icon" href="\/app\/apple-touch-icon.png"/);
    assert.match(read("_headers").toString(), /\/app\/manifest.webmanifest\n  Content-Type: application\/manifest\+json/);
    assert.doesNotMatch(read("_redirects").toString(), /^\/app\/?\s+\/app\/?\s/m);
});

test("the publication reader routes carry language into and out of the app", async () => {
    const { integrateSiteInterface, integrateReaderRoutes } = await import("../scripts/integrate-site-interface.mjs");
    const home = read("app/index.html").toString();
    const publishedApp = integrateSiteInterface("app/index.html", home);
    const appearance = publishedApp.match(/<label class="reader-appearance"[\s\S]*?<\/label>/)?.[0];
    assert.ok(appearance, "the app uses the same appearance control as reader pages");
    assert.deepEqual([...appearance.matchAll(/<option value="([^"]+)"/g)].map(match => match[1]),
        ["navy", "light", "warm", "abstract", "black"]);
    assert.equal(publishedApp.replace(appearance, "<!-- reader appearance -->"), home);
    assert.equal(integrateSiteInterface("app/index.html", publishedApp), publishedApp);
    assert.match(integrateSiteInterface("dictionary.html", read("dictionary.html").toString()), /href="app\/"[^>]*><span data-reader-text>/);
    const script = integrateReaderRoutes(read("js/reader-language.js").toString(), ["app/index.html", "dictionary.html"]);
    for (const route of ["/app", "/app/", "/app/index.html", "/dictionary", "/dictionary.html"]) {
        assert.ok(script.includes(JSON.stringify(route)), route);
    }
});
