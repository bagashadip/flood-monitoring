"use strict";

module.exports = (sequelize, DataTypes) => {
  const disasterCategory = sequelize.define(
    "disasterCategory",
    {
      id: {
        type: DataTypes.UUID,
        primaryKey: true,
        defaultValue: DataTypes.UUIDV4,
      },
      slug: DataTypes.STRING,
      name: DataTypes.STRING,
      createdBy: DataTypes.UUID,
      updatedBy: DataTypes.UUID,
    },
    {}
  );
  return disasterCategory;
};
