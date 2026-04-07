const { Sequelize, DataTypes } = require("sequelize");
const sequelize = require("../utils/db_collection");
const Company = require("../models/company");
const Review = require("../models/review");

const getReview = async (req, res) => {
  try {
    const companyName = req.params.companyName;
    const company = await Company.findOne({
      where: {
        companyName: companyName,
      },
    });
    if (!company) {
      return res.status(200).json([]);
    }
    const reviews = await Review.findAll({
      where: {
        CompanyId: company.id,
      },
    });
    res.status(200).json(reviews);
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: error.message,
    });
  }
};

const addReview = async (req, res) => {
  try {
    const { companyName, pros, cons, rating } = req.body;

    console.log("BODY:", req.body);

    // Check if company exists
    let company = await Company.findOne({
      where: { companyName: companyName },
    });

    //Create if not exists
    if (!company) {
      company = await Company.create({
        companyName: companyName,
      });
    }

    // Create review
    const review = await Review.create({
      pros,
      cons,
      rating,
      CompanyId: company.id,
    });

    res.status(201).json({
      message: "Review added successfully ",
      data: review,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: error.message,
    });
  }
};
module.exports = {
  getReview,
  addReview,
};
