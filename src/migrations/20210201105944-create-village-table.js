'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable("villages", {
      id: {
        allowNull: false,
        primaryKey: true,
        type: Sequelize.STRING(10),
      },
      district_id: {
        type: Sequelize.STRING(7),
        allowNull: false,
        references: {
          model: "districts",
          key: "id",
        },
        onUpdate: "CASCADE",
        onDelete: "RESTRICT",
      },
      name: {
        type: Sequelize.STRING(255),
        allowNull: false,
      },
      postal_code: {
        type: Sequelize.STRING(10),
        allowNull: true,
      },
      createdBy: {
        type: Sequelize.UUID,
      },
      updatedBy: {
        type: Sequelize.UUID,
      },
      createdAt: {
        allowNull: true,
        type: Sequelize.DATE,
      },
      updatedAt: {
        allowNull: true,
        type: Sequelize.DATE,
      },
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable("villages");
  }
};
