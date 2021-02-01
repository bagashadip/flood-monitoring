"use strict";
const moment = require("moment");

module.exports = {
  up: async (queryInterface, Sequelize) => {
    const date = moment().format("YYYY-MM-DD HH:mm:ss");

    // Seeding Zone
    await queryInterface.bulkInsert("zones", [
      {
        id: "26201546-682c-4bf1-9d0a-8324af031d39",
        code: "default",
        name: "Default Zone",
        createdBy: "54de80f4-fba4-4fcc-874f-2672a03f468e",
        createdAt: date,
        updatedAt: date,
      },
    ]);

    // Seeding Actions
    await queryInterface.bulkInsert("actions", [
      {
        id: "98f043e9-b33f-46ce-8bd9-a1ee45af1874",
        slug: "create",
        name: "Create",
        createdBy: "54de80f4-fba4-4fcc-874f-2672a03f468e",
        createdAt: date,
        updatedAt: date,
      },
      {
        id: "558ac193-87d7-4bd5-b0a2-607ca97cb59d",
        slug: "update",
        name: "Update",
        createdBy: "54de80f4-fba4-4fcc-874f-2672a03f468e",
        createdAt: date,
        updatedAt: date,
      },
      {
        id: "e3d031bb-7659-4373-a351-1016b7cb4918",
        slug: "delete",
        name: "Delete",
        createdBy: "54de80f4-fba4-4fcc-874f-2672a03f468e",
        createdAt: date,
        updatedAt: date,
      },
      {
        id: "a6641b6f-28bb-46b6-beac-b0c066368176",
        slug: "view",
        name: "View",
        createdBy: "54de80f4-fba4-4fcc-874f-2672a03f468e",
        createdAt: date,
        updatedAt: date,
      },
    ]);

    // Seeding Module
    await queryInterface.bulkInsert("modules", [
      {
        id: "528ab6b3-1848-48c7-8d83-5e64ae7089e5",
        slug: "user",
        name: "User",
        createdBy: "54de80f4-fba4-4fcc-874f-2672a03f468e",
        createdAt: date,
        updatedAt: date,
      },
      {
        id: "d7a06989-140f-4a32-a12b-1997ddfac05d",
        slug: "role",
        name: "Role",
        createdBy: "54de80f4-fba4-4fcc-874f-2672a03f468e",
        createdAt: date,
        updatedAt: date,
      },
      {
        id: "8def8678-fbfe-4bef-907d-6990eb7a2344",
        slug: "action",
        name: "Action",
        createdBy: "54de80f4-fba4-4fcc-874f-2672a03f468e",
        createdAt: date,
        updatedAt: date,
      },
      {
        id: "91236c57-ee30-4562-9391-4a90f8eda88d",
        slug: "module",
        name: "Module",
        createdBy: "54de80f4-fba4-4fcc-874f-2672a03f468e",
        createdAt: date,
        updatedAt: date,
      },
      {
        id: "c0c595d8-fc6d-4626-8d22-d9cf27d87816",
        slug: "zone",
        name: "Zone",
        createdBy: "54de80f4-fba4-4fcc-874f-2672a03f468e",
        createdAt: date,
        updatedAt: date,
      },
    ]);

    // Seeding Role
    await queryInterface.bulkInsert("roles", [
      {
        id: "c2a88b18-4783-4fcc-8192-db32ec9aa297",
        slug: "administrator",
        name: "Administrator",
        defaultRoute: "/",
        permissions:
          '{"user":["view","create","update","delete","change-password"],"role":["view","create","update","delete"],"action":["view","create","update","delete"],"module":["view","create","update","delete"],"zone":["view","create","update","delete"]}',
        createdBy: "54de80f4-fba4-4fcc-874f-2672a03f468e",
        createdAt: date,
        updatedAt: date,
      },
    ]);

    // Seeding User
    await queryInterface.bulkInsert("users", [
      {
        id: "54de80f4-fba4-4fcc-874f-2672a03f468e",
        name: "Demo",
        email: "demo@demo.com",
        password:
          "$2a$12$htvEwSodqjlSP3l.GZhjQOY2MKmWO1yma8OmEuDUeIBwMhAm8M3ly",
        active: true,
        createdBy: "54de80f4-fba4-4fcc-874f-2672a03f468e",
        createdAt: date,
        updatedAt: date,
      },
    ]);

    // Seeding User Roles
    await queryInterface.bulkInsert("userRoles", [
      {
        id: "512ee389-a412-4064-b47f-9faec55922fb",
        userId: "54de80f4-fba4-4fcc-874f-2672a03f468e",
        zoneId: "26201546-682c-4bf1-9d0a-8324af031d39",
        roles: '["administrator"]',
        createdBy: "54de80f4-fba4-4fcc-874f-2672a03f468e",
        createdAt: date,
        updatedAt: date,
      },
    ]);
  },

  // down: (queryInterface, Sequelize) => {},
  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete('zones', null, {});
    await queryInterface.bulkDelete('actions', null, {});
    await queryInterface.bulkDelete('modules', null, {});
    await queryInterface.bulkDelete('roles', null, {});
    await queryInterface.bulkDelete('users', null, {});
    await queryInterface.bulkDelete('userRoles', null, {});
  }
};
