const _module = "disaster-category";
const _ = require("lodash");
const { body, query, validationResult } = require("express-validator");
const Sequelize = require("sequelize");
const error = require("../../../util/errors");
const datatable = require("../../../util/datatable");
const { DisasterCategory } = require("../../../models/model");

module.exports = {
  // List
  list: async (req, res) => {
    const mDisasterCategory = await DisasterCategory.findAll({
      attributes: ["id", "slug", "name"],
    });
    res.json(mDisasterCategory);
  },
  // Datatable
  data: async (req, res) => {
    if (!(await req.user.hasAccess(_module, "view"))) {
      return error(res).permissionError();
    }

    var dataTableObj = await datatable(req.body);
    var count = await DisasterCategory.count();
    var modules = await DisasterCategory.findAndCountAll(dataTableObj);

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

    const mDisasterCategory = await DisasterCategory.findByPk(req.query.id);
    res.json(mDisasterCategory);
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

    const disasterCategory = await new DisasterCategory({
      ...req.body,
      createdBy: req.user.id,
    }).save();

    res.json({ status: true, id: disasterCategory.id });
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

    await DisasterCategory.update(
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

    await DisasterCategory.destroy({
      where: {
        id: req.query.id,
      },
    });
    res.send({ status: true });
  },
  // Validation
  validate: (type) => {
    let mDisasterCategory = null;
    const ruleId = query("id")
      .trim()
      .notEmpty()
      .isUUID()
      .custom(async (value) => {
        mDisasterCategory = await DisasterCategory.findByPk(value);
        if (!mDisasterCategory) {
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
              return DisasterCategory.findOne({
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
              const slugExists = await DisasterCategory.findOne({
                where: {
                  slug: {
                    [Sequelize.Op.iLike]: value,
                  },
                  id: {
                    [Sequelize.Op.ne]: mDisasterCategory.id,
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
