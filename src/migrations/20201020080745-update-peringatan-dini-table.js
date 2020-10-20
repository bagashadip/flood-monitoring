"use strict";
module.exports = {
  up: (queryInterface, Sequelize) => {
    return queryInterface.renameColumn('peringatanDinis', 'json_data', 'text');

  },
  down: (queryInterface, Sequelize) => {
    return queryInterface.renameColumn('peringatanDinis', 'json_data', 'text');
  },
};
