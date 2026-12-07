import { inspirationBlobs, inspirationStoreName, validInspirationStateKey } from "./inspiration-blobs.mjs";
import { limits } from "./inspiration.mjs";

const headers = {"Cache-Control":"private, no-store, max-age=0", "Netlify-CDN-Cache-Control":"no-store",
  "X-Content-Type-Options":"nosniff"};
const reply = (status, data) => Response.json(data,{status,headers});

async function readJson(request) {
  if (Number(request.headers.get("content-length")) > limits.requestBytes) return null;
  if (!request.body) throw new Error("Missing body");
  const reader = request.body.getReader();
  const chunks = [];
  let size = 0;
  while (true) {
    const {done,value} = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > limits.requestBytes) {
      await reader.cancel();
      return null;
    }
    chunks.push(value);
  }
  return {input:JSON.parse(Buffer.concat(chunks).toString("utf8"))};
}

export function createInspirationHandler({env, getStore, origin = "https://language.vu"}) {
  return async (request, context) => {
    const stateKey = env.INSPIRATION_STATE_KEY;
    if (env.INSPIRATION_ENABLED !== "1" || env.INSPIRATION_NO_EXTRA_FEES_VERIFIED !== "1" ||
        (stateKey !== undefined && !validInspirationStateKey(stateKey)) ||
        context?.deploy?.context !== "production" || context.deploy.published !== true) {
      return reply(503,{code:"disabled"});
    }
    const url = new URL(request.url);
    if (url.origin !== origin || url.pathname !== "/api/inspiration" || url.search ||
        !["GET","POST"].includes(request.method)) return reply(405,{code:"invalid"});
    if (!context.ip) return reply(503,{code:"unavailable"});
    let input = {action:"list"};
    if (request.method === "POST") {
      if (request.headers.get("origin") !== origin || request.headers.get("sec-fetch-site") === "cross-site") {
        return reply(403,{code:"origin"});
      }
      if (request.headers.get("content-type")?.split(";")[0] !== "application/json") return reply(415,{code:"invalid"});
      try {
        const body = await readJson(request);
        if (!body) return reply(413,{code:"invalid"});
        input = body.input;
      } catch {
        return reply(400,{code:"invalid"});
      }
      if (input?.action === "list") return reply(405,{code:"invalid"});
    }
    try {
      const store = await getStore(inspirationStoreName);
      const transact = inspirationBlobs(store,stateKey);
      const initialize = stateKey === undefined && input?.action === "preview";
      return reply(200,await transact(service => service.handle(input,context.ip),{initialize}));
    } catch (error) {
      return reply(error.status ?? 503,{code:error.status ? error.code : "unavailable"});
    }
  };
}

export default createInspirationHandler({
  env:process.env,
  getStore:async name => (await import("@netlify/blobs")).getStore(name),
});
