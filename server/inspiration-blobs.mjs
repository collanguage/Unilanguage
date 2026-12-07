import { inspirationService, newInspirationState } from "./inspiration.mjs";

export const validInspirationStateKey = key => typeof key === "string" && /^[A-Za-z0-9_-]{43}$/.test(key);
export const inspirationStoreName = "inspiration-square";
const stateName = "v1-state";

// One strong read and at most one conditional write per operation. The state and
// its admission counters commit together, including across function instances.
export function inspirationBlobs(store, stateKey, {now = Date.now} = {}) {
  return async function transact(operation, {initialize = false} = {}) {
    const current = await store.getWithMetadata(stateName, {type:"json",consistency:"strong"});
    if (current !== null && (!current?.etag || !validInspirationStateKey(current.data?.key) ||
        !Array.isArray(current.data.entries) || (stateKey !== undefined && current.data.key !== stateKey))) {
      throw new Error("Invalid inspiration state configuration");
    }
    const state = current ? structuredClone(current.data) : newInspirationState(stateKey);
    let changed = false;
    const transaction = {load:() => state,save:() => {changed = true;}};
    const result = operation(inspirationService(transaction,{enabled:true,now}),state);
    // The first valid preview must commit its signing key before returning a proof.
    if (changed || (!current && initialize)) {
      const constraint = current ? {onlyIfMatch:current.etag} : {onlyIfNew:true};
      const response = await store.setJSON(stateName,state,constraint);
      if (!response.modified) throw Object.assign(new Error("conflict"),{status:409,code:"conflict"});
    }
    return result;
  };
}
