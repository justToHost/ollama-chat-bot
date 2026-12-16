import z from "zod/v4"
import { closestAnswersForsystemGeneralInfo } from "../../utils/systemInfoAnswers.js"


export async function registerGeneralSystemInfo(server){

    server.registerTool("search_system_general_info", {
        title : "system info",
        description: `
            Search the TPMS knowledge base for system information.
            Supports Dari and English queries.
        `,
        inputSchema : z.object({
           q: z.string().min(2).describe(
                "The question or keywords to search for in the knowledge base"
            )
        }),
    }, async ({q})=>{
        const result = closestAnswersForsystemGeneralInfo(q)

        return {
            content : [
                {
                    type : "text",
                    text: JSON.stringify(result, null, 2)
                }
            ]
        }
    })
}
