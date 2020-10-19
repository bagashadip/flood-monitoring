const _module = "document";
const _ = require("lodash");
const { body, query, validationResult } = require("express-validator");
const Sequelize = require("sequelize");
const error = require("../../../util/errors");
const datatable = require("../../../util/datatable");
const { Document } = require("../../../models/model");

module.exports = {
  // List
  list: async (req, res) => {
    const mDocument = await Document.findAll({
      attributes: ["id", "title", "document_name", "category", "document_file"],
    });
    res.json(mDocument);
  },
  // Datatable
  data: async (req, res) => {
    var dataTableObj = await datatable(req.body);
    var count = await Document.count();
    var modules = await Document.findAndCountAll(dataTableObj);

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

    const mDocument = await Document.findByPk(req.query.id);
    res.json(mDocument);
  },

  // Validation
  validate: (type) => {
    let mDocument = null;
    const ruleId = query("id")
      .trim()
      .notEmpty()
      .isUUID()
      .custom(async (value) => {
        mDocument = await Document.findByPk(value);
        if (!mDocument) {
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
