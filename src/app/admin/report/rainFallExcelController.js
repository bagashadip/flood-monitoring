const _module = "rain-fall-excel";
const _ = require("lodash");
const { body, query, validationResult } = require("express-validator");
const Sequelize = require("sequelize");
const error = require("../../../util/errors");
const datatable = require("../../../util/datatable");
const { RainFall, City, District, Village, UserRole } = require("../../../models/model");
const util = require('util');
const uploadPath = "./../../../../public/uploads/";
const exportRainFallToExcel = require('../../report/excel/exportService');
const path = require("path");

module.exports = {
  generate: async (req, res) => {
    const mRainFall = await RainFall.findAll({
        attributes: ["city_name", "district_name", "village_name", "village_id", "location_tool", "report_time", "report_date", "rainfall_intensity_rate", "desc"],
    });
    // console.log(mRainFall[0].cityData.name);
    // const rainFalls = [
    //     {
    //         city_id: '3173',
    //         district_id: '317308',
    //         village_id: '3173081005',
    //         location_tool: 'Test',
    //         report_time: '15.00 WIB',
    //         report_date: '2021-02-10',
    //         rainfall_intensity_rate: '120',
    //         desc: 'Test'
    //     }
    // ];

    const workSheetColumnNames = [
        "Kota",
        "Kecamatan",
        "Kelurahan",
        "Kode Kelurahan",
        "Lokasi Tempat Alat",
        "Waktu Pelaporan",
        "Tanggal Pelaporan",
        "Intensitas Curah Hujan",
        "Keterangan"
    ];

    const workSheetName = "Data Curah Hujan";
    // const filePath = './../../../../public/uploads/excel/excel-from-js.xlsx';

    let _path = uploadPath;
    _path = _path + 'excel/' + 'Export-Data-Curah-Hujan.xlsx';
    const filePath = path.join(__dirname + _path);
    exportRainFallToExcel(mRainFall, workSheetColumnNames, workSheetName, filePath);

    res.download(filePath);
    // res.json({status: true, desc: "Download success!"})
  }
};
