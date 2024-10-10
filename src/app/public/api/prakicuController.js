const _module = "peringatan-dini-api";
const _ = require("lodash");
const { body, query, validationResult } = require("express-validator");
const Sequelize = require("sequelize");
const error = require("../../../util/errors");
const { Prakicu } = require("../../../models/model");
const axios = require("axios");

module.exports = {
  // List
  list: async (req, res) => {
    if(req.query.date) {
      const mPrakicu = await Prakicu.findOne({
        attributes: ["json_data", "createdAt", "updatedAt"],
        where: {
          prakicu_date: req.query.date
        }
      });

      if(!mPrakicu) {
        // Axios start
        axios
        .post(
          "https://api-bpbd.jakarta.go.id/api-prod/auth",
          {},
          { headers: { "x-username": "u53rJ4ki!!", "x-password": "BpbD2024!31" } }
        )
        .then((resp) => {
          const token = resp.data.response.token;
          const dateFilter = req.query.date.replace(/-/g, "");
          return axios.all([
            axios.post(
              "https://api-bpbd.jakarta.go.id/api-prod/bmkg/prakicu-dki-prov/" + dateFilter,
              {},
              {
                headers: {
                  "X-Username": "u53rJ4ki!!",
                  "X-Token": token,
                },
              }
            )
          ]);
        })
        .then(axios.spread(async (response) => {
          const prakicu = await new Prakicu({
            json_data: response.data,
            prakicu_date: req.query.date,
          }).save();

          const getPrakicu = await Prakicu.findOne({
            attributes: ["json_data", "createdAt", "updatedAt"],
            where: {
              prakicu_date: req.query.date
            }
          });

          res.json(getPrakicu);
        }))
        .catch((err) => {
          console.log(err);
        });
        // Axios End
      } else {
        res.json(mPrakicu);
      }
    } else {
      const mPrakicu = await Prakicu.findAll({
        attributes: ["json_data", "createdAt", "updatedAt"],
        where: {
          prakicu_date: {
            [Sequelize.Op.is]: null
          }
        }
      });
      res.json(mPrakicu[0]);
    }
  },
  // Update
  update: async (req, res) => {
    await Prakicu.update(
      { ...req.body },
      { 
        where: {
          prakicu_date: {
            [Sequelize.Op.is]: null
          }
        } 
      }
    );

    res.send({ status: true });
  },
};
