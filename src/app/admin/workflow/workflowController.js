const _module = "workflow";
const _ = require("lodash");
const { body, query, validationResult } = require("express-validator");
const Sequelize = require("sequelize");
const error = require("../../../util/errors");
const datatable = require("../../../util/datatable");
const { Workflow } = require("../../../models/model");

module.exports = {
  // List
  list: async (req, res) => {
    const mWorkflow = await Workflow.findAll({
      attributes: ["id", "slug", "name"],
    });
    res.json(mWorkflow);
  },
  // Datatable
  data: async (req, res) => {
    if (!(await req.user.hasAccess(_module, "view"))) {
      return error(res).permissionError();
    }

    var dataTableObj = await datatable(req.body);
    var count = await Workflow.count();
    var workflows = await Workflow.findAndCountAll(dataTableObj);

    res.json({
      recordsFiltered: workflows.count,
      recordsTotal: count,
      items: workflows.rows,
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

    const mWorkflow = await Workflow.findByPk(req.query.id);
    res.json(mWorkflow);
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

    const workflow = await new Workflow({
      ...req.body,
      createdBy: req.user.id,
    }).save();

    res.json({ status: true, id: workflow.id });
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

    await Workflow.update(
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

    await Workflow.destroy({
      where: {
        id: req.query.id,
      },
    });
    res.send({ status: true });
  },
  // Validation
  validate: (type) => {
    let mWorkflow = null;
    const ruleId = query("id")
      .trim()
      .notEmpty()
      .isUUID()
      .custom(async (value) => {
        mWorkflow = await Workflow.findByPk(value);
        if (!mWorkflow) {
          return Promise.reject("Data not found!");
        }
      });
    const ruleName = body("name").trim().notEmpty();
    const ruleSlug = body("slug").trim().notEmpty().isSlug();

    switch (type) {
      case "create":
        {
          return [
            ruleSlug.custom((value) => {
              return Workflow.findOne({
                where: {
                  slug: {
                    [Sequelize.Op.iLike]: value,
                  },
                },
              }).then((res) => {
                if (res) {
                  return Promise.reject("Slug already exists!");
                }
              });
            }),
            ruleName,
          ];
        }
        break;
      case "update":
        {
          return [
            ruleId,
            ruleSlug.optional().custom(async (value) => {
              const slugExists = await Workflow.findOne({
                where: {
                  slug: {
                    [Sequelize.Op.iLike]: value,
                  },
                  id: {
                    [Sequelize.Op.ne]: mWorkflow.id,
                  },
                },
              });
              if (slugExists) {
                return Promise.reject("Slug already exists!");
              }
            }),
            ruleName.optional(),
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
