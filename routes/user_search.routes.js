const getMostViewedVideos = require("../controllers/search/get_most_viewed_videos.controller");
const userSearchVideos = require("../controllers/search/user_search_videos.controller");

const router = require("express").Router();

router.get("/videos", getMostViewedVideos);
router.post("/videos", userSearchVideos);

module.exports = router;
