import { callChosenToolData } from "../mcp/client/calledTools/callAiChoosenTool.js";
import { tools } from "../mcp/client/mcp-client.js";
import { openrouter } from "./openRouterConfig.js";


 export const getAiResult = async(model,  userContent, sysContent, conversations, userRole = "user", sysRole = "system")=> {


  console.error(sysContent, 'SYSTEM CONTENT')
   
   // getting the selected tool by ai
   const aiSelectedToolDefinition = await useAiWith(model, sysRole, sysContent, conversations, true, userRole, userContent)

   console.error(aiSelectedToolDefinition, ' AI RESULT AFTER CHOOSING TOOLS AND CONVERSATION ')

//  getting choosen tools definitions
 const {name, toolArgs} =  await orchestrateToolExecution(aiSelectedToolDefinition)
 
//  calling chosen tools by mcp client
const choosenToolsContentsJson =  await callChosenToolData(name, toolArgs)

// getting the friendly response from ai by providing the answer tool in json // choosenToolResponse 
const friendlyTextResponse = await useAiWith(model, sysRole, sysContent = "turn this into plain brief and readable text", conversations, false, userRole, choosenToolsContentsJson)

  return friendlyTextResponse.choices[0].message.content
}


  async function orchestrateToolExecution(stream){
    const choosenTools = stream.choices[0]?.message.toolCalls

  if(choosenTools?.length > 0){
    for(const tool of choosenTools){
       const {name, arguments : args} = tool.function;

      const parsedArgs = typeof args === "string" ? JSON.parse(args) : args;
       if (!parsedArgs || typeof parsedArgs !== "object" || Array.isArray(parsedArgs)) {
         throw new Error(`Invalid arguments returned for tool ${name}`);
       }

       const toolArgs = {
         ...parsedArgs,
         q: parsedArgs.q ?? parsedArgs.query,
       };

       return {name, toolArgs}
    }
  }

  }

  function getAiMessages(userRole = "", userContent = "",  sysRole, sysContent, conversations = []){

    console.error('converstions in AI MESSAGE FUNCTION ', conversations)
   const history = Array.isArray(conversations) ? conversations : []
   const messages = [
  {
    role : sysRole,
    content : sysContent
  },
    ...history,
  {
    role: userRole,
    content : userContent
  }
];
return messages
}

async function useAiWith(model, sysRole, sysContent, conversations, toolsEnable = true,userRole = "", userContent = ""){

const aiMessages = getAiMessages(userRole, userContent, sysRole, sysContent, conversations);

const chatRequest = {
    model,
    messages : aiMessages,
    stream: false,
    toolChoice : "auto", 
}

if(toolsEnable){
    chatRequest.tools  =  tools
}

return await openrouter.chat.send({chatRequest});
}