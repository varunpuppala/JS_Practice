import ExcelJS from 'exceljs';

async function readExcel(){
    const workbook = new ExcelJS.Workbook();
    const file = await workbook.xlsx.readFile('TestData/Excel/UserData.xlsx');
    const sheet = file.getWorksheet('Sheet1');

    let noOfRows = sheet.rowCount;
    console.log(`no of rows : ${noOfRows}`);

    let TestCaseNameCol = [];
    // sheet.eachRow((row, rowNumber) => {
    //     TestCaseNameCol.push(row.getCell(1).value)
    // })
    for (let i=1; i<noOfRows+1; i++){
        TestCaseNameCol.push(sheet.getRow(i).getCell(1).value);
    }
    console.log(TestCaseNameCol)

}

await readExcel();