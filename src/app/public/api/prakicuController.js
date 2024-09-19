const _module = "peringatan-dini-api";
const _ = require("lodash");
const { body, query, validationResult } = require("express-validator");
const Sequelize = require("sequelize");
const error = require("../../../util/errors");
const { Prakicu } = require("../../../models/model");

module.exports = {
  // List
  list: async (req, res) => {
    const mPrakicu = await Prakicu.findAll({
      attributes: ["json_data", "createdAt", "updatedAt"],
    });
    res.json(mPrakicu[0]);
  },
  // Update
  update: async (req, res) => {
    await Prakicu.update(
      { ...req.body },
      { where: {} }
    );

    res.send({ status: true });
  },
};
