const _module = "api-banjir";
const _ = require("lodash");
const { body, query, validationResult } = require("express-validator");
const Sequelize = require("sequelize");
const error = require("../../../util/errors");
const fetch = require('node-fetch');
const moment = require("moment");
const { AlphaAnalyticsDataClient } = require('@google-analytics/data');
const analyticsDataClient = new AlphaAnalyticsDataClient();

module.exports = {
  // Get One Row require ID
  get: async (req, res) => {
    function main(propertyId = 'YOUR-GA4-PROPERTY-ID') {
      propertyId = '253974252';

      let result = {
        now: 0,
        yesterday: 0,
        last_7_days: 0,
        total: 0,
      }
        
      // Runs a realtime report.
      async function runRealtimeReport() {
        const [response] = await analyticsDataClient.runRealtimeReport({
          property: 'properties/' + propertyId,
          dimensions: [
            {
              name: 'audienceName',
            },
          ],
          metrics: [
            {
              name: 'activeUsers',
            },
          ],
        });
    
        response.rows.forEach(row => {
          result.now = parseInt(row.metricValues[0].value);
        });
      }
      
      async function runYesterdayReport() {
        const [response] = await analyticsDataClient.runReport({
          entity: {
            propertyId: propertyId,
          },
          dateRanges: [
            {
              startDate: moment().subtract(1, "days").format("YYYY-MM-DD"),
              endDate: moment().subtract(1, "days").format("YYYY-MM-DD"),
            },
          ],
          dimensions: [
            {
              name: 'pagePath',
            },
          ],
          metrics: [
            {
              name: 'activeUsers'
            },
          ],
        });
        response.rows.forEach(row => {
          result.yesterday += parseInt(row.metricValues[0].value);
        });
      };

      async function runLast7DaysReport() {
        const [response] = await analyticsDataClient.runReport({
          entity: {
            propertyId: propertyId,
          },
          dateRanges: [
            {
              startDate: moment().subtract(1, "days").format("YYYY-MM-DD"),
              endDate: 'today',
            },
          ],
          dimensions: [
            {
              name: 'pagePath',
            },
          ],
          metrics: [
            {
              name: 'activeUsers'
            },
          ],
        });
        response.rows.forEach(row => {
          result.last_7_days += parseInt(row.metricValues[0].value);
        });
      };

      async function runTotalReport() {
        const [response] = await analyticsDataClient.runReport({
          entity: {
            propertyId: propertyId,
          },
          dateRanges: [
            {
              startDate: '2021-01-01',
              endDate: 'today',
            },
          ],
          dimensions: [
            {
              name: 'pagePath',
            },
          ],
          metrics: [
            {
              name: 'activeUsers'
            },
          ],
        });
        response.rows.forEach(row => {
          result.total += parseInt(row.metricValues[0].value);
        });
      };
      

      Promise.all([
        runRealtimeReport(),
        // runYesterdayReport(),
        // runLast7DaysReport(),
        // runTotalReport()
      ]).then(() => {
        res.json(result);
      });
    }
    
    process.on('unhandledRejection', err => {
      console.error(err.message);
      process.exitCode = 1;
    });
    main(...process.argv.slice(2));
  },
};
