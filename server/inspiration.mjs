import { createHash, createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import { isIP } from "node:net";
import { closeSync, existsSync, openSync, readFileSync, renameSync, statSync, unlinkSync, writeFileSync } from "node:fs";

import { inspirationCategories } from "./inspiration-categories.mjs";

export const limits = Object.freeze({ title: 80, body: 1200, alias: 32, link:1500, relation:240, report: 240, records: 200,
  dailyWrites: 120, dailyActorWrites: 10, reports: 12, requestBytes: 8192 });
const idPattern = /^[0-9a-f]{24}$/;
const credentialPattern = /^[A-Za-z0-9_-]{43}$/;
const hashPattern = /^[0-9a-f]{64}$/;
const hash = text => createHash("sha256").update(text).digest("hex");
const secret = () => randomBytes(32).toString("base64url");
export function newInspirationState(key = secret()) {
  if (!credentialPattern.test(key)) throw new Error("Invalid inspiration state key");
  return {key, entries:[], day:"", writes:0, otherWrites:{}, actors:{}};
}
const date = time => new Date(time).toISOString();
const publicItem = ({id, title, body, alias, kind = "text", link = "", relation = "", version, createdAt, updatedAt}) =>
  ({id, title, body, alias, kind, link, relation, version, createdAt, updatedAt,
    categories:inspirationCategories({kind,title,body,relation})});
const fail = (status, code) => { throw Object.assign(new Error(code), {status, code}); };
const text = (value, max) => {
  if (typeof value !== "string" || !value.trim() || value.length > max ||
      /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/.test(value)) fail(400, "invalid");
  return value.trim();
};

function workLink(value) {
  const raw = text(value, limits.link);
  if (!/^https?:\/\//i.test(raw) || /[\s\\]/u.test(raw)) fail(400, "link");
  let url;
  try { url = new URL(raw); }
  catch { fail(400, "link"); }
  const host = url.hostname.toLowerCase().replace(/\.$/, "");
  if (url.username || url.password || url.port || raw.slice(raw.indexOf("//") + 2).split(/[/?#]/,1)[0].includes("@") ||
      isIP(host) || !/^(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z](?:[a-z0-9-]*[a-z0-9])?$/.test(host) ||
      /(?:^|\.)(?:localhost|local|internal|lan|home|test|invalid|onion)$/.test(host) ||
      url.href.length > limits.link) fail(400, "link");
  url.hostname = host;
  return url.href;
}

function screeningReasons({title, alias, body, relation, link}) {
  const content = [title, alias, body, relation].join("\n").normalize("NFKC");
  const reasons = [];
  if (/(.)\1{29}/u.test(content) || (content.match(/https?:\/\//gi) || []).length > 3) reasons.push("spam-signal");
  if (link && (relation.match(/\p{L}/gu) || []).length < 3) reasons.push("unclear-relation");
  const contactOrCredential = /[\p{L}\p{N}._%+-]+@[\p{L}\p{N}.-]+\.[\p{L}]{2,}|(?<!\w)\+(?:\d[ .()-]*){8,15}(?!\d)|\b[0-9a-f]{24}\.[A-Za-z0-9_-]{43}\b/iu;
  const privateLink = link && [...new URL(link).searchParams.keys()].some(key =>
    /^(?:(?:access|auth)[_-]?token|token|password|api[_-]?key|signature|x-amz-signature)$/i.test(key));
  if (contactOrCredential.test(content) || privateLink) reasons.push("possible-private-data");
  return reasons;
}

// Single-writer local datastore. The lock spans the process lifetime.
export function openInspirationStore(file) {
  const lock = file + ".lock";
  const fd = openSync(lock, "wx", 0o600);
  closeSync(fd);
  const temp = file + ".tmp";
  const save = state => {
    writeFileSync(temp, JSON.stringify(state), {mode:0o600, flag:"wx"});
    try { renameSync(temp, file); } finally { if (existsSync(temp)) unlinkSync(temp); }
  };
  try {
    if (!existsSync(file)) save(newInspirationState());
    const load = () => JSON.parse(readFileSync(file,"utf8"));
    // Read once to fail at startup if the private state is corrupt.
    if (statSync(file).mode & 0o077) throw new Error("Inspiration store must be private (0600).");
    const state = load();
    if (!credentialPattern.test(state.key) || !Array.isArray(state.entries)) throw new Error("Invalid inspiration store");
    return {load, save, close: () => unlinkSync(lock)};
  } catch (error) {
    unlinkSync(lock);
    throw error;
  }
}

export function inspirationService(store, {enabled = false, now = Date.now} = {}) {
  function handle(input, actor) {
    if (!enabled) fail(503, "disabled");
    if (!input || typeof input !== "object" || Array.isArray(input)) fail(400, "invalid");
    const state = store.load();
    const time = now();
    const actorKey = createHmac("sha256", state.key).update(actor).digest("hex");
    const verifyOwner = () => {
      if (typeof input.id !== "string" || !idPattern.test(input.id) ||
          typeof input.credential !== "string" || !credentialPattern.test(input.credential)) fail(403, "credential");
      const item = state.entries.find(entry => entry.id === input.id);
      const expected = item?.keyHash ?? hash("invalid");
      if (!timingSafeEqual(Buffer.from(hash(input.credential), "hex"), Buffer.from(expected, "hex")) ||
          !item || item.status === "withdrawn") fail(403, "credential");
      return item;
    };
    function save(bucket = "new") {
      const day = date(time).slice(0,10);
      if (state.day !== day) {
        state.day = day;
        state.writes = 0;
        state.otherWrites = {};
        state.actors = {};
      }
      const actorBucket = bucket === "new" ? actorKey : bucket + ":" + actorKey;
      const used = bucket === "new" ? state.writes : (state.otherWrites?.[bucket] ?? 0);
      if (used >= limits.dailyWrites || (state.actors[actorBucket] ?? 0) >= limits.dailyActorWrites) fail(429, "limit");
      if (bucket === "new") state.writes++;
      else (state.otherWrites ??= {})[bucket] = used + 1;
      state.actors[actorBucket] = (state.actors[actorBucket] ?? 0) + 1;
      store.save(state);
    }

    if (input.action === "list") {
      return {items:state.entries.filter(item => item.status === "public").reverse().map(publicItem)};
    }
    if (input.action === "manage") {
      const item = verifyOwner();
      return {item:publicItem(item), held:item.status === "held"};
    }
    if (input.action === "withdraw") {
      const item = verifyOwner();
      if (input.version !== item.version) fail(409, "conflict");
      item.status = "withdrawn";
      item.title = item.body = item.alias = item.link = item.relation = "";
      item.reviewReasons = [];
      item.reports = [];
      // Removal of an existing record remains available when the publication quota is full.
      store.save(state);
      return {};
    }
    if (input.action === "report") {
      if (typeof input.id !== "string" || !idPattern.test(input.id)) fail(400, "invalid");
      const item = state.entries.find(entry => entry.id === input.id && entry.status === "public");
      if (!item) fail(404, "missing");
      const reason = text(input.reason, limits.report);
      if (item.reports.length >= limits.reports || item.reports.some(report => report.actor === actorKey)) fail(409, "report-duplicate");
      item.reports.push({actor:actorKey, reason, at:date(time)});
      if (item.reports.length >= 3) {
        item.status = "held";
        item.reviewReasons = ["reports"];
      }
      save("report");
      return {};
    }

    if (!["preview", "publish"].includes(input.action)) fail(400, "invalid");
    const item = input.id === undefined ? null : verifyOwner();
    if (item && item.version !== input.version) fail(409, "conflict");
    const title = input.title === undefined || input.title === "" ? "" : text(input.title, limits.title);
    const kind = input.kind ?? item?.kind ?? "text";
    if (!["text","music","art"].includes(kind)) fail(400, "invalid");
    if (kind === "text" && input.link) fail(400, "link");
    const link = kind === "text" ? "" : workLink(input.link);
    if (link && (typeof input.relation !== "string" || !input.relation.trim() ||
        input.relation.length > limits.relation)) fail(400, "relation");
    const relation = link ? text(input.relation, limits.relation) : "";
    const body = kind !== "text" && (input.body === undefined || input.body === "") ? "" : text(input.body, limits.body);
    const alias = item ? item.alias : input.alias === undefined || input.alias === "" ? "" : text(input.alias, limits.alias);
    const keyHash = item?.keyHash ?? input.keyHash;
    if (typeof keyHash !== "string" || !hashPattern.test(keyHash)) fail(400, "invalid");
    const id = item?.id ?? keyHash.slice(0,24);
    const preview = {id, title, body, alias, kind, link, relation};
    const reviewReasons = screeningReasons(preview);
    const held = reviewReasons.length > 0 || item?.status === "held";
    // Confirm the exact draft and owner version across requests. IPs are used
    // for rate limits and reports, but can change between preview and consent.
    const signed = stamp => createHmac("sha256", state.key)
      .update(JSON.stringify(["inspiration-preview-v2",stamp,item?.version,keyHash,preview])).digest("base64url");
    if (input.action === "preview") return {item:{...preview,categories:inspirationCategories(preview)}, held, proof:time + "." + signed(time)};
    if (input.confirmed !== true || typeof input.proof !== "string") fail(400, "confirm");
    const [stamp, signature, extra] = input.proof.split(".");
    const created = Number(stamp);
    if (extra !== undefined || !Number.isSafeInteger(created) || created > time || time - created > 600000 ||
        !credentialPattern.test(signature ?? "") ||
        !timingSafeEqual(Buffer.from(signature), Buffer.from(signed(created)))) fail(400, "confirm");

    if (!item && state.entries.some(entry => entry.id === id)) fail(409, "entry-exists");
    const work = link ? new URL(link) : null;
    if (work) work.hash = "";
    const fingerprint = work ? hash(work.href) : hash((title + "\n" + body).normalize("NFKC").toLowerCase().replace(/\s+/g," "));
    if (state.entries.some(entry => entry !== item && entry.fingerprint === fingerprint)) fail(409, "content-duplicate");
    if (item) {
      Object.assign(item, {title, body, kind, link, relation, fingerprint, version:item.version + 1, updatedAt:date(time)});
      if (held) {
        item.status = "held";
        item.reviewReasons = [...new Set([...(item.reviewReasons ?? []), ...reviewReasons])];
      }
      save("edit");
      return {item:publicItem(item), held};
    }
    if (state.entries.length >= limits.records) fail(429, "limit");
    const entry = {...preview, version:1, fingerprint, keyHash, createdAt:date(time), updatedAt:date(time), reports:[], reviewReasons, status:held?"held":"public"};
    state.entries.push(entry);
    save();
    return {item:publicItem(entry), held};
  }

  function moderate(id, decision) {
    if (!["restore","withdraw"].includes(decision)) fail(400, "invalid");
    const state = store.load();
    const item = state.entries.find(entry => entry.id === id && entry.status === "held");
    if (!item) fail(404, "missing");
    if (decision === "restore") {
      item.status = "public";
      item.reports = [];
      item.reviewReasons = [];
      item.version++;
    } else {
      item.status = "withdrawn";
      item.title = item.body = item.alias = item.link = item.relation = "";
      item.reviewReasons = [];
      item.reports = [];
    }
    store.save(state);
  }

  return {handle, moderate};
}
