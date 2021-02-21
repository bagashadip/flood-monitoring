const _module = "rain-fall";
const _ = require("lodash");
const { body, query, validationResult } = require("express-validator");
const Sequelize = require("sequelize");
const error = require("../../../util/errors");
const datatable = require("../../../util/datatable");
const { RainFall, City, District, Village, UserRole } = require("../../../models/model");
const util = require('util')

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
    console.log("TESTTT======== " + mUserRole.roles[0])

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
  // Create
  create: async (req, res) => {
    if (!(await req.user.hasAccess(_module, "create"))) {
      return error(res).permissionError();
    }

    const validation = validationResult(req);
    if (!validation.isEmpty()) {
      return error(res).validationError(validation.array());
    }

    const rainFall = await new RainFall({
      ...req.body,
      createdBy: req.user.id,
    }).save();

    res.json({ status: true, id: rainFall.id });
  },
  // Update
  update: async (req, res) => {
    if (!(await req.user.hasAccess(_module, "update"))) {
      return error(res).permissionError();
    }

    const validation = validationResult(req);
    if (!validation.isEmpty()) {
      return error(res).validationError(validation.array());
    }

    await RainFall.update(
      { ...req.body, updatedBy: req.user.id },
      { where: { id: req.query.id } }
    );

    res.send({ status: true });
  },
  // Delete
  delete: async (req, res) => {
    if (!(await req.user.hasAccess(_module, "delete"))) {
      return error(res).permissionError();
    }

    const validation = validationResult(req);
    if (!validation.isEmpty()) {
      return error(res).validationError(validation.array());
    }

    await RainFall.destroy({
      where: {
        id: req.query.id,
      },
    });
    res.send({ status: true });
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
    // const ruleCityId = body("city_id").notEmpty();
    // const ruleDistrictId = body("district_id").notEmpty();
    // const ruleVillageId = body("village_id").notEmpty();
    const ruleReportTime = body("report_time").notEmpty();
    const ruleReportDate = body("report_date").notEmpty();
    const ruleRainfallIntensityRate = body("rainfall_intensity_rate").notEmpty();
    const ruleDesc = body("desc");

    switch (type) {
      case "create":
        {
          return [
            ruleReportTime,
            ruleReportDate,
            ruleRainfallIntensityRate,
            ruleDesc
            // ruleNewsDate
          ];
        }
        break;
      case "update":
        {
          return [
            ruleId,
            ruleReportTime.optional(),
            ruleReportDate.optional(),
            ruleRainfallIntensityRate.optional(),
            ruleDesc.optional()
          ];
        }
        break;
      case "get":
        {
          return [ruleId];
        }
        break;
      case "delete":
        {
          return [ruleId];
        }
        break;
    }
  },
};
