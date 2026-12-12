import { client } from "../mcp-client.js";


export async function callSystemGeneralInfo(q){
    
    const result = await client.callTool({
        name : "search_system_general_info", 
        arguments  : {q}
    })


    if(result.isError){
        throw new Error(
            result.content.filter(c => c.type === 'text')
            .map(item => item.text)
            .join("/n")
        )
    }

    return result.content
}