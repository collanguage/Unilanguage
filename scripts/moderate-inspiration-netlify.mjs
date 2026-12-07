import { inspirationBlobs, inspirationStoreName, validInspirationStateKey } from "../server/inspiration-blobs.mjs";

const [command,id,decision] = process.argv.slice(2);
const {NETLIFY_SITE_ID:siteID,NETLIFY_AUTH_TOKEN:token,INSPIRATION_STATE_KEY:key} = process.env;
if (!["reports","moderate"].includes(command) || !siteID || !token ||
    (key !== undefined && !validInspirationStateKey(key))) {
  console.error("Use reports or moderate with the site ID and authorized Netlify credentials in the environment.");
  process.exitCode = 1;
} else {
  try {
    const {getStore} = await import("@netlify/blobs");
    const transact = inspirationBlobs(getStore({name:inspirationStoreName,siteID,token}),key);
    await transact((service,state) => {
      if (command === "moderate") return service.moderate(id,decision);
      for (const item of state.entries.filter(entry => entry.status === "held" || entry.reports.length)) {
        console.log(JSON.stringify({id:item.id,status:item.status,title:item.title,body:item.body,alias:item.alias,kind:item.kind,link:item.link,
          relation:item.relation,reviewReasons:item.reviewReasons,
          reports:item.reports.map(({reason,at}) => ({reason,at}))}));
      }
    });
  } catch (error) {
    console.error(error.status === 409 ? "Concurrent update. Review current state before retrying." : "Moderation operation failed.");
    process.exitCode = 1;
  }
}
