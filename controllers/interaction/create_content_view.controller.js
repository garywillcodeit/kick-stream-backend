const { isValidObjectId } = require("mongoose");
const ContentView = require("../../models/content_view.model");
const userScoring = require("../../services/user/user_scoring.service");
const responseManager = require("../../utils/features/response_manager");
const Error404 = require("../../errors/error_404.error");

const createContentViewCtrl = async (req, res) => {
  const { userId, unloggedUserId } = req;
  const { contentId } = req.params;

  const ip = req?.headers["x-forwarded-for"] || null;
  const excludeIpList = JSON.parse(process.env.EXCLUDE_VISIT_IPS);

  try {
    if (
      process.env.NODE_ENV === "production" &&
      ip &&
      !excludeIpList.includes(ip)
    ) {
      if (!isValidObjectId(contentId)) {
        throw new Error404("This content does not exist.");
      }

      await ContentView.create({ userId, unloggedUserId, contentId });

      // USER SCORE UPDATING
      const props = { userId, unloggedUserId, contentId, score: 1 };
      await userScoring(props);
    }

    res.sendStatus(200);
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = createContentViewCtrl;
