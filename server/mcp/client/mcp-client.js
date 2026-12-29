
import { Client } from '@modelcontextprotocol/client';
import { StdioClientTransport } from '@modelcontextprotocol/client/stdio';
import { __dirname } from '../../relativePath.js';
import path from 'node:path'



export const client = new Client({ name: 'tpms-chatbot-mcpClient', version: '1.0.0' });

console.log('full path for mcp ', process.execPath)

const transport = new StdioClientTransport({
  // command: 'npx',
  command : process.execPath,
  // args: ['tsx', 'mcp/server/index.js']
  args : [path.join(__dirname,'mcp', 'server', 'index.js')]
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
