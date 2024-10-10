"use strict";

module.exports = (sequelize, DataTypes) => {
  const prakicu = sequelize.define(
    "prakicu",
    {
      id: {
        type: DataTypes.UUID,
        primaryKey: true,
        defaultValue: DataTypes.UUIDV4,
      },
      json_data: DataTypes.JSON,
      prakicu_date: DataTypes.STRING
    },
    {
        freezeTableName: true,
    }
  );
  return prakicu;
};
