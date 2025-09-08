const ProfileNotFoundError = require("../../errors/profile_not_found.error");
const User = require("../../models/user.model");
const loadContent = require("../../services/content/load_content.service");
const responseManager = require("../../utils/features/response_manager");
const getValidObjectIds = require("../../utils/features/get_valid_object_id");

const getProfileVideoBySlug = async (req, res) => {
  const { userId, unloggedUserId } = req;
  let { username, slug } = req.params;
  let excludedIds = getValidObjectIds(req.body.excludedIds);
  let firstCtn = {};

  let firstFetch = excludedIds.length === 0 ? true : false;

  try {
    let filters = {
      userId,
      unloggedUserId,
      $match: { slug, status: { $in: ["validated"] } },
    };

    if (process.env.NODE_ENV === "development") {
      filters.$match.status.$in.push("test");
    }

    if (firstFetch) {
      [firstCtn] = await loadContent(filters);
    }

    const profile = await User.findOne({ username }).select("_id").lean();

    if (!profile) {
      throw new ProfileNotFoundError();
    }

    filters.$sort = { createdAt: -1 };
    filters.$limit = firstFetch ? 9 : 10;
    filters.excludedIds = [...excludedIds, firstCtn?._id].filter(Boolean);
    filters.$match = {
      userId: profile._id,
      createdAt: { $lt: firstCtn.createdAt },
    };

    let othersCtn = await loadContent(filters);

    const contents = firstFetch ? [firstCtn, ...othersCtn] : othersCtn;

    res.status(200).json(contents);
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = getProfileVideoBySlug;
