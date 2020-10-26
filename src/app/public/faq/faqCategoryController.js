const _module = "faq-category";
const _ = require("lodash");
const { body, query, validationResult } = require("express-validator");
const Sequelize = require("sequelize");
const error = require("../../../util/errors");
const datatable = require("../../../util/datatable");
const { FaqCategory } = require("../../../models/model");

module.exports = {
  // List
  list: async (req, res) => {
    const mFaqCategory = await FaqCategory.findAll({
      attributes: ["id", "slug", "name", "disaster_category", "createdAt"],
    });
    res.json(mFaqCategory);
  },
  // Datatable
  data: async (req, res) => {
    var dataTableObj = await datatable(req.body);
    var count = await FaqCategory.count();
    var modules = await FaqCategory.findAndCountAll(dataTableObj);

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

    const mFaqCategory = await FaqCategory.findByPk(req.query.id);
    res.json(mFaqCategory);
  },
  // Validation
  validate: (type) => {
    let mFaqCategory = null;
    const ruleId = query("id")
      .trim()
      .notEmpty()
      .isUUID()
      .custom(async (value) => {
        mFaqCategory = await FaqCategory.findByPk(value);
        if (!mFaqCategory) {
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
