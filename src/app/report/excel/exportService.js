const xlsx = require('xlsx');
const path = require('path');

const exportExcel = (data, workSheetColumnNames, workSheetName, filePath) => {
    const workBook = xlsx.utils.book_new();
    const workSheetData = [
        workSheetColumnNames,
        ... data
    ];
    const workSheet = xlsx.utils.aoa_to_sheet(workSheetData);
    xlsx.utils.book_append_sheet(workBook, workSheet, workSheetName);
    xlsx.writeFile(workBook, path.resolve(filePath));
};

const exportRainFallToExcel = (rainFalls, workSheetColumnNames, workSheetName, filePath) => {
    const data = rainFalls.map(rainFall => {
        return [
            rainFall.cityData.name,
            rainFall.districtData.name,
            rainFall.villageData.name,
            rainFall.village_id,
            rainFall.location_tool,
            rainFall.report_time,
            rainFall.report_date,
            rainFall.rainfall_intensity_rate,
            rainFall.desc
        ];
    });
    exportExcel(data, workSheetColumnNames, workSheetName, filePath);
};

module.exports = exportRainFallToExcel;