const { ObjectId } = require("mongoose").Types;
const loadContent = require("../../services/content/load_content.service");
const responseManager = require("../../utils/features/response_manager");
const getValidObjectIds = require("../../utils/features/get_valid_object_id");

const getVideoBySlugCtrl = async (req, res) => {
  const { slug } = req.params;
  const { userId, unloggedUserId, body } = req;
  let contentCats = getValidObjectIds(body.contentCats);
  let excludedIds = getValidObjectIds(body.excludedIds);
  const firstFetch = excludedIds.length > 0 ? false : true;
  let content;

  try {
    //LOAD CONTENT BY SLUG
    let filters = {
      userId,
      unloggedUserId,
      $match: { slug, status: "validated" },
    };

    if (firstFetch) {
      [content] = await loadContent(filters);
    }

    content = content || {
      _id: "404-error",
      status: "404-error",
      contentType: "video",
      categories: [],
    };

    let categories =
      contentCats.length > 0
        ? contentCats.map((e) => new ObjectId(e))
        : content.categories.map((e) => e._id);

    // LOAD 44 OTHERS CONTENTS
    filters = {
      userId,
      unloggedUserId,
      excludedIds,
      $sample: { size: 9 },
      $match: {
        status: "validated",
        createdAt: { $lt: new Date("2024-02-06") },
      },
    };

    if (content._id instanceof ObjectId) {
      filters.$match._id = { $ne: content._id };
    }

    if (categories.length > 0) {
      filters.$match.categories = { $in: categories };
    }

    const otherContents = await loadContent(filters);

    let contents = [content, ...otherContents];

    res.status(200).json(contents);
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = getVideoBySlugCtrl;
