const _module = "news-information";
const _ = require("lodash");
const { body, query, validationResult } = require("express-validator");
const Sequelize = require("sequelize");
const error = require("../../../util/errors");
const datatable = require("../../../util/datatable");
const { NewsInformation } = require("../../../models/model");

module.exports = {
  // List
  list: async (req, res) => {
    const mNewsInformation = await NewsInformation.findAll({
      attributes: ["id", "title", "news_detail", "category", "news_image", "tags", "status", "createdAt"],
    });
    res.json(mNewsInformation);
  },
  // Datatable
  data: async (req, res) => {
    var dataTableObj = await datatable(req.body);
    var count = await NewsInformation.count();
    var modules = await NewsInformation.findAndCountAll(dataTableObj);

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

    const mNewsInformation = await NewsInformation.findByPk(req.query.id);
    res.json(mNewsInformation);
  },

  // Validation
  validate: (type) => {
    let mNewsInformation = null;
    const ruleId = query("id")
      .trim()
      .notEmpty()
      .isUUID()
      .custom(async (value) => {
        mNewsInformation = await NewsInformation.findByPk(value);
        if (!mNewsInformation) {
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
