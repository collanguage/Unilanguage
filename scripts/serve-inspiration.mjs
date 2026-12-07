import { realpathSync, existsSync } from "node:fs";
import { basename, dirname, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { openInspirationStore, inspirationService } from "../server/inspiration.mjs";
import { inspirationHttp } from "../server/inspiration-http.mjs";

const root = fileURLToPath(new URL("..", import.meta.url));
const [command, location, id, decision] = process.argv.slice(2);
if (!location || !["serve","reports","moderate"].includes(command)) {
  throw new Error("Use serve|reports|moderate /private/path/store.json [id restore|withdraw]");
}
const file = resolve(realpathSync(dirname(resolve(location))),basename(location));
if (file.startsWith(root) || (existsSync(file) && realpathSync(file) !== file)) {
  throw new Error("Store the private state outside the repository, using a regular file.");
}
const enabled = process.env.UNILANGUAGE_INSPIRATION_LOCAL === "1";
const port = Number(process.env.UNILANGUAGE_INSPIRATION_PORT || "8765");
if (!Number.isInteger(port) || port < 1024 || port > 65535) throw new Error("Invalid loopback port");
const origin = "http://127.0.0.1:" + port;
if (command !== "serve" && !existsSync(file)) throw new Error("Private store does not exist");
const store = command === "serve" && !enabled ? null : openInspirationStore(file);
const service = inspirationService(store,{enabled});
if (command === "serve") {
  const server = inspirationHttp({service,root:resolve(root,"dist"),origin,enabled,
    demo:process.env.UNILANGUAGE_INSPIRATION_DEMO === "1"});
  server.on("error", () => { store?.close(); process.exitCode = 1; });
  server.listen(port,"127.0.0.1",() => console.log(origin + "/inspiration.html"));
  for (const signal of ["SIGTERM","SIGINT"]) process.once(signal, () =>
    server.close(() => store?.close()));
} else {
  try {
    if (command === "reports") {
      for (const item of store.load().entries.filter(entry => entry.status === "held" || entry.reports.length)) {
        console.log(JSON.stringify({id:item.id,status:item.status,title:item.title,body:item.body,alias:item.alias,kind:item.kind,link:item.link,
          relation:item.relation,reviewReasons:item.reviewReasons,
          reports:item.reports.map(({reason,at}) => ({reason,at}))}));
      }
    } else service.moderate(id,decision);
  } finally { store.close(); }
}
