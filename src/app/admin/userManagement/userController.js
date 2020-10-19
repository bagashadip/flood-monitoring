const _module = "user";
const _ = require("lodash");
const bcrypt = require("bcryptjs");
const { body, query, validationResult } = require("express-validator");
const Sequelize = require("sequelize");
const error = require("../../../util/errors");
const datatable = require("../../../util/datatable");
const { User, Role, Zone } = require("../../../models/model");

module.exports = {
  // Datatable
  data: async (req, res) => {
    if (!(await req.user.hasAccess(_module, "view"))) {
      return error(res).permissionError();
    }

    var dataTableObj = await datatable(req.body);
    var count = await User.count();
    var users = await User.findAndCountAll(dataTableObj);

    res.json({
      recordsFiltered: users.count,
      recordsTotal: count,
      items: users.rows,
    });
  },
  // Get One Row require ID
  get: async (req, res, next) => {
    if (!(await req.user.hasAccess(_module, "view"))) {
      return error(res).permissionError();
    }

    const validation = validationResult(req);
    if (!validation.isEmpty()) {
      return error(res).validationError(validation.array());
    }

    const mUser = await User.findByPk(req.query.id);
    res.json(mUser);
  },
  // Current User
  info: async (req, res, _) => {
    const user = req.user;
    const role = await Role.findByPk(req.user.activeRole);
    const zone = await Zone.findByPk(req.user.activeZone);

    res.json({
      id: user.id,
      name: user.name,
      email: user.email,
      role: role ? role.name : "",
      zone: zone ? zone.name : "",
    });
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

    req.body.password = await req.body.password;

    const user = await new User({
      ...req.body,
      createdBy: req.user.id,
    }).save();

    res.json({ status: true, id: user.id });
  },
  updateProfile: async (req, res) => {
    await User.update(
      { name: req.body.name, updatedBy: req.user.id },
      { where: { id: req.user.id } }
    );

    res.send({ status: true });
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

    // Update password must confirm an old password
    if (typeof req.body.password != "undefined" || req.body.password == null) {
      delete req.body.password;
    }
    await User.update(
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

    await User.destroy({
      where: {
        id: req.query.id,
      },
    });
    res.send({ status: true });
  },
  changePassword: async (req, res) => {
    const validation = validationResult(req);
    if (!validation.isEmpty()) {
      return error(res).validationError(validation.array());
    }

    const newPassword = await req.body.newpassword;
    await User.update(
      { password: newPassword, updatedBy: req.user.id },
      { where: { id: req.user.id } }
    );

    res.json({ status: true });
  },
  changePasswordAdmin: async (req, res) => {
    if (!(await req.user.hasAccess(_module, "change-password"))) {
      return error(res).permissionError();
    }

    const validation = validationResult(req);
    if (!validation.isEmpty()) {
      return error(res).validationError(validation.array());
    }

    const newPassword = await req.body.newpassword;
    await User.update(
      { password: newPassword, updatedBy: req.user.id },
      { where: { id: req.query.id } }
    );

    res.json({ status: true });
  },
  // Validation
  validate: (type) => {
    let mUser = null;
    const ruleId = query("id")
      .trim()
      .notEmpty()
      .isUUID()
      .custom(async (value) => {
        mUser = await User.findByPk(value);
        if (!mUser) {
          return Promise.reject("Data not found!");
        }
      });
    const ruleName = body("name").trim().notEmpty();
    const ruleEmail = body("email")
      .trim()
      .notEmpty()
      .isEmail()
      .customSanitizer((value) => {
        return value.toLowerCase();
      })
      .withMessage("Please enter a valid email.");
    const ruleActive = body("active").isBoolean().optional();
    const ruleNewPassword = body("newpassword")
      .trim()
      .notEmpty()
      .isLength({ min: 6 })
      .matches(
        /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$.!%*#?&])[A-Za-z\d@$.!%*#?&]{8,}$/
      )
      .withMessage(
        "Password should have minimum six characters, at least one letter, one number and one special character"
      )
      .customSanitizer(async (value) => {
        return await bcrypt.hash(value, 12);
      });

    switch (type) {
      case "create":
        {
          return [
            ruleEmail.custom((value) => {
              return User.findOne({
                where: {
                  email: {
                    [Sequelize.Op.iLike]: value,
                  },
                },
              }).then((res) => {
                if (res) {
                  return Promise.reject("E-mail already exists!");
                }
              });
            }),
            ruleName,
            ruleActive,
            body("password")
              .trim()
              .notEmpty()
              .isLength({ min: 6 })
              .matches(
                /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*])(?=.{8,})/
              )
              .withMessage(
                "Password should have minimum six characters, at least one letter, one number and one special character"
              )
              .customSanitizer(async (value) => {
                return await bcrypt.hash(value, 12);
              }),
          ];
        }
        break;
      case "update":
        {
          return [
            ruleId,
            ruleEmail.optional().custom(async (value) => {
              const emailExists = await User.findOne({
                where: {
                  email: {
                    [Sequelize.Op.iLike]: value,
                  },
                  id: {
                    [Sequelize.Op.ne]: mUser.id,
                  },
                },
              });
              if (emailExists) {
                return Promise.reject("E-mail already exists!");
              }
            }),
            ruleName.optional(),
            ruleActive,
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
      case "changePasswordAdmin":
        {
          return [ruleId, ruleNewPassword];
        }
        break;
      case "changePassword": {
        return [
          body("oldpassword").custom(async (value, { req }) => {
            const mUser = await User.findByPk(req.user.id);
            console.log(mUser.password);
            const passwordValid = await bcrypt.compare(value, mUser.password);
            if (!passwordValid) {
              return Promise.reject("Incorrect Password!");
            }
          }),
          ruleNewPassword,
        ];
      }
      case "updateProfile": {
        return [ruleName];
      }
    }
  },
};
