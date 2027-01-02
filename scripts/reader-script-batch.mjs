import {readFileSync,writeFileSync} from "node:fs";
import {selectYiBodyBatch} from "./reader-yi-body-queue.mjs";
import {prepareScriptBatch,applyScriptBatch} from "./reader-script-coverage.mjs";
const [mode,...args]=process.argv.slice(2);
const read=p=>JSON.parse(readFileSync(p,"utf8"));
const write=(p,value)=>writeFileSync(p,JSON.stringify(value,null,2)+"\n",{flag:"wx"});
if(mode==="export-body"&&args.length===3){
 const [queue,size,out]=args;write(out,selectYiBodyBatch(read(queue),Number(size)));
} else if (mode==="export" && args.length===4) {
  const [queue,lang,size,out]=args;
  write(out,prepareScriptBatch(read(queue).units,lang,Number(size)));
} else if (mode==="apply" && args.length===4) {
  const [catalog,batch,translated,out]=args;
  write(out,applyScriptBatch(read(catalog),read(batch),read(translated)));
} else {
  throw Error("Usage: export-body BODY_QUEUE SIZE NEW_BATCH | export QUEUE LANGUAGE SIZE NEW_BATCH | apply CATALOG BATCH RESULTS NEW_CATALOG");
}
