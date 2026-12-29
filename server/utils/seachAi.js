import { callChosenToolData } from "../mcp/client/calledTools/callAiChoosenTool.js";
import { tools } from "../mcp/client/mcp-client.js";
import { openrouter } from "./openRouterConfig.js";


 export const getAiResult = async(userContent, conversations, selectedLang)=> {
   const toolSystemPrompt = `
   You are a TPMS support assistant for the Ministry of Finance.
   Respond in ${selectedLang}.

   For factual questions about TPMS, use the available TPMS tools or supplied
   TPMS information. Do not invent facts. If the information cannot be found,
   say so clearly.

   For requests to translate, simplify, summarize, or rephrase something already
   said in this conversation, use the relevant conversation message directly.
   Do not call TPMS tools unless the request also needs new TPMS facts.
   `;

   const aiMessages = getAiMessages(userContent, conversations, selectedLang, toolSystemPrompt);

   // getting the selected tool by ai
   const {choosenToolsMessage} = await useAiWith(aiMessages, tools, true)

   console.error(!choosenToolsMessage.toolCalls || choosenToolsMessage.toolCalls.length === 0, ' check')
   if (!choosenToolsMessage.toolCalls || choosenToolsMessage.toolCalls.length === 0) {
     console.error('this is being hit')
     return choosenToolsMessage.content ?? "";
   }

   const {name, toolArgs} =  await orchestrateToolExecution(choosenToolsMessage.toolCalls)

   console.log(name, toolArgs, ' orchestrateToolExecution ')
//  calling chosen tools by mcp client
const choosenToolsContentsJson =  await callChosenToolData(name, toolArgs)

// getting the friendly response from ai by providing the answer tool in json // choosenToolResponse
//
const noToolPrompt = "turn this into plain brief and readable text"
   const noToolAiMessages = [...aiMessages, { role: "system", content: noToolPrompt }, { role: "user", content: choosenToolsContentsJson }]

   console.error(noToolAiMessages, ' NO TOOL AI MESSAGES')

const friendlyTextResponse = await useAiWith(noToolAiMessages, [], false)


return friendlyTextResponse.choosenToolsMessage.content
}

async function orchestrateToolExecution(choosenTools){

    console.error('in orchestration function, choosen tools ', choosenTools)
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

  function getAiMessages(userContent = "", conversations = [], selectedLang, sysPrompt){


    const history = Array.isArray(conversations) ? conversations : []
    const messages = [
      {
        role : "system",
        content : sysPrompt
      },
      ...history,
      {
        role: "user",
        content : userContent
      }
    ];

return messages
}


async function useAiWith(messages, tools, toolsEnabled){

  const model = process.env.OPENROUTER_MODEL

const chatRequest = {
    model,
    messages : messages,
    stream: false,
    toolChoice : "auto",
  }

  if (toolsEnabled) {
    chatRequest.tools = tools
  }
  const result = await openrouter.chat.send({ chatRequest });
  const choosenToolsMessage = result.choices[0]?.message
   console.error("choosen tools", choosenToolsMessage, '  message');
  return {choosenToolsMessage}
}
