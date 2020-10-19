"use strict";

module.exports = (sequelize, DataTypes) => {
  const module = sequelize.define(
    "workflowProcess",
    {
      id: {
        type: DataTypes.UUID,
        primaryKey: true,
        defaultValue: DataTypes.UUIDV4,
      },
      workflowId: DataTypes.UUID,
      name: DataTypes.STRING,
      roleId: DataTypes.UUID,
    },
    {}
  );
  return module;
};
