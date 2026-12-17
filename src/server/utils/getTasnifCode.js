import tasnifJson from "./readExcel.js"

export default function getTasneefCode(question) {
  const q = question.trim()

  const questionKeys = q.split(' ')

  //looking through all tasnif codoes and find the best 3 matches by scoring the best match by tags keys
  // THE shape of each tasnif code
  // // {
  // [1]   '﻿ministry_code': 'Operating Budget Project Code',
  // [1]   tasnif_code: '000000',
  // [1]   english_description: 'Project code for Operating Budget',
  // [1]   dari_description: 'کود پروزه براي بودجه عادي',
  // [1]   pashto_description: 'د عادي بودجي د پروژي کوډ'
  // [1] } {
  // [1]   '﻿ministry_code': '',
  // [1]   tasnif_code: '011111',
  // [1]   english_description: 'Operation and Maintenance (OP Budget)',
  // [1]   dari_description: 'پروژه بودجه عادی حفظ و مراقبت (بودجه دولت)',
  //   [1]   pashto_description: 'د عادي بودجي د ساتنی او څارني پروژه (دولتي بودجه)'

  // we want to match each tasnif code to the question keys and score the best match
  const bestMatches = tasnifJson.filter((code) => {
    const dariDesc = code.dari_description.toLowerCase()
    const englishDesc = code.english_description.toLowerCase()
    const pashtoDesc = code.pashto_description.toLowerCase()
    const lowerCaseCode = dariDesc + ' ' + englishDesc + ' ' + pashtoDesc

    const score = questionKeys.reduce((acc, key) => {
      const lowerCaseKey = key.toLowerCase()

      return acc + (lowerCaseCode.includes(lowerCaseKey) ? 1 : 0)
    }, 0)
    return score > 0
  }).sort((a, b) => {
    const aScore = questionKeys.reduce((acc, key) => {
      const lowerCaseKey = key.toLowerCase()
      return acc + (a.dari_description.toLowerCase().includes(lowerCaseKey) ? 1 : 0)
    }, 0)
    const bScore = questionKeys.reduce((acc, key) => {
      const lowerCaseKey = key.toLowerCase()
      return acc + (b.dari_description.toLowerCase().includes(lowerCaseKey) ? 1 : 0)
    }, 0)
    return bScore - aScore
  }).slice(0, 3)

  console.log(bestMatches, 'best matches')

  if (bestMatches.length === 0) {
    return tasnifJson
  }

  return bestMatches

}
