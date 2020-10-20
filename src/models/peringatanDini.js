"use strict";

module.exports = (sequelize, DataTypes) => {
  const peringatanDini = sequelize.define(
    "peringatanDinis",
    {
      id: {
        type: DataTypes.UUID,
        primaryKey: true,
        defaultValue: DataTypes.UUIDV4,
      },
      title: DataTypes.STRING,
      text: DataTypes.TEXT,
      createdBy: DataTypes.UUID,
      updatedBy: DataTypes.UUID,
    },
    {}
  );
  return peringatanDini;
};
