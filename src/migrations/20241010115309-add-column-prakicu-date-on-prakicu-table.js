"use strict";

module.exports = {
  up: function (queryInterface, Sequelize) {
    // logic for transforming into the new state
    return queryInterface.addColumn("prakicu", "prakicu_date", {
      type: Sequelize.STRING(25),
      allowNull: true,
    });
  },

  down: function (queryInterface, Sequelize) {
    // logic for reverting the changes
    return queryInterface.removeColumn("prakicu", "prakicu_date");
  },
};
