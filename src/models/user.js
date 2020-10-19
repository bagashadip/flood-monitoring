"use strict";
const mRole = require("./role");
const { includes } = require("lodash");

module.exports = (sequelize, DataTypes) => {
  const Role = mRole(sequelize, DataTypes);
  const user = sequelize.define(
    "user",
    {
      id: {
        type: DataTypes.UUID,
        primaryKey: true,
        defaultValue: DataTypes.UUIDV4,
      },
      name: DataTypes.STRING,
      email: DataTypes.STRING,
      password: DataTypes.STRING,
      nip: DataTypes.STRING,
      active: DataTypes.BOOLEAN,
      activeRole: DataTypes.UUID,
      activeZone: DataTypes.UUID,
      createdBy: DataTypes.UUID,
      updatedBy: DataTypes.UUID,
    },
    {}
  );
  user.addScope("withoutPassword", {
    attributes: { exclude: ["password"] },
  });

  // Protect Password
  user.prototype.toJSON = function () {
    var values = Object.assign({}, this.get());

    delete values.password;
    return values;
  };

  // Check if role user has access to module and action
  user.prototype.hasAccess = async function (module, action) {
    // Uncomment to disable role validation
    // return true;

    const role = await Role.findByPk(this.activeRole, {
      attributes: ["permissions"],
    });
    let isAuth = true;
    if (role) {
      if (role.permissions[module]) {
        if (!includes(role.permissions[module], action)) {
          isAuth = false;
        }
      } else {
        isAuth = false;
      }
    } else {
      isAuth = false;
    }

    return isAuth;
  };
  return user;
};
