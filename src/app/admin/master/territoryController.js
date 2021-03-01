const _module = "territory";
const _ = require("lodash");
const { body, query, validationResult } = require("express-validator");
const Sequelize = require("sequelize");
const error = require("../../../util/errors");
const datatable = require("../../../util/datatable");
const { City, District, Village } = require("../../../models/model");

module.exports = {
  // List
  listCity: async (req, res) => {
    const mCity = await City.findAll({
      attributes: ["id", "name"],
    });
    res.json(mCity);
  },
  // Get City By Id
  getCityById: async (req, res) => {
    if (!(await req.user.hasAccess(_module, "view"))) {
      return error(res).permissionError();
    }

    const validation = validationResult(req);
    if (!validation.isEmpty()) {
      return error(res).validationError(validation.array());
    }

    const mCity = await City.findByPk(req.query.id);
    res.json(mCity);
  },
  listDistrict: async (req, res) => {
    const mDistrict = await District.findAll({
      attributes: ["id", "name"],
    });
    res.json(mDistrict);
  },
  // Get District By Id
  getDistrictById: async (req, res) => {
    if (!(await req.user.hasAccess(_module, "view"))) {
      return error(res).permissionError();
    }

    const validation = validationResult(req);
    if (!validation.isEmpty()) {
      return error(res).validationError(validation.array());
    }

    const mDistrict = await District.findByPk(req.query.id);
    res.json(mDistrict);
  },
  listVillage: async (req, res) => {
    const mVillage = await Village.findAll({
      attributes: ["id", "name"],
      order: [
        ['name', 'ASC']
      ]
    });
    res.json(mVillage);
  },
  // Get Village By Id
  getVillageById: async (req, res) => {
    if (!(await req.user.hasAccess(_module, "view"))) {
      return error(res).permissionError();
    }

    const validation = validationResult(req);
    if (!validation.isEmpty()) {
      return error(res).validationError(validation.array());
    }

    const mVillage = await Village.findByPk(req.query.id);
    res.json(mVillage);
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
    const ruleCityId = query("city_id").trim().notEmpty().optional();
    const ruleDistrictId = query("district_id").trim().notEmpty().optional();
    const ruleVillageId = query("village_id").trim().notEmpty().optional();

    switch (type) {
      case "getCityById":
        {
          return [ruleCityId];
        }
      break;
      case "getDistrictById":
        {
          return [ruleDistrictId];
        }
      break;
      case "getVillageById":
        {
          return [ruleVillageId];
        }
      break;
    }
  },
};
