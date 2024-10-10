const fs = require("fs");
const path = require("path");
const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const timeout = require("connect-timeout");
const config = require("./config/app.js");
// const { Faq } = require("./models/model");

require("dotenv").config();

const app = express();

// Set Timeout
app.use(timeout(config.timeout));
app.use((req, _, next) => {
  if (!req.timedout) next();
});

// Set Cors
var corsOptionsDelegate = function (req, callback) {
  var origin = false;
  // console.log(req.header("Origin"));
  if (config.whitelistUrl.indexOf(req.header("Origin")) !== -1) {
    origin = true;
  }

  const corsOptions = {
    origin: origin,
    credentials: true,
    methods: ["GET", "PUT", "PATCH", "POST", "DELETE"],
    optionsSuccessStatus: 200,
  };
  callback(null, corsOptions);
};

app.use(cors(corsOptionsDelegate));
app.use(bodyParser.json());

// app.use(bodyParser.urlencoded());
app.use(express.static(path.join(__dirname, config.assetDir)));

app.use(function (req, res, next) {
  setTimeout(next, 200);
});

app.use(require("./router/router"));

app.use((err, req, res, next) => {
  if (err instanceof Error) {
    res.json(err);
  }
});

var cron = require("node-cron");
const { Op } = require("sequelize");

cron.schedule("*/3 * * * *", async (req, res) => {
  const { PeringatanDiniApi, Prakicu } = require("./models/model");
  const axios = require("axios");

  // Axios start
  axios
  .post(
    "https://api-bpbd.jakarta.go.id/api-prod/auth",
    {},
    { headers: { "x-username": "u53rJ4ki!!", "x-password": "BpbD2024!31" } }
  )
  .then((resp) => {
    const token = resp.data.response.token;
    
    return axios.all([
      axios.post(
        "https://api-bpbd.jakarta.go.id/api-prod/bmkg/peringatanDiniCap",
        {},
        {
          headers: {
            "X-Username": "u53rJ4ki!!",
            "X-Token": token,
          },
        }
      ),
      axios.post(
        "https://api-bpbd.jakarta.go.id/api-prod/bmkg/prakicu-dki-prov",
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
  .then(axios.spread(async (response1, response2) => {
    console.log('Response 1:', response1.data);
    await PeringatanDiniApi.update(
      { json_data: response1.data },
      { where: {} }
    );

    console.log('Response 2:', response2.data);
    await Prakicu.update(
      { json_data: response2.data },
      {
        where: {
          prakicu_date: {
            [Op.is]: null
          }
        }
      }
    );
  }))
  .catch((err) => {
    console.log(err);
  });
  // Axios End
});

app.listen({ port: config.port }, () => {
  console.log(`🚀 Server ready at http://localhost:${config.port}`);
});
