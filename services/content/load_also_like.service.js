const Content = require("../../models/content.model");
const ContentLike = require("../../models/content_like.model");
const ContentView = require("../../models/content_view.model");
const Scoring = require("../../models/scoring.model");

const loadAlsoLike = async (req) => {
  let { userId, unloggedUserId } = req;

  try {
    const likes = await ContentLike.find({ userId, unloggedUserId })
      .select("contentId")
      .lean();
    let likedCtnIds = likes.map((e) => e.contentId);

    const score = await Scoring.findOne({
      userId,
      unloggedUserId,
    })
      .sort({ score: -1 })
      .select("catId")
      .populate("catId")
      .lean();

    const catId = score.catId._id.toString();

    let contents = await Content.find({
      categories: catId,
      _id: { $nin: likedCtnIds },
    })
      .limit(2)
      .lean();

    for (let i = 0; i < contents.length; i++) {
      const views = await ContentView.countDocuments({
        _id: contents[i]._id.toString(),
      });
    }

    // contents = await loadContent(filters);

    return likes;
  } catch (error) {
    throw new Error(error);
  }
};

module.exports = loadAlsoLike;
