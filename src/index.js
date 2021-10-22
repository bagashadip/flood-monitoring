const fs = require("fs");
const path = require("path");
const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const timeout = require("connect-timeout");
const config = require("./config/app.js");
// const { Faq } = require("./models/model");
const { PeringatanDiniApi } = require("./models/model")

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

var cron = require('node-cron');

cron.schedule('* * * * *', async (req, res) => {
  const axios = require('axios');
  axios.get('http://10.15.92.76:8080/rest-api-bmkg/auth', { headers: { 'x-username': 'BPBDBMKG!!', 'x-password': 'S4lamT4ngguh!#' } }).then(resp => {
    console.log(resp.data.response.token);
    axios.get('http://10.15.92.76:8080/rest-api-bmkg/peringatan-dini', { headers: { 'x-username': 'BPBDBMKG!!', 'x-token': resp.data.response.token} }).then(async (res) => {
      console.log(res.data);

      // axios.post(config.url + "/public/peringatan-dini-api", {
      //   json_data: res.data
      // }).then(res => {
      //   console.log(res);
      // });

      await PeringatanDiniApi.update(
        { json_data: res.data },
        { where: {} }
      );

      // res.send({ status: true });

    }).catch(err => {
      console.log(err);
    });
  }).catch(err => {
    console.log(err);
  });
});

app.listen({ port: config.port }, () => {
  console.log(`🚀 Server ready at http://localhost:${config.port}`);
});
