"use strict";

module.exports = {
  up: function (queryInterface, Sequelize) {
    // logic for transforming into the new state
    return queryInterface.addColumn("graphicInfos", "date", {
      type: Sequelize.DATEONLY,
      allowNull: true,
    });
  },

  down: function (queryInterface, Sequelize) {
    // logic for reverting the changes
  },
};
