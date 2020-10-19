const _module = "workflow-process";
const { merge } = require("lodash");
const { body, query, validationResult } = require("express-validator");
const Sequelize = require("sequelize");
const error = require("../../../util/errors");
const datatable = require("../../../util/datatable");
const { WorkflowProcessStatus } = require("../../../models/model");

module.exports = {
  // Datatable
  data: async (req, res) => {
    if (!(await req.user.hasAccess(_module, "view"))) {
      return error(res).permissionError();
    }

    var dataTableObj = await datatable(req.body);
    var count = await WorkflowProcessStatus.count();

    var workflowProcessStatuses = await WorkflowProcessStatus.findAndCountAll(
      dataTableObj
    );

    res.json({
      recordsFiltered: workflowProcessStatuses.count,
      recordsTotal: count,
      items: workflowProcessStatuses.rows,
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

    const mWorkflowProcessStatus = await WorkflowProcessStatus.findByPk(
      req.query.id
    );
    res.json(mWorkflowProcessStatus);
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

    const workflowProcessStatus = await new WorkflowProcessStatus({
      ...req.body,
      createdBy: req.user.id,
    }).save();

    res.json({ status: true, id: workflowProcessStatus.id });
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

    await WorkflowProcessStatus.update(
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

    await WorkflowProcessStatus.destroy({
      where: {
        id: req.query.id,
      },
    });
    res.send({ status: true });
  },
  // Validation
  validate: (type) => {
    let mWorkflowProcessStatus = null;
    const ruleId = query("id")
      .trim()
      .notEmpty()
      .isUUID()
      .custom(async (value) => {
        mWorkflowProcessStatus = await WorkflowProcessStatus.findByPk(value);

        if (!mWorkflowProcessStatus) {
          return Promise.reject("Data not found!");
        }
      });
    const ruleWorkflowProcessId = body("workflowProcessId")
      .trim()
      .notEmpty()
      .isUUID();
    const ruleStatus = body("status").trim().notEmpty();

    switch (type) {
      case "create":
        {
          return [
            ruleWorkflowProcessId,
            ruleStatus.custom((value, { req }) => {
              //   console.log("Fire");
              return WorkflowProcessStatus.findOne({
                where: {
                  status: value,
                  workflowProcessId: req.body.workflowProcessId,
                },
              }).then((res) => {
                if (res) {
                  return Promise.reject("Status " + value + " already exists!");
                }

                return true;
              });
            }),
          ];
        }
        break;
      case "update":
        {
          return [
            ruleId,
            ruleWorkflowProcessId.optional(),
            ruleStatus.optional().custom(async (value, { req }) => {
              const roleExists = await WorkflowProcessStatus.findOne({
                where: {
                  status: value,
                  workflowProcessId: req.body.workflowProcessId,
                  id: {
                    [Sequelize.Op.ne]: mWorkflowProcessStatus.id,
                  },
                },
              });
              if (roleExists) {
                return Promise.reject("Status " + value + " already exists!");
              }
            }),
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
