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
      attributes: ["id", "title", "video_detail", "video", "embed_video", "tags", "status", "video_date", "createdAt", "updatedAt"],
    });
    res.json(mVideo);
  },
  // Datatable
  data: async (req, res) => {
    if (!(await req.user.hasAccess(_module, "view"))) {
      return error(res).permissionError();
    }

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
    if (!(await req.user.hasAccess(_module, "view"))) {
      return error(res).permissionError();
    }

    const validation = validationResult(req);
    if (!validation.isEmpty()) {
      return error(res).validationError(validation.array());
    }

    const mVideo = await Video.findByPk(req.query.id);
    res.json(mVideo);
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

    const video = await new Video({
      ...req.body,
      createdBy: req.user.id,
    }).save();

    res.json({ status: true, id: video.id });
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

    await Video.update(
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

    await Video.destroy({
      where: {
        id: req.query.id,
      },
    });
    res.send({ status: true });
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
    const ruleTitle = body("title").trim().notEmpty();
    const ruleVideoDetail = body("video_detail").trim().notEmpty();
    const ruleStatus = body("status").trim().notEmpty();
    const ruleEmbedVideo = body("embed_video").trim().notEmpty();
    const ruleVideoDate = body("video_date").notEmpty();

    switch (type) {
      case "create":
        {
          return [
            ruleTitle,
            ruleVideoDetail,
            ruleStatus,
            ruleEmbedVideo,
            ruleVideoDate
          ];
        }
        break;
      case "update":
        {
          return [
            ruleId,
            ruleTitle.optional(),
            ruleVideoDetail.optional(),
            ruleStatus.optional(),
            ruleEmbedVideo.optional(),
            ruleVideoDate.optional()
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
