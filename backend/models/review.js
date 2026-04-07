const { Sequelize, DataTypes } = require("sequelize");
const sequelize = require("../utils/db_collection");

const Review = sequelize.define("Review", {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
    },
    pros: {
        type: DataTypes.STRING,
        allowNull: false
    },
    cons: {
        type: DataTypes.STRING,
        allowNull: false
    },
    rating: {
        type: DataTypes.INTEGER,
        allowNull: false
    }
});

module.exports = Review;