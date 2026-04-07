const { Sequelize, DataTypes } = require("sequelize");
const sequelize = require("../utils/db_collection");

const Company = sequelize.define("Company", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
    allowNull: false,
  },
  companyName: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true
  }
});

module.exports = Company;
