"use strict";

module.exports = (sequelize, DataTypes) => {
  const document = sequelize.define(
    "document",
    {
      id: {
        type: DataTypes.UUID,
        primaryKey: true,
        defaultValue: DataTypes.UUIDV4,
      },
      title: DataTypes.STRING,
      document_name: DataTypes.STRING,
      category: DataTypes.STRING,
      document_file: DataTypes.UUID,
      createdBy: DataTypes.UUID,
      updatedBy: DataTypes.UUID,
    },
    {}
  );
  return document;
};
