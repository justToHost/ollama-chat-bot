

const handleChatLanguage = () => {
     const langEl = document.querySelector('#lang')
   console.log(langEl.value, ' LANG ELEMENT')

     
//   langEl.addEventListener('change', (e)=>{
    const selectedLang = langEl.value

    if(selectedLang.toLowerCase() === 'en'){
        return 'english'
    }else if(selectedLang.toLowerCase() === 'ps'){
        return 'pashto'
    }else{
        return 'prs'
    }
//   })

}



export default handleChatLanguage