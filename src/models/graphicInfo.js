"use strict";

module.exports = (sequelize, DataTypes) => {
  const graphicInfo = sequelize.define(
    "graphicInfo",
    {
      id: {
        type: DataTypes.UUID,
        primaryKey: true,
        defaultValue: DataTypes.UUIDV4,
      },
      title: DataTypes.STRING,
      image_file: DataTypes.UUID,
      pdf_file: DataTypes.UUID,
      status: DataTypes.STRING,
      date: DataTypes.DATEONLY,
      createdBy: DataTypes.UUID,
      updatedBy: DataTypes.UUID,
    },
    {}
  );
  return graphicInfo;
};
