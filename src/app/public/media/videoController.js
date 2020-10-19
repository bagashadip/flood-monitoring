const _module = "video";
const _ = require("lodash");
const { body, query, validationResult } = require("express-validator");
const Sequelize = require("sequelize");
const error = require("../../../util/errors");
const datatable = require("../../../util/datatable");
const { Video } = require("../../../models/model");

module.exports = {
  // List
  list: async (req, res) => {
    const mVideo = await Video.findAll({
      attributes: ["id", "title", "video_detail", "video", "tags", "status", "createdAt"],
    });
    res.json(mVideo);
  },
  // Datatable
  data: async (req, res) => {
    var dataTableObj = await datatable(req.body);
    var count = await Video.count();
    var modules = await Video.findAndCountAll(dataTableObj);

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

    const mVideo = await Video.findByPk(req.query.id);
    res.json(mVideo);
  },

  // Validation
  validate: (type) => {
    let mVideo = null;
    const ruleId = query("id")
      .trim()
      .notEmpty()
      .isUUID()
      .custom(async (value) => {
        mVideo = await Video.findByPk(value);
        if (!mVideo) {
          return Promise.reject("Data not found!");
        }
      });

    switch (type) {
      case "get":
        {
          return [ruleId];
        }
        break;
    }
  },
};
