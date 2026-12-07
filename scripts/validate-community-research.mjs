import { readCommunityResearch } from "./community-research.mjs";

const records = readCommunityResearch();
console.log(`Community research publication gate PASS (${records.length} public records)`);
