const { Sequelize, DataTypes } = require("sequelize");
const sequelize = new Sequelize("companyReview", "root", "PRIyaNPRIya", {
  host: "localhost",
  dialect: "mysql",
});

(async () => {
  await sequelize
    .authenticate()
    .then(() => {
      console.log("Database is connected");
    })
    .catch((err) => {
      console.log(err);
    });
})();

module.exports = sequelize;
