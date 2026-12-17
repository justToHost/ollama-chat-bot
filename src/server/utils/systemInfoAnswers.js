
import { systemGeneralInfo } from "../systemInfo.js";

export const closestAnswersForsystemGeneralInfo = (question)=>{
  const questionWords =  question.toLowerCase().split(' ')

 const results =  systemGeneralInfo.filter(info => {
  const searchTerms = question.toLowerCase().split(' ');
  
  return info.key_points.some(point => {
    const pointLower = point.toLowerCase();
    return searchTerms.some(term => 
      pointLower.includes(term) ||
      info.title_dari.toLowerCase().includes(term) ||
      info.title_english.toLowerCase().includes(term)
    );
  });
}).slice(0,3)

  if(results.length > 0){
    return results
  }

  return systemGeneralInfo
}
