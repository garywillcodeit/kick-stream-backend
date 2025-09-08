const router = require("express").Router();
const loadNewVideos = require("../controllers/content/load_new_videos.controller");
const loadLikedVideos = require("../controllers/content/load_likes_videos.controller");
const getVideoBySlugCtrl = require("../controllers/content/get_video_by_slug.controller");
const getLikesCount = require("../controllers/content/get_likes_count.controller");
const loadContentByCat = require("../controllers/content/load_contents_by_cat.controller");
const loadDiscoverVideos = require("../controllers/content/load_discover_videos.controller");
const getLikedVideoBySlug = require("../controllers/content/get_liked_video_by_slug.controller");
const getProfileVideoBySlug = require("../controllers/content/get_profile_video_by_slug.controller");

router.post("/", loadNewVideos);
router.post("/discover", loadDiscoverVideos);
router.get("/get-likes-count", getLikesCount);
router.post("/likes", loadLikedVideos);
router.post("/likes/:slug", getLikedVideoBySlug);
router.post("/category/:slug", loadContentByCat);
router.post("/:slug", getVideoBySlugCtrl);
router.post("/:username/:slug", getProfileVideoBySlug);

module.exports = router;
