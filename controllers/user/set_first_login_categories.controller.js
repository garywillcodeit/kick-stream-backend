const Scoring = require("../../models/scoring.model");
const responseManager = require("../../utils/features/response_manager");

const setFirstLoginCats = async (req, res) => {
  let { categoryIds } = req.body;
  const { userId } = req;
  try {
    const inserts = [];

    for (let id of categoryIds) {
      const score = await Scoring.findOneAndUpdate(
        { catId: id, userId },
        { $inc: { score: 20 } }
      );

      if (!score) {
        inserts.push({ catId: id, userId, score: 20 });
      }
    }

    await Scoring.insertMany(inserts);

    res.status(200).json({ msg: "Categories sucessfully saved!" });
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = setFirstLoginCats;
