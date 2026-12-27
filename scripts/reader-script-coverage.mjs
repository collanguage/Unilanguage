import { readFileSync, writeFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { scriptLocales } from "./reader-script-locales.mjs";
export function scriptRouteInventory(out) {
  const routes = [];
  const locales = scriptLocales();
  function walk(dir) {
    for (const item of readdirSync(dir, {withFileTypes:true})) {
      const file = path.join(dir,item.name);
      if (item.isDirectory()) { walk(file); continue; }
      if (!item.isFile() || !file.endsWith(".html")) continue;
      const html = readFileSync(file,"utf8");
      if (!/data-reader-navigation/.test(html)) continue;
      const name = path.relative(out,file).split(path.sep).join("/");
      const direct = Array.from(html.matchAll(/\bdata-reader-en="([^"]+)"/g), m => m[1]
        .replaceAll("&amp;","&").replaceAll("&quot;",'"').replaceAll("&lt;","<").replaceAll("&gt;",">"));
      const labels = [...new Set(direct)];
      routes.push({page:name, explicitAttributeKeys:labels.length,
        locales:Object.fromEntries(["ii","bo"].map(lang=>[lang,{
          matchedAttributeKeys:labels.filter(key=>Object.hasOwn(locales[lang],key)).length,
          status:"incomplete",nativeReview:"pending"
        }]))});
    }
  }
  walk(out);
  return {scope:"All generated reader-navigation pages; counts cover only explicit data-reader-en attributes, not full translated content.",routeCount:routes.length, routes:routes.sort((a,b)=>a.page.localeCompare(b.page))};
}
export function writeScriptRouteInventory(out) {
  const report=scriptRouteInventory(out);
  writeFileSync(path.join(out,"data","reader-script-coverage-preview.json"),JSON.stringify(report,null,2)+"\n");
  console.log("Script translation preview route inventory:",report.routeCount,"pages; neither locale is complete.");
}
