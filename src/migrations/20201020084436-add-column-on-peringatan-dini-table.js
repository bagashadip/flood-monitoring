"use strict";

module.exports = {
  up: function (queryInterface, Sequelize) {
    // logic for transforming into the new state
    return queryInterface.addColumn("peringatanDinis", "title", {
      type: Sequelize.STRING(200),
      allowNull: false,
    });
  },

  down: function (queryInterface, Sequelize) {
    // logic for reverting the changes
    return queryInterface.removeColumn("peringatanDinis", "title");
  },
};
