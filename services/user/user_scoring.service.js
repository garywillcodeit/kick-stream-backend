const Content = require("../../models/content.model");
const Scoring = require("../../models/scoring.model");

const userScoring = async (props) => {
  const {
    userId,
    unloggedUserId,
    contentId,
    score,
    scoreType = undefined,
  } = props;

  let [content, scores] = await Promise.all([
    Content.findById(contentId).select("categories").lean(),
    Scoring.find({ userId, unloggedUserId }).lean(),
  ]);

  const catIds = content.categories.map((e) => e.toString());

  const scoreCatIds = scores
    .map((e) => e.catId.toString())
    .filter((e) => catIds.includes(e));

  let inputs = [];

  for (let catId of catIds) {
    let input = {};
    if (scoreCatIds.includes(catId)) {
      let filter = {
        catId,
        unloggedUserId,
        userId,
      };

      input = {
        updateOne: { filter, update: { $inc: { score } } },
      };
    } else {
      input = {
        insertOne: {
          document: {
            catId,
            score,
            userId,
            unloggedUserId,
          },
        },
      };
    }
    inputs.push(input);
  }

  await Scoring.bulkWrite(inputs);
};

module.exports = userScoring;
