import { serveStdio } from '@modelcontextprotocol/server/stdio';
import { McpServer } from "@modelcontextprotocol/server";
import { registerSysErrorMessages } from '../tools/registerSysErrorMessages.js';
import { registerGeneralSystemInfo } from '../tools/systemGeneralInfo.js';
import { registerTasneefCodes } from '../tools/registerTasneefCodes.js';
import { registerLocationCodes } from '../tools/registerLocationCodes.js';


export function createServer(){
   const server = new McpServer({ name: 'knowlege_base', version: '1.0.0' });

    // registered tools
    registerSysErrorMessages(server);
    registerGeneralSystemInfo(server);
    registerTasneefCodes(server)
    registerLocationCodes(server)

    return server;
}

serveStdio(createServer, {
    onerror : (err)=>{
        console.log('Error connecting to mcp server ', err)
    }
})
