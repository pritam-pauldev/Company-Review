const Company = require("./company");
const Review = require("./review");

// one to many
Company.hasMany(Review)
Review.belongsTo(Company);

module.exports = {
    Company,
    Review
}

