const _module = "graphicinfo";
const _ = require("lodash");
const { body, query, validationResult } = require("express-validator");
const Sequelize = require("sequelize");
const error = require("../../../util/errors");
const datatable = require("../../../util/datatable");
const { GraphicInfo, DisasterCategory, File } = require("../../../models/model");

module.exports = {
  // List
  list: async (req, res) => {
    const mGraphicInfo = await GraphicInfo.findAll({
      attributes: ["id", "title", "category", "image_file", "pdf_file"],
      include: [
        {
            model: DisasterCategory,
            as: "categoryName",
            attributes: ["name"],
        },
      ],
    });
    // res.json(mGraphicInfo);
    for(let i = 0; i < mGraphicInfo.length; i++){
      const mImage = await File.findAll({
          where: {
              id: mGraphicInfo[i].image_file
          },
          attributes: ["name", "path"]
      });
      mGraphicInfo[i].image_file = mImage;
      const mPdf = await File.findAll({
          where: {
              id: mGraphicInfo[i].pdf_file
          },
          attributes: ["name", "path"]
      });
      mGraphicInfo[i].pdf_file = mPdf;
    }
    const mDisasterCategory = await DisasterCategory.findAll({
      attributes: ["name"],
    });
  // res.json(mNewsInformation);
  res.json({categories: Array.from(mDisasterCategory, x => x.name),items: mGraphicInfo});
  },
  // Datatable
  data: async (req, res) => {
    if (!(await req.user.hasAccess(_module, "view"))) {
      return error(res).permissionError();
    }

    var dataTableObj = await datatable(req.body);
    var count = await GraphicInfo.count();
    var modules = await GraphicInfo.findAndCountAll(dataTableObj);
    const mDisasterCategory = await DisasterCategory.findAll({
      attributes: ["name"],
    });

    for(let i = 0; i < modules.rows.length; i++){
      const mImage = await File.findAll({
        where: {
            id: modules.rows[i].image_file
        },
        attributes: ["name", "path"]
      });
      const mPdf = await File.findAll({
        where: {
            id: modules.rows[i].pdf_file
        },
        attributes: ["name", "path"]
      });
      const mDisasterCategory = await DisasterCategory.findOne({
        attributes: ["name"],
        where: {
            slug: modules.rows[i].category
        }
      });
      modules.rows[i].image_file = mImage;
      modules.rows[i].pdf_file = mPdf;
      modules.rows[i].category = mDisasterCategory.name;
    }

    res.json({
      recordsFiltered: modules.count,
      recordsTotal: count,
      categories: Array.from(mDisasterCategory, x => x.name),
      items: modules.rows,
    });
  },
  // Get One Row require ID
  get: async (req, res) => {
    const validation = validationResult(req);
    if (!validation.isEmpty()) {
      return error(res).validationError(validation.array());
    }

    const mGraphicInfo = await GraphicInfo.findOne({
      where: {
          id: req.query.id
      },
      include: [
          {
              model: DisasterCategory,
              as: "categoryName",
              attributes: ["name"],
          },
      ],
    });

    const mImage = await File.findAll({
      where: {
          id: mGraphicInfo.image_file
      },
      attributes: ["name", "path"]
    });

    mGraphicInfo["image_file"] = mImage;

    const mPdf = await File.findAll({
      where: {
          id: mGraphicInfo.pdf_file
      },
      attributes: ["name", "path"]
    });

    mGraphicInfo["pdf_file"] = mPdf;

    // const mGraphicInfo = await GraphicInfo.findByPk(req.query.id);
    res.json(mGraphicInfo);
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

    const graphicInfo = await new GraphicInfo({
      ...req.body,
      createdBy: req.user.id,
    }).save();

    res.json({ status: true, id: graphicInfo.id });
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

    await GraphicInfo.update(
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

    await GraphicInfo.destroy({
      where: {
        id: req.query.id,
      },
    });
    res.send({ status: true });
  },
  // Validation
  validate: (type) => {
    let mGraphicInfo = null;
    const ruleId = query("id")
      .trim()
      .notEmpty()
      .isUUID()
      .custom(async (value) => {
        mGraphicInfo = await GraphicInfo.findByPk(value);
        if (!mGraphicInfo) {
          return Promise.reject("Data not found!");
        }
      });
    const ruleTitle = body("title").trim().notEmpty();
    const ruleCategory = body("category").trim().notEmpty();

    switch (type) {
      case "create":
        {
          return [
            ruleTitle,
            ruleCategory,
          ];
        }
        break;
      case "update":
        {
          return [
            ruleId,
            ruleTitle.optional(),
            ruleCategory.optional(),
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
