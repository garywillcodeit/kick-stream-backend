const Scoring = require("../../models/scoring.model");

const increaseCategoryScore = async ({ catId, userId, unloggedUserId }) => {
  let score = 10;

  const filter = { catId, userId, unloggedUserId };

  const scoring = await Scoring.findOne(filter);

  if (scoring) {
    const update = { $set: { score: scoring.score + score } };
    await Scoring.updateOne(filter, update);
  } else {
    const data = {
      catId,
      score,
      userId,
      unloggedUserId,
    };
    await Scoring.create(data);
  }
};

module.exports = increaseCategoryScore;
