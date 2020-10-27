const _module = "api-banjir";
const _ = require("lodash");
const { body, query, validationResult } = require("express-validator");
const Sequelize = require("sequelize");
const error = require("../../../util/errors");
const datatable = require("../../../util/datatable");
const { PeringatanDini } = require("../../../models/model");

module.exports = {
   // List
  list: async (req, res) => {
    // const mPeringatanDini = await PeringatanDini.findAll({
    //   attributes: ["id", "title", "text", "createdAt"],
    // });
    // res.json(mPeringatanDini);

    const request = require('request');
    request({
        url: "http://apps.smartcity.jakarta.go.id/pantau-banjir-v3/api/report/flood-gates/2020-10-10",
        json: true
    }, (err, ress, body) => {
        res.json(body);
    });
  }
};
