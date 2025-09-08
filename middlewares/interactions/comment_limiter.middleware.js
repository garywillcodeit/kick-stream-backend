const Error401 = require("../../errors/error_401.error");
const commentLimiterService = require("../../services/interaction/comment_limiter.service");
const responseManager = require("../../utils/features/response_manager");

const commentLimiterMdlw = async (req, res, next) => {
  const { userId } = req;

  try {
    const [isCommentLimited, isCommentSpammer] = await commentLimiterService(
      userId
    );

    if (isCommentLimited) {
      throw new Error401(
        "Oops! It looks like you have posted too many comments. Retry later.",
        { isCommentLimited }
      );
    }

    if (isCommentSpammer) {
      throw new Error401(
        "Your comment has been blocked as it violates our Terms of use due to suspicious activity (spam).",
        { isCommentSpammer }
      );
    }

    next();
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = commentLimiterMdlw;
