const _module = "news-information";
const _ = require("lodash");
const { body, query, validationResult } = require("express-validator");
const Sequelize = require("sequelize");
const error = require("../../../util/errors");
const datatable = require("../../../util/datatable");
const { NewsInformation, DisasterCategory, File } = require("../../../models/model");

module.exports = {
  // List
  list: async (req, res) => {
    const mNewsInformation = await NewsInformation.findAll({
      attributes: ["id", "title", "news_detail", "category", "news_image", "tags", "status", "news_date", "createdAt", "updatedAt"],
      include: [
        {
            model: DisasterCategory,
            as: "categoryName",
            attributes: ["name"],
        },
        {
            model: File,
            as: "imagePath",
            attributes: ["name", "path"],
        },
      ],
      order: [
        ['createdAt', 'DESC']
      ]
    });

    const mDisasterCategory = await DisasterCategory.findAll({
        attributes: ["name"],
    });
    // res.json(mNewsInformation);
    res.json({categories: Array.from(mDisasterCategory, x => x.name),items: mNewsInformation});
  },
  // Datatable
  data: async (req, res) => {
    var dataTableObj = await datatable(req.body);
    var count = await NewsInformation.count();
    var modules = await NewsInformation.findAndCountAll(dataTableObj);
    const mDisasterCategory = await DisasterCategory.findAll({
      attributes: ["name"],
    });

    for(let i = 0; i < modules.rows.length; i++){
      const mImage = await File.findAll({
        where: {
            id: modules.rows[i].news_image
        },
        attributes: ["name", "path"]
      });
      const mDisasterCategory = await DisasterCategory.findOne({
        attributes: ["name"],
        where: {
            slug: modules.rows[i].category
        }
      });
      modules.rows[i].news_image = mImage;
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

    const mNewsInformation = await NewsInformation.findOne({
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
            as: "imagePath",
            attributes: ["name", "path"],
        }
      ],
    });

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
