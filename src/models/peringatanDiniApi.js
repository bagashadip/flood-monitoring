"use strict";

module.exports = (sequelize, DataTypes) => {
  const peringatanDiniApi = sequelize.define(
    "peringatanDiniApis",
    {
      id: {
        type: DataTypes.UUID,
        primaryKey: true,
        defaultValue: DataTypes.UUIDV4,
      },
      json_data: DataTypes.JSON,
    },
    {}
  );
  return peringatanDiniApi;
};
