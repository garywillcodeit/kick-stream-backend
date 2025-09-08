const getMostFollowedUsers = require("../../services/search/get_most_followed_users.service");
const getMostViewedContents = require("../../services/search/get_most_viewed_contents.service");
const responseManager = require("../../utils/features/response_manager");

const getMostViewedVideos = async (req, res) => {
  let { userId } = req;

  try {
    const [users, contents] = await Promise.all([
      getMostFollowedUsers(),
      getMostViewedContents(userId),
    ]);

    res.status(200).json({ contents, users });
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = getMostViewedVideos;
