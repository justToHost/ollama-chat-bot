import { locationJson } from "./readExcel.js";

export function getLocationCodes(question) {

  const questionKeys = question.toLowerCase().split(" ");

  const locationMap = locationJson.reduce((acc, code) => {
    const province = code.province.toLowerCase();
    const districtCode = code.district_code.toLowerCase();
    const engDesc = code.english_description.toLowerCase();
    const dariDesc = code.dari_description.toLowerCase();

    // finding the best location match based on the question keys using scoring
 // this should return an arry of three selected location codes

    if (questionKeys.some(key => engDesc.includes(key) || dariDesc.includes(key) || districtCode.includes(key))) {
      acc[province] = {
        [districtCode]: {
          engDesc,
          dariDesc,
        },
      };
    }
    return acc;
  }, {})

  console.error(locationMap, ' LOCATION MAP ')
  if(locationMap && Object.keys(locationMap).length > 0) return locationMap;
  return locationJson;
}
