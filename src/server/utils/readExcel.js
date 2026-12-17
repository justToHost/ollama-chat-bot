
import XLSX from "xlsx"
import path from "path"
import { __dirname } from "../relativePath.js";
import fs from "fs"
import csv from "csv-parser";
const tasnifJson = []
const locationJson = []

const filesPath = path.join(__dirname, 'excelFiles')
const tasneef_codes_workbook =
XLSX.readFile(filesPath +  '/tasneef codes.xlsx')
const location_codes_workbook =
XLSX.readFile(filesPath +  '/provinces locations code.xlsx')
const csvTasnif = path.join(filesPath,'tasneef_codes.csv')
const csvLocation = path.join(filesPath,'location_codes.csv')

const tasnif_csv = toCsv(tasneef_codes_workbook,filesPath + '/tasneef_codes.csv');
const location_csv = toCsv(location_codes_workbook, filesPath + '/location_codes.csv');


function toCsv(workbook, csDest) {
   XLSX.writeFile(workbook, csDest || 'output.csv',
   {bookType: 'csv'})
}

function readCsvFile(filePath, jsonArray){
    return new Promise((resolve, reject) => {
        fs.createReadStream(filePath)
        .pipe(csv())
        .on('data', (data) => jsonArray.push(data))
        .on('end', () => resolve())
        .on('error', (error) => reject(error))
    })
}

console.log( 'tasnif length : ', tasnifJson.length, ' location length ', locationJson.length)

await readCsvFile(csvTasnif, tasnifJson);
await readCsvFile(csvLocation, locationJson);

export {tasnifJson as default, locationJson}
