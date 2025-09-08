const Content = require("../../models/content.model");
const ContentLike = require("../../models/content_like.model");
const getValidObjectIds = require("../../utils/features/get_valid_object_id");
const loadContent = require("./load_content.service");

const loadLikedContentsService = async (req, excludedIds, slug) => {
  let { userId, unloggedUserId } = req;

  excludedIds = getValidObjectIds(req.body.excludedIds);

  try {
    let filters = { userId, unloggedUserId, contentId: { $nin: excludedIds } };

    let likedContent = null;
    let limit = 10;

    if (slug && excludedIds.length === 0) {
      likedContent = await Content.findOne({ slug })
        .select("_id createdAt")
        .lean();

      if (likedContent) {
        let like = await ContentLike.findOne({
          contentId: likedContent._id.toString(),
          userId,
          unloggedUserId,
        });

        filters.contentId.$nin.push(likedContent._id.toString());
        filters.createdAt = { $lt: like.createdAt };
        limit = 9;
      }
    }

    let likedContents = await ContentLike.find(filters)
      .limit(limit)
      .sort({ createdAt: -1 })
      .select("contentId createdAt")
      .populate("contentId")
      .lean();

    let contentIds = likedContents.map((item) => item.contentId._id);

    if (likedContent) {
      contentIds.unshift(likedContent._id);
    }

    filters = {
      userId: userId,
      unloggedUserId,
      $match: {
        _id: { $in: contentIds },
        status: "validated",
      },
    };

    let contents = await loadContent(filters);

    contents = contents.map((e) => {
      for (let like of likedContents) {
        if (e._id.equals(like.contentId._id)) {
          e.createdAt = like.createdAt;
        }
      }
      return e;
    });

    contents = contents.sort((a, b) => b.createdAt - a.createdAt);

    if (likedContent) {
      let index = contents.findIndex((e) => e.slug === slug);
      let content = contents.splice(index, 1)[0];
      contents.unshift(content);
    }

    return contents;
  } catch (error) {
    throw new Error(error);
  }
};

module.exports = loadLikedContentsService;
