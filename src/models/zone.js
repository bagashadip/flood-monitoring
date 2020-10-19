"use strict";

module.exports = (sequelize, DataTypes) => {
  const zone = sequelize.define(
    "zone",
    {
      id: {
        type: DataTypes.UUID,
        primaryKey: true,
        defaultValue: DataTypes.UUIDV4,
      },
      code: DataTypes.STRING,
      name: DataTypes.STRING,
      phone: DataTypes.STRING,
      address: DataTypes.TEXT,
      lat: DataTypes.DOUBLE,
      lng: DataTypes.DOUBLE,
      createdBy: DataTypes.UUID,
      updatedBy: DataTypes.UUID,
    },
    {}
  );

  return zone;
};
