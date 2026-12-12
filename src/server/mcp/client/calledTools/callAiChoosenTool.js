import { client } from "../mcp-client.js";

export async function callChosenToolData(name, args){
  const result = await client.callTool({name, arguments :  args})

  if(!result) return console.error('NO RESULT PROVIDED FROM MCP SERVER !')

  if(result.isError){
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