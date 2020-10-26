"use strict";

module.exports = (sequelize, DataTypes) => {
  const faq = sequelize.define(
    "faq",
    {
      id: {
        type: DataTypes.UUID,
        primaryKey: true,
        defaultValue: DataTypes.UUIDV4,
      },
      title: DataTypes.STRING,
      content: DataTypes.TEXT,
      faq_category: DataTypes.STRING,
      createdBy: DataTypes.UUID,
      updatedBy: DataTypes.UUID,
    },
    {}
  );
  return faq;
};
