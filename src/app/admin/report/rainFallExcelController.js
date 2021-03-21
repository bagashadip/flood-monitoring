const _module = "rain-fall-export";
const _ = require("lodash");
const { body, query, validationResult } = require("express-validator");
const Sequelize = require("sequelize");
const error = require("../../../util/errors");
const datatable = require("../../../util/datatable");
const { RainFall, UserRole } = require("../../../models/model");
const util = require('util');
const uploadPath = "./../../../../public/uploads/";
const exportRainFallToExcel = require('../../report/excel/exportService');
const path = require("path");
const moment = require("moment");
const Op = Sequelize.Op;


module.exports = {
  // Create
  exportFilter: async (req, res) => {
    let mRainFall;
    let listVillage = req.query.filter_villages;
    let startDate = req.query.start_date;
    let endDate = req.query.end_date;
    if(startDate === 'undefined' || endDate === 'undefined'){
      return error(res).validationError('Tanggal harus diisi');
    }
    console.log(startDate)
    if(listVillage[0] == 'all'){
        mRainFall = await RainFall.findAll({
          attributes: ["city_name", "district_name", "village_name", "village_id", "location_tool", "report_time", "report_date", "rainfall_intensity_rate", "desc"],
          where: {
            report_date: {
              [Op.between]: [moment(startDate, 'YYYY-MM-DD').format('YYYY-MM-DD'), moment(endDate, 'YYYY-MM-DD').format('YYYY-MM-DD')]
            }
          }
        });
    }else{
      mRainFall = await RainFall.findAll({
        attributes: ["city_name", "district_name", "village_name", "village_id", "location_tool", "report_time", "report_date", "rainfall_intensity_rate", "desc"],
        where: {
          village_id: listVillage[0].split(','),
          report_date: {
            [Op.between]: [moment(startDate, 'YYYY-MM-DD').format('YYYY-MM-DD'), moment(endDate, 'YYYY-MM-DD').format('YYYY-MM-DD')]
          }
        }
      });
    }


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
    // res.json({ status: true, data: exp });
  },
  // Datatable
  data: async (req, res) => {
    if (!(await req.user.hasAccess(_module, "view"))) {
      return error(res).permissionError();
    }

    var dataTableObj = await datatable(req.body);

    // console.log(dataTableObj);
    const mUserRole = await UserRole.findOne({
      where: {
        userId: req.user.id
      }
    });

    let checkRole = mUserRole.roles.includes("admin-curah-hujan");
    if(checkRole){
      dataTableObj.where = {createdBy: req.user.id};
    }

    var count = await RainFall.count();
    var modules = await RainFall.findAndCountAll(
      dataTableObj,
    );

    res.json({
      recordsFiltered: modules.count,
      recordsTotal: count,
      items: modules.rows,
    });

  },
  generate: async (req, res) => {
    // if (!(await req.user.hasAccess(_module, "create"))) {
    //   return error(res).permissionError();
    // }

    const validation = validationResult(req);
    if (!validation.isEmpty()) {
      return error(res).validationError(validation.array());
    }

    const mRainFall = await RainFall.findAll({
        attributes: ["city_name", "district_name", "village_name", "village_id", "location_tool", "report_time", "report_date", "rainfall_intensity_rate", "desc"],
    });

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
  },
};
