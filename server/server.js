
import express from "express"
import dotenv from "dotenv"
import db, { messages } from "./DB/seed.js"
import { __dirname } from "./relativePath.js"
import tasnifJson, { locationJson } from "./utils/readExcel.js"
import cors from "cors"
import { createWorker } from "tesseract.js";
import { currentChatHistory } from "./utils/currentChats.js";
import { createMessage } from "./utils/createNewMessage.js";
import { createNewConversation } from "./utils/newConversation.js";
import { getDetailedDataForQuestion } from "./utils/detailedData.js";
import {Server} from "socket.io";
import http from "http";
import { callErrorMessages } from "./mcp/client/calledTools/callErrorMessages.js"
import { callSystemGeneralInfo } from "./mcp/client/calledTools/callSystemGeneralInfo.js"
import { getAiResult } from "./utils/seachAi.js"
import { safe } from "./utils/generateResponseContent.js"
import getTasneefCodes from "./utils/getTasnifCode.js"
// routes

dotenv.config()
const app = express()

 const serverPORT = process.env.PORT || 3000
 const clientPORT = '5173'

 const CLIENT_URL = process.env.VERCEL_URL
 || `http://localhost:${clientPORT}`

 const SERVER_URL = process.env.RENDER_URL
 || `http://localhost:${serverPORT}`

const server = http.createServer(app)
console.log(CLIENT_URL, SERVER_URL, 'client and server urls')

const allowedOrigins = [
   `http://localhost:${clientPORT}`,
   CLIENT_URL,
   'ollama-chat-ayosciqq6-justtohosts-projects.vercel.app',
   'ollama-chat-bot-git-main-justtohosts-projects.vercel.app',
   SERVER_URL
].filter(Boolean)

const io = new Server(server, {
  cors : {
    origin: allowedOrigins,
    credentials: true,
  },
  transports: ['websocket', 'polling'],
  // socket keepalive / timeouts for production
   pingInterval: 10 * 60 * 1000,
   pingTimeout: 15 * 60 * 1000,
});

// cors for guarding the rest api connections
app.use(cors({
  origin: allowedOrigins,
  credentials: true,
  methods  : 'GET, POST, PUT, PATCH, DELETE'
}))


io.on('connection', (socket)=>{
  console.log('a user connected via web socket:', socket.id)

  const socketPing = setInterval(()=>{
    socket.emit('ping',
      {message : 'pong from server',
        uptime : process.uptime()
      })
  }, 10 * 60 * 1000)

  socket.on('disconnect', ()=>{
    console.log('user disconnected:', socket.id)
  })

 })

app.use(express.json())
app.use(express.urlencoded({extended : true}))

app.get('/', (req,res)=>{
  res.send('hello from server')
})

app.post('/api/submitQuestion', async(req,res)=>{
    const {question} = req.body.questionData
    const {selectedLang} = req.body.questionData
    let conversation_id = parseInt(req.query.conversation_id)

     console.log(selectedLang, ' SELECTED LANGUAGE ');

    try {

      // define the sources
      const sources = {
        systemInfoAnswers : await callSystemGeneralInfo(question),
        errorMessages : await callErrorMessages(question), // giving the mcp's result to AI
        conversation : currentChatHistory(conversation_id),
        locationJson,
        tasnifJson,
        knowledgeBase : await getDetailedDataForQuestion()
      };

      // Generate AI response
      const aiResponse = await getAiResult(question, sources.conversation, selectedLang)

      console.log(aiResponse, ' Response!')
      // check if the conversation already exists
      const existingConversation = db.prepare('SELECT id from conversations where id = ?').get(conversation_id)
      if(!existingConversation || existingConversation === undefined){
        createNewConversation(conversation_id)
      }

      // saving question and ai response message on DB after the responses is successful
      createMessage(conversation_id, 'user', question)
      createMessage(conversation_id, 'assistant', aiResponse)

      return res.json({
          success : true,
          answer :  aiResponse,
          lang : selectedLang,
          conversationId : conversation_id
      })

    } catch (error) {
         console.log(error, 'The server error ')
        return res.status(500).json({
          success : false,
          error : "Failure getting Ai response  : \n " + error.message  + "\n" + error.stack
        })
    }
})

// new conversation
app.post('/api/newConversation', (req, res)=>{
  const {title} = req.body
  const newConversation = createNewConversation(title)
  res.json({
    success : true,
    conversationId  : newConversation.lastInsertRowid
  })
})

// scanning file upload

app.post('/api/upload/doc', async(req,res)=>{

  const {file} = req.body

console.log('comming file')
  if(!file) return res.json({message : 'invalid or unknown file'})

    const worker = await createWorker('eng+fas+ara');


  // Optimize for mixed RTL/LTR text
  await worker.setParameters({
    tessedit_pageseg_mode: '3', // Auto page segmentation
    preserve_interword_spaces: '1',
    tessedit_ocr_engine_mode: '3', // Default OCR engine
  });

  // THE BELOW TAKES THE text OUT OF response.data object
  const { data: { text } } = await worker.recognize(file);
  await worker.terminate();

  const cleanText = Buffer.from(text, 'binary').toString('utf8'); // Rarely needed
  // console.log(cleanText, 'clean text')

  res.json({
    success : true,
    parsedText : text,
    message : 'success parse'
  })
})

// all messages of a conversation
app.get('/api/conversation/:id/messages', async(req,res)=>{
   const conversationId = parseInt(req.params.id)
 console.log('the issue is : ',conversationId)

   const existingConversation =db.prepare('SELECT * FROM conversations WHERE id = ?').get(conversationId)

   console.log(existingConversation, 'existing conversation')

   if(!existingConversation) return console.log('existing conversation not found')

    const messages =
    db.prepare('SELECT * FROM messages WHERE conversation_id = ?').all(conversationId)

    if(!messages) console.log('no message found')

    return res.json({
      success : true,
      messages : messages
    })
})

server.listen(serverPORT, ()=>{
    console.log(`now running on port ${serverPORT}`)
})
