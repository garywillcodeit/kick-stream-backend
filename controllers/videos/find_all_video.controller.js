const Content = require("../../models/content.model");
const getThumbnailUrls = require("../../utils/features/get_thumbnail_urls");
const responseManager = require("../../utils/features/response_manager");
const getValidObjectIds = require("../../utils/features/get_valid_object_id");

const findAllVideo = async (req, res) => {
  let excludedIds = getValidObjectIds(req.body.excludedIds);
  const { userId } = req.params;

  try {
    let filters = {
      _id: { $nin: excludedIds },
      status: "rejected",
    };

    if (userId) {
      filters.userId = userId;
    }

    let videos = await getVideos(filters, 20);

    if (videos.length < 20) {
      filters.status = {
        $nin: ["permanently-rejected", "deleted", "rejected"],
      };
      let limit = 20 - videos.length;

      let othersVideos = await getVideos(filters, limit, "desc");

      videos = [...videos, ...othersVideos];
    }

    videos = videos.map((e) => {
      if (e?.thumbnails) {
        e.thumbnails = getThumbnailUrls(e.thumbnails);
      }
      return e;
    });

    res.status(200).json(videos);
  } catch (error) {
    responseManager(req, res, error);
  }
};

const getVideos = async (filters, limit, sort = "asc") => {
  return await Content.find(filters)
    .select("-userId -adminId")
    .sort({ createdAt: sort === "desc" ? -1 : 1 })
    .limit(limit)
    .populate("categories")
    .lean();
};

module.exports = findAllVideo;
