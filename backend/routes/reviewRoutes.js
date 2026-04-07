const express = require("express");
const route = express.Router();
const controller = require("../controllers/reviewController");

route.get("/get-review/:companyName", controller.getReview);
route.post("/", controller.addReview);

module.exports = route;