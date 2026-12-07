const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");

const draft = {title:"One idea", body:"Look at the sky", alias:"Cloud Reader"};

async function fixture(t) {
  const {openInspirationStore,inspirationService,limits} = await import("../server/inspiration.mjs");
  const folder = fs.mkdtempSync(path.join(os.tmpdir(),"inspiration-"));
  const file = path.join(folder,"state.json");
  const store = openInspirationStore(file);
  t.after(() => {store.close();fs.rmSync(folder,{recursive:true,force:true});});
  const clock = {time:Date.parse("2026-12-01T12:00:00Z")};
  const service = inspirationService(store,{enabled:true,now:()=>clock.time});
  const run = (input,actor="one") => service.handle(input,actor);
  const preview = (content=draft,actor="one") => run({action:"preview",...content},actor).proof;
  const publish = (content=draft,actor="one") => run({action:"publish",...content,proof:preview(content,actor),confirmed:true},actor);
  return {store, service, file, clock, limits, run, preview, publish, inspirationService, openInspirationStore};
}

test("Inspiration publication is opt-in, private and bound to the exact preview", async t => {
  const {store,file,clock,run,preview,publish,inspirationService,openInspirationStore} = await fixture(t);
  assert.throws(() => inspirationService(store).handle({action:"list"},"one"), /disabled/);
  assert.throws(() => openInspirationStore(file), /EEXIST/);
  const proof = preview();
  const post = {action:"publish", ...draft, proof, confirmed:true};
  assert.throws(() => run({...post,confirmed:false}), /confirm/);
  assert.throws(() => run({...post,body:"Changed after preview"}), /confirm/);
  assert.throws(() => run({...post, alias:"Another alias"}), /confirm/);
  assert.throws(() => run(post,"two"), /confirm/);
  clock.time += 600001;
  assert.throws(() => run(post), /confirm/);
  const result = publish();
  const persisted = fs.readFileSync(file,"utf8");
  assert.ok(result.credential.length >= 43);
  assert.ok(!persisted.includes(result.credential));
  assert.equal(fs.statSync(file).mode & 0o777,0o600);
  assert.deepEqual(run({action:"list"}),{items:[result.item]});
  assert.throws(() => publish({...draft,alias:"Another alias"},"two"), /duplicate/);
  assert.throws(() => preview({...draft,body:"x".repeat(1201)}), /invalid/);
});

test("Inspiration editing rejects tampering and stale versions and withdrawal purges public text", async t => {
  const {store,run,preview,publish} = await fixture(t);
  const a = publish();
  const b = publish({...draft,title:"Another idea"});
  const owner = {id:a.item.id,credential:a.credential,version:1};
  assert.throws(() => run({action:"manage",...owner,credential:b.credential}), /credential/);
  assert.throws(() => run({action:"manage",...owner,credential:"A".repeat(43)}), /credential/);
  const edits = ["Revision A","Revision B"].map(title => ({...draft,...owner,title,alias:"Spoof"}));
  const writes = edits.map(edit => ({action:"publish",...edit,proof:preview(edit),confirmed:true}));
  const results = await Promise.allSettled(writes.map(write => Promise.resolve().then(() => run(write))));
  assert.equal(results.filter(result => result.status === "fulfilled").length,1);
  assert.equal(results.find(result => result.status === "rejected").reason.code,"conflict");
  const updated = run({action:"manage",...owner}).item;
  assert.equal(updated.alias,draft.alias);
  assert.equal(updated.version,2);
  assert.throws(() => run({action:"withdraw",...owner}), /conflict/);
  run({action:"withdraw",...owner, version:2});
  assert.equal(run({action:"list"}).items.some(item => item.id === owner.id),false);
  assert.equal(store.load().entries.find(item => item.id === owner.id).body,"");
  assert.throws(() => run({action:"manage",...owner}), /credential/);
});

test("Inspiration reports stay private, repeated reports fail and moderation is explicit", async t => {
  const {service,store,run,publish} = await fixture(t);
  const {item} = publish();
  const report = {action:"report",id:item.id,reason:"Private fixture reason"};
  run(report,"reporter-one");
  assert.throws(() => run(report,"reporter-one"), /duplicate/);
  assert.doesNotMatch(JSON.stringify(run({action:"list"})), /Private fixture reason|reporter-one|keyHash/);
  run(report,"reporter-two");
  run(report,"reporter-three");
  assert.deepEqual(run({action:"list"}),{items:[]});
  assert.equal(store.load().entries[0].status,"held");
  service.moderate(item.id,"restore");
  assert.equal(run({action:"list"}).items[0].version,2);
  const held = publish({...draft,title:"Repeated characters",body:"x".repeat(35)});
  assert.equal(held.held,true);
  assert.equal(run({action:"list"}).items.length,1);
  service.moderate(held.item.id,"withdraw");
  assert.equal(store.load().entries.at(-1).status,"withdrawn");
});

test("Inspiration quotas cap accepted writes and retained records", async t => {
  const {store,limits,run,publish} = await fixture(t);
  for (let i=0;i<limits.dailyActorWrites;i++) publish({...draft,title:"Entry "+i});
  assert.throws(() => publish({...draft,title:"One more"}), /limit/);
  const state = store.load();
  state.writes = limits.dailyWrites;
  store.save(state);
  assert.throws(() => publish({...draft,title:"Different source"},"two"), /limit/);
  const full = store.load();
  full.writes = 0;
  full.entries = Array.from({length:limits.records},(_,i)=>({id:String(i),status:"withdrawn"}));
  store.save(full);
  assert.throws(() => publish(draft,"two"), /limit/);
  assert.deepEqual(run({action:"list"}),{items:[]});
});

test("Inspiration HTTP rejects cross-origin and oversize requests and disables caching", async t => {
  const {service} = await fixture(t);
  const {inspirationHttp} = await import("../server/inspiration-http.mjs");
  const {publicationFileAllowed} = await import("../scripts/publication-file-policy.mjs");
  const origin = "https://example.invalid";
  const server = inspirationHttp({service,root:path.resolve("dist"),origin,enabled:true});
  await new Promise(resolve => server.listen(0,"127.0.0.1",resolve));
  t.after(() => new Promise(resolve => server.close(resolve)));
  const endpoint = "http://127.0.0.1:"+server.address().port+"/api/inspiration";
  const post = (body, source = origin, content = "application/json") => fetch(endpoint,
    {method:"POST",headers:{origin:source,"Content-Type":content},body});
  assert.equal((await post("{}", "https://third-party.invalid")).status,403);
  assert.equal((await post("{}", origin, "text/plain")).status,415);
  assert.equal((await post("x".repeat(9000))).status,413);
  assert.equal((await post("not-json")).status,400);
  assert.equal((await fetch(endpoint + "?credential=DO-NOT-USE")).status,405);
  const response = await fetch(endpoint);
  assert.match(response.headers.get("Cache-Control"),/no-store/);
  assert.deepEqual(await response.json(),{items:[]});
  assert.equal(publicationFileAllowed("server/inspiration.mjs"),false);
  assert.equal(publicationFileAllowed("scripts/serve-inspiration.mjs"),false);
});
