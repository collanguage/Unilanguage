import { createServer } from "node:http";
import { createReadStream, statSync } from "node:fs";
import { extname, resolve, sep } from "node:path";
import { limits } from "./inspiration.mjs";

const mime = {".html":"text/html; charset=utf-8", ".css":"text/css", ".js":"text/javascript",
  ".json":"application/json", ".woff2":"font/woff2", ".png":"image/png", ".webmanifest":"application/manifest+json"};

export function inspirationHttp({service, root, origin, enabled = false, demo = false}) {
  const requests = new Map();
  let minute;
  const privateHeaders = {"Cache-Control":"private, no-store, max-age=0", "X-Content-Type-Options":"nosniff"};

  const server = createServer({requestTimeout:15000, headersTimeout:10000, maxHeaderSize:8192}, async (req,res) => {
    const reply = (status, payload) => {
      res.writeHead(status, {...privateHeaders, "Content-Type":"application/json; charset=utf-8"});
      res.end(JSON.stringify(payload));
    };
    try {
      const url = new URL(req.url, origin);
      if (url.pathname === "/api/inspiration") {
        if (!enabled) return reply(503,{code:"disabled"});
        if (url.search || !["GET","POST"].includes(req.method)) return reply(405,{code:"invalid"});
        const actor = req.socket.remoteAddress || "unknown";
        const window = Math.floor(Date.now()/60000);
        if (window !== minute) { requests.clear(); minute = window; }
        const count = (requests.get(actor) || 0) + 1;
        if (requests.size >= 500 || count > 60) return reply(429,{code:"limit"});
        requests.set(actor,count);
        if (req.method === "GET") return reply(200,service.handle({action:"list"},actor));
        if (req.headers.origin !== origin || req.headers["sec-fetch-site"] === "cross-site") return reply(403,{code:"origin"});
        if (req.headers["content-type"]?.split(";")[0] !== "application/json") return reply(415,{code:"invalid"});
        if (Number(req.headers["content-length"]) > limits.requestBytes) {
          res.setHeader("Connection","close");
          return reply(413,{code:"invalid"});
        }
        const chunks = [];
        let size = 0;
        for await (const chunk of req.iterator({destroyOnReturn:false})) {
          size += chunk.length;
          if (size > limits.requestBytes) {
            res.setHeader("Connection","close");
            return reply(413,{code:"invalid"});
          }
          chunks.push(chunk);
        }
        let input;
        try { input = JSON.parse(Buffer.concat(chunks).toString("utf8")); }
        catch { return reply(400,{code:"invalid"}); }
        if (input?.action === "list") return reply(405,{code:"invalid"});
        return reply(200,service.handle(input,actor));
      }

      if (req.method !== "GET") return reply(405,{code:"invalid"});
      let file = resolve(root, "." + decodeURIComponent(url.pathname));
      if (!file.startsWith(root + sep) && file !== root) return reply(404,{code:"missing"});
      if (url.pathname.endsWith("/")) file = resolve(file,"index.html");
      else if (!extname(file)) file += ".html";
      if (!statSync(file).isFile()) return reply(404,{code:"missing"});
      if (file === resolve(root,"inspiration.html")) {
        res.writeHead(200,{...privateHeaders,"Content-Type":mime[".html"],
          "Content-Security-Policy":"default-src 'self'; connect-src 'self'; script-src 'self'; style-src 'self'; base-uri 'none'; frame-ancestors 'none'; form-action 'none'",
          "Referrer-Policy":"no-referrer"});
        const stream = createReadStream(file,{encoding:"utf8"});
        let html = "";
        for await (const part of stream) html += part;
        return res.end(enabled ? html.replace("data-inspiration-disabled",
          demo ? "data-inspiration-enabled data-inspiration-demo" : "data-inspiration-enabled") : html);
      }
      res.writeHead(200,{"Content-Type":mime[extname(file)] || "application/octet-stream"});
      createReadStream(file).pipe(res);
    } catch (error) {
      if (!res.headersSent) reply(error.status || (error.code === "ENOENT" ? 404 : 503),
        {code:error.status ? error.code : error.code === "ENOENT" ? "missing" : "unavailable"});
      else res.end();
    }
  });
  server.maxConnections = 40;
  return server;
}
