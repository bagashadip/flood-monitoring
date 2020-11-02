"use strict";

module.exports = (sequelize, DataTypes) => {
  const slider = sequelize.define(
    "slider",
    {
      id: {
        type: DataTypes.UUID,
        primaryKey: true,
        defaultValue: DataTypes.UUIDV4,
      },
      title: DataTypes.STRING,
      content: DataTypes.TEXT,
      image: DataTypes.UUID,
      status: DataTypes.STRING,
      createdBy: DataTypes.UUID,
      updatedBy: DataTypes.UUID,
    },
    {}
  );
  return slider;
};
