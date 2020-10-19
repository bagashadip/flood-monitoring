const _module = "workflow-process";
const { merge } = require("lodash");
const { body, query, validationResult } = require("express-validator");
const Sequelize = require("sequelize");
const error = require("../../../util/errors");
const datatable = require("../../../util/datatable");
const { WorkflowProcess, Role } = require("../../../models/model");

module.exports = {
  // Datatable
  data: async (req, res) => {
    if (!(await req.user.hasAccess(_module, "view"))) {
      return error(res).permissionError();
    }

    var dataTableObj = await datatable(req.body, {
      onColumn: [
        {
          column: "roleName",
          model: "role",
          field: "name",
        },
      ],
    });
    var count = await WorkflowProcess.count();

    var workflowProcesses = await WorkflowProcess.findAndCountAll({
      ...dataTableObj,
      include: [
        {
          model: Role,
          attributes: [],
        },
      ],
    });

    res.json({
      recordsFiltered: workflowProcesses.count,
      recordsTotal: count,
      items: workflowProcesses.rows,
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

    const mWorkflowProcess = await WorkflowProcess.findByPk(req.query.id);
    res.json(mWorkflowProcess);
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

    const workflowProcess = await new WorkflowProcess({
      ...req.body,
      createdBy: req.user.id,
    }).save();

    res.json({ status: true, id: workflowProcess.id });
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

    await WorkflowProcess.update(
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

    await WorkflowProcess.destroy({
      where: {
        id: req.query.id,
      },
    });
    res.send({ status: true });
  },
  // Validation
  validate: (type) => {
    let mWorkflowProcess = null;
    const ruleId = query("id")
      .trim()
      .notEmpty()
      .isUUID()
      .custom(async (value) => {
        mWorkflowProcess = await WorkflowProcess.findByPk(value);
        if (!mWorkflowProcess) {
          return Promise.reject("Data not found!");
        }
      });
    const ruleWorkflowId = body("workflowId").trim().notEmpty().isUUID();
    const ruleName = body("name").trim().notEmpty();
    const ruleRoleId = body("roleId").trim().notEmpty().isUUID();

    switch (type) {
      case "create":
        {
          return [
            ruleWorkflowId,
            ruleRoleId.custom((value, { req }) => {
              return WorkflowProcess.findOne({
                where: {
                  roleId: value,
                  workflowId: req.body.workflowId,
                },
              }).then((res) => {
                if (res) {
                  return Promise.reject("Role already exists!");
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
            ruleWorkflowId.optional(),
            ruleRoleId.optional().custom(async (value, { req }) => {
              const roleExists = await WorkflowProcess.findOne({
                where: {
                  roleId: value,
                  workflowId: req.body.workflowId,
                  id: {
                    [Sequelize.Op.ne]: mWorkflowProcess.id,
                  },
                },
              });
              if (roleExists) {
                return Promise.reject("Role already exists!");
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
