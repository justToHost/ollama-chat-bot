import { client } from "../mcp-client.js";

export async function callTasnifCodes(q) {
  const result = await client.callTool({
    name: "tasnif_codes",
    params: {
      arguments: {q}
    }
  });

  if(result.isError) {
    throw new Error(`Error While calling tasnif codes : ${result.error}`);
  }

  console.log(result.content[0], ' tasnif codes called ')

  return result.content[0].text;
}
