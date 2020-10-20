const _module = "document";
const _ = require("lodash");
const { body, query, validationResult } = require("express-validator");
const Sequelize = require("sequelize");
const error = require("../../../util/errors");
const datatable = require("../../../util/datatable");
const { Document, DisasterCategory, File } = require("../../../models/model");

module.exports = {
  // List
  list: async (req, res) => {
    const mDocument = await Document.findAll({
      attributes: ["id", "title", "document_name", "category", "document_file", "createdAt", "updatedAt"],
      include: [
        {
            model: DisasterCategory,
            as: "categoryName",
            attributes: ["name"],
        },
        {
          model: File,
          as: "documentPath",
          attributes: ["name", "path"]
        }
      ],
    });

    const mDisasterCategory = await DisasterCategory.findAll({
        attributes: ["name"],
    });

    res.json({categories: Array.from(mDisasterCategory, x => x.name),items: mDocument});
  },
  // Datatable
  data: async (req, res) => {
    var dataTableObj = await datatable(req.body);
    var count = await Document.count();
    var modules = await Document.findAndCountAll(dataTableObj);
    const mDisasterCategory = await DisasterCategory.findAll({
      attributes: ["name"],
    });

    for(let i = 0; i < modules.rows.length; i++){
      const mDoc = await File.findAll({
        where: {
            id: modules.rows[i].document_file
        },
        attributes: ["name", "path"]
      });
      const mDisasterCategory = await DisasterCategory.findOne({
        attributes: ["name"],
        where: {
            slug: modules.rows[i].category
        }
      });
      modules.rows[i].document_file = mDoc;
      modules.rows[i].category = mDisasterCategory.name;
    }

    res.json({
      recordsFiltered: modules.count,
      recordsTotal: count,
      categories: Array.from(mDisasterCategory, x => x.name),
      items: modules.rows,
    });
  },
  // Get One Row require ID
  get: async (req, res) => {
    const validation = validationResult(req);
    if (!validation.isEmpty()) {
      return error(res).validationError(validation.array());
    }

    const mDocument = await Document.findOne({
      where: {
          id: req.query.id
      },
      include: [
          {
              model: DisasterCategory,
              as: "categoryName",
              attributes: ["name"],
          },
          {
              model: File,
              as: "documentPath",
              attributes: ["name", "path"],
          }
      ],
    });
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
