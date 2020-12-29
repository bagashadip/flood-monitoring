"use strict";

module.exports = (sequelize, DataTypes) => {
  const newsInformations = sequelize.define(
    "newsInformations",
    {
      id: {
        type: DataTypes.UUID,
        primaryKey: true,
        defaultValue: DataTypes.UUIDV4,
      },
      title: DataTypes.STRING,
      news_detail: DataTypes.STRING,
      news_image: DataTypes.UUID,
      category: DataTypes.STRING,
      tags: DataTypes.JSON,
      status: DataTypes.STRING,
      news_date: DataTypes.DATE,
      news_url: DataTypes.TEXT,
      createdBy: DataTypes.UUID,
      updatedBy: DataTypes.UUID,
    },
    {}
  );
  return newsInformations;
};
