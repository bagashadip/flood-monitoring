"use strict";

module.exports = (sequelize, DataTypes) => {
  const cities = sequelize.define(
    "cities",
    {
      id: {
        type: DataTypes.STRING,
        primaryKey: true
      },
      province_id: DataTypes.STRING,
      name: DataTypes.STRING
    },
    {}
  );
  return cities;
};
