import {searchSystemErrorMessages} from '../../utils/searchSystemErrorMessages.js'
import * as z from 'zod/v4'

export const registerSysErrorMessages = (server) => {

server.registerTool(
    'search_errorMessages',
    {
        description: `
        Search the TPMS knowledge base for relevant information.
        Supports Dari and English queries.
        `,
        inputSchema: z.object({
            q: z.string().min(2).describe(
                "The question or keywords to search for in the knowledge base"
            )
        })
    },
    async ({ q }) => {

        const results = searchSystemErrorMessages(q)

        return {
            content: [
                {
                    type: 'text',
                    text: JSON.stringify(results, null, 2)
                }
            ]
        };
    }
)};
