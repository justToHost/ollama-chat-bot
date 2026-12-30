import * as z from "zod/v4";
import { getLocationCodes } from "../../utils/getLocationCodes.js";

export function registerLocationCodes(server) {
  server.registerTool("registerLocationCodes", {
    name: "registerLocationCodes",
    description: "search for location codes available in TPMS knowledgeBase",
    inputSchema: {
      q: z.string().describe("the search query for location codes")
    },
    parameters: {},
  }, ({ q }) => {
    const results = getLocationCodes(q);


    return {
      content: [{
        type: "text",
        text: JSON.stringify(results, null , 2)
      }]
    }
  });
}
