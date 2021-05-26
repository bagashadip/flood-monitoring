"use strict";
const moment = require("moment");

module.exports = {
  up: async (queryInterface, Sequelize) => {
    const date = moment().format("YYYY-MM-DD HH:mm:ss");

    // Seeding Zone
    await queryInterface.bulkInsert("peringatanDiniApis", [
      {
        id: "26201546-682c-4bf1-9d0a-8324af031d39",
        json_data: null,
        createdAt: date,
        updatedAt: date,
      },
    ]);
  },

  // down: (queryInterface, Sequelize) => {},
  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete('peringatanDiniApis', null, {});
  }
};
