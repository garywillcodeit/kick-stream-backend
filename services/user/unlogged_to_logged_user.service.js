const CommentLike = require("../../models/comment_like.model");
const ContentLike = require("../../models/content_like.model");
const ContentView = require("../../models/content_view.model");
const Dislike = require("../../models/dislike.model");
const Scoring = require("../../models/scoring.model");
const Visit = require("../../models/visit.model");

const unloggedToLoggedUser = async (req) => {
  const { nav_token } = req.cookies;
  const { userId } = req;

  try {
    if (nav_token) {
      let filter = { unloggedUserId: nav_token };
      const data = { unloggedUserId: null, userId };

      await Promise.all([
        ContentView.updateMany(filter, data),
        ContentLike.updateMany(filter, data),
        CommentLike.updateMany(filter, data),
        Dislike.updateMany(filter, data),
        Scoring.updateMany(filter, data),
        Visit.updateMany(filter, data),
      ]);
    }
  } catch (error) {
    throw new Error(error);
  }
};

module.exports = unloggedToLoggedUser;
