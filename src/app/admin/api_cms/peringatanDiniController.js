const _module = "peringatan-dini";
const _ = require("lodash");
const { body, query, validationResult } = require("express-validator");
const Sequelize = require("sequelize");
const error = require("../../../util/errors");
const datatable = require("../../../util/datatable");
const { PeringatanDini } = require("../../../models/model");

module.exports = {
  // List
  list: async (req, res) => {
    const mPeringatanDini = await PeringatanDini.findAll({
      attributes: ["id", "title", "text"],
    });
    res.json(mPeringatanDini);
  },
  // Datatable
  data: async (req, res) => {
    if (!(await req.user.hasAccess(_module, "view"))) {
      return error(res).permissionError();
    }

    var dataTableObj = await datatable(req.body);
    var count = await PeringatanDini.count();
    var modules = await PeringatanDini.findAndCountAll(dataTableObj);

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

    const mPeringatanDini = await PeringatanDini.findByPk(req.query.id);
    res.json(mPeringatanDini);
  },
  // Create
  create: async (req, res) => {
    if (!(await req.user.hasAccess(_module, "create"))) {
      return error(res).permissionError();
    }

    console.log(req.headers.authorization);

    const validation = validationResult(req);
    if (!validation.isEmpty()) {
      return error(res).validationError(validation.array());
    }

    const pDini = await new PeringatanDini({
      ...req.body,
      createdBy: req.user.id,
    }).save();

    res.json({ status: true, id: pDini.id });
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

    await PeringatanDini.update(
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

    await PeringatanDini.destroy({
      where: {
        id: req.query.id,
      },
    });
    res.send({ status: true });
  },
  // Validation
  validate: (type) => {
    let mPeringatanDini = null;
    const ruleId = query("id")
      .trim()
      .notEmpty()
      .isUUID()
      .custom(async (value) => {
        mPeringatanDini = await PeringatanDini.findByPk(value);
        if (!mPeringatanDini) {
          return Promise.reject("Data not found!");
        }
      });
    const ruleTitle = body("title").trim().notEmpty();
    const ruleText = body("text").trim().notEmpty();

    switch (type) {
      case "create":
        {
          return [
            ruleTitle,
            ruleText
          ];
        }
        break;
      case "update":
        {
          return [
            ruleId,
            ruleTitle.optional(),
            ruleText.optional()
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
