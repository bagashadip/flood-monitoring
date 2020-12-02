"use strict";

module.exports = (sequelize, DataTypes) => {
  const videos = sequelize.define(
    "videos",
    {
      id: {
        type: DataTypes.UUID,
        primaryKey: true,
        defaultValue: DataTypes.UUIDV4,
      },
      title: DataTypes.STRING,
      video_detail: DataTypes.STRING,
      video: DataTypes.UUID,
      embed_video: DataTypes.TEXT,
      tags: DataTypes.JSON,
      status: DataTypes.STRING,
      video_date: DataTypes.DATE,
      createdBy: DataTypes.UUID,
      updatedBy: DataTypes.UUID,
    },
    {}
  );
  return videos;
};
