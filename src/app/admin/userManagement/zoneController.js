const _module = "zone";
const _ = require("lodash");
const { body, query, validationResult } = require("express-validator");
const Sequelize = require("sequelize");
const error = require("../../../util/errors");
const datatable = require("../../../util/datatable");
const { Zone } = require("../../../models/model");

module.exports = {
  // Datatable
  data: async (req, res) => {
    if (!(await req.user.hasAccess(_module, "view"))) {
      return error(res).permissionError();
    }

    var dataTableObj = await datatable(req.body);
    var count = await Zone.count();
    var zones = await Zone.findAndCountAll(dataTableObj);

    res.json({
      recordsFiltered: zones.count,
      recordsTotal: count,
      items: zones.rows,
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

    const mZone = await Zone.findByPk(req.query.id);
    res.json(mZone);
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

    const zone = await new Zone({
      ...req.body,
      createdBy: req.user.id,
    }).save();

    res.json({ status: true, id: zone.id });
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

    await Zone.update(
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

    await Zone.destroy({
      where: {
        id: req.query.id,
      },
    });
    res.send({ status: true });
  },
  // Validation
  validate: (type) => {
    let mZone = null;
    const ruleId = query("id")
      .trim()
      .notEmpty()
      .isUUID()
      .custom(async (value) => {
        mZone = await Zone.findByPk(value);
        if (!mZone) {
          return Promise.reject("Data not found!");
        }
      });
    const ruleName = body("name").trim().notEmpty();
    const ruleCode = body("code").trim().notEmpty();
    const rulePhone = body("phone").trim().optional();
    const ruleLat = body("lat").optional({ checkFalsy: true }).isDecimal();
    const ruleLng = body("lng").optional({ checkFalsy: true }).isDecimal();

    switch (type) {
      case "create":
        {
          return [
            ruleCode.custom((value) => {
              return Zone.findOne({
                where: {
                  code: {
                    [Sequelize.Op.iLike]: value,
                  },
                },
              }).then((res) => {
                if (res) {
                  return Promise.reject("Code already exists!");
                }
              });
            }),
            ruleName,
            rulePhone,
            ruleLat,
            ruleLng,
          ];
        }
        break;
      case "update":
        {
          return [
            ruleId,
            ruleCode.optional().custom(async (value) => {
              const codeExists = await Zone.findOne({
                where: {
                  code: {
                    [Sequelize.Op.iLike]: value,
                  },
                  id: {
                    [Sequelize.Op.ne]: mZone.id,
                  },
                },
              });
              if (codeExists) {
                return Promise.reject("Code already exists!");
              }
            }),
            ruleName.optional(),
            rulePhone,
            ruleLat,
            ruleLng,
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
