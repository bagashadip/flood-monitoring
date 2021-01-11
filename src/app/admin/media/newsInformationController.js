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
      attributes: ["id", "title", "news_detail", "category", "news_image", "news_date", "news_url", "tags", "status", "createdAt"],
    });
    res.json(mNewsInformation);
  },
  // Datatable
  data: async (req, res) => {
    if (!(await req.user.hasAccess(_module, "view"))) {
      return error(res).permissionError();
    }

    var dataTableObj = await datatable(req.body);
    var count = await NewsInformation.count();
    var modules = await NewsInformation.findAndCountAll(
      dataTableObj,
    );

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

    const mNewsInformation = await NewsInformation.findByPk(req.query.id);
    res.json(mNewsInformation);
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

    const newsInformation = await new NewsInformation({
      ...req.body,
      createdBy: req.user.id,
    }).save();

    res.json({ status: true, id: newsInformation.id });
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

    await NewsInformation.update(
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

    await NewsInformation.destroy({
      where: {
        id: req.query.id,
      },
    });
    res.send({ status: true });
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
    const ruleTitle = body("title").trim().notEmpty();
    const ruleCategory = body("category").trim().notEmpty();
    const ruleNewsDetail = body("news_detail").trim().notEmpty();
    const ruleStatus = body("status").trim().notEmpty();
    const ruleNewsDate = body("news_date").trim().notEmpty();
    const ruleNewsUrl = body("news_url");
    const ruleNewsImage = body("news_image");

    switch (type) {
      case "create":
        {
          return [
            ruleTitle,
            ruleCategory,
            ruleNewsDetail,
            ruleStatus,
            ruleNewsDate,
            ruleNewsUrl,
            ruleNewsImage
            // ruleNewsDate
          ];
        }
        break;
      case "update":
        {
          return [
            ruleId,
            ruleTitle.optional(),
            ruleCategory.optional(),
            ruleNewsDetail.optional(),
            ruleStatus.optional(),
            ruleNewsUrl.optional(),
            ruleNewsDate.optional(),
            ruleNewsImage.optional()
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
