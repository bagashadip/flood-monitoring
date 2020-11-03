const _module = "gallery";
const _ = require("lodash");
const { body, query, validationResult } = require("express-validator");
const {Sequelize, QueryTypes} = require("sequelize");
const error = require("../../../util/errors");
const datatable = require("../../../util/datatable");
const { Gallery, File } = require("../../../models/model");

module.exports = {
  // List
  list: async (req, res) => {
    const mGallery = await Gallery.findAll({
      attributes: ["id", "title", "source", "image_category", "image", "image_date"],
    });
    res.json(mGallery);
  },
  // List by Year
  listPerYear: async (req, res) => {
    let yearData = {};
    const mGallery = await Gallery.findAll({
        attributes: [
            [Sequelize.fn("date_part",'year',Sequelize.col('image_date')), 'year'],
            [ Sequelize.fn('count', '*'), 'count']
          ],
          group: ['year']
    });
    for(let i = 0; i < mGallery.length; i++){
        let jsonDate = JSON.stringify(mGallery);
        let tempYear = JSON.parse(jsonDate)[i].year;
        const mGalleryByYear = await Gallery.findAll({
            attributes: [
                // [Sequelize.fn("date_part",'year',Sequelize.col('image_date')), 'year']
                "id", "image_date"
            ],
            include: [
                {
                  model: File,
                  as: "imagePath",
                  attributes: ["name", "path"]
                }
            ],
            where: Sequelize.where(Sequelize.fn("date_part",'year',Sequelize.col('image_date')), tempYear),
            limit: 4
        });
        yearData[tempYear] = mGalleryByYear;
    }

    res.json(yearData);
  },
  // Get per Month
  listPerMonth: async (req, res) => {
    const validation = validationResult(req);
    if (!validation.isEmpty()) {
      return error(res).validationError(validation.array());
    }

    let monthData = {};
    var months = [ "", "Januari", "Februari", "Maret", "April", "Mei", "Juni",
               "Juli", "Agustus", "September", "Oktober", "November", "Desember" ];
    const mGallery = await Gallery.findAll({
        attributes: [
            [Sequelize.fn("date_part",'month',Sequelize.col('image_date')), 'month'],
            [ Sequelize.fn('count', '*'), 'count']
        ],
        group: ['month'],
        where: Sequelize.where(Sequelize.fn("date_part",'year',Sequelize.col('image_date')), req.query.year),
    });
    for(let i = 0; i < mGallery.length; i++){
        let jsonDate = JSON.stringify(mGallery);
        let tempMonth = JSON.parse(jsonDate)[i].month;
        const mGalleryByMonth = await Gallery.findAll({
            attributes: [
                "id", "image_date"
            ],
            include: [
                {
                  model: File,
                  as: "imagePath",
                  attributes: ["name", "path"]
                }
            ],
            where: Sequelize.where(Sequelize.fn("date_part",'month',Sequelize.col('image_date')), tempMonth),
            limit: 4
        });
        monthData[months[tempMonth]] = mGalleryByMonth;
    }

    res.json(monthData);
  },
  // Get per Month
  listByMonthYear: async (req, res) => {
    const validation = validationResult(req);
    if (!validation.isEmpty()) {
      return error(res).validationError(validation.array());
    }

    var months = {
        "januari": 1,
        "februari": 2,
        "maret": 3,
        "april": 4,
        "mei": 5,
        "juni": 6,
        "juli": 7,
        "agustus": 8,
        "september": 9,
        "oktober": 10,
        "november": 11,
        "desember": 12
    }
    const mGallery = await Gallery.findAll({
        include: [
            {
              model: File,
              as: "imagePath",
              attributes: ["name", "path"]
            }
        ],
        where: {
            image_date: Sequelize.where(Sequelize.fn("date_part",'year',Sequelize.col('image_date')), req.query.year),
            $and: Sequelize.where(Sequelize.fn("date_part",'month',Sequelize.col('image_date')), months[req.query.month])
        }
    });

    res.json(mGallery);
  },
  // Datatable
  data: async (req, res) => {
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
    const validation = validationResult(req);
    if (!validation.isEmpty()) {
      return error(res).validationError(validation.array());
    }

    const mGallery = await Gallery.findByPk(req.query.id);
    res.json(mGallery);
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
    const ruleYear = query("year")
      .trim()
      .notEmpty().optional();
    const ruleMonth = query("month")
      .trim()
      .notEmpty().optional();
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
        case "listPerMonth":
            {
                return [ruleYear];
            }
        break;
        case "listByMonthYear":
            {
                return [ruleYear, ruleMonth];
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
