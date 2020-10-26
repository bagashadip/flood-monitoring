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
    if (!(await req.user.hasAccess(_module, "view"))) {
      return error(res).permissionError();
    }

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
    if (!(await req.user.hasAccess(_module, "view"))) {
      return error(res).permissionError();
    }

    const validation = validationResult(req);
    if (!validation.isEmpty()) {
      return error(res).validationError(validation.array());
    }

    const mFaq = await Faq.findByPk(req.query.id);
    res.json(mFaq);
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

    const faq = await new Faq({
      ...req.body,
      createdBy: req.user.id,
    }).save();

    res.json({ status: true, id: faq.id });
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

    await Faq.update(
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

    await Faq.destroy({
      where: {
        id: req.query.id,
      },
    });
    res.send({ status: true });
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
    const ruleTitle = body("title").trim().notEmpty();
    const ruleContent = body("content").trim().notEmpty();
    const ruleFaqCategory = body("faq_category").trim().notEmpty();

    switch (type) {
      case "create":
        {
          return [
            ruleTitle,
            ruleContent,
            ruleFaqCategory
          ];
        }
        break;
      case "update":
        {
            return [
                ruleId,
                ruleTitle.optional(),
                ruleContent.optional(),
                ruleFaqCategory.optional()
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
