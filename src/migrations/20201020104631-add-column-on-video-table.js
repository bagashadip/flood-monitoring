"use strict";

module.exports = {
  up: function (queryInterface, Sequelize) {
    // logic for transforming into the new state
    return queryInterface.addColumn("videos", "embed_video", {
      type: Sequelize.TEXT,
      allowNull: true,
    });
  },

  down: function (queryInterface, Sequelize) {
    // logic for reverting the changes
    return queryInterface.removeColumn("videos", "embed_video");
  },
};
