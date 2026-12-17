import { client } from "../mcp-client.js";

export async function callLocationCodes(q) {
  const result = await client.callTool({
    name: "callLocationCodes",
    arguments : {q}
  })

  if (result.isError) {
    throw new Error("Error calling location codes: " + result.error);
  }

  console.log(result.content[0], ' LOCATION CODES TET OUT OF CONTENT')
  return result.content[0].text;
}
