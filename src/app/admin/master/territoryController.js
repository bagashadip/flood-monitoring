const _module = "rain-fall";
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
  listDistrict: async (req, res) => {
    const mDistrict = await District.findAll({
      attributes: ["id", "name"],
    });
    res.json(mDistrict);
  },
  listVillage: async (req, res) => {
    const mVillage = await Village.findAll({
      attributes: ["id", "name"],
    });
    res.json(mVillage);
  },
};
