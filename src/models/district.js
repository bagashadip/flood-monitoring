"use strict";

module.exports = (sequelize, DataTypes) => {
  const districts = sequelize.define(
    "districts",
    {
      id: {
        type: DataTypes.STRING,
        primaryKey: true
      },
      city_id: DataTypes.STRING,
      name: DataTypes.STRING
    },
    {}
  );
  return districts;
};
