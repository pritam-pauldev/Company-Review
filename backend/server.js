const express = require("express");
const app = express();
const reviewRoute = require("./routes/reviewRoutes");
const sequelize = require("./utils/db_collection");
const cors = require("cors");
require("./models");

app.use(cors());
app.use(express.json());
app.use("/review", reviewRoute);

sequelize
  .sync()
  .then(() => {
    app.listen(3000, () => {
      console.log("Server is running in 3000");
    });
  })
  .catch((err) => {
    console.log(err);
  });
