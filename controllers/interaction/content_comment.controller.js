const Content = require("../../models/content.model");
const Comment = require("../../models/comment.model");
const userScoring = require("../../services/user/user_scoring.service");
const responseManager = require("../../utils/features/response_manager");
const countCommentDocsSrvc = require("../../services/interaction/count_comment_docs.service");
const {
  getUserAvatarUrl,
} = require("../../services/aws/get_avatar_signed_url.service");
const ContentNotFoundError = require("../../errors/content_not_found.error");
const User = require("../../models/user.model");
const newCommentEmailSender = require("../../services/mail/new_comment_sender.email");

const contentCommentController = async (req, res) => {
  const { userId, userData } = req;
  const { contentId } = req.params;
  const { comment } = req.body;

  try {
    const content = await Content.findById(contentId).select("_id userId");

    if (!content) {
      throw new ContentNotFoundError();
    }

    let [createdCom, contentUser] = await Promise.all([
      Comment.create({ userId, contentId, comment }),
      User.findById(content.userId.toString()).select(
        "notifications email username"
      ),
    ]);

    // USER SCORE UPDATING
    const props = { userId, contentId, score: 5 };

    let promises = [
      Comment.findById(createdCom._id)
        .populate({
          path: "userId",
          select: "-_id username avatar",
        })
        .lean(),
      countCommentDocsSrvc(contentId),
      userScoring(props),
    ];

    if (contentUser?.notifications?.newComment) {
      const emailData = {
        authorName: userData.username,
        creatorName: contentUser.username,
        email: contentUser.email,
        comment,
      };
      promises.push(newCommentEmailSender(emailData));
    }

    let [commentData, commentCount] = await Promise.all(promises);

    commentData.username = commentData.userId.username;
    commentData.answerCount = 0;
    commentData.likeCount = 0;
    commentData.commentFromThisUser = true;
    commentData.avatarUrls = getUserAvatarUrl(commentData.userId);

    delete commentData.userId;

    res.status(200).json({
      msg: "Your comment has been posted.",
      commentCount,
      commentData,
    });
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = contentCommentController;
