const Category = require("../../models/category.model");
const Scoring = require("../../models/scoring.model");
const responseManager = require("../../utils/features/response_manager");

const getFirstLogCategories = async (req, res) => {
  try {
    const mainCategories = await Scoring.aggregate([
      {
        $group: {
          _id: "$catId",
          totalScore: { $sum: "$score" },
        },
      },
      { $sort: { totalScore: -1 } },
      { $limit: 20 },
      {
        $lookup: {
          from: "categories",
          localField: "_id",
          foreignField: "_id",
          as: "categories",
        },
      },
      { $unwind: "$categories" },
      {
        $addFields: {
          name: "$categories.name",
          isPopularCat: true,
        },
      },
      { $unset: "categories" },
      { $sort: { name: 1 } },
      {
        $project: {
          _id: 1,
          name: 1,
          isPopularCat: 1,
        },
      },
    ]);

    const mainCatIds = mainCategories.map((e) => e._id);

    const othersCategories = await Category.aggregate([
      {
        $match: {
          _id: { $nin: mainCatIds },
        },
      },
      { $sort: { name: 1 } },
      {
        $addFields: { isPopularCat: false },
      },
      { $project: { name: 1, isPopularCat: 1 } },
    ]);

    res.status(200).json([...mainCategories, ...othersCategories]);
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = getFirstLogCategories;
