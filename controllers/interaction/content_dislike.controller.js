const Content = require("../../models/content.model");
const userScoring = require("../../services/user/user_scoring.service");
const Dislike = require("../../models/dislike.model");
const ContentLike = require("../../models/content_like.model");
const Error404 = require("../../errors/error_404.error");
const responseManager = require("../../utils/features/response_manager");

const contentDislikeController = async (req, res) => {
  const { userId, unloggedUserId } = req;
  const { slug } = req.params;
  let isDisliked;

  try {
    const content = await Content.findOne({ slug }).select("_id").lean();

    if (!content) {
      throw new Error404("This content does not exist.");
    }

    const contentId = content._id.toString();

    let filters = { contentId, userId, unloggedUserId };
    const existingDislike = await Dislike.findOne(filters).select("_id");

    if (existingDislike) {
      await Dislike.deleteMany(filters);

      isDisliked = false;
    } else {
      await Promise.all([
        ContentLike.deleteMany(filters),
        Dislike.create(filters),
      ]);

      isDisliked = true;
    }

    // USER SCORE UPDATING
    const props = { userId, unloggedUserId, contentId, score: -5 };
    await userScoring(props);

    const msg = isDisliked ? "Content disliked." : "Dislike removed.";

    res.status(200).json({ msg, isDisliked });
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = contentDislikeController;
