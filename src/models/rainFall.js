"use strict";

module.exports = (sequelize, DataTypes) => {
  const rainfalls = sequelize.define(
    "rainfalls",
    {
      id: {
        type: DataTypes.UUID,
        primaryKey: true,
        defaultValue: DataTypes.UUIDV4,
      },
      city_name: DataTypes.STRING,
      district_name: DataTypes.STRING,
      village_name: DataTypes.STRING,
      village_id: DataTypes.STRING,
      location_tool: DataTypes.TEXT,
      report_time: DataTypes.STRING,
      report_date: DataTypes.STRING,
      rainfall_intensity_rate: DataTypes.STRING,
      desc: DataTypes.TEXT,
      createdBy: DataTypes.UUID,
      updatedBy: DataTypes.UUID,
    },
    {}
  );
  return rainfalls;
};
