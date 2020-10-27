const _module = "api-banjir";
const _ = require("lodash");
const { body, query, validationResult } = require("express-validator");
const Sequelize = require("sequelize");
const error = require("../../../util/errors");
const fetch = require('node-fetch');

module.exports = {
   // List
//   list: async (req, res) => {
//     const fetch = require('node-fetch');

//     Promise.all([
//         fetch('http://apps.smartcity.jakarta.go.id/pantau-banjir-v3/api/report/flood-gates/2020-10-10').then(resp => resp.json()),
//         fetch('http://apps.smartcity.jakarta.go.id/pantau-banjir-v3/api/report/observation-posts/2020-10-10').then(resp => resp.json()),
//         fetch('http://apps.smartcity.jakarta.go.id/pantau-banjir-v3/api/report/pump-houses/2020-10-10').then(resp => resp.json())
//     ]).then((values) => {
//         var resultData = {
//             "floodGates": values[0],
//             "observationPosts": values[1],
//             "pumpHouses": values[2]
//         };

//         res.json(resultData);
//     });
//   },
  // Get One Row require ID
  get: async (req, res) => {
    const validation = validationResult(req);
    if (!validation.isEmpty()) {
      return error(res).validationError(validation.array());
    }

    var dateString = req.query.date;
    Promise.all([
        fetch('http://apps.smartcity.jakarta.go.id/pantau-banjir-v3/api/report/flood-gates/'+dateString).then(resp => resp.json()),
        fetch('http://apps.smartcity.jakarta.go.id/pantau-banjir-v3/api/report/observation-posts/'+dateString).then(resp => resp.json()),
        fetch('http://apps.smartcity.jakarta.go.id/pantau-banjir-v3/api/report/pump-houses/'+dateString).then(resp => resp.json())
    ]).then((values) => {
        var resultData = {
            "floodGates": values[0],
            "observationPosts": values[1],
            "pumpHouses": values[2]
        };

        res.json(resultData);
    });
  },
  // Validation
  validate: (type) => {
    const ruleDate = query("date")
      .trim()
      .notEmpty();

    switch (type) {
        case "get":
            {
                return [ruleDate];
            }
        break;
    }
  },
};
