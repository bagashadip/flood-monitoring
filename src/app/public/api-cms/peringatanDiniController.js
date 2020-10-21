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
      attributes: ["id", "title", "text", "createdAt"],
    });
    res.json(mPeringatanDini);
  },
  // Datatable
  data: async (req, res) => {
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
    const validation = validationResult(req);
    if (!validation.isEmpty()) {
      return error(res).validationError(validation.array());
    }

    const mPeringatanDini = await PeringatanDini.findByPk(req.query.id);
    res.json(mPeringatanDini);
  },
  // Create
  create: async (req, res) => {
    // if (!(await req.user.hasAccess(_module, "create"))) {
    //   return error(res).permissionError();
    // }
    var clientToken = req.headers.authorization.split(" ");
    if(clientToken[1] !== process.env.JWT_BPBD){
        return error(res).permissionError();
    }

    console.log(process.env.JWT_BPBD);

    const validation = validationResult(req);
    if (!validation.isEmpty()) {
      return error(res).validationError(validation.array());
    }

    const pDini = await new PeringatanDini({
      ...req.body,
      createdBy: null,
    }).save();

    res.json({ status: true, id: pDini.id, desc: "success!" });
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
    const ruleText = body("text").trim().notEmpty();
    const ruleTitle = body("title").trim().notEmpty();

    switch (type) {
        case "create":
            {
            return [
                ruleTitle,
                ruleText
            ];
            }
        break;
        case "get":
            {
                return [ruleId];
            }
        break;
    }
  },
};
