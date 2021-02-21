"use strict";
module.exports = {
  up: (queryInterface, Sequelize) => {
    return Promise.all([
      queryInterface.renameColumn('rainfalls', 'city_id', 'city_name'),
      queryInterface.renameColumn('rainfalls', 'district_id', 'district_name'),
      queryInterface.renameColumn('rainfalls', 'village_id', 'village_name'),
      queryInterface.changeColumn('rainfalls', 'report_date', {
        type: Sequelize.STRING(255),
        allowNull: false,
      })
    ]);

  },
  down: (queryInterface, Sequelize) => {
    return Promise.all([
      queryInterface.renameColumn('rainfalls', 'city_id', 'city_name'),
      queryInterface.renameColumn('rainfalls', 'district_id', 'district_name'),
      queryInterface.renameColumn('rainfalls', 'village_id', 'village_name'),
      queryInterface.changeColumn('rainfalls', 'report_date', {
        type: Sequelize.STRING(255),
        allowNull: false,
      })
    ]);
  },
};
