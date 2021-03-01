const _module = "territory";
const _ = require("lodash");
const { body, query, validationResult } = require("express-validator");
const Sequelize = require("sequelize");
const error = require("../../../util/errors");
const datatable = require("../../../util/datatable");
const { City, District, Village } = require("../../../models/model");
const moment = require("moment");

module.exports = {
  // List
  getTimestamp: async (req, res) => {
    let currDate = new moment();
    res.json(currDate.toString());
  },
};
