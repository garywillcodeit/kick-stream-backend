const { isValidObjectId, Types } = require("mongoose");
const Content = require("../../models/content.model");
const responseManager = require("../../utils/features/response_manager");
const getThumbnailUrls = require("../../utils/features/get_thumbnail_urls");

const adminSearchVideo = async (req, res) => {
  let { search } = req.query;

  try {
    let titleFilter = [];
    let categoriesFilter = [];
    let $or = [];

    if (isValidObjectId(search)) {
      search = new Types.ObjectId(search);
      $or.push({ _id: search });
    } else {
      search.split(" ").forEach((item) => {
        const title = {
          title: { $regex: item, $options: "i" },
        };
        titleFilter.push(title);

        const categories = {
          "categories.name": { $regex: item, $options: "i" },
        };

        categoriesFilter.push(categories);
      });
    }

    if (titleFilter.length > 0) {
      $or.push({ $and: titleFilter });
    }
    if (categoriesFilter.length > 0) {
      $or.push({ $and: categoriesFilter });
    }

    let videos = await Content.aggregate([
      {
        $lookup: {
          from: "categories",
          localField: "categories",
          foreignField: "_id",
          as: "categories",
        },
      },
      {
        $match: { $or },
      },
      {
        $sort: { title: 1 },
      },
    ]);

    videos = videos.map((e) => {
      e.thumbnails = getThumbnailUrls(e.thumbnails);
      return e;
    });

    res.status(200).json(videos);
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = adminSearchVideo;
