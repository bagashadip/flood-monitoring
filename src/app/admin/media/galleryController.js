const _module = "gallery";
const _ = require("lodash");
const { body, query, validationResult } = require("express-validator");
const Sequelize = require("sequelize");
const error = require("../../../util/errors");
const datatable = require("../../../util/datatable");
const { Gallery } = require("../../../models/model");

module.exports = {
  // List
  list: async (req, res) => {
    const mGallery = await Gallery.findAll({
      attributes: ["id", "title", "source", "image_category", "image", "image_date"],
    });
    res.json(mGallery);
  },
  // Datatable
  data: async (req, res) => {
    if (!(await req.user.hasAccess(_module, "view"))) {
      return error(res).permissionError();
    }

    var dataTableObj = await datatable(req.body);
    var count = await Gallery.count();
    var modules = await Gallery.findAndCountAll(dataTableObj);

    res.json({
      recordsFiltered: modules.count,
      recordsTotal: count,
      items: modules.rows,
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

    const mGallery = await Gallery.findByPk(req.query.id);
    res.json(mGallery);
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

    const gallery = await new Gallery({
      ...req.body,
      createdBy: req.user.id,
    }).save();

    res.json({ status: true, id: gallery.id });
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

    await Gallery.update(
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

    await Gallery.destroy({
      where: {
        id: req.query.id,
      },
    });
    res.send({ status: true });
  },
  // Validation
  validate: (type) => {
    let mGallery = null;
    const ruleId = query("id")
      .trim()
      .notEmpty()
      .isUUID()
      .custom(async (value) => {
        mGallery = await Gallery.findByPk(value);
        if (!mGallery) {
          return Promise.reject("Data not found!");
        }
      });
    const ruleTitle = body("title").trim().notEmpty();
    const ruleSource = body("source").trim().notEmpty();
    const ruleImageCategory = body("image_category").trim().notEmpty();
    const ruleImage = body("image").notEmpty();
    const ruleImageDate = body("image_date").notEmpty();

    switch (type) {
      case "create":
        {
          return [
            ruleTitle,
            ruleSource,
            ruleImage,
            ruleImageCategory,
            ruleImageDate
          ];
        }
        break;
      case "update":
        {
          return [
            ruleId,
            ruleTitle.optional(),
            ruleSource.optional(),
            ruleImageCategory.optional(),
            ruleImage.optional(),
            ruleImageDate.optional()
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
