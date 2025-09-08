const router = require("express").Router();
const findAllVideo = require("../controllers/videos/find_all_video.controller");
const deleteVideoCtrl = require("../controllers/videos/delete_video_by_admin.controller");
const getPreviousVideo = require("../controllers/videos/get_previous_video.controller");
const getNextVideo = require("../controllers/videos/get_next_video.controller");
const findOneVideoCtrl = require("../controllers/videos/find_one_video.controller");
const validateVideoCtrl = require("../controllers/videos/validate.controller");
const rejectVideoValidator = require("../middlewares/validators/video/reject_video.validator");
const rejectVideoCtrl = require("../controllers/videos/reject_video.controller");
const findVideosByUser = require("../controllers/videos/find_videos_by_user.controller");

router.post("/find", findAllVideo);
router.post("/find/:userId", findVideosByUser);
router.get("/:id", findOneVideoCtrl);
router.get("/previous/:id", getPreviousVideo);
router.get("/next/:id", getNextVideo);
router.get("/validate/:id", validateVideoCtrl);
router.post("/reject/:id", rejectVideoValidator, rejectVideoCtrl);
router.delete("/:id", deleteVideoCtrl);

module.exports = router;
