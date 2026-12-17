
import { Client } from '@modelcontextprotocol/client';
import { StdioClientTransport } from '@modelcontextprotocol/client/stdio';

export const client = new Client({ name: 'tpms-chatbot-mcpClient', version: '1.0.0' });

const transport = new StdioClientTransport({
    command: 'npx',
    args: ['tsx', 'src/server/mcp/server/index.js']
});

await client.connect(transport);

  const toolsResult = await client.listTools();
  export const tools = toolsResult.tools.map((tool) => {

      return {
        type : "function",
        function : {
          name: tool.name,
          description: tool.description,
          parameters: tool.inputSchema,
        }
      };
    });

    console.log(
      "Connected to server with tools:",
      "THE TOOLS ARRAY  : ", tools,
    );
