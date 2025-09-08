const { isValidObjectId } = require("mongoose");
const ContentLike = require("../../models/content_like.model");
const userScoring = require("../../services/user/user_scoring.service");
const Error404 = require("../../errors/error_404.error");
const loadContent = require("../../services/content/load_content.service");
const responseManager = require("../../utils/features/response_manager");
const { ObjectId } = require("mongoose").Types;

const contentLikeController = async (req, res) => {
  const { userId, unloggedUserId } = req;
  const { contentId } = req.params;
  const data = { contentId, userId, unloggedUserId };
  let isLiked = false;

  const scoreData = {
    userId,
    unloggedUserId,
    contentId,
    scoreType: "like",
  };

  try {
    if (!isValidObjectId(contentId))
      throw new Error404("This content does not exist.");

    const like = await ContentLike.findOne(data);

    if (like) {
      await ContentLike.deleteOne(data);
      scoreData.score = -3;
    } else {
      await ContentLike.create(data);
      isLiked = true;
      scoreData.score = 3;
    }

    let promises = [ContentLike.countDocuments(data), userScoring(scoreData)];

    if (isLiked) {
      const filters = {
        userId,
        unloggedUserId,
        $match: { _id: new ObjectId(contentId) },
      };
      promises.push(loadContent(filters));
    }

    const [count, _, content] = await Promise.all(promises);

    let response = { isLiked, count };

    if (isLiked) {
      response.content = content[0];
    }

    res.status(200).json(response);
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = contentLikeController;
