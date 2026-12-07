import handler from "../server/inspiration-netlify.mjs";

export default handler;

export const config = {
  path: "/api/inspiration",
  rateLimit: {windowLimit:30,windowSize:60,aggregateBy:["ip","domain"]},
};
