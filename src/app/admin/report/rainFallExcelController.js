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
  // List
  list: async (req, res) => {
    const mRainFall = await RainFall.findAll({
      attributes: ["id", "city_id", "district_id", "village_id", "location_tool", "report_time", "report_date", "rainfall_intensity_rate", "desc", "createdAt"],
      include: [
        {
          model: City,
          as: "cityData",
          attributes: ["name"]
        }
      ],
    });
    res.json(mRainFall);
  },
  // Datatable
  data: async (req, res) => {
    if (!(await req.user.hasAccess(_module, "view"))) {
      return error(res).permissionError();
    }

    var dataTableObj = await datatable(req.body);
    dataTableObj.include = [
      {
        model: City,
        as: "cityData",
        attributes: ["name"]
      },
      {
        model: District,
        as: "districtData",
        attributes: ["name"]
      },
      {
        model: Village,
        as: "villageData",
        attributes: ["name"]
      }
    ];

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

    for(let i = 0; i < modules.rows.length; i++){
      modules.rows[i].city_id = modules.rows[i].cityData.name;
      modules.rows[i].district_id = modules.rows[i].districtData.name;
      modules.rows[i].village_id = modules.rows[i].villageData.name;
    }

    // console.log("TEST DATA ====================" + util.inspect(modules, {showHidden: false, depth: null}))
    // console.log("TEST DATA ===========" + JSON.stringify({items: modules.rows}))
    res.json({
      recordsFiltered: modules.count,
      recordsTotal: count,
      items: modules.rows,
    });

  },
  // Get One Row require ID
  get: async (req, res) => {
    if (!(await req.user.hasAccess(_module, "view"))) {
      return error(res).permissionError();
    }

    const validation = validationResult(req);
    if (!validation.isEmpty()) {
      return error(res).validationError(validation.array());
    }

    const mRainFall = await RainFall.findByPk(req.query.id);
    res.json(mRainFall);
  },
  // Validation
  validate: (type) => {
    let mRainFall = null;
    const ruleId = query("id")
      .trim()
      .notEmpty()
      .isUUID()
      .custom(async (value) => {
        mRainFall = await RainFall.findByPk(value);
        if (!mRainFall) {
          return Promise.reject("Data not found!");
        }
      });

    switch (type) {
      case "get":
        {
          return [ruleId];
        }
        break;
    }
  },
  generate: async (req, res) => {
    const mRainFall = await RainFall.findAll({
        attributes: ["city_id", "district_id", "village_id", "location_tool", "report_time", "report_date", "rainfall_intensity_rate", "desc"],
        include: [
          {
            model: City,
            as: "cityData",
            attributes: ["name"]
          },
          {
            model: District,
            as: "districtData",
            attributes: ["name"]
          },
          {
            model: Village,
            as: "villageData",
            attributes: ["name"]
          }
        ],
    });
    console.log(mRainFall[0].cityData.name);
    const rainFalls = [
        {
            city_id: '3173',
            district_id: '317308',
            village_id: '3173081005',
            location_tool: 'Test',
            report_time: '15.00 WIB',
            report_date: '2021-02-10',
            rainfall_intensity_rate: '120',
            desc: 'Test'
        }
    ];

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
    _path = _path + 'excel/' + 'rainfall-excel.xlsx';
    const filePath = path.join(__dirname + _path);
    exportRainFallToExcel(mRainFall, workSheetColumnNames, workSheetName, filePath);

    res.download(filePath);
    // res.json({status: true, desc: "Download success!"})
  }
};
