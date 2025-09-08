const UserNotFoundError = require("../../errors/user_not_found.error");
const Content = require("../../models/content.model");
const User = require("../../models/user.model");
const contentAllowStatus = require("../../utils/features/content_allow_status");
const getThumbnailUrls = require("../../utils/features/get_thumbnail_urls");
const idToObjectId = require("../../utils/features/id_to_objectid");
const responseManager = require("../../utils/features/response_manager");
const getValidObjectIds = require("../../utils/features/get_valid_object_id");

const getMoreProfileContentsCtrl = async (req, res) => {
  const { userId, unloggedUserId } = req;
  let { username } = req.params;
  username = username.replace("@", "");
  let excludedIds = getValidObjectIds(req.body.excludedIds);
  excludedIds = idToObjectId(excludedIds);

  try {
    const profile = await User.findOne({ username }).select("_id").lean();

    if (!profile) {
      throw new UserNotFoundError();
    }

    const profileId = profile._id.toString();

    let contents = await Content.aggregate([
      {
        $match: {
          _id: { $nin: excludedIds },
          userId: profile._id,
          status: { $in: contentAllowStatus(profileId, userId) },
        },
      },
      { $sort: { createdAt: -1 } },
      { $limit: 20 },
      {
        $lookup: {
          from: "contentlikes",
          localField: "_id",
          foreignField: "contentId",
          as: "contentlikes",
        },
      },
      {
        $lookup: {
          from: "comments",
          localField: "_id",
          foreignField: "contentId",
          as: "comments",
        },
      },
      {
        $addFields: {
          likeCount: {
            $size: {
              $filter: {
                input: "$contentlikes",
                as: "like",
                cond: { $eq: ["$$like.contentId", "$_id"] },
              },
            },
          },
          commentCount: {
            $size: {
              $filter: {
                input: "$comments",
                as: "comment",
                cond: {
                  $eq: ["$$comment.contentId", "$_id"],
                },
              },
            },
          },
          isLiked: {
            $gt: [
              {
                $size: {
                  $filter: {
                    input: "$contentlikes",
                    as: "like",
                    cond: {
                      $and: [
                        {
                          $eq: ["$$like.contentId", "$_id"],
                        },
                        {
                          $or: [
                            {
                              $eq: ["$$like.userId", { $toObjectId: userId }],
                            },
                            {
                              $eq: ["$$like.unloggedUserId", unloggedUserId],
                            },
                          ],
                        },
                      ],
                    },
                  },
                },
              },
              0,
            ],
          },
        },
      },
      {
        $project: {
          _id: 1,
          slug: 1,
          thumbnails: 1,
          status: 1,
          likeCount: 1,
          commentCount: 1,
          isLiked: 1,
        },
      },
    ]);

    contents = contents.map((e) => {
      e.thumbnails = getThumbnailUrls(e.thumbnails, "original");
      return e;
    });

    res.status(200).json(contents);
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = getMoreProfileContentsCtrl;
