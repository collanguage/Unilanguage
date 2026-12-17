const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const {randomBytes,createHash} = require("node:crypto");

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
  const key = () => {
    const credential = randomBytes(32).toString("base64url");
    return {credential,keyHash:createHash("sha256").update(credential).digest("hex")};
  };
  const defaultKey = key();
  const preview = (content=draft,actor="one") => run({action:"preview",keyHash:defaultKey.keyHash,...content},actor).proof;
  const publish = (content=draft,actor="one") => {
    const {credential,keyHash} = key();
    const post = {...content,keyHash};
    const input = {action:"publish",...post,proof:preview(post,actor),confirmed:true};
    return {...run(input,actor),credential,input};
  };
  return {store, service, file, clock, limits, run, preview, publish, defaultKey, inspirationService, openInspirationStore};
}

test("Inspiration publication is opt-in, private and bound to the exact preview", async t => {
  const {store,file,clock,run,preview,publish,defaultKey,inspirationService,openInspirationStore} = await fixture(t);
  assert.throws(() => inspirationService(store).handle({action:"list"},"one"), /disabled/);
  assert.throws(() => openInspirationStore(file), /EEXIST/);
  const proof = preview();
  const post = {action:"publish", ...draft, keyHash:defaultKey.keyHash, proof, confirmed:true};
  assert.throws(() => run({...post,confirmed:false}), /confirm/);
  assert.throws(() => run({...post,body:"Changed after preview"}), /confirm/);
  assert.throws(() => run({...post, alias:"Another alias"}), /confirm/);
  assert.throws(() => run({...post,keyHash:"a".repeat(64)},"two"), /confirm/);
  clock.time += 600001;
  assert.throws(() => run(post), /confirm/);
  const result = publish();
  const persisted = fs.readFileSync(file,"utf8");
  assert.ok(result.credential.length >= 43);
  assert.ok(!persisted.includes(result.credential));
  assert.equal(fs.statSync(file).mode & 0o777,0o600);
  assert.deepEqual(run({action:"list"}),{items:[result.item]});
  assert.throws(() => run(result.input), {code:"entry-exists"});
  const untitled = publish({...draft,title:"",body:"Short text alone"});
  assert.equal(untitled.item.title,"");
  assert.throws(() => run({...result.input,keyHash:"a".repeat(64)}), /confirm/);
  assert.throws(() => publish({...draft,alias:"Another alias"},"two"), /duplicate/);
  assert.throws(() => preview({...draft,body:"x".repeat(1201)}), /invalid/);
});

test("Public work sharing binds link and kind to consent and keeps management private", async t => {
  const {store,run,preview,publish,defaultKey} = await fixture(t);
  const draft = {kind:"music", link:"https://example.com/audio#track", relation:"Pulse timing suggests a space-signal rhythm."};
  const proof = preview(draft);
  const post = {action:"publish",...draft,keyHash:defaultKey.keyHash,proof,confirmed:true};
  assert.deepEqual(run({action:"list"}),{items:[]});
  for (const altered of [{confirmed:"true"},{kind:"art"},{link:"https://example.org/art"},{alias:"Other"},{relation:"A different connection."}]) {
    assert.throws(() => run({...post,...altered}), /confirm/);
  }
  for (const link of [
    "javascript:alert(1)", "data:text/html,x", "//example.com/art", "https://user@example.com/x",
    "http://0x7f000001/", "https://[::1]/", "https://dev.internal/a", "https://localhost./",
    "https://example.com:8080/", "https://example.com/\\x", "https://example.com/"+"x".repeat(1500),
  ]) {
    assert.throws(() => preview({...draft,link}), /link|invalid/,link);
  }
  assert.throws(() => preview({...draft,kind:"text"}), /link/);
  for (const relation of [undefined, " ", "a".repeat(241)]) {
    assert.throws(() => preview({...draft,relation}), /relation/);
    assert.throws(() => run({...post,relation}), /relation/);
  }
  const created = publish(draft);
  assert.equal(created.item.alias,"");
  assert.equal(created.item.kind,"music");
  assert.equal(created.item.body,"");
  assert.equal(created.item.link,draft.link);
  assert.equal(created.item.relation,draft.relation);
  assert.throws(() => publish({...draft,kind:"art",link:"https://example.com/audio#other"},"other"), /duplicate/);
  assert.doesNotMatch(JSON.stringify(run({action:"list"})), /keyHash|proof|credential/);

  const owner = {id:created.item.id,version:1,credential:created.credential};
  assert.throws(() => run({action:"withdraw",...owner,credential:defaultKey.credential}), /credential/);
  const edit = {...owner,kind:"art",link:"http://example.org/picture",relation:"Shapes suggest common space signals."};
  run({action:"publish",...edit,proof:preview(edit),confirmed:true});
  assert.equal(run({action:"list"}).items[0].link,edit.link);
  run({action:"withdraw",...owner,version:2});
  const persisted = store.load().entries[0];
  assert.equal(persisted.link,"");
  assert.equal(persisted.relation,"");
  assert.doesNotMatch(JSON.stringify(persisted), /example\.(com|org)/);
  assert.deepEqual(run({action:"list"}),{items:[]});
});

test("Rule flags keep unclear or possibly private content out of the public list on creation and edit", async t => {
  const {store,run,preview,publish,defaultKey} = await fixture(t);
  const work = {kind:"art",link:"https://example.com/figure",relation:"A diagram of spacecraft signal vocabulary."};
  for (const [fields, reason] of [
    [{...work,relation:"?"},"unclear-relation"],
    [{...work,link:"https://example.com/secret?access_token=fictional"},"possible-private-data"],
    [{...draft,body:"Fictional contact reader@example.invalid"},"possible-private-data"],
  ]) {
    assert.equal(run({action:"preview",keyHash:defaultKey.keyHash,...fields}).held,true);
    assert.equal(publish(fields).held,true);
    assert.deepEqual(store.load().entries.at(-1).reviewReasons,[reason]);
  }
  assert.deepEqual(run({action:"list"}),{items:[]});
  const original = publish({kind:"music",link:"https://example.com/sound",relation:"用节奏表示航天交流中的不同信号。"});
  assert.equal(original.held,false);
  const edit = {id:original.item.id,credential:original.credential,version:1,kind:"music",
    link:original.item.link,relation:"Contact reader@example.invalid for the space signal."};
  assert.equal(run({action:"publish",...edit,confirmed:true,proof:preview(edit)}).held,true);
  assert.deepEqual(run({action:"list"}),{items:[]});
  assert.equal(run({action:"manage",id:edit.id,credential:edit.credential}).held,true);
  const corrected = {...edit,version:2,relation:"不同音高可以表示不同航天信号。"};
  assert.equal(run({action:"publish",...corrected,confirmed:true,proof:preview(corrected)}).held,true);
  assert.deepEqual(run({action:"list"}),{items:[]});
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

test("Editing distinguishes retained-content collisions from reports and accepts a unique revision", async t => {
  const {run,preview,publish} = await fixture(t);
  const historical = publish({...draft,title:"Earlier matching draft"},"other");
  run({action:"withdraw",id:historical.item.id,credential:historical.credential,version:1},"other");
  const current = publish();
  const report = {action:"report",id:current.item.id,reason:"Synthetic report"};
  run(report,"same-source");
  assert.throws(() => run(report,"same-source"),{code:"report-duplicate"});
  const owner = {id:current.item.id,credential:current.credential,version:1};
  const edit = {...draft,...owner,title:"Earlier matching draft"};
  const proof = preview(edit,"same-source");
  assert.throws(() => run({...edit,action:"publish",proof,confirmed:true},"same-source"),{code:"content-duplicate"});
  assert.equal(run({action:"manage",...owner}).item.version,1);
  const unique = {...edit,title:"Unique revision"};
  const result = run({...unique,action:"publish",proof:preview(unique,"same-source"),confirmed:true},"same-source");
  assert.equal(result.item.id,current.item.id);
  assert.equal(result.item.version,2);
  assert.equal(run({action:"list"}).items[0].title,"Unique revision");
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
  let status;
  for (let count = 0; count < 121; count++) {
    status = (await fetch(endpoint)).status;
    if (status === 429) break;
  }
  assert.equal(status,429);
  assert.equal(publicationFileAllowed("server/inspiration.mjs"),false);
  assert.equal(publicationFileAllowed("scripts/serve-inspiration.mjs"),false);
});

test("Netlify adapter fails closed and commits concurrent requests by strong CAS", async () => {
  const {createInspirationHandler} = await import("../server/inspiration-netlify.mjs");
  let data, revision = 0, opens = 0, writes = 0;
  const store = {
    async getWithMetadata(name, options) {
      assert.equal(name,"v1-state");
      assert.deepEqual(options,{type:"json",consistency:"strong"});
      return data ? {data:structuredClone(data),etag:String(revision)} : null;
    },
    async setJSON(name,state,constraint) {
      assert.equal(name,"v1-state");
      writes++;
      const ok = data ? constraint.onlyIfMatch === String(revision) : constraint.onlyIfNew === true;
      if (!ok) return {modified:false};
      data = structuredClone(state);
      return {modified:true,etag:String(++revision)};
    },
  };
  const env = {INSPIRATION_STATE_KEY:randomBytes(32).toString("base64url")};
  const origin = "https://language.vu";
  const url = origin+"/api/inspiration";
  const context = {ip:"192.0.2.1",deploy:{context:"production",published:true}};
  const getStore = name => {
    assert.equal(name,"inspiration-square");
    opens++;
    return store;
  };
  const handler = createInspirationHandler({env,getStore});
  const get = () => handler(new Request(url),context);
  const post = (input,source=origin) => handler(new Request(url,{
    method:"POST",headers:{Origin:source,"Content-Type":"application/json"},body:JSON.stringify(input),
  }),context);
  assert.equal((await get()).status,503);
  assert.equal((await post({action:"publish"})).status,503);
  assert.equal(opens,0);
  env.INSPIRATION_ENABLED = "0";
  assert.equal((await get()).status,503);
  assert.equal((await post({action:"publish"})).status,503);
  assert.equal(opens,0);
  env.INSPIRATION_ENABLED = "1";
  assert.equal((await get()).status,503);
  assert.equal(opens,0);
  env.INSPIRATION_NO_EXTRA_FEES_VERIFIED = "1";
  assert.equal((await handler(new Request(url),{...context,deploy:{context:"deploy-preview",published:true}})).status,503);
  assert.equal((await post({action:"preview"},"https://cross-origin.invalid")).status,403);
  assert.equal((await handler(new Request(url+"?credential=NO"),context)).status,405);
  assert.equal(opens,0);

  async function candidate(body) {
    const credential = randomBytes(32).toString("base64url");
    const keyHash = createHash("sha256").update(credential).digest("hex");
    const fields = {alias:"Test pseudonym",body,keyHash};
    const response = await post({action:"preview",...fields});
    assert.equal(response.status,200);
    const {item,proof} = await response.json();
    return {item,credential,request:{action:"publish",...fields,proof,confirmed:true}};
  }
  const [first,second] = await Promise.all([candidate("First idea"),candidate("Second idea")]);
  assert.equal(writes,0);
  const results = await Promise.all([post(first.request),post(second.request)]);
  assert.deepEqual(results.map(result=>result.status).sort(),[200,409]);
  assert.equal(writes,2);
  const index = results.findIndex(result=>result.status===200);
  const winner = [first,second][index];
  const accepted = await results[index].json();
  assert.equal(accepted.credential,undefined);
  assert.equal(accepted.item.id,winner.item.id);
  assert.equal(data.entries.length,1);
  assert.doesNotMatch(JSON.stringify(data),new RegExp(winner.credential));
  assert.equal((await post(winner.request)).status,409);
  assert.equal(writes,2);

  const owner = {id:winner.item.id,credential:winner.credential,version:1};
  const recovery = await post({action:"manage",...owner});
  assert.equal(recovery.status,200);
  assert.equal((await recovery.json()).item.body,winner.request.body);
  data.writes = 120;
  const fields = {...owner,title:"",body:"Edited with publication quota full"};
  const preview = await (await post({action:"preview",...fields})).json();
  const edit = await post({action:"publish",...fields,proof:preview.proof,confirmed:true});
  assert.equal(edit.status,200);
  assert.equal((await post({action:"withdraw",...owner,version:2})).status,200);
  const list = await get();
  assert.match(list.headers.get("Netlify-CDN-Cache-Control"),/no-store/);
  assert.deepEqual(await list.json(),{items:[]});
});

test("Published production bootstraps once and reuses private Blob state across instances", async () => {
  const {createInspirationHandler} = await import("../server/inspiration-netlify.mjs");
  let data = null, etag = 0, opens = 0;
  const conditions = [];
  const store = {
    async getWithMetadata(name, options) {
      assert.equal(name,"v1-state");
      assert.deepEqual(options,{type:"json",consistency:"strong"});
      return data === null ? null : {data:structuredClone(data),etag:String(etag)};
    },
    async setJSON(name, state, constraint) {
      assert.equal(name,"v1-state");
      conditions.push(constraint);
      if (data === null ? constraint.onlyIfNew !== true : constraint.onlyIfMatch !== String(etag)) {
        return {modified:false};
      }
      data = structuredClone(state);
      etag++;
      return {modified:true,etag:String(etag)};
    },
  };
  const env = {INSPIRATION_ENABLED:"1",INSPIRATION_NO_EXTRA_FEES_VERIFIED:"1"};
  const instance = (runtimeEnv = env) => createInspirationHandler({env:runtimeEnv,getStore:() => {opens++;return store;}});
  const context = {ip:"192.0.2.1",deploy:{context:"production",published:true}};
  const url = "https://language.vu/api/inspiration";
  const post = (handler,input,runtime = context) => handler(new Request(url,{
    method:"POST",headers:{Origin:"https://language.vu","Content-Type":"application/json",
      "X-Netlify-Deploy-Context":"production","X-Netlify-Published":"true"},body:JSON.stringify(input),
  }),runtime);
  const credential = randomBytes(32).toString("base64url");
  const keyHash = createHash("sha256").update(credential).digest("hex");
  const fields = {keyHash,kind:"text",alias:"",title:"上线验收示例：航天交流节奏（测试后撤回）",
    body:"这是网站功能验收用的虚构内容。设想用三段节奏区分航天交流中的呼叫、确认和结束信号，供语言与声音设计讨论。测试结束后撤回。"};
  const preview = {action:"preview",...fields};
  const active = instance();
  for (const deploy of [{context:"production",published:false},{context:"deploy-preview",published:true},
    {context:"branch-deploy",published:true},undefined]) {
    assert.equal((await post(active,preview,{...context,deploy})).status,503);
  }
  assert.equal((await post(instance({...env,INSPIRATION_STATE_KEY:""}),preview)).status,503);
  assert.equal(opens,0);
  assert.deepEqual(await (await active(new Request(url),context)).json(),{items:[]});
  assert.equal((await post(active,{...preview,body:""})).status,400);
  assert.equal((await post(active,{...preview,action:"publish",confirmed:true,proof:"invalid"})).status,400);
  assert.deepEqual(conditions,[]);

  const raced = await Promise.all([post(active,preview),post(instance(),preview)]);
  assert.deepEqual(raced.map(response=>response.status).sort(),[200,409]);
  assert.deepEqual(conditions,[{onlyIfNew:true},{onlyIfNew:true}]);
  const key = data.key;
  assert.match(key,/^[A-Za-z0-9_-]{43}$/);
  const successful = raced.find(response=>response.ok);
  const result = await successful.json();
  assert.equal(JSON.stringify(result).includes(key),false);
  const recovered = await post(instance(),preview);
  assert.equal(recovered.status,200);
  assert.equal(conditions.length,2);
  const publish = {...fields,action:"publish",proof:result.proof,confirmed:true};
  assert.equal((await post(instance(),{...publish,body:"Changed"})).status,400);
  // A new request can arrive over a different client IP (for example, IPv6 to IPv4).
  const confirmed = await post(instance(),publish,{...context,ip:"2001:db8::1"});
  assert.deepEqual({status:confirmed.status,code:(await confirmed.json()).code},{status:200,code:undefined});
  assert.deepEqual(conditions.at(-1),{onlyIfMatch:"1"});
  assert.equal(data.key,key);

  const owner = {id:result.item.id,credential,version:1};
  assert.equal((await post(instance(),{action:"manage",...owner})).status,200);
  const pin = instance({...env,INSPIRATION_STATE_KEY:key});
  assert.equal((await post(pin,{action:"manage",...owner})).status,200);
  const mismatch = instance({...env,INSPIRATION_STATE_KEY:randomBytes(32).toString("base64url")});
  const blocked = await post(mismatch,{action:"withdraw",...owner});
  assert.equal(blocked.status,503);
  assert.deepEqual(await blocked.json(),{code:"unavailable"});
  assert.equal(conditions.length,3);
  const original = structuredClone(data);
  data.key = "malformed";
  assert.equal((await post(instance(),preview)).status,503);
  assert.equal(conditions.length,3);
  data = original;
  assert.equal((await post(instance(),{action:"withdraw",...owner})).status,200);
  assert.equal(data.key,key);
  assert.deepEqual(await (await active(new Request(url),context)).json(),{items:[]});
});

test("Community categories follow type and explicit topics across legacy reads and edits", async t => {
  const {store,run,preview,publish} = await fixture(t);
  const first = publish({title:"词汇与符号",body:"为航天消息设计字体。",alias:"星图作者"});
  assert.deepEqual(first.item.categories,["vocabulary","symbols","writing-design"]);
  const sound = publish({kind:"music",link:"https://example.com/sound",relation:"用节奏表示问候。"});
  assert.deepEqual(sound.item.categories,["music"]);
  const general = publish({title:"An idea",body:"I wonder how this would work.",alias:""});
  assert.deepEqual(general.item.categories,["other"]);
  const state = store.load();
  assert.equal("categories" in state.entries[0],false);
  assert.deepEqual(run({action:"list"}).items.find(entry=>entry.id===first.item.id).categories,first.item.categories);
  const edit = {title:"Nouveau lexique",body:"Pour un message.",id:first.item.id,credential:first.credential,version:1};
  const result = run({...edit,action:"publish",proof:preview(edit),confirmed:true});
  assert.deepEqual(result.item.categories,["vocabulary"]);
  assert.equal(result.item.alias,"星图作者");
  run({action:"withdraw",id:edit.id,credential:edit.credential,version:2});
  assert.ok(!run({action:"list"}).items.some(entry=>entry.id===edit.id));
});

test("Inspiration lists every bounded public record", async t => {
  const {store,run,limits} = await fixture(t);
  const state = store.load();
  state.entries = Array.from({length:limits.records},(_,index)=>({
    id:String(index),status:"public",title:"",body:"Example "+index,alias:"Test",version:1,
  }));
  store.save(state);
  const list = run({action:"list"}).items;
  assert.equal(list.length,limits.records);
  assert.equal(list.at(-1).body,"Example 0");
});
