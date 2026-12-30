import * as z from "zod/v4";
import tasnifJson from "../../utils/readExcel.js";
import getTasneefCode from "../../utils/getTasnifCode.js";

export function registerTasneefCodes(server) {
  server.registerTool("registerTasneefCodes", {
    description: "Search the TPMS Knowledge base for Tasneef codes or also called Object codes",
    inputSchema: {
      q: z.string().describe("the question or keyword to search for in the TPMS Knowledge base")
    },
  }, ({ q }) => {
    const results = getTasneefCode(q)

    if (results.error) {

      console.error(results.error, ' error result');
      return {
        content: [
          {
            type: "text",
            text: results.error
          }
        ]
      }
    }
    return {
      content: [
        {
          type: "text",
          text: JSON.stringify(results, null, 2)
        }
      ]
    }
  })
}
