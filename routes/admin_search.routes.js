const adminSearchVideo = require("../controllers/search/admin_search_video.controller");

const router = require("express").Router();

router.get("/video", adminSearchVideo);

module.exports = router;
