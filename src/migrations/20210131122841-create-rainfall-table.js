'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable("rainfalls", {
      id: {
        allowNull: false,
        primaryKey: true,
        type: Sequelize.UUID,
      },
      city_id: {
        type: Sequelize.STRING(4),
        allowNull: false
      },
      district_id: {
        type: Sequelize.STRING(7),
        allowNull: false
      },
      village_id: {
        type: Sequelize.STRING(10),
        allowNull: false
      },
      location_tool: {
        type: Sequelize.TEXT,
        allowNull: false
      },
      report_time: {
        type: Sequelize.TIME,
        allowNull: false
      },
      report_date: {
        type: Sequelize.DATEONLY,
        allowNull: false
      },
      rainfall_intensity_rate: {
        type: Sequelize.STRING,
        allowNull: false
      },
      desc: {
        type: Sequelize.TEXT,
        allowNull: true
      },
      createdBy: {
        type: Sequelize.UUID,
      },
      updatedBy: {
        type: Sequelize.UUID,
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE,
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE,
      },
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable("rainfalls");
  }
};
