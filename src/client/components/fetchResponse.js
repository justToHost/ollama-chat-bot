
import axios from "axios"
import { sendAndDisplayMessage } from "./handle-submit-message"
import getBaseUrl from "./baseUrl"
import handleChatLanguage from "./handleChatLanguage.js"
import handleSubmitBtn from "./submitBtnHandle.js"

const baseUrl = getBaseUrl()


const fetchResponse = async(userQuestion) => {
const submitBtn = document.querySelector('.submit-question-btn')
const submitHandler = new handleSubmitBtn(submitBtn)
const cl = handleChatLanguage()

createMessageLoading()

const questionData = {question : userQuestion, selectedLang : cl}
const conversationId = localStorage.getItem('conversationId')

// disabling the submit button to avoid multiple submits    
  submitHandler.disable()
  
  const response = await handleFetchResponse(conversationId, questionData)

  if(response.status === 200 && response.data.success){
   
    submitHandler.enable()

    document.querySelector('.thinking').remove()
    const text = response.data.answer
   

    // each message is ganna be saved in its actual sent language
    const lang = response.data.lang
    
    // saving the conversation id for tracking the next conversatoin
    const newConv_id = response.data.conversationId
    localStorage.setItem('conversationId', newConv_id)
    
    sendAndDisplayMessage(text,'systemMsg', lang)
    
    
  }
}

async function handleFetchResponse(conversationId, questionData){
  

  try {
    const response = 
     await axios.post(`${baseUrl}/api/submitQuestion?conversation_id=${conversationId}`, {questionData})

     return response
    } catch (error) {
      const errormsg = error.response.data.error

    alert('Server Error : ' + errormsg)
    console.log(error.response, ' Error fetching the ai response')
  }

}



// app loaded fist

function appFirstLoad(){
  const navigated = performance.getEntriesByType('navigation')[0].type === 'navigate'
  const emptyReferrer = window.history.length <= 2 && document.referrer === ''

  return navigated && emptyReferrer
}


function createMessageLoading(){
  const El = document.createElement('p')
  El.classList.add('systemMsg', 'thinking','message')

  El.textContent = "thinking..."
  document.querySelector('.chats-area').append(El)
  
}




export default fetchResponse
