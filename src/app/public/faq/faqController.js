const _module = "faq";
const _ = require("lodash");
const { body, query, validationResult } = require("express-validator");
const Sequelize = require("sequelize");
const error = require("../../../util/errors");
const datatable = require("../../../util/datatable");
const { Faq } = require("../../../models/model");

module.exports = {
  // List
  list: async (req, res) => {
    const mFaq = await Faq.findAll({
      attributes: ["id", "title", "content", "faq_category", "createdAt"],
    });
    res.json(mFaq);
  },
  // Datatable
  data: async (req, res) => {
    var dataTableObj = await datatable(req.body);
    var count = await Faq.count();
    var modules = await Faq.findAndCountAll(dataTableObj);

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

    const mFaq = await Faq.findByPk(req.query.id);
    res.json(mFaq);
  },
  // Validation
  validate: (type) => {
    let mFaq = null;
    const ruleId = query("id")
      .trim()
      .notEmpty()
      .isUUID()
      .custom(async (value) => {
        mFaq = await Faq.findByPk(value);
        if (!mFaq) {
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
