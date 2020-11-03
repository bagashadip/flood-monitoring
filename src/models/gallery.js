"use strict";

module.exports = (sequelize, DataTypes) => {
  const gallery = sequelize.define(
    "gallery",
    {
      id: {
        type: DataTypes.UUID,
        primaryKey: true,
        defaultValue: DataTypes.UUIDV4,
      },
      title: DataTypes.STRING,
      source: DataTypes.STRING,
      image_category: DataTypes.STRING,
      image: DataTypes.UUID,
      image_date: DataTypes.DATEONLY,
      createdBy: DataTypes.UUID,
      updatedBy: DataTypes.UUID,
    },
    {}
  );
  return gallery;
};
