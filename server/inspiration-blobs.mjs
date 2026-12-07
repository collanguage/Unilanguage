import { inspirationService, newInspirationState } from "./inspiration.mjs";

export const inspirationStoreName = "inspiration-square";
const stateName = "v1-state";

// One strong read and at most one conditional write per operation. The state and
// its admission counters commit together, including across function instances.
export function inspirationBlobs(store, stateKey, {now = Date.now} = {}) {
  return async function transact(operation) {
    const current = await store.getWithMetadata(stateName, {type:"json",consistency:"strong"});
    if (current && (!current.etag || current.data?.key !== stateKey)) throw new Error("Invalid inspiration state configuration");
    const state = current ? structuredClone(current.data) : newInspirationState(stateKey);
    let changed = false;
    const transaction = {load:() => state,save:() => {changed = true;}};
    const result = operation(inspirationService(transaction,{enabled:true,now}),state);
    if (changed) {
      const constraint = current ? {onlyIfMatch:current.etag} : {onlyIfNew:true};
      const response = await store.setJSON(stateName,state,constraint);
      if (!response.modified) throw Object.assign(new Error("conflict"),{status:409,code:"conflict"});
    }
    return result;
  };
}
