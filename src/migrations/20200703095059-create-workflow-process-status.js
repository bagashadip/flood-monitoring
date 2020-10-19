"use strict";
module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable("workflowProcessStatuses", {
      id: {
        allowNull: false,
        primaryKey: true,
        type: Sequelize.UUID,
      },
      workflowProcessId: {
        type: Sequelize.UUID,
        allowNull: false,
        references: {
          model: "workflowProcesses",
          key: "id",
        },
        onUpdate: "CASCADE",
        onDelete: "CASCADE",
      },
      status: {
        type: Sequelize.STRING(100),
        allowNull: false,
        references: {
          model: "statuses",
          key: "slug",
        },
        onUpdate: "CASCADE",
        onDelete: "RESTRICT",
      },
      nextStatus: {
        type: Sequelize.JSON,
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
    await queryInterface.dropTable("workflowProcessStatuses");
  },
};
