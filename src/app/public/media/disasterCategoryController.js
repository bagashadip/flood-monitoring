const _module = "disaster-category";
const _ = require("lodash");
const { body, query, validationResult } = require("express-validator");
const Sequelize = require("sequelize");
const error = require("../../../util/errors");
const datatable = require("../../../util/datatable");
const { DisasterCategory } = require("../../../models/model");

module.exports = {
  // List
  list: async (req, res) => {
    const mDisasterCategory = await DisasterCategory.findAll({
      attributes: ["id", "slug", "name"],
    });
    res.json(mDisasterCategory);
  },
  // Datatable
  data: async (req, res) => {
    var dataTableObj = await datatable(req.body);
    var count = await DisasterCategory.count();
    var modules = await DisasterCategory.findAndCountAll(dataTableObj);

    res.json({
      recordsFiltered: modules.count,
      recordsTotal: count,
      items: modules.rows,
    });
  },
  // Get One Row require ID
  get: async (req, res) => {
    const validation = validationResult(req);
    if (!validation.isEmpty()) {
      return error(res).validationError(validation.array());
    }

    const mDisasterCategory = await DisasterCategory.findByPk(req.query.id);
    res.json(mDisasterCategory);
  },
  // Validation
  validate: (type) => {
    let mDisasterCategory = null;
    const ruleId = query("id")
      .trim()
      .notEmpty()
      .isUUID()
      .custom(async (value) => {
        mDisasterCategory = await DisasterCategory.findByPk(value);
        if (!mDisasterCategory) {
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
};
