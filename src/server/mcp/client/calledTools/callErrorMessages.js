import { client } from "../mcp-client.js";

export async function callErrorMessages(q){
    const result = await client.callTool({ name: 'search_errorMessages', arguments: {q} });

    if (result.isError) {
        throw new Error(
            result.content
                .filter(item => item.type === 'text')
                .map(item => item.text)
                .join('\n')
        );
    }


    return result.content
                .filter(item => item.type === 'text')
                .map(item => item.text)
                .join('\n')
}