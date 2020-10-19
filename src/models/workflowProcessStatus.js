"use strict";

module.exports = (sequelize, DataTypes) => {
  const module = sequelize.define(
    "workflowProcessStatus",
    {
      id: {
        type: DataTypes.UUID,
        primaryKey: true,
        defaultValue: DataTypes.UUIDV4,
      },
      workflowProcessId: DataTypes.UUID,
      status: DataTypes.STRING,
      nextStatus: DataTypes.JSON,
      createdBy: DataTypes.UUID,
      updatedBy: DataTypes.UUID,
    },
    {}
  );
  return module;
};
