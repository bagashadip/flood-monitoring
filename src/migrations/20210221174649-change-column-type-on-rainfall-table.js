"use strict";
module.exports = {
  up: (queryInterface, Sequelize) => {
    return Promise.all([
      queryInterface.changeColumn('rainfalls', 'city_name', {
        type: Sequelize.STRING(255),
        allowNull: false,
      }),
      queryInterface.changeColumn('rainfalls', 'district_name', {
        type: Sequelize.STRING(255),
        allowNull: false,
      }),
      queryInterface.changeColumn('rainfalls', 'village_name', {
        type: Sequelize.STRING(255),
        allowNull: false,
      })
    ]);

  },
  down: (queryInterface, Sequelize) => {
    return Promise.all([
      queryInterface.changeColumn('rainfalls', 'city_name', {
        type: Sequelize.STRING(255),
        allowNull: false,
      }),
      queryInterface.changeColumn('rainfalls', 'district_name', {
        type: Sequelize.STRING(255),
        allowNull: false,
      }),
      queryInterface.changeColumn('rainfalls', 'village_name', {
        type: Sequelize.STRING(255),
        allowNull: false,
      })
    ]);
  },
};
