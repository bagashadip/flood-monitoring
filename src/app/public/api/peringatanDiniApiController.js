const _module = "peringatan-dini-api";
const _ = require("lodash");
const { body, query, validationResult } = require("express-validator");
const Sequelize = require("sequelize");
const error = require("../../../util/errors");
const { PeringatanDiniApi } = require("../../../models/model");

module.exports = {
  // List
  list: async (req, res) => {
    const mPeringatanDiniApi = await PeringatanDiniApi.findAll({
      attributes: ["json_data", "createdAt", "updatedAt"],
    });
    res.json(mPeringatanDiniApi[0]);
  },
  // Update
  update: async (req, res) => {
    await PeringatanDiniApi.update(
      { ...req.body },
      { where: {} }
    );

    res.send({ status: true });
  },

  // Validation
//   validate: (type) => {
//     let mPeringatanDiniApi = null;
//     const ruleId = query("id")
//       .trim()
//       .notEmpty()
//       .isUUID()
//       .custom(async (value) => {
//         mPeringatanDiniApi = await PeringatanDiniApi.findByPk(value);
//         if (!mPeringatanDiniApi) {
//           return Promise.reject("Data not found!");
//         }
//       });
//     const ruleTitle = body("title").trim().notEmpty();
//     const ruleContent = body("content").trim().notEmpty();
//     const rulePeringatanDiniApiCategory = body("PeringatanDiniApi_category").trim().notEmpty();

//     switch (type) {
//       case "update":
//         {
//             return [
//                 ruleId,
//                 json_data.optional(),
//             ];
//         }
//         break;
//     }
//   },
};
