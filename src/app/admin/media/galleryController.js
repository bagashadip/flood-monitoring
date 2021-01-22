const _module = "gallery";
const _ = require("lodash");
const { body, query, validationResult } = require("express-validator");
const Sequelize = require("sequelize");
const error = require("../../../util/errors");
const datatable = require("../../../util/datatable");
const { Gallery, File } = require("../../../models/model");
const path = require("path");
const uploadPath = "./../../../../public/uploads/";
const { formatFullDate, formatTime, formatDay, formatMonth } = require('node-format-date');
var Jimp = require('jimp');
const { upload } = require("../../upload/uploadController");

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

    const mFile = await File.findByPk(gallery['image']);
    var imgName = mFile['name'];
    let _path = uploadPath;
    _path = _path + 'gallery/' + gallery['image'] + '/' + imgName;
    const dirFile = path.join(__dirname + _path);
    Jimp.read(dirFile, (err, image) => {
      if (err) throw err;
      Jimp.loadFont(Jimp.FONT_SANS_32_WHITE, (err, font) => {
        var w = image.bitmap.width;
        var h = image.bitmap.height;
        var ts = new Date(gallery['image_date']);
        let text = formatFullDate(ts);
        var textWidth = Jimp.measureText(font, text);
        var textHight = Jimp.measureTextHeight(font, text);
        image.print(
            font,
            (w - 10) - textWidth, (h - 10) - textHight,
            {
              text: text,
            },
            textWidth, textHight
          ).write(dirFile); // save
      });
    });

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

    console.log(req.body.image);

    const mFile = await File.findByPk(req.body.image);
    var imgName = mFile['name'];
    let _path = uploadPath;
    _path = _path + 'gallery/' + req.body.image + '/' + imgName;
    const dirFile = path.join(__dirname + _path);
    Jimp.read(dirFile, (err, image) => {
      if (err) throw err;
      Jimp.loadFont(Jimp.FONT_SANS_32_WHITE, (err, font) => {
        var w = image.bitmap.width;
        var h = image.bitmap.height;
        var ts = new Date(req.body.image_date);
        let text = formatFullDate(ts);
        var textWidth = Jimp.measureText(font, text);
        var textHight = Jimp.measureTextHeight(font, text);
        image
          .print(font, (w - 10) - textWidth, (h - 10) - textHight,
            {
            text: text,
            }, textWidth, textHight)
          .write(dirFile); // save
      });
    });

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
