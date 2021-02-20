"use strict";
module.exports = {
  up: (queryInterface, Sequelize) => {
    return queryInterface.changeColumn('rainfalls', 'report_time', {
      type: Sequelize.STRING,
      allowNull: true,
    });

  },
  down: (queryInterface, Sequelize) => {
    return queryInterface.changeColumn('rainfalls', 'report_time', {
      type: Sequelize.STRING,
      allowNull: true,
    });
  },
};
