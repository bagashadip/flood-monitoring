const _module = "slider";
const _ = require("lodash");
const { body, query, validationResult } = require("express-validator");
const Sequelize = require("sequelize");
const error = require("../../../util/errors");
const datatable = require("../../../util/datatable");
const { Slider, File } = require("../../../models/model");

module.exports = {
  // List
  list: async (req, res) => {
    const mSlider = await Slider.findAll({
      attributes: ["id", "title", "content", "image", "status", "createdAt"],
      include: [
        {
          model: File,
          as: "imagePath",
          attributes: ["name", "path"]
        }
      ],
    });
    res.json(mSlider);
  },
  // Datatable
  data: async (req, res) => {
    var dataTableObj = await datatable(req.body);
    var count = await Slider.count();
    var modules = await Slider.findAndCountAll(dataTableObj);

    for(let i = 0; i < modules.rows.length; i++){
      const mImage = await File.findAll({
        where: {
            id: modules.rows[i].image
        },
        attributes: ["name", "path"]
      });
      modules.rows[i].image = mImage;
    }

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

    const mSlider = await Slider.findOne({
      where: {
          id: req.query.id
      },
      include: [
          {
              model: File,
              as: "imagePath",
              attributes: ["name", "path"],
          }
      ],
    });
    res.json(mSlider);
  },
  // Validation
  validate: (type) => {
    let mSlider = null;
    const ruleId = query("id")
      .trim()
      .notEmpty()
      .isUUID()
      .custom(async (value) => {
        mSlider = await Slider.findByPk(value);
        if (!mSlider) {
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
