const CommentLike = require("../../models/comment_like.model");
const Comment = require("../../models/comment.model");
const ContentLike = require("../../models/content_like.model");
const ContentView = require("../../models/content_view.model");
const Scoring = require("../../models/scoring.model");
const User = require("../../models/user.model");
const deleteObjectAWS = require("../../services/aws/delete_object.service");
const loadContent = require("../../services/content/load_content.service");
const { cookieOptions } = require("../../utils/data/cookie_options");
const responseManager = require("../../utils/features/response_manager");
const unloggedUserIdDefiner = require("../../utils/features/unlogged_user_id_definer");

const deleteUserController = async (req, res) => {
  const { userId, userData } = req;
  const unloggedUserId = unloggedUserIdDefiner();
  let deletedAccountContent = [];
  let avatarKeys = [];

  if (userData?.avatar) {
    const { tmpPath = null, path = [] } = userData.avatar;
    avatarKeys = [tmpPath, ...Object.values(path).map((e) => e)].filter(
      Boolean
    );
  }

  try {
    let promises = [
      ContentLike.find({ userId }),
      Scoring.findOne({ userId }).sort({ score: -1 }),
      User.deleteOne({ _id: userId }),
      ContentView.deleteMany({ userId }),
      Comment.deleteMany({ userId }),
      CommentLike.deleteMany({ userId }),
      deleteObjectAWS(avatarKeys),
    ];

    let [contentLikes, score] = await Promise.all(promises);

    await Promise.all([
      Scoring.deleteMany({ userId }),
      ContentLike.deleteMany({ userId }),
    ]);

    // LOAD LIKED CONTENTS

    if (contentLikes && contentLikes.length > 0) {
      let ctnIds = contentLikes.map((e) => e.contentId);

      let filters = {
        $match: { _id: { $in: ctnIds } },
      };

      deletedAccountContent = await loadContent(filters);
    }

    // LOAD MORE CONTENTS
    if (deletedAccountContent.length < 10) {
      let categories = [];
      let excludedIds = [];

      if (score) {
        categories.push(score.catId);
        excludedIds = deletedAccountContent.map((e) => e._id.toString());
      } else {
        deletedAccountContent.forEach((e) => {
          if (e.status === "validated") {
            for (let cat of e.categories) {
              cat = cat._id;
              if (!categories.includes(cat)) {
                categories.push(cat);
              }
            }
            excludedIds.push(e._id.toString());
          }
        });
      }

      let filters = {
        excludedIds,
        $match: { categories: { $in: categories } },
        $sample: { size: 10 - deletedAccountContent.length },
      };

      const otherContents = await loadContent(filters);
      deletedAccountContent = [...deletedAccountContent, ...otherContents];
    }

    // RESPONSE
    res.clearCookie("session_token");
    res.cookie("nav_token", unloggedUserId, cookieOptions(30));
    res.status(200).json({
      msg: "Your account has been successfully deleted.",
      deletedAccountContent,
    });
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = deleteUserController;
