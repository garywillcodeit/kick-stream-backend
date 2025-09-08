const responseManager = require("../../utils/features/response_manager");
const idToObjectId = require("../../utils/features/id_to_objectid");
const getContentsBySearchTerms = require("../../services/search/get_contents_by_search_terms.service copy");
const getCategoriesBySearchQuery = require("../../services/search/get_categories_by_search_query.service");
const getUsersBySearchTerms = require("../../services/search/get_users_by_search_terms.service");
const getValidObjectIds = require("../../utils/features/get_valid_object_id");

const userSearchVideos = async (req, res) => {
  const { search, withCat } = req.query;
  let { userId } = req;
  let excludedIds = getValidObjectIds(req.body.excludedIds);
  excludedIds = idToObjectId(excludedIds);

  try {
    let promises = [
      getUsersBySearchTerms(search),
      getContentsBySearchTerms({
        search,
        excludedIds,
        userId,
      }),
    ];

    if (withCat) {
      promises.push(getCategoriesBySearchQuery(search));
    }

    const [users, contents, categories = []] = await Promise.all(promises);

    res.status(200).json({ contents, categories, users });
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = userSearchVideos;
