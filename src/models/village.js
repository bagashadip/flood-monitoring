"use strict";

module.exports = (sequelize, DataTypes) => {
  const villages = sequelize.define(
    "villages",
    {
      id: {
        type: DataTypes.STRING,
        primaryKey: true
      },
      district_id: DataTypes.STRING,
      name: DataTypes.STRING
    },
    {}
  );
  return villages;
};
