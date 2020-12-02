"use strict";

module.exports = {
  up: function (queryInterface, Sequelize) {
    // logic for transforming into the new state
    return queryInterface.addColumn("newsInformations", "news_date", {
      type: Sequelize.DATE,
      allowNull: true,
    });
  },

  down: function (queryInterface, Sequelize) {
    // logic for reverting the changes
    return queryInterface.removeColumn("newsInformations", "news_date");
  },
};
